/* BLOOD RIVALS · Web Audio score and effects. No downloads or autoplay. */
(() => {
  'use strict';
  let ctx, bed, duck, fx, cinema, noise, bass, pad, lead;
  let mode = 'silence', enabled = true, paused = false, started = false;
  let tick = 0, next = 0, timer = null;
  const live = new Map(), recent = new Map();
  const hz = midi => 440 * Math.pow(2, (midi - 69) / 12);
  const rand = (a,b) => a + Math.random() * (b-a);
  const active = () => ctx && enabled && !paused && ctx.state !== 'closed';

  function init() {
    const AC = globalThis.AudioContext || globalThis.webkitAudioContext;
    if (!AC) return;
    ctx = new AC({latencyHint:'interactive'});
    try{globalThis.speechSynthesis?.getVoices()}catch{}
    // Saturation on the sum catches stacked impacts and the loudest transients.
    const soft = ctx.createWaveShaper();
    soft.curve = Float32Array.from({length:2049}, (_,i) => .93 * Math.tanh(1.48*(i/1024-1)));
    soft.connect(ctx.destination);
    duck = ctx.createGain(); duck.connect(soft);
    bed = ctx.createGain(); bed.gain.value = 0; bed.connect(duck);
    fx = ctx.createGain(); fx.gain.value = .87; fx.connect(soft);
    cinema = ctx.createGain(); cinema.connect(fx);
    noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const data = noise.getChannelData(0);
    for (let i=0; i<data.length; ++i) data[i] = Math.random()*2-1;
    const wave = partials => ctx.createPeriodicWave(new Float32Array(partials.length), new Float32Array(partials));
    bass = wave([0,1,.77,.24,.46,.25,.16,.13,.23,.08,.08,.12,.1,.06,.05,.04,.05]);
    pad  = wave([0,1,.46,.31,.16,.12,.06,.05,.03,.02]);
    lead = wave([0,1,.14,.42,-.07,.26,.08,.05,.05,.12,.03,.05]);
    ctx.onstatechange = () => {
      if (active() && ctx.state === 'running') arm();
      else disarm();
    };
  }

  // Every source gets an explicit stop, a zero-ended envelope and a finite chain.
  function voice(bus, src, t, d, vol, attack, hold, filt, pan, offset) {
    const g = ctx.createGain(), v = g.gain;
    const a = Math.min(attack,d*.3);
    v.value = 0;
    v.setValueAtTime(0,t);
    v.linearRampToValueAtTime(vol,t+a);
    v.linearRampToValueAtTime(vol*.86,t+Math.max(a,d*hold));
    v.exponentialRampToValueAtTime(vol*.023,t+d*.94);
    v.linearRampToValueAtTime(0,t+d);
    let tail = src;
    if (filt) {
      const [type, start, end, q] = filt;
      const f = ctx.createBiquadFilter();
      f.type = type; f.Q.value = q;
      f.frequency.setValueAtTime(start,t);
      f.frequency.exponentialRampToValueAtTime(end,t+d*.76);
      tail.connect(f); tail = f;
    }
    if (pan && ctx.createStereoPanner) {
      const p = ctx.createStereoPanner(); p.pan.value = pan;
      tail.connect(p); tail = p;
    }
    tail.connect(g); g.connect(bus);
    live.set(src,{bus,g});
    src.onended = () => { live.delete(src); src.disconnect(); g.disconnect(); };
    if (offset === undefined) src.start(t); else src.start(t,offset);
    src.stop(t+d+.006);
  }
  function tone(bus,t,wave,start,end,d,vol,attack=.002,hold=.05,pan=0,filt=null) {
    const o = ctx.createOscillator();
    if (typeof wave === 'string') o.type = wave; else o.setPeriodicWave(wave);
    o.frequency.setValueAtTime(start,t);
    if (start !== end) o.frequency.exponentialRampToValueAtTime(end,t+d*.66);
    voice(bus,o,t,d,vol,attack,hold,filt,pan);
  }
  function hiss(bus,t,d,vol,from,to,q=.8,attack=.002,pan=0) {
    const n = ctx.createBufferSource(); n.buffer = noise;
    voice(bus,n,t,d,vol,attack,.1,['bandpass',from,to,q],pan,rand(0, .85));
  }
  function cut(bus,fade=.025) {
    if (!ctx) return;
    const t = ctx.currentTime;
    for (const [src,node] of live) if (!bus || node.bus === bus) {
      const a = node.g.gain;
      const level = a.value;
      a.cancelScheduledValues(t);
      a.setValueAtTime(level,t);
      a.linearRampToValueAtTime(0,t+fade);
      try { src.stop(t+fade+.002); } catch (_) {}
    }
  }

  // The instruments are recorded into a compact bank on demand. A 24 kHz
  // source rate keeps all 11 instruments below 2 MB, even on a 48 kHz device.
  const rate=24000, tau=2*Math.PI;
  const bank=new Map();
  const lengths={palm:.23,open:1.75,dead:.16,sub:.98,kick:.34,snare:.46,
    tom:.54,plate:1.64,hat:.23,iron:2.9,bow:3.98};
  function resonator(data,h,gain,decay,phase=0) {
    // Recurrence for a decaying sinusoid. Especially useful for resonant metal.
    const a=tau*h/rate,k=Math.exp(-1/(rate*decay));
    const s=2*Math.cos(a)*k,b=k*k;
    let u=gain*Math.sin(phase),v=gain*Math.sin(phase-a)/k;
    for(let i=0;i<data.length;i++){
      data[i]+=u;
      const w=s*u-b*v;v=u;u=w
    }
  }
  function string(x,hz,palm,bridge,random,gain,lag){
    // A pick displaces a string in a fractional delay line. A moving read head
    // models the initial pitch bend; the bridge damps higher partials first.
    const period=rate/hz-.33,n=Math.ceil(period)+8,line=new Float32Array(n);
    const pick=.115+.024*random(),start=Math.floor(rate*lag);
    let lo=0;
    for(let i=0;i<n;i++){
      const u=i/period;
      lo+=.54*(random()-lo);
      line[i]=(u<pick?u/pick:(1-u)/(1-pick))-.5+.82*(lo-.5)
    }
    let prev=0,bend=palm?.036:.021,vol=gain;
    for(let i=start,p=0;i<x.length;i++){
      const pos=p+n-period*(1-bend),j=pos|0,f=pos-j;
      const wave=(1-f)*line[j%n]+f*line[(j+1)%n];
      const smooth=wave*.67+prev*.33;
      line[p]=smooth*bridge;prev=wave;
      x[i]+=vol*wave;
      bend*=.9986;vol*=palm?.99931:.99997;
      if(++p===n)p=0
    }
  }
  function guitar(x,style,ch,rng){
    const muted=style!=='open',dead=style==='dead',bassline=style==='sub';
    const base=61.7354*(ch?1.003:.997)*(bassline?.5:1);
    const lag=ch?.007:0;
    if(bassline){
      string(x,base,false,.978,rng,.68,0);
      resonator(x,base,.35,.57);resonator(x,base*2,.64,.45);
      resonator(x,base*3,.41,.38,.8);resonator(x,base*4,.26,.29,.4)
    }else{
      const k=dead?.43:muted?.861:.988;
      string(x,base,muted,k,rng,1,lag);
      string(x,base*1.499,muted,k,rng,muted?.55:.78,lag+.002);
      string(x,base*2.003,muted,k,rng,muted?.23:.47,lag+.005);
    }
    let low=0,hp=0,body=0,edge=0,out=0,rolloff=0,pick=.43;
    const start=lag*rate|0;
    for(let i=start;i<x.length;i++){
      // Pre-emphasis, amp overload, then a resonant cabinet with a dark top.
      const raw=x[i]+(rng()-.5)*pick;pick*=.989;
      low+=.041*(raw-low);
      const input=bassline?raw*1.72:(raw-.79*low)*(dead?8:11.5);
      const clip=input/(1+Math.abs(input));
      hp+=(bassline?.008:.039)*(clip-hp);
      const mid=clip-hp;
      body+=.083*(mid-body);
      edge+=.29*(mid-edge);
      const bite=bassline?.31:muted?.57:1.04;
      out+=(bassline?.19:.65)*(mid+bite*(mid-edge)+(bassline?.38:-.09)*body-out);
      rolloff+=(bassline?.11:.61)*(out-rolloff);
      x[i]=rolloff
    }
  }
  function kit(x,style,rng){
    const snare=style==='snare',tom=style==='tom',hat=style==='hat';
    if(style==='kick'||snare||tom){
      const f=tom?108:snare?177:48;
      const rateDown=snare?.9955:.9974;
      let phase=0,attack=snare?89:tom?128:187,bend=tom?48:snare?51:31;
      let skin=.98,wire=snare?.97:tom?.29:.37,low=0,ring=0;
      for(let i=0;i<x.length;i++){
        phase+=tau*(f+attack+bend)/rate;attack*=rateDown;bend*=.99913;
        const noise=rng()*2-1;
        low+=.42*(noise-low);ring+=.103*(low-ring);
        const drum=skin*(Math.sin(phase)+.28*Math.sin(phase*1.89)+.18*Math.sin(phase*3.13));
        const grit=wire*(snare?.51*noise+.49*low-ring:noise-.8*low-.2*ring);
        const v=drum*.91+grit;
        x[i]=v/(.65+Math.abs(v));
        skin*=snare?.99912:tom?.99956:.99934;
        wire*=snare?.99945:tom?.998:.996;
      }
      if(!snare&&!tom){
        resonator(x,2741,.43,.005);resonator(x,1328,.21,.012)
      }
      if(snare){
        resonator(x,368,.20,.071);resonator(x,644,.088,.09);
        resonator(x,250,.13,.14)
      }
    }else if(hat||style==='plate'){
      // Inharmonic cymbal modes and a high-passed, vibrating wire bed.
      for(let j=0;j<20;j++)resonator(x,2550+5110*rng(),.09,
        (.55+rng()*.52)*(hat?.045:.44),rng()*tau);
      let low=0,air=1;
      for(let i=0;i<x.length;i++){
        const w=rng()*2-1;low+=.67*(w-low);
        x[i]+=air*(w-low)*1.76;air*=hat?.99911:.99988
      }
    }else if(style==='iron'){
      [1,1.447,1.98,2.32,2.995,3.892,4.84,5.74,7.23,9.12,12.79,18.3,25.9]
        .forEach((ratio,i)=>resonator(x,226*ratio,[.64,.15,.46,.22][i%4]/(1+.15*i),1.2/(1+.24*i),rng()*tau))
    }
  }
  function strings(x,ch,rng){
    const f=110*(ch?1.005:.995);
    for(let j=1;j<=16;j++){
      const resonance=(j===5||j===6||j===11)?2.55:1;
      resonator(x,f*j*(1+.000018*j*j),.65*resonance/j,6.1,rng()*tau);
      resonator(x,f*j+.9+rng(),.26/j,5.3,rng()*tau)
    }
    let bow=0,body=0,motion=0;
    for(let i=0;i<x.length;i++){
      const w=rng()-.5;bow+=.25*(w-bow);body+=.059*(bow-body);
      motion+=.00091*(w-motion);
      x[i]=(x[i]+(bow-body)*.32)*(1+.9*body+motion*9)
    }
  }
  function instrument(name){
    if(bank.has(name))return bank.get(name);
    const stereo=['palm','open','dead','bow'].includes(name);
    const buf=ctx.createBuffer(stereo?2:1,Math.floor(rate*lengths[name]),rate);
    let seed=470639,peak=.001;
    const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    for(let ch=0;ch<buf.numberOfChannels;ch++){
      const x=buf.getChannelData(ch);
      if(name==='bow')strings(x,ch,random);
      else if(stereo||name==='sub')guitar(x,name,ch,random);
      else kit(x,name,random);
      // A printed early room reflection, no open-ended feedback nodes.
      const tap=(rate*(ch?.027:.019))|0,send=name==='sub'?0:name==='bow'?.25:.102;
      for(let i=tap;i<x.length;i++)x[i]+=send*x[i-tap];
      for(let i=0;i<x.length;i++)peak=Math.max(peak,Math.abs(x[i]))
    }
    for(let ch=0;ch<buf.numberOfChannels;ch++){
      const x=buf.getChannelData(ch);
      for(let i=0;i<x.length;i++)x[i]*=Math.min(1,i/14,(x.length-i)/122)/peak;
    }
    bank.set(name,buf);return buf
  }
  function sample(name,t,level,speed=1,length=5,pan=0,attack=.00065,slide=1){
    const src=ctx.createBufferSource(),g=ctx.createGain(),v=g.gain;
    src.buffer=instrument(name);
    const d=Math.min(length,src.buffer.duration/speed);
    src.playbackRate.setValueAtTime(speed,t);
    if(slide!==1)src.playbackRate.exponentialRampToValueAtTime(speed*slide,t+d*.91);
    const head=Math.min(d*.34,attack),tail=Math.min(d*.3,name==='bow'?.68:.039);
    v.value=0;v.setValueAtTime(0,t);
    v.linearRampToValueAtTime(level,t+head);
    v.setValueAtTime(level,t+d-tail);
    v.linearRampToValueAtTime(0,t+d);
    if(pan&&ctx.createStereoPanner){
      const p=ctx.createStereoPanner();p.pan.value=pan;src.connect(p);p.connect(g)
    }else src.connect(g);
    g.connect(bed);live.set(src,{bus:bed,g});
    src.onended=()=>{live.delete(src);src.disconnect();g.disconnect()};
    src.start(t);src.stop(t+d+.002)
  }

  // "Тихий цех" (menu) and "Перед воротами" (selection). The bowed pair
  // drifts against a sustained pedal. An iron bell returns as a distant echo.
  const mist=[0,-1,0,3,-4,-1,0,-5,0,3,7,5,-4,0,-1,-5];
  const shift=semitones=>2**(semitones/12);
  function lobby(t,bar,s,step){
    const select=mode==='select', n=mist[(bar+(select?7:0))%mist.length];
    const f=55*shift(n), phrase=bar%4;
    if(!s){
      sample('bow',t,.276,shift(n-5),step*22,0,.65);
      tone(bed,t,'sine',55,54.8,step*20,.24,.34,.68);
      tone(bed,t+.07,pad,2*f,1.982*f,step*18,.108,.54,.42,.18,['lowpass',720,290,.5]);
      tone(bed,t+.164,'sine',f*3.018,f*2.998,step*17,.092,.72,.44,-.38);
      if(!phrase){
        sample('iron',t,.211,.49,4.6,-.38,.023);
        sample('iron',t+step*3,.087,.494,3.8,.51,.22)
      }
    }
    if(s===9){
      sample('bow',t,.091,shift(n+(phrase===2?3:7)),step*12,0,.53);
      hiss(bed,t,.96,.157,267,1890,.51,.38,phrase%2?-.62:.62)
    }
    if((s===13&&phrase===1)||(s===6&&phrase===3)){
      const k=shift(n)/1.34;
      sample('iron',t,.132,k,2.4,.51,.018);
      sample('iron',t+step*3,.058,k*.988,2.5,-.7,.12)
    }
    if(select){
      if([0,3,6,10,12].includes(s)){
        const downbeat=s===0||s===10;
        sample('tom',t,downbeat?.36:.19,downbeat?.65:.9,.45,downbeat?-.16:.18);
        if(downbeat)sample('kick',t,.31,.89);
        if(s===6||s===12)sample('dead',t+.013,.23,shift(n-3),.15)
      }
      if(!(s%2))sample('hat',t,.054,.78,.10,.46);
      if(phrase===3&&s===14)sample('plate',t,.116,.64,.59,-.34,.17)
    }else if(s===0||s===11&&phrase%2){
      sample('tom',t,.235,.52,.9,-.15);
      sample('tom',t+.131,.081,.66,.72,.38);
      hiss(bed,t+.01,.87,.159,760,167,.62,.13,-.29)
    }
  }

  // "Печи" and "Сердце бездны": one character per sixteenth.
  // x = palm mute, z = dead rake, . = sustain, 0…A = power chord offset.
  const patterns=[
    '0..x x.x. 1..x x.3.', 'x.xx 0..z x.x. 6.5.',
    '0..x x.x. 1..x 3.x.', 'x.zx 0... 6.5. 3.1.',
    'x.x. xx3. x.x. 5.6.', 'x.x. xx3. 1... 1.zx',
    'x.x. xx3. x.x. 6.5.', '3... 6.5. 1... z.z.',
    '0... ...x 8... .x.x', '5... .x.x 6.5. 3...',
    '0... ...x A... ..xx', '8... 6... 5... .z1.',
    'x..x ..x. x..x ..x.', 'x..x ..x. 1... .z.x',
    'x..x ..x. x..x ..xx','6... 5... 1.z. ....'
  ].map(p=>p.replaceAll(' ',''));
  const abyss=[
    '0... ..1. ..0. .x..','...x ..x. 6... 5.1.',
    '0... ..1. ..0. .x.x','z.x. x... 3.1. .1..',
    '0..z .x.. x..z .x..','6..z .x.. 1... 1.x.',
    '0..z .x.. x..z .x..','5... ..6. ..5. 1...',
    'x.xx ..x. 1.xx ..x.','5.xx ..x. 6... .z..',
    'x.xx ..x. 1.xx ..x.','8... 6... 5.3. 1...',
    '0... ..0. ..0. ..x.', '1... ..1. ..1. ..x.',
    '3... ..3. ..3. ..x.', '6... 5... 1... ....'
  ].map(p=>p.replaceAll(' ',''));
  const form=[0,1,2,3,0,1,4,7,8,9,10,11,4,5,6,7,12,13,14,15,12,13,14,3,8,9,10,11,0,5,2,7];
  function band(t,bar,s,step){
    const boss=mode==='boss',part=form[bar%form.length];
    const riff=(boss?abyss:patterns)[part];
    const root=boss?-2:1, high=heat>.56, critical=heat>.78;
    const breakbeat=part>=12, half=boss?part<8||breakbeat:breakbeat;
    const fill=bar%4===3, turn=bar%8===7;
    const ch=riff[s],muted=ch==='x',rake=ch==='z';
    const dt=(s%2)*.003;
    const hard=ch!=='.'&&!muted&&!rake;
    if(ch!=='.'){
      const semitone=hard?parseInt(ch,16):0;
      const speed=shift(root+semitone);
      let count=1;
      while(s+count<16&&riff[s+count]==='.')count++;
      const length=step*(count-.044),gliss=(s>=12&&fill&&hard&&count>=3)?.79:1;
      const level=(hard?.48:muted?.435:.233)+heat*.04;
      sample(hard?'open':muted?'palm':'dead',t+dt,level,
        speed*(s%3===0?1.002:.998),length,0,.0007,gliss);
      if(!rake){
        sample('sub',t+.003,hard?.48:.418,speed,muted?Math.min(length,.18):length,0,.001,gliss);
        if(hard&&count>=5){
          sample('bow',t+.015,.151,shift(root+semitone+4),step*(count+5),0,.22)
        }
      }
      if(hard&&(s===0&&bar%2===0||s===8&&part===3)){
        sample('plate',t,.249,boss?.83:1.04,1.5,bar%4?-.36:.34)
      }
    }
    // A half-time downbeat opens into double-kick as either fighter weakens.
    const back=half?s===8:s===4||s===12;
    const pedal=critical&&s%2===1&&s!==15||high&&s===14;
    if(!s||(!back&&(hard||muted||pedal)&&(!half||ch!=='.'||s>8))){
      sample('kick',t+dt*.37,s%4===0?.85:ch!=='.'?.713:.54,
        (boss?.924:1.028)*(s%2?.978:1.015))
    }
    if(back||fill&&s===15||high&&s===7&&bar%2===0){
      sample('snare',t+.006,back?.658:turn?.47:.291,boss?.902:1.014,.5,-.08);
      if(back&&!high)sample('snare',t+.039,.117,.79,.41,.42,.012)
    }
    if(!(s%(half&&!high?4:2))||critical&&fill&&s>11){
      const open=s===14||s===6&&bar%2===1;
      sample(open?'plate':'hat',t+.008,(s%4===0?.099:.151)+heat*.022,
        open?1.536:s%4?.94:1.085,open?.26:.12,s%4?.3:-.12)
    }
    if(fill&&(turn?s>=12:s>=13&&s%2===1)){
      sample('tom',t+.007,.49,(16-s)*.16+.554,.38,(s-13.5)*.32)
    }
    if(!s&&boss&&bar%2===0){
      sample('iron',t,.326,.391,4.3,.19);
      sample('bow',t,.258,shift(-5+(part===14?3:0)),step*21,0,.49);
      tone(bed,t+.08,pad,110,109,step*24,.21,.49,.64,-.21,['lowpass',480,340,.71])
    }
    if(critical&&(s===3||s===11)){
      sample('iron',t,.12,boss?.68:1.16,.47,s===3?.6:-.6)
    }
    if(turn&&s===8)sample('plate',t,.215,.87,step*8,-.25,step*2.55)
  }
  function cadence(t){
    sample('iron',t,.52,.374,2.44,-.19);
    sample('open',t,.53,.73,1.75,0,.001,.54);
    sample('tom',t,.67,.61);
    sample('kick',t,.93,.87);
    sample('plate',t+.02,.251,.57,1.19,.39);
    tone(bed,t,'sine',83,31,1.16,.61,.006,.24)
  }
  const bpm={menu:72,select:103,fight:146,boss:117,finish:80};
  const battle=()=>battleName(mode);
  const unit=n=>Number.isFinite(n)?Math.max(0,Math.min(1,n)):0;
  let amount=.65,heat=0,lastTrack='',spoken=null;
  function schedule() {
    if(!active()||!amount||mode==='silence'||mode==='finish'||ctx.state!=='running')return;
    const step=15/bpm[mode],now=ctx.currentTime;
    if(next<now)next=now+.018;
    while(next<now+.22){
      const s=tick%16,bar=Math.floor(tick/16);
      if(battle())band(next,bar,s,step);else lobby(next,bar,s,step);
      next+=step;tick++
    }
  }
  function disarm() {
    if(timer!==null)clearInterval(timer);
    timer=null
  }
  function mix(){
    if(!bed)return;
    const level=amount*(mode==='menu'?.665:mode==='select'?.552:.458);
    bed.gain.setTargetAtTime(level,ctx.currentTime,.028)
  }
  function arm(){
    if(!active()||timer!==null||!amount||mode==='silence'||ctx.state!=='running')return;
    mix();
    if(mode==='finish'){
      if(!tick){tick=1;cadence(ctx.currentTime+.02)}
      return
    }
    // Let the first tap propagate before building the selected cue. This also
    // avoids building the menu bank just to throw it away on the Play tap.
    next=ctx.currentTime+.132;
    timer=setInterval(schedule,47)
  }
  function music(name){
    const m=Object.hasOwn(bpm,name)?name:'silence';
    if(m==='silence'||m==='menu'||m==='select')stopSpeech();
    if(mode===m)return;
    disarm();cut(bed,m==='silence'?.052:.14);
    if(mode!=='silence')lastTrack=mode;
    // The turn after a freeze-frame returns on the next beat of the same riff.
    tick=mode==='silence'&&m===lastTrack&&battleName(m)?4*Math.ceil(tick/4):0;
    mode=m;arm()
  }
  function battleName(name){return name==='fight'||name==='boss'}
  function volume(value){
    const old=amount;amount=unit(value);
    if(amount===old)return;
    mix();
    if(!amount){disarm();cut(bed,.035)}
    else if(!old)arm()
  }
  function tension(value){heat=unit(value)}

  // Keep the music's tempo while making room for the first 40–100 ms of a hit.
  function accent(t,level,duration) {
    if (!battle()) return;
    const g=duck.gain;
    g.cancelScheduledValues(t);
    g.setTargetAtTime(level,t,.003);
    g.setTargetAtTime(1,t+duration,.052);
  }
  function stopFilm() {
    cut(cinema,.012);
    for (const key of ['xray','crack','splinter']) recent.delete(key);
  }
  function play(name, detail) {
    if (!active() || live.size>110) return;
    const t=ctx.currentTime+.004;
    if (t-(recent.get(name)??-1) < (name==='warn' ? .26 : .055)) return;
    recent.set(name,t);
    const bus = name==='xray'||name==='crack'||name==='splinter' ? cinema : fx;
    const ping = (delay,f,d,v,wave='sine',ratio=1,attack=.002,hold=.06,pan=0) =>
      tone(bus,t+delay,wave,f,f*ratio,d,v,attack,hold,pan);
    const air = (delay,d,v,from,to,q=.68,a=.002,pan=0) => hiss(bus,t+delay,d,v,from,to,q,a,pan);
    const chime = (delay,f,vol,d) => {
      [1,2.01,2.83,4.17,5.43].forEach((m,i) =>
        ping(delay,f*m,d/(1+i*.36),vol*[1,.41,.27,.11,.08][i]));
    };
    const crush = (delay,power) => {
      ping(delay,194,.19,.61*power,'sine',.26);
      ping(delay,302,.073,.29*power,'triangle',.36);
      air(delay,.061,.67*power,4650,720);
      air(delay+.014,.119,.45*power,980,240);
    };
    const grunt = (delay,len,base) => {
      for (const [formant,v] of [[660,.33],[1190,.24],[2450,.12]]) {
        tone(fx,t+delay,'sawtooth',base,base*.57,len,v,.014,.27,0,
          ['bandpass',formant,formant*.67,3.8]);
      }
      air(delay+.006,len,.19,1660,630,1.2,.018);
    };
    // The lower tone carries the mass, the short pitched knock survives phone speakers.
    const thud = (freq,len,power) => {
      const f=freq*rand(.94,1.06);
      ping(.003,f,len,.47*power,'sine',.315,.001,.085);
      ping(0,2.24*f,.44*len,.235*power,'triangle',.47,.001,.05);
      air(.007,len*.68,.40*power,6.1*f,1.4*f,.63,.002);
    };
    const wet = (delay,scale,count=6) => {
      air(delay,.154,.37*scale,3200,470,1.35);
      for (let i=0;i<count;i++) {
        const a=delay+i*rand(.021,.036);
        ping(a,rand(240,680),.051,scale*rand(.044,.094),'triangle',rand(1.15,1.85));
        air(a,.045,.16*scale,rand(720,2550),470,2);
      }
    };
    const fanfare = (notes,gap,d,v) => notes.forEach((note,i) => {
      const a=hz(note), len=i===notes.length-1 ? d*1.9 : d;
      ping(gap*i,a,len,v,lead,1,.012,.2);
      ping(gap*i,a*.502,len,v*.81,pad,1,.01,.28);
      ping(gap*i+.113,a,len*.9,v*.36);
    });
    switch (name) {
      case 'throw':
        accent(t,.42,.134);
        air(0,.224,.36,440,1870,.83,.03,-.31);
        ping(.046,126,.23,.39,bass,.39,.002,.22,.09);
        crush(.165,.99);air(.197,.34,.26,1030,210,1.13,.052,.25);
        break;
      case 'clash':
        accent(t,.31,.095);
        air(0,.075,.677,6730,1760,.68);
        ping(0,193,.117,.423,'triangle',.49);
        [441,832,1512,2467].forEach((a,i)=>ping(i*.009,a,.52-i*.046,.16/(1+i*.36),
          'sine',1-.02*i,.001,.04,i%2?-.4:.4));
        break;
      case 'rage':
        accent(t,.47,.23);
        grunt(.027,.421,94);
        ping(.006,67,.63,.36,bass,1.66,.08,.56);
        ping(.03,69,.81,.25,pad,1.69,.13,.69,.32);
        air(.04,.69,.27,290,2010,.67,.156,-.33);break;
      case 'technique':
        accent(t,.54,.128);
        air(.007,.29,.385,585,5180,1.6,.083,.15);
        ping(.015,174,.302,.195,lead,1.86,.008,.24,-.18);
        ping(.064,94,.32,.282,'sine',.59);
        chime(.093,384,.143,.43);break;
      case 'charge':
        // Charge shimmer has an upward contour unlike the impact cue.
        [1,1.5,2].forEach((m,i)=>{
          ping(.042*i,156*m,.42-i*.044,.132,lead,2.52,.045,.36);
          ping(.232+.034*i,392*m,.44,.109,'sine',1.001,.005,.12);
        });
        air(0,.41,.26,430,3440,.79,.112); break;
      case 'xray':
        // The shutter follows the hit. Leave a breath before the .38 fracture frame.
        air(.035,.073,.38,7400,2100,1.4,.001);
        ping(.062,1690,.057,.12,'triangle',.37,.001);
        for (const q of [.072,.211,.535,.675]) {
          const pulse=q===.072||q===.535?1:.63;
          ping(q,112,.173,.43*pulse,'sine',.48,.008,.22);
          ping(q,231,.12,.17*pulse,'triangle',.46,.008,.16);
          air(q,.116,.14*pulse,317,86,1.18,.005);
        }
        ping(.094,238,.725,.087,pad,3.54,.18,.84,-.16);
        ping(.124,242,.688,.073,'sine',3.56,.18,.82,.16);
        air(.226,.59,.28,295,4300,1.24,.15); break;
      case 'crack':
      case 'splinter': {
        // Both breaks follow the animation clock. Never queue the second on a timer.
        const second=name==='splinter', k=second?.58:1;
        const pitch=[1,1.34,1.15,.88,1,.76,1.12,1.38,.96,1.1,1.24,.9][detail]||1;
        const f=pitch*(second?1.32:1);
        if (!second) {
          ping(.012,144,.57,.39,bass,.31,.004,.15);
          air(.064,.41,.26,2100,240,.68,.007);
        } else {
          ping(.04,117,.61,.27,'sine',.39,.012,.19);
          ping(.008,1160*pitch,.68,.062,'sine',.79,.019,.14);
        }
        ping(.003,295*f,.167,.3*k,'triangle',.39);
        (second?[0,.019,.055,.13,.208]:[0,.011,.036,.087]).forEach((dt,i)=>{
          const a=k/(1+i*.39),pan=(i%2?.31:-.29)*(second?-1:1);
          air(dt,.045+i*.009,.7*a,rand(4200,6150)*f,rand(740,1200)*f,.68,.001,pan);
          ping(dt,rand(770,1070)*f,.038,.236*a,'triangle',.28,.001,.04,-pan);
        });
        break;
      }
      case 'select':
        ping(0,784,.067,.16,'triangle',1.22); air(0,.034,.14,3900,1500); break;
      case 'confirm':
        fanfare([66,73,78],.064,.14,.17); break;
      case 'pause':
        ping(0,659,.095,.15,'triangle'); ping(.07,440,.17,.155,'triangle'); break;
      case 'ready':
        chime(0,554,.17,.23); chime(.08,831,.135,.44); break;
      case 'warn':
        ping(0,466,.135,.185,lead,.82,.005,.35); air(0,.072,.16,2200,620); break;
      case 'round':
        ping(0,118,.57,.45,'triangle',.52); chime(0,277,.18,.77);
        air(0,.45,.28,270,2400,.8,.093); break;
      case 'bell':
        air(0,.042,.38,7510,1850); chime(0,742,.29,1.12); chime(.078,747,.13,.87); break;
      case 'jump':
        air(0,.19,.34,460,2100,1.26,.033); ping(0,119,.14,.14,'triangle',2,.016); break;
      case 'windup':
        // Rising energy before a special, including misses and blocks.
        ping(0,73,.331,.24,bass,2.4,.039,.48);
        ping(.062,235,.264,.14,lead,2.6,.062,.61);
        air(.044,.276,.29,440,3400,1.12,.063); break;
      case 'whoosh':
        // Swing starts at .24 of the move, contact at .423. Peak just before contact.
        if (detail==='lowkick') {
          air(0,.195,.44,1680,360,1.41,.039);
          air(.042,.097,.23,3850,980,.83,.016);
        } else if (detail==='uppercut') {
          air(0,.183,.49,340,3550,1.26,.041);
          ping(.012,106,.132,.095,'triangle',2.93,.03,.44);
        } else {
          const d=detail==='special'?.237:detail==='kick'?.19:.115;
          air(0,d,.426,rand(570,810),2850,1.3,d*.23);
          air(d*.29,d*.59,.28,1650,285,.78,d*.15);
        }
        break;
      case 'punch':
        accent(t,.66,.041);
        thud(207,.154,.93);
        air(0,.047,.59,rand(4100,5700),840,.53,.001);
        ping(.011,671,.034,.131,'triangle',.39,.001); break;
      case 'kick':
        accent(t,.51,.076);
        thud(171,.245,1.04);
        air(0,.072,.59,3600,520,.49,.001);
        ping(.033,217,.181,.164,pad,.42,.004);
        air(.041,.125,.25,1510,345,.8,.009); break;
      case 'uppercut':
        accent(t,.45,.089);
        thud(195,.226,1.03);
        air(0,.055,.56,5100,1470,.66,.001);
        ping(.019,996,.056,.235,'triangle',.31,.001);
        air(.025,.17,.3,580,3580,1.64,.018);
        ping(.045,305,.182,.093,pad,1.86,.014,.14); break;
      case 'lowkick':
        accent(t,.62,.055);
        thud(179,.171,.98);
        air(0,.067,.5,2820,640,.67,.001);
        ping(.024,472,.049,.203,'triangle',.47,.001);
        air(.045,.191,.287,1930,360,1.26,.017); break;
      case 'guard':
        accent(t,.74,.044);
        ping(0,194,.119,.331,'triangle',.54);
        air(0,.09,.43,4160,1100,.95,.001);
        ping(.003,395,.189,.132,pad,.91);
        ping(.007,1006,.13,.073,'sine',.95); break;
      case 'parry':
        accent(t,.31,.102);
        ping(0,269,.129,.312,'triangle',.51);
        air(0,.067,.444,7590,2230,.66,.001);
        chime(.006,739.99,.179,.416);
        ping(.054,1108.73,.46,.165,'sine',1.004);
        ping(.056,2221,.31,.069,'sine',.995);
        air(.035,.18,.18,1120,5710,1.59,.04); break;
      case 'blood':
        wet(.027,.62,3); break;
      case 'special':
        accent(t,.34,.098);
        thud(189,.267,1.04);
        air(0,.101,.636,5840,590,.52,.001);
        ping(.014,686,.143,.208,lead,.18);
        ping(.043,114,.299,.275,bass,.38,.004);
        air(.071,.174,.26,2760,392,.88,.008,-.36);
        air(.113,.195,.18,2370,285,.89,.009,.36); break;
      case 'finish':
        crush(0,1.11); air(0,.73,.32,3800,240);
        ping(0,122,.94,.52,bass,.29); grunt(.034,.49,156);
        wet(.059,1.02); crush(.232,.68); chime(.24,168,.17,1.4); break;
      case 'ko':
        ping(0,161,.68,.49,bass,.27); air(0,.44,.49,2300,260);
        chime(.035,185,.21,1.06); chime(.16,138.6,.18,.91); break;
      case 'win':
        fanfare([54,61,66,69,73,78],.10,.33,.222); chime(.53,554,.13,1.31); break;
      case 'loss':
        fanfare([57,54,49,42],.183,.47,.228); air(.36,.78,.26,1240,270); break;
    }
  }

  // Fundamental, three moving formants, roughness, breath and vibrato rate.
  // Non-verbal performances synthesized locally from glottal pulses and air.
  const masks = [
    [ 85, 503,1050,2090,.052,.21, 21], // Вархейн, железная маска
    [ 66, 411, 941,1930,.089,.29, 15], // Некзар
    [126, 692,1500,3180,.004,.08, 29], // Кайрекс
    [102, 797,1140,2190,.065,.37, 26], // Моргат
    [147, 465,2070,3280,.017,.52,  8], // Севрис
    [ 72, 709,1350,2410,.107,.46, 34], // Азракор
    [111, 378,1295,2880,.031,.18, 12], // Велькрис
    [154, 371,1635,3465,.018,.60,  5], // Найвэн
    [ 91, 652,1060,1790,.136,.37, 19], // Гравок
    [ 61, 442, 827,2370,.041,.19, 17], // Драгмор
    [241, 837,1835,3050,.027,.12,  7], // Иштара
    [ 52, 309, 697,1470,.084,.29, 11]  // Зарвех
  ];
  const calls = {
    select:[.35,1.06,1.29,.70,.72,.10],
    intro:[.75,.72,1.31,.58,.91,.35],
    hurt:[.241,1.66,1.42,.84,.83,.079],
    win:[.98,.93,1.66,.71,.99,.42],
    special:[.482,.85,1.77,1.03,1,.49]
  };
  function character(id,kind='select',inFilm=false) {
    if (!active() || live.size>99 || !Number.isInteger(id) || !masks[id] || !Object.prototype.hasOwnProperty.call(calls,kind)) return;
    const t=ctx.currentTime+.006, bus=inFilm?cinema:fx;
    const gate='v'+id+kind;
    if(t-(recent.get(gate)??-1)<(kind==='hurt'?.105:.185))return;
    recent.set(gate,t);
    const [base,a,b,c,rough,air,rate]=masks[id];
    const [length,first,peak,last,level,crest]=calls[kind];
    const d=length*rand(.96,1.04), f=base*rand(.944,1.061);
    const pol=id%2===0?-1:1, long=kind==='intro'||kind==='win';
    const pitch=(q)=> {
      const curve=q<crest?first+(peak-first)*Math.sin(1.5708*q/crest):
        peak+(last-peak)*Math.pow((q-crest)/(1-crest),.71);
      return curve*f*(1+rough*Math.sin(q*rate*d*6.283)+.012*Math.sin(q*19));
    };
    const steps=Math.ceil(d*rate*3.1)+5;
    const hzCurve=Array.from({length:steps},(_,i)=>pitch(i/(steps-1)));
    const soft=id===7||id===4;
    [a,b,c].forEach((frequency,i)=>{
      const o=ctx.createOscillator();
      o.type=(id===2||id===10)?'square':'sawtooth';
      const ratio=i===1?1.007:i===2?.99:1;
      o.frequency.setValueAtTime(hzCurve[0]*ratio,t);
      for(let j=1;j<steps;j++)o.frequency.linearRampToValueAtTime(hzCurve[j]*ratio,t+d*j/(steps-1));
      const q=id===2?7.4:soft?5.4:3.1+i*.82;
      const end=frequency*(kind==='special'?1.29:kind==='win'?1.06:.71);
      voice(bus,o,t,d,[.57,.38,.28][i]*level*(soft?.67:1),d*.055,.23+crest*.48,
        ['bandpass',frequency,end,q],i*.051*pol);
    });
    hiss(bus,t,d*.95,air*level,c,a*1.27,1.23,.013,pol*.08);
    tone(bus,t,'triangle',f*first,f*last,d,.125*level,.019,.23);
    const shade=(dt,frequency,ratio,vol,len,wave='sine',pan=0)=>
      tone(bus,t+dt,wave,frequency,frequency*ratio,d*len,level*vol,.006,.28,pan);
    switch(id){
      case 0:
        shade(.027,349,.91,.103,1.04);shade(.051,685,.91,.054,.78);break;
      case 1:
        shade(.025,f*1.48,.57,.181,1.2,bass,-.32);shade(.098,f*2.08,.7,.123,1.07,pad,.32);break;
      case 2:
        for(let i=0;i<4;i++)shade(i*d*.164,i%2?862:579,1.09,.085,.139,'square',i%2?.31:-.31);break;
      case 3:
        hiss(bus,t+.042,.141,.32,657,234,.54);shade(d*.41,149,.44,.151,.64,bass);break;
      case 4:
        shade(0,1710,.63,.055,.83);hiss(bus,t+d*.28,d*.81,.38,2681,671,1.85,.022,.28);break;
      case 5:
        for(let i=0;i<4;i++)hiss(bus,t+i*d*.176,.124,.215,rand(1020,4710),361,.69,.005,rand(-.4,.4));
        break;
      case 6:
        [918,1375,1839].forEach((a,i)=>shade(i*.037,a,.984,.067/(i+1),1.2,'sine',i?.36:-.36));break;
      case 7:
        shade(.083,261,1.26,.072,1.23,pad,-.41);shade(.157,269,1.19,.067,1.3,pad,.41);break;
      case 8:
        shade(.017,f*1.66,.46,.213,1.17,bass);
        if(long)shade(.12,248,1.69,.097,.87,pad);break;
      case 9:
        shade(.017,122,.64,.162,1.16,bass);shade(.03,483,.924,.074,1.08);break;
      case 10:
        [1,1.188,1.587].forEach((a,i)=>shade(i*d*.125,521*a,1.021,.067,.65,lead,i?.21:-.21));break;
      case 11:
        shade(.016,58,.65,.263,1.25,bass);
        shade(.061,108,.61,.189,1.17,pad,-.38);shade(.139,113,.61,.177,1.14,pad,.38);break;
    }
  }

  // Use only Russian voices marked as resident on the device. When speech is
  // missing or blocked by iOS, the same caption is backed by a fighter growl.
  function stopSpeech(){
    if(!spoken)return;
    const u=spoken;spoken=null;
    u.onend=u.onerror=null;
    try{globalThis.speechSynthesis?.cancel()}catch{}
  }
  function say(id,line){
    if(!active()||!line)return false;
    const fallback=()=>id===-1?play('round'):character(id,'intro');
    stopSpeech();
    try{
      const engine=globalThis.speechSynthesis;
      const voices=engine?.getVoices().filter(v=>v.localService&&/^ru\b/i.test(v.lang))||[];
      if(!voices.length||engine.speaking||engine.pending){fallback();return false}
      const u=new SpeechSynthesisUtterance(String(line));
      u.voice=voices[(id+1)%voices.length];u.lang=u.voice.lang;
      u.pitch=id<0?.65:Math.min(1.22,.42+(masks[id]?.[0]||94)/280);
      u.rate=Math.min(1.48,1.02+Math.max(0,u.text.length-15)*.024);
      u.volume=.84;
      u.onend=()=>{if(spoken===u)spoken=null};
      u.onerror=()=>{if(spoken===u){spoken=null;if(active())fallback()}};
      spoken=u;engine.speak(u);return true
    }catch{spoken=null;fallback();return false}
  }

  function sync(force=false) {
    if (!started) return;
    try {
      if (enabled && !paused) {
        if (!ctx || ctx.state==='closed') init();
        if (!ctx) return;
        if (force || ctx.state!=='running') ctx.resume().then(arm).catch(()=>{});
        arm();
      } else if (ctx) {
        stopSpeech();disarm(); cut(null,.001); recent.clear();
        ctx.suspend().catch(()=>{});
      }
    } catch (_) { disarm(); }
  }
  globalThis.sound = {
    start() { started=true; sync(); },
    setEnabled(on) { if (enabled!==!!on) { enabled=!!on; sync(true); } },
    suspend(on) { if (paused!==!!on) { paused=!!on; sync(true); } },
    music, volume, tension, play, stopFilm, say, voice:character
  };
})();
