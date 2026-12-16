/* BLOOD RIVALS · Web Audio score and effects. No downloads or autoplay. */
(() => {
  'use strict';
  let ctx, bed, fx, noise, bass, pad, lead;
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
    // Saturation on the sum catches stacked impacts and the loudest transients.
    const soft = ctx.createWaveShaper();
    soft.curve = Float32Array.from({length:2049}, (_,i) => .93 * Math.tanh(1.48*(i/1024-1)));
    soft.connect(ctx.destination);
    bed = ctx.createGain(); bed.gain.value = 0; bed.connect(soft);
    fx = ctx.createGain(); fx.gain.value = .87; fx.connect(soft);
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

  // Sixteen bars in F# minor. The menu plays a half-time arrangement.
  const chords = {
    42:[54,57,61,68], 38:[50,57,61,66],
    40:[52,59,64,68], 43:[55,59,62,69], 37:[49,56,59,65]
  };
  const roots = [42,42,38,40,42,43,38,40,38,40,42,42,38,40,43,37];
  const lines = [
    {2:73,5:69,8:66,14:68}, {0:69,6:68,10:66},
    {2:73,5:69,8:66,14:64}, {0:68,6:71,10:68},
    {2:73,5:69,8:66,14:73}, {0:74,6:71,10:67},
    {2:69,5:68,8:66,14:64}, {0:68,6:64,12:61},
    {0:66,8:69}, {0:68,8:71}, {0:73,12:69}, {4:68,10:66},
    {2:69,5:73,8:78,14:76}, {0:71,6:68,10:64},
    {2:67,5:71,8:74,14:73}, {0:68,6:65,10:61}
  ];
  function beat(t,index,step) {
    const fight = mode === 'fight';
    const bar = (index >> 4) % 16, s = index % 16;
    const root = roots[bar], f = hz(root);
    const fill = bar%4===3, turn = bar%8===7;
    // The slight delay on alternating sixteenths leaves space for the kick.
    t += (s % 2)*.009;
    if (!s) {
      chords[root].forEach((note,i) => {
        const a = hz(note);
        tone(bed,t,pad,a,a*(i%2 ? .996 : 1.004),step*18,.092,.13,.64,i%2 ? .46 : -.46);
      });
      if (!fight) tone(bed,t,'sine',f,f,step*17,.22,.07,.45);
      if (bar%4===0) hiss(bed,t,.85,.115,6800,2500,.52,.025,.42);
    }
    if (s===0 || s===8 || (fight && (s===6 || (s===11 && bar%2===0) || (fill && s===14)))) {
      tone(bed,t,'sine',141,44,.238,.58);
      tone(bed,t,'triangle',290,78,.05,.19);
      hiss(bed,t,.03,.14,3000,600);
    }
    if ((fight && (s===4 || s===12 || (turn&&s===15))) || (!fight && s===8)) {
      const strength = fight ? (s===15 ? .5 : 1) : .43;
      tone(bed,t,'triangle',221,136,.158,.24*strength);
      hiss(bed,t,.16,.39*strength,3400,1300,.47);
      hiss(bed,t+.013,.22,.24*strength,5500,1800,.5,.002,.23);
      hiss(bed,t+.052,.29,.12*strength,2600,1600,.6,.015,-.36);
    }
    if (s%4===2 || (fight && (s%2===0 || (fill && s>11)))) {
      const open = s===14 || (s===6 && bar%2);
      hiss(bed,t,open ? .17 : .052,(s%4===2 ? .136 : .064)*(fight?1:.52),8500,6000,1,.001,s%4===2 ? -.25 : .28);
    }
    if (fight && [1,3,5,6,7,9,11,13,14,15].includes(s)) {
      const high = s===3 || s===11 || (fill && s===14);
      const note = high ? f*2 : (turn&&s===15 ? hz(41) : f);
      tone(bed,t,bass,note*1.012,note,step*(s===1||s===9?1.87:1.14),
        high ? .21 : .35,.004,.28,0,['lowpass',high?1800:1150,210,1.35]);
    }
    const note = lines[bar][s];
    if (note && (fight || !(s%2))) {
      const a = hz(note-(fight?0:12));
      const d = step * (s===0||s===8 ? 7 : 3.2);
      tone(bed,t,lead,a*.993,a,d,.139,.014,.32,-.12,['lowpass',3250,1100,.8]);
      tone(bed,t+.014,'triangle',a*1.006,a*1.004,d,.084,.016,.3,.22);
      tone(bed,t+step*3,pad,a,a,d*.92,.058,.02,.16,.52);
      tone(bed,t+step*6,'sine',a,a,d*.92,.038,.02,.16,-.6);
    }
  }
  function schedule() {
    if (!active() || mode==='silence' || ctx.state!=='running') return;
    const now = ctx.currentTime, step = 15/(mode==='fight'?122:93);
    if (next<now) next = now+.018;
    while (next<now+.15) { beat(next,tick++,step); next += step; }
  }
  function disarm() {
    if (timer !== null) clearInterval(timer);
    timer = null;
  }
  function arm() {
    if (!active() || timer!==null || mode==='silence' || ctx.state!=='running') return;
    bed.gain.setTargetAtTime(mode==='fight' ? .26 : .215,ctx.currentTime,.028);
    next = ctx.currentTime+.035;
    schedule(); timer = setInterval(schedule,55);
  }
  function music(name) {
    const m = name==='menu' || name==='fight' ? name : 'silence';
    if (mode===m) return;
    disarm(); cut(bed,.10); mode=m; tick=0; arm();
  }

  function play(name) {
    if (!active() || live.size>110) return;
    const t=ctx.currentTime+.004;
    if (t-(recent.get(name)??-1) < (name==='warn' ? .26 : .055)) return;
    recent.set(name,t);
    const ping = (delay,f,d,v,wave='sine',ratio=1,attack=.002,hold=.06) =>
      tone(fx,t+delay,wave,f,f*ratio,d,v,attack,hold);
    const air = (delay,d,v,from,to,q=.68,a=.002) => hiss(fx,t+delay,d,v,from,to,q,a);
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
    const wet = (delay,scale) => {
      air(delay,.154,.37*scale,3200,470,1.35);
      for (let i=0;i<6;i++) {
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
      case 'charge':
        // Charge shimmer has an upward contour unlike the impact cue.
        [1,1.5,2].forEach((m,i)=>{
          ping(.042*i,156*m,.42-i*.044,.132,lead,2.52,.045,.36);
          ping(.232+.034*i,392*m,.44,.109,'sine',1.001,.005,.12);
        });
        air(0,.41,.26,430,3440,.79,.112); break;
      case 'xray':
        // 0.87 seconds from the shutter to the separate fracture event.
        ping(0,227,.305,.44,bass,.231,.006,.12);
        air(0,.31,.43,7100,470,1.02);
        for (const q of [0,.151,.407,.553]) {
          ping(q,109,.172,.31,'sine',.44,.008,.21);
          ping(q,204,.099,.098,'triangle',.49,.008,.17);
        }
        ping(.135,257,.745,.089,'sine',3.3,.19,.91);
        ping(.176,260,.697,.065,'sine',3.28,.19,.91);
        air(.181,.696,.32,210,4100,1.3,.198); break;
      case 'crack':
        // Short transients, then alternating brittle and resonant tails.
        ping(0,177,.79,.56,bass,.2,.002,.22);
        ping(.024,326,.42,.201,'triangle',.25);
        [0,.012,.035,.077,.124,.197].forEach((dt,i)=>{
          const a=1/(1+i*.36);
          hiss(fx,t+dt,.056+i*.011,.92*a,rand(4100,6800),rand(710,1380),.67,.001,i%2?.28:-.24);
          ping(dt,rand(670,1270),.046,.28*a,'triangle',.28,.001,.04);
        });
        air(.09,.55,.31,2800,225,.82,.009);
        ping(.07,1530,.87,.054,'sine',.892,.018,.12);
        ping(.111,1537,.78,.045,'sine',.889,.02,.1); break;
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
      case 'whoosh':
        air(0,.207,.54,rand(620,880),3100,1.4,.046);
        air(.038,.15,.25,1550,270,.79,.023); break;
      case 'punch':
        crush(0,.93); grunt(.024,.185,rand(126,182)); break;
      case 'kick':
        crush(0,1.02); ping(.016,112,.315,.43,'sine',.34);
        air(.029,.21,.32,2100,440); grunt(.046,.27,rand(106,145)); break;
      case 'guard':
        chime(0,448,.20,.33); ping(0,218,.11,.38,'triangle',.51);
        air(0,.11,.5,6800,1440,1.5); break;
      case 'blood':
        wet(0,.83); break;
      case 'special':
        air(0,.41,.58,5200,345,.47,.02);
        ping(0,169,.48,.37,bass,.231); ping(0,760,.225,.21,lead,.15);
        for (let i=0;i<5;i++) air(.04*i,.059,.42,5200-i*720,780,1.66);
        crush(.084,.72); grunt(.09,.32,151); break;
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
  function character(id,kind='select') {
    if (!active() || live.size>99 || !Number.isInteger(id) || !masks[id] || !Object.prototype.hasOwnProperty.call(calls,kind)) return;
    const t=ctx.currentTime+.006;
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
      voice(fx,o,t,d,[.57,.38,.28][i]*level*(soft?.67:1),d*.055,.23+crest*.48,
        ['bandpass',frequency,end,q],i*.051*pol);
    });
    hiss(fx,t,d*.95,air*level,c,a*1.27,1.23,.013,pol*.08);
    tone(fx,t,'triangle',f*first,f*last,d,.125*level,.019,.23);
    const shade=(dt,frequency,ratio,vol,len,wave='sine',pan=0)=>
      tone(fx,t+dt,wave,frequency,frequency*ratio,d*len,level*vol,.006,.28,pan);
    switch(id){
      case 0:
        shade(.027,349,.91,.103,1.04);shade(.051,685,.91,.054,.78);break;
      case 1:
        shade(.025,f*1.48,.57,.181,1.2,bass,-.32);shade(.098,f*2.08,.7,.123,1.07,pad,.32);break;
      case 2:
        for(let i=0;i<4;i++)shade(i*d*.164,i%2?862:579,1.09,.085,.139,'square',i%2?.31:-.31);break;
      case 3:
        hiss(fx,t+.042,.141,.32,657,234,.54);shade(d*.41,149,.44,.151,.64,bass);break;
      case 4:
        shade(0,1710,.63,.055,.83);hiss(fx,t+d*.28,d*.81,.38,2681,671,1.85,.022,.28);break;
      case 5:
        for(let i=0;i<4;i++)hiss(fx,t+i*d*.176,.124,.215,rand(1020,4710),361,.69,.005,rand(-.4,.4));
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

  function sync(force=false) {
    if (!started) return;
    try {
      if (enabled && !paused) {
        if (!ctx || ctx.state==='closed') init();
        if (!ctx) return;
        if (force || ctx.state!=='running') ctx.resume().then(arm).catch(()=>{});
        arm();
      } else if (ctx) {
        disarm(); cut(null,.001); recent.clear();
        ctx.suspend().catch(()=>{});
      }
    } catch (_) { disarm(); }
  }
  globalThis.sound = {
    start() { started=true; sync(); },
    setEnabled(on) { if (enabled!==!!on) { enabled=!!on; sync(true); } },
    suspend(on) { if (paused!==!!on) { paused=!!on; sync(true); } },
    music, play, voice:character
  };
})();
