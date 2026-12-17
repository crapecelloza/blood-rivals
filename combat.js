/* BLOOD RIVALS 0.2. The simulation owns combat time (120 ticks/s).
   A paused game, including a cinematic, advances no timers. */
(()=>{
'use strict';
const clamp=(v,l,h)=>Math.max(l,Math.min(h,v));
const moves={
  punch:   {time:.41,reach:101,advance:16, power:8, push:10,stun:.255,gain:18},
  kick:    {time:.71,reach:128,advance:19, power:14,push:29,stun:.34, gain:22},
  lowkick: {time:.58,reach:116,advance:13, power:10,push:18,stun:.31, gain:19},
  uppercut:{time:.66,reach:98, advance:16, power:13,push:16,stun:.35, gain:21},
  special: {time:.90,reach:125,advance:110,power:28,push:72,stun:.55, gain:0}
};
const levels=[
  {walk:74,wait:.92,tell:.70,guard:.10,scale:.72},
  {walk:97,wait:.62,tell:.41,guard:.32,scale:.93},
  {walk:119,wait:.35,tell:.19,guard:.49,scale:1.04}
];
const CAST=[
 ['Вархейн','Чёрное клеймо',119,1.12,1.04,'Третий удар в серии наносит ещё 6 урона.','press'],
 ['Некзар','Пасть ночи',132,.99,.94,'Подсечка крадёт 12 единиц заряда.','feint'],
 ['Кайрекс','Белая дуга',144,.93,.89,'Удар рукой даёт 8 ед. заряда сверху.','press'],
 ['Моргат','Расплата',107,1.15,1.09,'Апперкот вблизи наносит урон сквозь блок.','press'],
 ['Севрис','Чёрная месса',126,.97,.94,'Спецудар возвращает 10 здоровья.','guard'],
 ['Азракор','Выжженное небо',124,1.01,1.01,'Подсечка и спецудар вызывают горение.','reach'],
 ['Велькрис','Вечная зима',120,1.04,1.00,'Апперкот и спецудар замедляют врага.','guard'],
 ['Найвэн','За гранью',149,.94,.90,'Спецудар переносит к врагу с любой дистанции.','feint'],
 ['Гравок','Зов стаи',137,.97,.91,'При 35 здоровья и ниже урон растёт на 25%.','press'],
 ['Драгмор','Каменный гром',104,1.16,1.11,'Блок даёт ещё 12 единиц заряда.','guard'],
 ['Иштара','Алые нити',140,.96,.91,'Подсечка притягивает врага вплотную.','reach'],
 ['Зарвех','Солнце бездны',129,1.12,.97,'Спецудар полностью обнуляет заряд врага.','reach']
].map(([name,special,speed,damage,rate,perk,style],id)=>Object.freeze({id,name,special,speed,damage,rate,perk,style}));
Object.freeze(CAST);
const person=(id,slot)=>({
 ...CAST[id],slot,hp:100,energy:0,x:slot?420:220,sign:slot?-1:1,
 y:0,vy:0,knock:0,action:null,guard:false,crouch:false,walk:0,stride:0,hitKind:null,stun:0,stunMax:0,combo:0,
 chain:0,glint:0,warning:null,guardTime:0,rest:0,think:0,retreat:0,duck:0,
 lastKind:'',repeated:0,patternTime:0,priorHit:'',parry:0,parryRest:0,riposte:0,
 freeze:0,burn:0
});
class Duel{
  constructor(hero=0,level=0,emit=()=>{},random=Math.random,enemy=hero===0?1:0){
    this.hero=CAST[hero]?hero:0;
    this.enemy=CAST[enemy]?enemy:(this.hero===0?1:0);
    this.level=levels[level]?level:0;
    this.cpu=levels[this.level];this.emit=emit;this.rand=random;
    this.wins=[0,0];this.round=0;this.next();
  }
  next(){
    this.round++;
    this.units=[person(this.hero,0),person(this.enemy,1)];
    this.units[1].rest=.8;this.hold=0;this.time=75;this.winner=-1;this.finished=false;
    this.fin=null;this.last=null;this.queued=null;this.blockHeld=false;
    this.mode('intro');
  }
  mode(name){
    this.phase=name;this.elapsed=0;this.emit('phase',name,this);
  }
  get gap(){return this.units[1].x-this.units[0].x}
  key(move){
    if(this.phase!=='fight'||!(move==='jump'||Object.hasOwn(moves,move)))return;
    if(move==='special'&&this.units[0].energy<100){this.emit('need',this.units[0]);return}
    this.queued={move,left:.245};
  }
  charge(f,n){
    const was=f.energy;
    f.energy=clamp(was+n,0,100);
    if(was<100&&f.energy===100)this.emit('charged',f);
  }
  begin(f,kind){
    if(kind==='jump'){
      if(!f.y&&!f.vy){f.vy=403;f.guard=f.crouch=false;this.emit('jump',f)}
      return;
    }
    const info=moves[kind];
    if(kind==='special'){
      if(f.energy<100||f.y>0)return;
      f.energy=0;
    }
    f.guard=f.crouch=false;f.walk=0;
    f.repeated=f.lastKind===kind&&f.patternTime>0?f.repeated+1:1;
    f.lastKind=kind;f.patternTime=1.38;
    f.action={kind,p:0,duration:info.time*f.rate,connected:false,swing:false};
    this.emit('windup',f);
  }
  player(f,keys,dt){
    if(this.queued&&(this.queued.left-=dt)<=0)this.queued=null;
    const raise=keys.block&&!this.blockHeld;
    this.blockHeld=!!keys.block;
    if(f.stun>0||f.action)return;
    const grounded=!f.y&&!f.vy;
    f.guard=!!keys.block&&grounded;
    f.crouch=!!keys.down&&grounded&&!f.guard;
    if(f.guard){
      if(raise&&!f.parryRest){f.parry=.16;f.parryRest=.54}
      this.queued=null;return;
    }
    f.parry=0;
    if(this.queued){
      let m=this.queued.move;
      if(f.crouch&&m==='kick')m='lowkick';
      if(f.crouch&&m==='punch')m='uppercut';
      if(grounded||m==='punch'||m==='kick'){this.queued=null;this.begin(f,m)}
    }
    if(!f.action&&!f.crouch)f.walk=(Number(!!keys.right)-Number(!!keys.left))*f.speed*clamp(keys.axis??1,.4,1);
  }
  warn(f,kind,duration){
    f.guard=f.crouch=false;f.duck=f.guardTime=0;
    f.warning={kind,left:duration,span:duration};
    this.emit('warn',f);
  }
  brain(f,o,dt){
    const l=this.cpu,dist=this.gap,rand=this.rand,style=f.style;
    const pace=l.walk*f.speed/126;
    f.rest-=dt;f.think-=dt;f.retreat-=dt;f.guardTime-=dt;f.duck-=dt;
    if(f.action||f.stun>0)return;
    if(f.warning&&!f.warning.reply&&this.level&&o.repeated>=4&&o.action&&o.action.p>.15&&o.action.p<.4&&dist<154){
      f.warning=null;f.guardTime=.33;
    }
    if(f.warning){
      f.warning.left-=dt;
      if(f.warning.left<=0){
        let kind=f.warning.kind;
        if(kind==='special'&&f.energy<100)kind='kick';
        this.begin(f,kind);
        f.warning=null;f.rest=(l.wait+rand()*.47)*(style==='press'?.81:1)+f.action.duration;
        f.retreat=rand()<(style==='feint'?.78:style==='press'?.12:.35)?f.action.duration+.29:0;
      }
      return;
    }
    if(f.guardTime>0){f.guard=true;return}
    f.guard=false;
    if(f.duck>0){f.crouch=true;return}
    f.crouch=false;
    const act=o.action;
    // Learn the player's pattern. Varying attacks resets the read.
    if(this.level&&act&&!act.read&&act.p>.20&&act.p<.42&&dist<154){
      act.read=true;
      if(o.repeated>=3&&(o.repeated>=4||rand()<(this.level===1?.82:.94))){
        if(act.kind==='punch'&&o.repeated<4&&rand()<.27){f.crouch=true;f.duck=.21;f.rest=0;return}
        f.guard=true;f.guardTime=.33;return;
      }
    }
    if(f.think<=0){
      f.think=.21+rand()*.24;
      const chance=l.guard+.07*Math.min(3,o.combo)+(style==='guard'?.07:0);
      if(dist<145&&(act||o.chain>0)&&rand()<chance){
        f.guard=true;f.guardTime=.33+rand()*.43;return;
      }
    }
    if(f.retreat>0&&dist<162){f.walk=pace*.82;return}
    const rush=f.energy>=100&&(dist<215||f.id===7);
    const reach=style==='reach'?126:style==='press'?96:112;
    if(dist>reach&&!rush){f.walk=-pace;return}
    if(f.rest<=0){
      let kind;
      if(rush)kind='special';
      else if(dist>115)kind='kick';
      else if(o.crouch)kind=dist<=99?'uppercut':'lowkick';
      else if(dist<=98&&(o.y>0||f.id===3&&o.guard))kind='uppercut';
      else{
        const pick=rand();
        const prefersSweep=[1,5,10].includes(f.id);
        kind=pick<(prefersSweep?.37:.16)?'lowkick':
          dist<=99&&pick<(f.id===6?.47:.28)?'uppercut':
          dist>96||pick<(style==='reach'?.72:.51)?'kick':'punch';
      }
      this.warn(f,kind,l.tell);return;
    }
    if(dist<78&&f.rest>.23&&style!=='press')f.walk=pace*.7;
  }
  motion(f,dt){
    f.x+=f.knock*dt; f.knock*=Math.exp(-10*dt);
    f.y+=f.vy*dt;f.vy-=1040*dt;
    if(f.y<=0){f.y=0;f.vy=0}
    f.stun=Math.max(0,f.stun-dt);
    f.glint=Math.max(0,f.glint-dt);f.chain=Math.max(0,f.chain-dt);
    f.parry=Math.max(0,f.parry-dt);f.parryRest=Math.max(0,f.parryRest-dt);
    f.riposte=Math.max(0,f.riposte-dt);f.patternTime=Math.max(0,f.patternTime-dt);
    if(!f.chain)f.combo=0;
    if(this.phase==='fight'){
      f.freeze=Math.max(0,f.freeze-dt);
      if(f.burn>0){
        const prev=f.burn;
        f.burn=Math.max(0,f.burn-dt);
        // Fire drains up to four points but cannot cause an off-screen knockout.
        if(Math.ceil(f.burn/.4)<Math.ceil(prev/.4)&&f.hp>1)f.hp--;
      }
    }
    if(f.action){
      const a=f.action,prev=a.p;
      a.p+=dt*(f.freeze?.76:1)/a.duration;
      const adv=p=>clamp((p-.11)/.34,0,1);
      const boost=(adv(a.p)-adv(prev))*moves[a.kind].advance;
      f.x+=f.sign*Math.min(boost,Math.max(0,this.gap-68));
      if(f.id===7&&a.kind==='special'&&prev<.24&&a.p>=.24){
        f.x+=f.sign*Math.max(0,this.gap-108);
      }
      if(!a.swing&&a.p>.24){a.swing=true;this.emit('swing',f)}
      if(a.p>=1)f.action=null;
    }
  }
  bounds(){
    const [a,b]=this.units;
    a.x=clamp(a.x,50,525);b.x=clamp(b.x,115,590);
    if(this.gap<65){
      a.x=clamp((a.x+b.x-65)/2,50,525);
      b.x=a.x+65;
    }
  }
  impact(f,d,kind){
    const move=moves[kind],special=kind==='special',block=d.guard;
    const perfect=block&&d.parry>0;
    const counter=!block&&f.riposte>0;
    const chainBonus=!block&&!special&&f.combo&&kind!==f.priorHit?Math.min(3,f.combo+1):0;
    const power=move.power*f.damage*(f.slot?this.cpu.scale:1);
    let proc='',extra=0,gain=move.gain;
    if(!block){
      if(!special)extra=chainBonus+(counter?5:0);
      if(f.id===0&&f.combo===2){extra+=6;proc='Клеймо'}
      if(f.id===2&&kind==='punch'){gain+=8;proc='Перегрузка'}
      if(f.id===8&&f.hp<=35){extra+=Math.round(power*.25);proc='Ярость'}
    }
    const crush=f.id===3&&kind==='uppercut'&&this.gap<=88;
    const damage=block?(perfect?0:special||crush?5:0):Math.round(power)+extra;
    d.hp=Math.max(0,d.hp-damage);
    f.action.connected=true;f.riposte=0;
    if(!block){
      d.stun=d.stunMax=move.stun;d.action=null;d.warning=null;d.guardTime=d.duck=0;
      d.crouch=false;d.riposte=0;
      d.knock=-d.sign*move.push*10;
      if(d.slot){d.rest=Math.max(d.rest,.15);if(special)d.retreat=0}
      d.chain=0;d.combo=0;f.combo++;f.chain=.91;f.priorHit=kind;
      d.glint=.075;d.hitKind=kind;
      if(special)d.vy=216;
      else if(kind==='uppercut')d.vy=249;
      this.charge(d,damage+4);
      if(f.id===1&&kind==='lowkick'){
        const stolen=Math.min(d.energy,12);gain+=stolen;this.charge(d,-stolen);proc='Кража заряда'
      }
      if(f.id===4&&special){f.hp=Math.min(100,f.hp+10);proc='Исцеление'}
      if(f.id===5&&(kind==='lowkick'||special)){d.burn=1.6;proc='Горение'}
      if(f.id===6&&(kind==='uppercut'||special)){d.freeze=1.95;proc='Иней'}
      if(f.id===10&&kind==='lowkick'){d.knock=d.sign*360;proc='Притяжение'}
      if(f.id===11&&special){d.energy=0;proc='Поглощение'}
      this.charge(f,gain);
    }else{
      d.knock=-d.sign*(special?305:145);f.knock=-f.sign*115;
      if(crush&&!perfect)proc='Пробой';
      if(perfect){
        d.parry=0;d.riposte=.8;d.knock=0;
        f.stun=f.stunMax=.28;f.action=null;f.knock=-f.sign*75;
      }
      // A repeated blocked move invites a counterattack. There is still
      // enough time to let go of the attack and raise a guard.
      const reply=f.repeated>=3?1:this.level===1?.62:.87;
      if(d.slot&&d.hp>0&&this.level&&!special&&this.rand()<reply){
        const heavy=d.energy===100&&f.repeated>=3;
        this.warn(d,heavy?'special':'kick',heavy?.18:f.repeated>=3?.13:.19);
        d.warning.reply=true;
        f.stun=f.stunMax=f.repeated>=3?.34:.31;f.action=null;f.knock=-f.sign*70;d.knock=-d.sign*70;
      }
      if(f.stun>0)f.hitKind='parry';
      this.charge(d,(perfect?28:14)+(d.id===9?12:0));
      this.charge(f,Math.round(move.gain/3));
      f.chain=0;f.combo=0;
    }
    this.hold=perfect?.091:block?.05:special?.14:kind==='uppercut'?.108:kind==='kick'?.095:.067;
    this.last={f,d,kind,damage,block,perfect,counter,chainBonus,proc};
    this.emit('hit',this.last);
    if(d.hp===0)this.resolve(f.slot);
  }
  resolve(w){
    this.winner=w;
    if(w>=0)this.wins[w]++;
    this.finished=this.wins[w]===2;
    this.queued=null;
    for(const f of this.units){f.warning=null;f.guard=f.crouch=false;f.walk=0}
    this.mode('ko');
  }
  choose(mercy=false){
    if(this.phase!=='choice')return;
    if(mercy){this.mode('result');return}
    const [a,b]=this.units;
    this.fin={sx:a.x,ex:Math.max(50,b.x-89),type:a.id,hit:false};
    this.mode('finish');
  }
  tick(dt,keys={}){
    if(this.hold>0){this.hold-=dt;return}
    this.elapsed+=dt;
    const [a,b]=this.units;
    if(this.phase==='intro'){
      if(this.elapsed>1.8)this.mode('fight');return;
    }
    if(this.phase==='ko'){
      for(const f of this.units)this.motion(f,dt*.47);
      this.bounds();
      if(this.elapsed>=1.9){
        if(!this.finished)this.next();
        else if(this.winner===0&&b.hp===0)this.mode('choice');
        else this.mode('result');
      }
      return;
    }
    if(this.phase==='finish'){
      const t=this.elapsed;
      a.x=this.fin.sx+(this.fin.ex-this.fin.sx)*Math.min(1,t/.55);
      if(t>=1.02&&!this.fin.hit){this.fin.hit=true;this.hold=.17;this.emit('shatter',this.fin.type,b)}
      if(t>=3.1)this.mode('result');
      return;
    }
    if(this.phase!=='fight')return;
    this.time=Math.max(0,this.time-dt);
    if(this.time===0){this.resolve(a.hp===b.hp?-1:a.hp>b.hp?0:1);return}
    for(const f of this.units){f.walk=0;this.motion(f,dt)}
    this.player(a,keys,dt);this.brain(b,a,dt);
    for(const f of this.units){
      const step=f.walk*dt*(f.freeze?.54:1);
      f.x+=step;
      f.stride+=step*f.sign/11;
    }
    this.bounds();
    // Prefer the earlier active frame if both attacks become live in one step.
    const active=this.units.filter(f=>f.action&&!f.action.connected&&f.action.p>=.423&&f.action.p<.57);
    if(active.length>1)active.sort((f,g)=>g.action.p-f.action.p);
    for(const f of active){
      const d=this.units[1-f.slot],act=f.action;
      if(!act||this.phase!=='fight')break;
      const kind=act.kind;
      if(kind==='punch'&&d.crouch)continue;
      const height=kind==='lowkick'?14:kind==='special'||kind==='uppercut'?95:61;
      if(this.gap<=moves[kind].reach&&Math.abs(f.y-d.y)<height)this.impact(f,d,kind);
    }
  }
}
globalThis.Duel=Duel;
globalThis.CAST=CAST;
})();
