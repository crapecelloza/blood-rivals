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

  // Keep the music's tempo while making room for the first 40–100 ms of a hit.
  function accent(t,level,duration) {
    if (mode!=='fight') return;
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
        for (const q of [.106,.224,.492,.584]) {
          const pulse=q===.106||q===.492?1:.64;
          ping(q,131,.152,.35*pulse,'sine',.43,.006,.24);
          ping(q,268,.095,.135*pulse,'triangle',.43,.006,.14);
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
    music, play, stopFilm, voice:character
  };
})();
