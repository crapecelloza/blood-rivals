/* BLOOD RIVALS 0.6. The simulation owns combat time (120 ticks/s).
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
const contactStart=.423,contactEnd=.57,throwDuration=.72,throwReach=84,fatalDuration=1.17;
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

// Signature attacks use time instead of the X-Ray meter. Range and speed are
// measured from the release point in world units. Height is above the floor.
const Arts=Object.freeze([
 ['hook','Крюк палача','Цепь подтягивает врага вплотную.',7,12,490,390,84],
 ['spirit','Голодная тень','Дух возвращает до 7 здоровья.',8,12,370,510,83],
 ['shock','Пробой брони','Разряд оглушает и снимает 20 заряда.',7,13,685,390,93],
 ['cleaver','Секач','Тяжёлое лезвие наносит 4 урона даже в блок.',7,19,415,340,79],
 ['dart','Ядовитая игла','Яд наносит ещё 6 урона за 3 секунды.',6,9,605,500,109],
 ['fire','Пламя горна','Огненный шар поджигает цель ещё на 8 урона.',7,13,425,490,76],
 ['ice','Ледяное копьё','Сковывает на 0,9 с. Следующий удар разбивает лёд.',9,11,460,465,83],
 ['mirror','Зеркальный катар','Переносит к врагу перед ударом клинка.',8,15,560,150,90],
 ['claw','Прыжок стаи','Бросок вперёд и удар когтями с подбросом.',6,16,515,145,78],
 ['wave','Разлом','Защита от первого простого удара при замахе. Волна подбрасывает врага.',8,16,395,465,13],
 ['thread','Кровавая нить','Удерживает на месте 1,8 с. Враг может бить и блокировать.',7,12,510,435,88],
 ['trident','Трезубец бездны','Отбрасывает и забирает до 25 заряда.',9,18,445,510,82]
].map(([kind,name,desc,cooldown,damage,speed,range,y],id)=>
 Object.freeze({id,kind,name,desc,cooldown,damage,speed,range,y})));
const castDuration=.74,castRelease=.425;

// Display the neutral, unmodified timeline in conventional 60 Hz frames.
// Hit stop, actual contact, perks and special cancels can change real time.
const xrayDuration=rate=>+(moves.special.time*rate).toFixed(2);
const FrameData=Object.freeze({
 list(id){
   const rate=(CAST[id]||CAST[0]).rate;
   return [['punch','Рука'],['kick','Нога'],['uppercut','Апперкот'],['lowkick','Подсечка'],
     ['throw','Захват'],['special','X-Ray'],['fatal','Последний шанс']].map(([kind,name])=>{
     const base=kind==='fatal'?moves.special:moves[kind];
     const time=kind==='throw'?throwDuration:kind==='special'?xrayDuration(rate):(kind==='fatal'?fatalDuration:base.time)*rate;
     const startup=Math.ceil(time*contactStart*60),end=Math.ceil(time*contactEnd*60);
     const total=Math.ceil(time*60);
     return {kind,name,startup,active:end-startup,recovery:total-end,total,reach:base?.reach??throwReach}
   });
 }
});

// Short commands are prefix-free within a fighter's book. P/K are the two
// attacks; U/L use the same buttons with the stick lowered. The last strike
// has its own wind-up, extra direct damage and secondary effect.
const inputs={P:'punch',K:'kick',U:'uppercut',L:'lowkick'};
const effectNames={
 stun:'Оглушение',launch:'Подброс',pull:'Притяжение',wall:'Отброс',heal:'Лечение',
 burn:'Горение',cold:'Замедление',drain:'Кража заряда',void:'Сброс заряда',
 charge:'Заряд',open:'Окно контратаки',dash:'Рывок'
};
const xrayEffect=['Отброс','Отброс','Отброс','Отброс','Лечение +10','Горение','Замедление','Телепорт','Отброс','Отброс','Отброс','Сброс заряда'];
// Each row ends with two signature skills. Their first letter gives the
// physical strike used, not a third button the user has to press.
const books=[
 [
  ['PPK','Глухой звон',5,46,'stun'],['PKU','Последний вздох',7,54,'launch'],['PLP','Петля',6,35,'pull'],
  ['KPKP','Полночный суд',10,53,'wall'],['UPKP','Без права голоса',8,38,'open'],['LKUP','Клятва палача',11,43,'drain'],
  ['L','Узел на шее',15,49,'pull'],['U','Приговор',22,63,'launch']
 ],
 [
  ['KKP','Эхо склепа',6,36,'drain'],['PKL','Слепое пятно',5,45,'cold'],['KUL','Шёпот могил',8,48,'stun'],
  ['PLUP','Шестой голос',9,34,'heal'],['KPKU','Беззвучный крик',11,52,'launch'],['LPPK','По ту сторону',8,47,'void'],
  ['P','Зов покойных',13,39,'drain'],['K','Провал памяти',21,57,'void']
 ],
 [
  ['PKP','Обратный ток',4,28,'charge'],['PPU','Пробой фазы',6,43,'launch'],['LPK','Земляной контур',5,39,'stun'],
  ['KPKK','Потеря сигнала',9,41,'void'],['PPKK','Короткая цепь',8,45,'burn'],['KUPP','Петля разряда',10,31,'open'],
  ['U','Искровой зазор',14,38,'stun'],['P','Нулевая фаза',19,43,'dash']
 ],
 [
  ['KPK','Речной затвор',6,57,'stun'],['KPU','Под жернова',8,56,'launch'],['UKP','Срыв плотины',7,47,'wall'],
  ['PPKU','Колесо мельницы',12,60,'wall'],['PPPK','Пуд соли',11,59,'open'],['UPLK','Девятый оборот',9,55,'pull'],
  ['K','Мёртвая вода',16,61,'cold'],['P','Костяная мука',24,68,'wall']
 ],
 [
  ['PPL','Тёмный шов',5,46,'heal'],['LPP','Пульс в ладони',6,33,'drain'],['KLU','Час расплаты',7,49,'cold'],
  ['PKKU','Линия жизни',9,51,'heal'],['KKLK','Маятник',8,47,'pull'],['UKUK','Поправка времени',11,53,'stun'],
  ['P','Второй пульс',12,43,'heal'],['U','Остановка часов',21,58,'cold']
 ],
 [
  ['KKL','Под золой',6,49,'burn'],['LKP','Лава в жилах',5,37,'charge'],['PLK','Вспышка горна',7,48,'wall'],
  ['KPPU','Чёрный дым',9,56,'launch'],['LUPK','Пепельный град',10,51,'burn'],['KULK','Сердце печи',11,55,'stun'],
  ['L','Яма углей',14,51,'burn'],['K','Фронт пожара',22,60,'wall']
 ],
 [
  ['PUK','Раскол льда',5,47,'wall'],['KUK','Белое безмолвие',7,49,'cold'],['UPP','Северный след',6,37,'open'],
  ['PPUP','Под настом',10,41,'stun'],['LPLP','Мороз по коже',8,34,'cold'],['KPKL','Стеклянный снег',11,48,'void'],
  ['L','Волчья стужа',15,50,'cold'],['U','Расколотые врата',22,57,'launch']
 ],
 [
  ['KPP','Двойное дно',6,32,'dash'],['KPL','Блик в воде',5,41,'pull'],['PUL','Тень чужого лица',7,46,'drain'],
  ['PUPP','Осколок ночи',9,30,'void'],['LPUP','Зеркальный шаг',8,32,'open'],['LKKP','Кривое отражение',10,35,'heal'],
  ['K','Изнанка стекла',14,45,'pull'],['P','Отражённый рывок',20,42,'dash']
 ],
 [
  ['KUU','Клык стаи',7,44,'launch'],['LKK','Гон',6,43,'dash'],['PUP','Голодный след',5,31,'heal'],
  ['KPLP','Рваная тропа',10,36,'pull'],['PKKL','Охотничий круг',8,44,'stun'],['UPPK','Затмение луны',11,49,'wall'],
  ['P','След крови',14,41,'heal'],['U','Прыжок вожака',21,49,'launch']
 ],
 [
  ['KUP','Опорный камень',7,40,'stun'],['KLL','Ров',6,54,'pull'],['PLU','Линия осады',8,57,'launch'],
  ['KLPP','Удар набата',11,44,'charge'],['UPPL','Падение башни',10,56,'wall'],['KKPU','Стальной заслон',12,47,'open'],
  ['U','Подъём решётки',16,56,'open'],['K','Медный таран',24,73,'wall']
 ],
 [
  ['LPU','Петля кукловода',4,43,'pull'],['LLP','Шёлковый узел',6,30,'stun'],['LUP','Порванная нить',7,32,'drain'],
  ['PPKL','Занавес',10,46,'void'],['KPUL','Танец на струнах',9,41,'launch'],['LKPK','Пятый акт',8,45,'heal'],
  ['L','Сеть на запястьях',13,44,'pull'],['P','Красная сцена',20,47,'stun']
 ],
 [
  ['KLP','Дно океана',7,34,'void'],['UPL','Прилив',6,45,'pull'],['LKU','Око бури',8,47,'launch'],
  ['KLKP','Корона глубин',11,39,'drain'],['PUUP','Горизонт событий',10,36,'stun'],['LPPU','Затмение моря',12,55,'wall'],
  ['P','Обратное течение',15,44,'pull'],['K','Безлунная ночь',23,56,'void']
 ]
];
function directDamage(f,seq){
 let n=0;
 for(let i=0;i<seq.length;i++){
   n+=Math.round(f.damage*moves[seq[i]].power);
   if(i&&seq[i]!==seq[i-1])n+=Math.min(3,i+1);
   if(f.id===0&&i===2)n+=6;
 }
 return n
}
const catalogue=books.map((rows,id)=>{
 const fighter=CAST[id];
 const items=rows.map(([code,name,power,hundredths,bonus],i)=>{
   const combo=i<6,seq=combo?[...code].map(c=>inputs[c]):[i===6?'down':'forward','special'];
   const kind=combo?seq[seq.length-1]:inputs[code];
   const damage=combo?directDamage(fighter,seq)+power:power;
   const time=hundredths/100;
   return Object.freeze({id:id*9+i,name,seq:Object.freeze(seq),damage,cost:combo?0:i===6?35:60,
     type:combo?'combo':'skill',kind,time,bonus,effect:effectNames[bonus],power})
 });
 items.push(Object.freeze({id:id*9+8,name:fighter.special,seq:Object.freeze(['special']),cost:100,
   type:'xray',kind:'special',time:xrayDuration(fighter.rate),
   damage:Math.round(fighter.damage*moves.special.power),effect:xrayEffect[id]}));
 return {combos:Object.freeze(items.slice(0,6)),specials:Object.freeze(items.slice(6))}
});
const Techniques=Object.freeze({
 list:id=>catalogue[id]?.combos||[],
 specials:id=>catalogue[id]?.specials||[]
});
const person=(id,slot)=>({
 ...CAST[id],slot,hp:100,energy:0,x:slot?420:220,sign:slot?-1:1,
 y:0,vy:0,knock:0,action:null,guard:false,crouch:false,walk:0,stride:0,hitKind:null,stun:0,stunMax:0,combo:0,
 chain:0,glint:0,warning:null,guardTime:0,rest:0,think:0,retreat:0,duck:0,
 lastKind:'',repeated:0,patternTime:0,priorHit:'',parry:0,parryRest:0,riposte:0,
 freeze:0,burn:0,guardHeld:0,link:0,history:[],thrown:false,grabbed:false,recovery:0,spentRage:false,rage:0,
 dash:null,dashRest:0,breaker:null,fatalUsed:false,juggles:0,
 cooldown:0,castWait:0,frozen:0,shock:0,poison:0,bound:0
});
class Duel{
  constructor(hero=0,level=0,emit=()=>{},random=Math.random,enemy=hero===0?1:0,options={}){
    this.hero=CAST[hero]?hero:0;
    this.enemy=CAST[enemy]?enemy:(this.hero===0?1:0);
    this.level=levels[level]?level:0;
    this.cpu=levels[this.level];this.emit=emit;this.rand=random;
    this.training=!!options.training;
    this.dummy=['idle','guard','attack'].includes(options.dummy)?options.dummy:'idle';
    this.survival=!this.training&&!!options.survival;
    this.startHealth=this.survival&&Number.isFinite(options.hp)?clamp(Math.round(options.hp),1,100):100;
    this.wins=[0,0];this.round=0;this.next();
  }
  next(){
    this.round++;
    const spent=this.units?.[0].fatalUsed;
    this.units=[person(this.hero,0),person(this.enemy,1)];
    this.units[0].fatalUsed=!!spent;
    this.units[1].rest=.8;this.hold=0;this.time=75;this.winner=-1;this.finished=false;
    this.fin=null;this.last=null;this.queued=null;this.blockHeld=false;
    this.grab=null;this.shots=[];this.units[0].hp=this.startHealth;
    if(this.training)this.resetPractice();
    this.mode('intro');
  }
  mode(name){
    this.phase=name;this.elapsed=0;this.emit('phase',name,this);
  }
  get gap(){return this.units[1].x-this.units[0].x}
  get canFatal(){
    const f=this.units[0];
    return this.phase==='fight'&&f.hp>0&&f.hp<=30&&!f.fatalUsed
  }
  get breakWindow(){
    const [f,d]=this.units;
    return this.phase==='fight'&&!this.grab&&f.hp>0&&f.stun>0&&!f.thrown&&d.combo>=2&&f.hitKind!=='special'
  }
  get canBreak(){return this.breakWindow&&this.units[0].energy>=50}
  breakCombo(){
    if(!this.breakWindow)return;
    const [f,d]=this.units;
    if(f.energy<50){this.emit('need',f,50);return}
    this.charge(f,-50);
    this.queued=null;
    this.breakChain(f);this.breakChain(d);
    f.action=f.dash=d.action=d.warning=null;
    f.stun=f.glint=f.walk=f.juggles=f.frozen=f.shock=f.bound=0;
    f.vy=Math.min(0,f.vy);f.knock=-f.sign*240;
    f.breaker={p:0,duration:.32};
    d.walk=d.guardTime=d.duck=0;d.guard=d.crouch=false;
    d.hitKind='parry';d.stun=d.stunMax=.53;d.knock=-d.sign*960;
    d.rest=.85;this.hold=.085;
    this.emit('breaker',{f,d})
  }
  dash(f,kind){
    if(f.dashRest||f.bound||f.action||f.stun||f.y||f.vy||f.breaker||this.queued)return;
    f.dash={kind,p:0,duration:kind==='dash'?.205:.24};
    f.dashRest=.52;
    f.guard=f.crouch=false;f.parry=f.guardHeld=f.walk=0;
    this.emit('dash',f)
  }
  setDummy(mode){
    if(!this.training||!['idle','guard','attack'].includes(mode))return;
    this.dummy=mode;
    const c=this.units[1];c.warning=null;c.guardTime=c.duck=0;c.crouch=false;c.guard=mode==='guard';
    if(mode!=='attack'&&!this.grab)c.action=null;
  }
  resetPractice(){
    if(!this.training)return;
    const [a,b]=this.units;
    Object.assign(a,person(a.id,0),{x:277,energy:100});
    Object.assign(b,person(b.id,1),{x:363,guard:this.dummy==='guard',rest:.8});
    this.shots.length=0;
    this.queued=this.last=this.grab=null;this.hold=0;this.blockHeld=false;
  }
  // Chain up to four explicit taps. A slide or duplicate event immediately
  // after wind-up must not turn a single touch into a second attack.
  key(move,keys){
    if(this.phase!=='fight')return;
    const f=this.units[0];
    if(this.grab){
      if(move==='throw'&&this.grab.d===f)this.releaseGrab(true);
      return;
    }
    if(move==='breaker'){this.breakCombo();return}
    if(move==='dash'||move==='backdash'){this.dash(f,move);return}
    if(move==='cast'){
      if(f.cooldown||f.action?.kind==='cast')return;
      for(let q=this.queued;q;q=q.next)if(q.move==='cast')return;
    }else if(move==='fatal'){
      if(!this.canFatal)return;
    }else if(move!=='jump'&&move!=='throw'&&!Object.hasOwn(moves,move))return;
    const a=f.action;
    if(a&&!a.air&&!a.linked&&!a.connected&&a.p*a.duration<.058&&!this.queued)return;
    if(keys?.down&&move==='punch')move='uppercut';
    if(keys?.down&&move==='kick')move='lowkick';
    let tech=null;
    if(move==='special'){
      tech=Techniques.specials(f.id)[keys?.down?0:keys?.right?1:2];
      if(f.energy<tech.cost){this.emit('need',f,tech.cost);return}
    }
    const next={move,tech,left:a||this.queued?1.2:.245,matchDown:!keys&&!a&&!this.queued};
    if(this.queued){
      let q=this.queued,count=1;
      while(q.next){count++;q=q.next}
      if(count>=4)return;
      q.next=next;
    }else this.queued=next;
  }
  charge(f,n){
    const was=f.energy;
    f.energy=this.training&&!f.slot?100:clamp(was+n,0,100);
    if(was<100&&f.energy===100)this.emit('charged',f);
  }
  // Match a suffix, so a failed start doesn't consume the next valid combo.
  pending(f,kind){
    if(!f.history.length||!f.link)return null;
    const current=f.history.concat(kind);
    return Techniques.list(f.id).find(t=>{
      const offset=current.length-t.seq.length;
      return offset>=0&&t.seq.every((m,i)=>m===current[i+offset])
    })||null;
  }
  breakChain(f){
    f.history.length=0;f.link=f.chain=f.combo=0;f.priorHit='';
  }
  begin(f,kind,tech=null){
    if(kind==='jump'){
      if(!f.y&&!f.vy&&!f.bound){f.vy=403;f.guard=f.crouch=false;this.emit('jump',f)}
      return;
    }
    if(kind==='cast'){
      if(f.cooldown||f.y||f.vy)return;
      f.guard=f.crouch=false;f.walk=0;
      f.repeated=1;f.lastKind=kind;f.patternTime=1.38;
      f.action={kind,startGap:this.gap,p:0,duration:castDuration,connected:false,swing:false,armor:f.id===9};
      this.emit('windup',f);return
    }
    const grab=kind==='throw',fatal=kind==='fatal';
    if(grab)kind='punch';
    if(fatal){
      if(f.slot||!this.canFatal||f.y)return;
      f.fatalUsed=true;
      tech=Techniques.specials(f.id)[2];
      kind='special';
    }else if(kind==='special'){
      tech=tech||Techniques.specials(f.id)[2];
      if(f.energy<tech.cost||f.y>0)return;
      this.charge(f,-tech.cost);kind=tech.kind;
    }else if(!grab)tech=this.pending(f,kind);
    const info=moves[kind],linked=!!(f.link&&f.history.length)&&!grab;
    const air=!!f.y&&['kick','punch'].includes(kind);
    let time=fatal?fatalDuration*f.rate:grab?throwDuration:tech?.time||info.time*f.rate;
    if(!tech&&!grab&&linked&&f.lastKind!==kind)time*=.88;
    if(air)time*=.73;
    if(f.rage&&!fatal)time*=.90;
    f.guard=f.crouch=false;f.walk=0;
    f.repeated=f.lastKind===kind&&f.patternTime>0?f.repeated+1:1;
    f.lastKind=kind;f.patternTime=1.38;
    f.action={kind,startGap:this.gap,p:0,duration:time,connected:false,swing:false,tech,throw:grab,air,linked,fatal};
    this.emit('windup',f);
    if(fatal)this.emit('fatal',f);
  }
  player(f,keys,dt){
    if(this.queued&&(this.queued.left-=dt)<=0)this.queued=null;
    const raise=keys.block&&!this.blockHeld;
    this.blockHeld=!!keys.block;
    if(f.stun>0||f.dash||f.breaker)return;
    // Let a launched opponent drop within shin range before the sweep.
    if(f.link&&this.queued?.move==='lowkick'&&this.units[1].y>12&&!keys.block)return;
    let cancel=false;
    if(f.action){
      const a=f.action,m=this.queued?.move;
      // Only a clean hit can cancel recovery. Repeated single-button mashing
      // still has its ordinary recovery, except for a short aerial follow-up.
      cancel=m==='special'&&!keys.block&&!f.y&&!f.vy&&f.energy>=this.queued.tech.cost;
      if(!m||!a.clean||a.throw||a.tech||m==='throw'||a.p<(cancel?contactStart:a.air?.51:.59)||(!a.air&&m===a.kind))return;
      if(f.y&&m!=='punch'&&m!=='kick')return;
      f.action=null;
    }
    const grounded=!f.y&&!f.vy;
    f.guard=!!keys.block&&grounded;
    f.guardHeld=f.guard?f.guardHeld+dt:0;
    f.crouch=!!keys.down&&grounded&&!f.guard;
    if(f.guard){
      if(raise&&!f.parryRest){f.parry=.16;f.parryRest=.54}
      this.queued=null;return;
    }
    f.parry=0;
    if(this.queued){
      const q=this.queued;
      let m=q.move;
      if(q.matchDown&&f.crouch&&m==='kick')m='lowkick';
      if(q.matchDown&&f.crouch&&m==='punch')m='uppercut';
      if(grounded||m==='punch'||m==='kick'){
        this.queued=q.next||null;if(this.queued)this.queued.left=1.2;
        this.begin(f,m,q.tech);
        if(cancel&&f.action)this.emit('cancel',f)
      }
    }
    if(!f.action&&!f.crouch&&!f.bound)f.walk=(Number(!!keys.right)-Number(!!keys.left))*f.speed*clamp(keys.axis??1,.4,1);
  }
  warn(f,kind,duration){
    f.guard=f.crouch=false;f.duck=f.guardTime=0;
    f.warning={kind,left:duration,span:duration};
    this.emit('warn',f);
  }
  brain(f,o,dt){
    if(this.training&&this.dummy!=='attack'){
      f.guard=this.dummy==='guard'&&!f.stun;
      if(!f.stun&&!f.bound&&this.gap>89)f.walk=-88;
      return;
    }
    const l=this.cpu,dist=this.gap,rand=this.rand,style=f.style;
    const pace=l.walk*f.speed/126;
    f.rest-=dt;f.castWait-=dt;f.think-=dt;f.retreat-=dt;f.guardTime-=dt;f.duck-=dt;
    if(f.stun>0||f.juggles)return;
    if(f.action){
      // A confirmed CPU hit can lead into a short, blockable string. A miss
      // or parry ends the attempt. The player can also break on hit two.
      if(f.action.follow&&f.action.p>=.68&&dist<147){
        const m=f.action.kind==='punch'||dist>105?'kick':'punch';
        this.begin(f,m);f.rest=l.wait+f.action.duration;
      }
      return
    }
    if(f.warning&&!f.warning.reply&&this.level&&o.repeated>=4&&o.action&&o.action.p>.15&&o.action.p<.4&&dist<154){
      f.warning=null;f.guardTime=.33;
    }
    if(f.warning){
      f.warning.left-=dt;
      if(f.warning.left<=0){
        let kind=f.warning.kind;
        if(kind==='special'&&(f.energy<100||f.y))kind='kick';
        if(kind==='cast'&&(f.cooldown||f.y||f.vy))kind='kick';
        this.begin(f,kind);
        f.warning=null;f.rest=(l.wait+rand()*.47)*(style==='press'?.81:1)+f.action.duration;
        f.retreat=rand()<(style==='feint'?.78:style==='press'?.12:.35)?f.action.duration+.29:0;
      }
      return;
    }
    // A defender sees the missile only after release. Roll once, so an
    // extra frame on a fast screen cannot make the AI better at blocking it.
    if(this.level&&this.shots.length){
      const incoming=this.shots.find(s=>!s.slot&&!s.read&&s.x<f.x);
      if(incoming&&incoming.age>.13&&(f.x-incoming.x)/incoming.speed<.32){
        incoming.read=true;
        if(rand()<(this.level===1?.36:.62))f.guardTime=.39
      }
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
      const chance=!this.level&&o.link?.045:l.guard+.07*Math.min(3,o.combo)+(style==='guard'?.07:0);
      if(dist<145&&(act||o.chain>0)&&rand()<chance){
        f.guard=true;f.guardTime=.33+rand()*.43;return;
      }
    }
    const rush=f.energy>=100&&(dist<215||f.id===7);
    // Keep an approach readable. No instant point-blank casts or repeated
    // zoning, and prefer the charged attack in its usual range.
    if(!rush&&!f.cooldown&&!f.y&&!f.vy&&f.rest<=.5&&f.castWait<=0&&dist>158&&
       dist<=(f.id===7?540:f.id===8?294:Arts[f.id].range+25)&&!o.guard&&o.repeated<2){
      f.castWait=1.5;
      if(rand()<[.33,.52,.70][this.level]){this.warn(f,'cast',l.tell);return}
    }
    if(f.bound&&dist>128&&!rush){f.guard=true;return}
    if(f.retreat>0&&dist<162&&!f.bound){f.walk=pace*.82;return}
    const reach=style==='reach'?126:style==='press'?96:112;
    if(o.guardHeld>.9&&dist>82&&!rush){f.walk=-pace;return}
    if(dist>reach&&!rush){f.walk=-pace;return}
    if(f.rest<=0){
      let kind;
      if(rush)kind='special';
      else if(o.guardHeld>.9&&dist<=84)kind='throw';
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
    if(f.y<=0){f.y=0;f.vy=0;f.juggles=0}
    f.dashRest=Math.max(0,f.dashRest-dt);
    if(f.dash){
      const step=f.dash,last=step.p;
      step.p=Math.min(1,last+dt/step.duration);
      const ease=t=>t*t*(3-2*t);
      const amount=(ease(step.p)-ease(last))*(f.freeze?.54:1);
      const dx=step.kind==='dash'?Math.min(86*amount,Math.max(0,this.gap-68)):-72*amount;
      f.x+=f.sign*dx;
      if(step.p>=1)f.dash=null
    }
    if(f.breaker&&(f.breaker.p+=dt/f.breaker.duration)>=1)f.breaker=null;
    f.stun=Math.max(0,f.stun-dt);
    f.glint=Math.max(0,f.glint-dt);f.chain=Math.max(0,f.chain-dt);
    f.parry=Math.max(0,f.parry-dt);f.parryRest=Math.max(0,f.parryRest-dt);
    f.riposte=Math.max(0,f.riposte-dt);f.patternTime=Math.max(0,f.patternTime-dt);
    if(!f.stun)f.thrown=false;
    f.link=Math.max(0,f.link-dt);
    if(!f.chain)this.breakChain(f);
    if(this.phase==='fight'){
      if(this.training&&f.recovery>0&&(f.recovery-=dt)<=0){
        f.hp=100;f.rage=f.burn=f.freeze=f.poison=f.frozen=f.shock=f.bound=0;f.spentRage=false;
      }
      f.rage=Math.max(0,f.rage-dt);
      this.triggerRage(f);
      f.freeze=Math.max(0,f.freeze-dt);
      f.cooldown=Math.max(0,f.cooldown-dt);
      f.frozen=Math.max(0,f.frozen-dt);
      f.shock=Math.max(0,f.shock-dt);
      f.bound=Math.max(0,f.bound-dt);
      if(f.burn>0)this.drain(f,'burn',dt,.4);
      if(f.poison>0)this.drain(f,'poison',dt,.5);
    }
    if(f.action){
      const a=f.action,prev=a.p;
      a.p+=dt*(f.freeze?.76:1)/a.duration;
      if(a.kind==='cast'){
        if(this.phase!=='fight'){f.action=null;return}
        if(f.id===8&&!f.bound){
          const lunge=p=>clamp((p-.14)/.34,0,1);
          f.x+=f.sign*Math.min(152*(lunge(a.p)-lunge(prev)),Math.max(0,this.gap-78))
        }
        if(!a.connected&&a.p>=castRelease)this.fire(f);
        if(a.p>=1)f.action=null;
        return
      }
      const adv=p=>clamp((p-.11)/.34,0,1);
      const technique=a.tech?.type==='skill';
      const advance=a.throw?8:technique?(a.tech.cost===35?46:96):moves[a.kind].advance+(a.linked?21:0);
      const boost=(adv(a.p)-adv(prev))*advance;
      f.x+=f.sign*Math.min(boost,Math.max(0,this.gap-68));
      if((f.id===7&&a.kind==='special'||a.tech?.bonus==='dash')&&prev<.24&&a.p>=.24){
        f.x+=f.sign*Math.max(0,this.gap-87);
      }
      if(!a.swing&&a.p>.24){a.swing=true;this.emit('swing',f)}
      if(a.p>=1){if(!a.connected)this.breakChain(f);f.action=null;}
    }
  }
  drain(f,status,dt,period){
    const prev=f[status];
    f[status]=Math.max(0,prev-dt);
    // Damage over time cannot cause an off-screen knockout.
    if(Math.ceil(f[status]/period)<Math.ceil(prev/period)&&f.hp>1)f.hp--;
  }
  fire(f){
    const art=Arts[f.id];
    f.action.connected=true;f.action.armor=false;
    f.cooldown=art.cooldown;
    if(f.id===7){
      f.x+=f.sign*Math.max(0,this.gap-105);
      f.bound=0
    }
    const from=f.x+f.sign*Math.min(40,this.gap*.30);
    const shot={...art,slot:f.slot,sign:f.sign,x:from,from,age:0,travel:0};
    this.shots.push(shot);
    this.emit('cast',f,shot)
  }
  projectiles(dt){
    // One cast per fighter can be in flight. Measure the path swept during
    // this tick rather than relying on a point sample at the destination.
    for(const s of this.shots){
      s.age+=dt;s.prev=s.x;
      s.travel=Math.min(s.range,s.age*s.speed);
      s.x=s.from+s.sign*s.travel;
    }
    if(this.shots.length===2){
      const [a,b]=this.shots;
      if(Math.abs(a.y-b.y)<25&&(b.prev-a.prev)*a.sign>=0&&(b.x-a.x)*a.sign<=0){
        this.shots.length=0;this.hold=.065;
        this.emit('castClash',a,b);return
      }
    }
    for(let i=this.shots.length-1;i>=0;i--){
      const s=this.shots[i],f=this.units[s.slot],d=this.units[1-s.slot];
      const intersects=(d.x-s.prev)*s.sign>=-14&&(d.x-s.x)*s.sign<=14;
      const clears=d.y>(s.kind==='wave'?18:s.y-11)||d.crouch&&s.y>90;
      if(intersects&&!clears){
        this.shots.splice(i,1);
        this.castHit(f,d,s);
        if(this.phase!=='fight')return
      }else if(s.travel>=s.range||s.x<0||s.x>640)this.shots.splice(i,1);
    }
  }
  castHit(f,d,s){
    const block=!!d.guard,perfect=block&&d.parry>0;
    const damage=block?(perfect?0:s.kind==='cleaver'?4:0):Math.round(s.damage*(f.slot?this.cpu.scale:1));
    s.damage=damage;s.perfect=perfect;s.block=block;
    if(block){
      this.breakChain(f);
      d.knock=perfect?0:f.sign*160;
      if(perfect){d.parry=0;d.riposte=.8}
      this.charge(d,(perfect?28:12)+(d.id===9?12:0));
    }else{
      d.frozen=d.shock=d.riposte=d.guardTime=d.duck=0;
      d.action=d.dash=d.breaker=d.warning=null;
      d.crouch=d.thrown=false;d.walk=0;
      d.hitKind='punch';d.glint=.085;d.stun=.34;d.knock=f.sign*125;
      if(d.slot)d.rest=Math.max(d.rest,.25);
      else this.queued=null;
      this.breakChain(d);
      f.history.length=0;f.link=0;f.combo++;f.chain=1.15;f.priorHit='cast';
      this.charge(d,damage+4);this.charge(f,11);
      switch(s.kind){
        case 'hook':d.knock=-f.sign*Math.max(0,this.gap-77)*9.5;d.stun=.61;break;
        case 'spirit':f.hp=Math.min(100,f.hp+Math.min(7,d.hp));break;
        case 'shock':d.shock=d.stun=.61;this.charge(d,-20);break;
        case 'cleaver':d.knock=f.sign*470;d.stun=.41;break;
        case 'dart':d.poison=3;break;
        case 'fire':d.burn=3.2;d.knock=f.sign*310;break;
        case 'ice':d.frozen=d.stun=.9;d.freeze=2.2;d.knock=0;break;
        case 'mirror':d.stun=.50;d.knock=0;break;
        case 'claw':d.vy=235;d.stun=.46;break;
        case 'wave':d.vy=315;d.stun=.55;d.hitKind='uppercut';break;
        case 'thread':d.bound=1.8;d.knock=0;break;
        case 'trident':{
          const loss=Math.min(d.energy,25);this.charge(d,-loss);this.charge(f,loss);
          d.knock=f.sign*735;d.stun=.45;break
        }
      }
      d.stunMax=d.stun;
    }
    d.hp=Math.max(this.training?1:0,d.hp-damage);
    if(damage)d.recovery=s.kind==='dart'||s.kind==='fire'?3.6:2;
    this.hold=perfect?.091:block?.05:.098;
    this.last={f,d,kind:'cast',damage,block,perfect,shot:s};
    this.emit('castHit',f,d,s,block);
    if(d.hp===0)this.resolve(f.slot);
    else this.triggerRage(d);
  }
  bounds(){
    const [a,b]=this.units;
    a.x=clamp(a.x,50,525);b.x=clamp(b.x,115,590);
    if(this.gap<65){
      a.x=clamp((a.x+b.x-65)/2,50,525);
      b.x=a.x+65;
    }
  }
  // Throws are interruptible before the bind. Once caught, the victim has
  // a fixed break window even if the match is running on a slow phone.
  bind(f,d){
    if(d.action?.throw&&d.action.p>.20){this.clash(f,d);return}
    f.action.connected=true;f.action.p=.43;
    this.grab={f,d,left:.34,span:.34};
    this.queued=null;
    d.action=d.warning=d.dash=d.breaker=null;d.grabbed=true;d.guard=d.crouch=false;d.parry=d.guardTime=d.duck=0;
    f.knock=d.knock=f.walk=d.walk=0;
    this.breakChain(d);this.breakChain(f);
    this.emit('grab',{f,d});
  }
  releaseGrab(escaped){
    const {f,d}=this.grab;
    this.grab=null;d.grabbed=false;
    if(escaped){
      f.action=null;f.stun=f.stunMax=.28;f.hitKind='parry';d.riposte=.7;
      f.knock=-f.sign*240;d.knock=-d.sign*90;
      this.emit('escape',{f,d});return;
    }
    f.action.p=.5;this.emit('throw',{f,d});
    this.impact(f,d,'uppercut',true)
  }
  clash(f,d){
    for(const unit of [f,d]){
      unit.action=unit.warning=null;unit.stun=unit.stunMax=.22;
      unit.hitKind='parry';unit.knock=-unit.sign*185;
      this.breakChain(unit);this.charge(unit,8);
    }
    this.queued=null;this.hold=.085;this.emit('clash',{f,d})
  }
  triggerRage(f){
    if(!f.spentRage&&f.hp<=25&&f.hp>0){
      f.spentRage=true;f.rage=6;
      this.emit('rage',f)
    }
  }
  apply(f,d,tech){
    switch(tech.bonus){
      case 'launch':d.vy=280;d.knock*=.4;break;
      case 'wall':d.knock=f.sign*670;break;
      case 'stun':d.stun=d.stunMax=.68;break;
      case 'pull':d.knock=d.sign*480;break;
      case 'heal':f.hp=Math.min(100,f.hp+7);break;
      case 'burn':d.burn=2.4;break;
      case 'cold':d.freeze=2.3;break;
      case 'charge':this.charge(f,20);break;
      case 'drain':{
        const amount=Math.min(20,d.energy);
        this.charge(d,-amount);this.charge(f,amount);break
      }
      case 'void':this.charge(d,-100);break;
      case 'open':f.riposte=1.36;break;
      case 'dash':d.knock=f.sign*27;d.stun=d.stunMax=.44;break;
    }
  }
  impact(f,d,kind,thrown=false){
    const move=moves[kind],special=kind==='special',block=d.guard&&!thrown;
    const action=f.action,tech=action.tech;
    const skill=tech?.type==='skill',combo=tech?.type==='combo';
    const air=!thrown&&!block&&!special&&!skill&&(!!f.y||!!d.y);
    const perfect=block&&d.parry>0;
    const counter=!block&&f.riposte>0;
    const chainBonus=!block&&!special&&!skill&&!thrown&&f.combo&&kind!==f.priorHit?Math.min(3,f.combo+1):0;
    const power=(thrown?17*f.damage:skill?tech.damage:action.fatal?40*f.damage:move.power*f.damage)*(f.slot?this.cpu.scale:1);
    let proc='',extra=0,gain=thrown?19:skill?0:move.gain;
    if(!block){
      if(!special)extra=chainBonus+(counter?5:0);
      if(combo)extra+=tech.power;
      if(air)extra+=3;
      if(f.id===0&&f.combo===2&&!skill&&!thrown){extra+=6;proc='Клеймо'}
      if(f.id===2&&kind==='punch'&&!skill){gain+=8;proc='Перегрузка'}
      if(f.id===8&&f.hp<=35){extra+=Math.round(power*.25);proc='Ярость'}
      if(f.rage)extra+=Math.round(power*.2);
    }
    const crush=f.id===3&&kind==='uppercut'&&this.gap<=88;
    const armored=d.action?.armor&&!block&&!special&&!tech&&!thrown;
    const damage=block?(perfect?0:special||crush?5:0):armored?Math.ceil((Math.round(power)+extra)*.5):Math.round(power)+extra;
    d.hp=Math.max(this.training?1:0,d.hp-damage);
    if(damage)d.recovery=2;
    action.connected=true;action.clean=!block;f.riposte=0;
    if(armored){
      d.action.armor=false;d.glint=.055;
      this.charge(f,gain);this.charge(d,damage+4);
      this.emit('armor',d,f);
    }else if(!block){
      d.frozen=d.shock=0;
      d.stun=d.stunMax=thrown?.6:move.stun;d.action=d.warning=d.dash=d.breaker=null;d.guardTime=d.duck=0;
      d.crouch=false;d.riposte=0;d.thrown=thrown;
      d.knock=f.sign*(thrown?770:move.push*10);
      if(d.slot){d.rest=Math.max(d.rest,.15);if(special)d.retreat=0}
      else this.queued=null;
      this.breakChain(d);
      f.combo++;f.chain=1.15;f.priorHit=kind;
      if(skill||special||thrown){
        f.history.length=0;f.link=0
      }else{
        if(!f.link)f.history.length=0;
        f.history.push(kind);
        if(f.history.length>4)f.history.shift();
        f.link=combo?0:f.chain;
      }
      d.glint=.075;d.hitKind=kind;
      if(thrown)d.vy=296;
      else if(special)d.vy=216;
      else if(kind==='uppercut')d.vy=249;
      else if(air&&f.y&&!d.y){
        d.vy=205;d.knock*=.55;
      }
      if(f.slot&&!thrown&&!tech&&f.combo<3&&d.hp>0){
        const odds=f.combo===1?[.30,.55,.80]:[0,.21,.45];
        action.follow=(this.training&&f.combo===1)||this.rand()<odds[this.level]
      }
      this.charge(d,damage+4);
      if(f.id===1&&kind==='lowkick'&&!skill){
        const stolen=Math.min(d.energy,12);gain+=stolen;this.charge(d,-stolen);proc='Кража заряда'
      }
      if(f.id===4&&special){f.hp=Math.min(100,f.hp+10);proc='Исцеление'}
      if(f.id===5&&(kind==='lowkick'||special)){d.burn=1.6;proc='Горение'}
      if(f.id===6&&(!thrown&&kind==='uppercut'||special)){d.freeze=1.95;proc='Иней'}
      if(f.id===10&&kind==='lowkick'){d.knock=d.sign*360;proc='Притяжение'}
      if(f.id===11&&special){this.charge(d,-100);proc='Поглощение'}
      this.charge(f,gain);
      if(tech)this.apply(f,d,tech);
      if(air&&d.y>0&&d.hp>0){
        // Two diminishing rebounds, then a spike. Capping the apex keeps
        // launched targets in the grounded hitboxes and prevents flight loops.
        ++d.juggles;
        if(d.juggles<=2){
          const peak=d.juggles===1?52:42;
          d.vy=Math.min(d.juggles===1?190:143,Math.sqrt(Math.max(0,2080*(peak-d.y))));
          d.knock*=.48;
        }else d.vy=-310;
        this.emit('juggle',{f,d,count:d.juggles})
      }
    }else{
      d.knock=-d.sign*(special?305:145);f.knock=-f.sign*115;
      if(crush&&!perfect)proc='Пробой';
      if(perfect){
        d.parry=0;d.riposte=.8;d.knock=0;
        f.stun=f.stunMax=.28;f.action=null;f.knock=-f.sign*75;
      }
      const reply=f.repeated>=3?1:this.level===1?.62:.87;
      if(d.slot&&d.hp>0&&this.level&&!special&&(!this.training||this.dummy==='attack')&&this.rand()<reply){
        const heavy=d.energy===100&&f.repeated>=3;
        this.warn(d,heavy?'special':'kick',heavy?.18:f.repeated>=3?.13:.19);
        d.warning.reply=true;
        f.stun=f.stunMax=f.repeated>=3?.34:.31;f.action=null;f.knock=-f.sign*70;d.knock=-d.sign*70;
      }
      if(f.stun>0)f.hitKind='parry';
      this.charge(d,(perfect?28:14)+(d.id===9?12:0));
      this.charge(f,Math.round(move.gain/3));
      this.breakChain(f);
    }
    this.hold=thrown?.14:perfect?.091:block?.05:special?.14:kind==='uppercut'?.108:kind==='kick'?.095:.067;
    this.last={f,d,kind,damage,block,perfect,counter,chainBonus,proc,thrown,air,tech,fatal:!!action.fatal};
    this.emit('hit',this.last);
    if(tech&&!block)this.emit('technique',{f,d,tech});
    if(d.hp===0)this.resolve(f.slot);
    else this.triggerRage(d);
  }
  collision(f,tolerance=0){
    const d=this.units[1-f.slot],a=f.action;
    if(!a||a.kind==='cast'||a.connected||a.p+tolerance/a.duration<contactStart||a.p>=contactEnd)return false;
    if(a.throw)return this.gap<=throwReach&&f.y===0&&d.y===0&&d.stun<=0;
    const kind=a.kind;
    if(kind==='punch'&&d.crouch)return false;
    const height=kind==='lowkick'?14:kind==='special'||kind==='uppercut'||a.air?95:61;
    return this.gap<=moves[kind].reach&&Math.abs(f.y-d.y)<height
  }
  resolve(w){
    this.shots.length=0;this.winner=w;
    if(w>=0)this.wins[w]++;
    this.finished=w>=0&&this.wins[w]===(this.survival?1:2);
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
      if(this.elapsed>(this.training?.36:1.8))this.mode('fight');return;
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
      if(t>=1.24&&!this.fin.hit){this.fin.hit=true;this.hold=.17;this.emit('shatter',this.fin.type,b)}
      if(t>=3.1)this.mode('result');
      return;
    }
    if(this.phase!=='fight')return;
    if(this.grab){
      const g=this.grab;
      g.left-=dt;
      if(g.left<=0){
        const escaped=g.d.slot&&(!this.training||this.dummy==='attack')&&this.rand()<[.04,.22,.38][this.level];
        this.releaseGrab(escaped)
      }
      return;
    }
    if(!this.training)this.time=Math.max(0,this.time-dt);
    if(this.time===0){this.resolve(a.hp===b.hp?-1:a.hp>b.hp?0:1);return}
    for(const f of this.units){f.walk=0;this.motion(f,dt)}
    this.player(a,keys,dt);this.brain(b,a,dt);
    for(const f of this.units){
      if(f.bound)f.walk=0;
      const step=f.walk*dt*(f.freeze?.54:1);
      f.x+=step;
      f.stride+=step*f.sign/11;
    }
    this.bounds();
    if(this.shots.length){this.projectiles(dt);if(this.hold>0||this.phase!=='fight')return}
    const hitA=this.collision(a),hitB=this.collision(b);
    if(!hitA&&!hitB)return;
    // Four frames at 120 Hz absorb small timing differences on simultaneous taps.
    const grace=a.repeated>=3||b.repeated>=3?0:.0334;
    if(this.collision(a,grace)&&this.collision(b,grace)){this.clash(a,b);return}
    const f=hitA?a:b,d=hitA?b:a;
    if(f.action.throw)this.bind(f,d);
    else this.impact(f,d,f.action.kind);
  }
}
globalThis.Arts=Arts;
globalThis.FrameData=FrameData;
globalThis.Techniques=Techniques;
globalThis.Duel=Duel;
globalThis.CAST=CAST;
})();
