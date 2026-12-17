(()=>{
'use strict';
const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)];
const game=$('#game'),world=$('#world'),ctx=world.getContext('2d',{willReadFrequently:true}),dust=$('#dust'),air=dust.getContext('2d');
const sky=$('#sky'),ctl=$('#controls'),finish=$('#finish'),over=$('#overlay');
const note=$('#note'),chain=$('#chain'),warning=$('#telegraph'),callout=$('#callout'),special=$('[data-key=special]');
const side=all('.side').map(el=>({name:el.querySelector('b'),hp:el.querySelector('.hp'),fill:el.querySelector('.hp i'),trail:el.querySelector('.hp div'),dots:[...el.querySelectorAll('.names i')],energy:el.querySelector('.energy'),charge:el.querySelector('.energy i')}));
const model=$('#model').getContext('2d',{willReadFrequently:true}),screen=$('#cut'),scan=$('#bone').getContext('2d');
const move=$('#move'),knob=$('#knob'),roster=$('#roster'),next=$('#next');
const clamp=(n,min=0,max=1)=>Math.max(min,Math.min(max,n)),rand=Math.random;
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
const opts={audio:true,blood:true,shake:!reduced,hints:true,xray:true};
let hero=0,enemy=1,arena=0,level=0,view='home',dialog='',duel=null,clock=0,acc=0,last=0,paused=false,tip=0,chainTime=0;
let width,height,portrait,stageRatio=1,cam=320,zoom=1,flare=0,impactColor='#ff633d',flash='',flashTime=0,bell=false;
let selected=0,pickingEnemy=false,cup=false,pending=null,activeStage=0,matchStep=0,champion=false;
let previewStart=0,stickId=null,stickX=0,stickY=0,jumped=false,film=null;
const keys={},contacts=new Map(),parts=[],spots=[],bursts=[];
const modes={help:['#helpContent','КАК ИГРАТЬ'],settings:['#settings','НАСТРОЙКИ'],pause:['#pauseMenu','ПАУЗА'],result:['#result',''],profile:['#dossier',''],replace:['#replaceRun','НОВЫЙ ТУРНИР']};
const {stages,tints,bios,itinerary}=League,book=League.restore();
const unlocked=id=>id!==11||book.open;
try{
 const saved=JSON.parse(localStorage.getItem('br-settings-v1'));
 if(saved){
   for(const k of Object.keys(opts))if(typeof saved[k]==='boolean')opts[k]=saved[k];
   if(Number.isInteger(saved.hero)&&CAST[saved.hero]&&unlocked(saved.hero))hero=saved.hero;
   if([0,1,2].includes(saved.level))level=saved.level;
   if(Number.isInteger(saved.arena)&&stages[saved.arena])arena=saved.arena;
   if(Number.isInteger(saved.enemy)&&CAST[saved.enemy]&&unlocked(saved.enemy))enemy=saved.enemy;
 }
}catch{}
function save(){try{localStorage.setItem('br-settings-v1',JSON.stringify({...opts,hero,level,enemy,arena}))}catch{}}
function write(el,t){if(el.textContent!==String(t))el.textContent=t}
function syncPrefs(){
 sound.setEnabled(opts.audio);
 $('#audio use').setAttribute('href',opts.audio?'#volume':'#muted');
 $('#audio').setAttribute('aria-label',opts.audio?'Выключить звук':'Включить звук');
 for(const b of all('[data-opt]')){
   const on=opts[b.dataset.opt];b.setAttribute('aria-pressed',String(on));write(b.querySelector('span'),on?'ВКЛ':'ВЫКЛ')
 }
 $('#fullscreen').hidden=!document.fullscreenEnabled;
}
function toggle(k){
 opts[k]=!opts[k];
 if(k==='blood'&&!opts[k]){spots.length=0;parts.length=0}
 if(k==='xray'&&!opts.xray)endFilm();
 syncPrefs();save();sound.play('select')
}
function face(el,id){
 el.style.setProperty('--pos',(id%4*100/3)+'% '+(Math.floor(id/4)*50)+'%')
}
function mark(b,on){b.setAttribute('aria-pressed',String(on))}
for(const f of CAST){
 const b=document.createElement('button');b.className='entry';
 b.innerHTML='<i class="face"></i><span></span>';face(b.firstChild,f.id);write(b.lastChild,f.name);
 b.onclick=()=>select(f.id);roster.append(b)
}
for(const [i,name] of stages.entries()){
 const b=document.createElement('button');b.setAttribute('aria-label',name);b.dataset.map=i;
 b.onclick=()=>{arena=i;sound.play('select');setup()};$('#maps').append(b)
}
function select(id,mute=false){
 if(pickingEnemy&&id===hero)return;
 selected=id;previewStart=clock;
 [...roster.children].forEach((b,i)=>{
   mark(b,i===id);b.disabled=pickingEnemy&&hero===i;b.classList.toggle('locked',!unlocked(i));
   b.setAttribute('aria-label',CAST[i].name+(unlocked(i)?'':' — откроется после турнира'));
 });
 $('#watch').hidden=!unlocked(id);
 $('#bio').style.setProperty('--tint',tints[id]);
 write($('#heroName'),CAST[id].name);write($('#epithet'),bios[id][0]);
 write($('#pickTitle'),pickingEnemy?'СОПЕРНИК':'ВЫБЕРИ БОЙЦА');
 next.disabled=!unlocked(id);write(next,next.disabled?'ВЫИГРАЙ ТУРНИР':pickingEnemy?'ВЫБРАТЬ':'ДАЛЕЕ');
 if(!mute){sound.play('select');sound.voice(id,'select')}
}
function profile(){
 const f=CAST[selected];face($('#dossier i'),selected);write($('#life'),bios[selected][1]);
 write($('#metrics'),'Сила  '+Math.round(f.damage*100)+'   ·   Скорость  '+f.speed+'   ·   Темп  '+Math.round(100/f.rate));
 write($('#skill'),f.special);write($('#perk'),f.perk);modal('profile')
}
function resumeButton(){
 const r=book.run;
 game.classList.toggle('with-cup',!!r);
 $('#resumeCup').hidden=!r;
 if(r)write($('#resumeCup'),'ПРОДОЛЖИТЬ ТУРНИР  ·  '+(r.step+1)+'/5')
}
function currentRun(){return book.run&&book.run.hero===hero&&book.run.level===level?book.run:null}
function setup(){
 if(enemy===hero||!unlocked(enemy))enemy=hero===1?0:1;
 if(!pending||pending.hero!==hero||pending.level!==level)pending=currentRun()||League.fresh(hero,level);
 const pendingStep=pending.step,who=cup?pending.path[pendingStep]:enemy;
 const stage=cup?itinerary[pendingStep]:arena;
 sky.dataset.map=stage;sky.style.transform='';
 for(const b of all('[data-level]'))mark(b,+b.dataset.level===level);
 for(const b of all('[data-mode]'))mark(b,(b.dataset.mode==='cup')===cup);
 for(const b of all('#maps button'))mark(b,+b.dataset.map===arena);
 face($('#yourSide i'),hero);face($('#theirSide i'),who);
 write($('#yourSide strong'),CAST[hero].name);write($('#theirSide strong'),CAST[who].name);
 $('#theirSide').disabled=cup;
 write($('#theirSide span'),cup?(who===11?'БОСС':'БОЙ '+(pendingStep+1)+' / 5'):'СМЕНИТЬ');
 $('#maps').hidden=cup;$('#ladder').hidden=!cup;
 write($('#arenaLabel'),cup?(pendingStep===4?'Финал · Бездна':'Приз за турнир — Зарвех'):'Арена · '+stages[arena]);
 const ladder=$('#ladder');ladder.replaceChildren();
 if(cup)pending.path.forEach((id,i)=>{
   const pic=document.createElement('i');pic.className='face '+(i===pendingStep?'current':i<pendingStep?'done':'');
   pic.title=CAST[id].name;face(pic,id);ladder.append(pic)
 });
 write($('#battle'),cup?(currentRun()?'ПРОДОЛЖИТЬ':'НАЧАТЬ'):'В БОЙ');
 save()
}
function kickOff(){
 if(cup&&!currentRun()&&book.run){modal('replace');return}
 if(cup&&!currentRun()){book.run=pending;League.write(book)}
 go('rematch')
}
function outcome(d){
 const won=d.winner===0;
 champion=false;
 if(cup&&won){
   champion=League.victory(book);pending=null;League.write(book)
 }
 write($('#score'),d.wins.join('  :  '));
 $('#progress').hidden=!cup;
 if(cup)write($('#progress'),champion?'Зарвех доступен для игры':won?'Следующий соперник — '+CAST[book.run.path[book.run.step]].name:'Путь сохранён до боя '+(matchStep+1)+' из 5');
 write($('#rematch'),champion?'НОВЫЙ ТУРНИР':cup&&won?'СЛЕДУЮЩИЙ БОЙ':'РЕВАНШ');
 modal('result');sound.play(won?'win':'loss');sound.voice(d.units[d.winner].id,'win')
}
function clear(){
 for(const k of Object.keys(keys))delete keys[k];
 contacts.clear();stickId=null;stickX=stickY=0;jumped=false;
 move.classList.remove('active');knob.style.removeProperty('--dx');knob.style.removeProperty('--dy');
 for(const b of all('[data-key]'))b.classList.remove('held');
 if(duel)duel.queued=null;
}
function modal(name=''){
 clear();dialog=name;over.hidden=!name;
 const visible=view==='fight'&&!name;
 ctl.hidden=!visible||!['intro','fight'].includes(duel?.phase);
 $('#stop').hidden=!visible||duel?.phase==='result';
 $('#utilities').hidden=!!name;
 paused=!!name&&view==='fight';
 sound.suspend(document.hidden);
 if(paused||film||duel?.phase==='choice')sound.music('silence');else sound.music(view==='fight'?'fight':'menu');
 if(paused&&film)sound.stopFilm();
 screen.inert=!!name;
 game.querySelectorAll('.view,#utilities').forEach(el=>{el.inert=!!name||!!film});
 if(!name)return;
 for(const [k,[selector]] of Object.entries(modes))$(selector).hidden=name!==k;
 $('#exit').hidden=name==='result';
 $('#okay').hidden=['pause','result'].includes(name);
 write($('#okay'),name==='settings'?'ГОТОВО':name==='replace'?'ОТМЕНА':'ПОНЯТНО');
 let heading=modes[name][1];
 if(name==='result')heading=champion?'ТУРНИР ПРОЙДЕН':duel.winner===0?'ПОБЕДА':'ПОРАЖЕНИЕ';
 if(name==='profile')heading=CAST[selected].name.toUpperCase();
 write($('#modalHeading'),heading);$('#dialog').scrollTop=0
}
function back(){
 if(film?.preview){endFilm();return}
 if(dialog==='result'){go('home');return}
 if(dialog){modal(view==='fight'&&dialog!=='pause'?'pause':'');return}
 if(view==='fight')go('pause');
 else if(view==='match')go('roster');
 else if(view==='choose')go(pickingEnemy?'setup':'home')
}
function go(where){
 sound.start();
 if(['home','roster','opponent','setup'].includes(where)){
   const old=view;
   view=where==='home'?'home':where==='setup'?'match':'choose';game.dataset.view=view;duel=null;
   if(film)endFilm();champion=false;
   modal();sound.play(where==='home'?'select':'confirm');
   sky.style.transform='';ctx.resetTransform();ctx.clearRect(0,0,640,360);
   if(view==='home'){cup=false;pending=null;resumeButton()}
   if(view==='choose'){
     pickingEnemy=where==='opponent';sky.dataset.map=0;
     if(old==='fight')cup=false;
     select(pickingEnemy?enemy:hero,true)
   }
   if(view==='match')setup();
   return;
 }
 if(where==='rematch'){
   const r=cup?book.run:null;
   if(cup&&!r){go('roster');return}
   matchStep=r?r.step:0;
   if(r){hero=r.hero;level=r.level}
   activeStage=r?itinerary[r.step]:arena;
   const rival=r?r.path[r.step]:enemy;
   view='fight';game.dataset.view=view;clear();film=null;acc=0;
   sky.dataset.map=activeStage;world.setAttribute('aria-label','Арена. '+stages[activeStage]);
   duel=new Duel(hero,level,onEvent,Math.random,rival);
   modal();resize();return;
 }
 if(where==='resume'){modal();sound.play('select');return}
 sound.play(where==='pause'?'pause':'select');modal(where);
}
document.addEventListener('pointerdown',()=>sound.start(),{once:true,capture:true});
$('#start').onclick=()=>go('roster');$('#battle').onclick=kickOff;
$('#return').onclick=back;$('#story').onclick=profile;$('#theirSide').onclick=()=>go('opponent');
next.onclick=()=>{
 if(!unlocked(selected))return;
 if(pickingEnemy)enemy=selected;else hero=selected;
 go('setup')
};
$('#rematch').onclick=()=>{if(champion){go('roster');cup=true}else go('rematch')};
$('#restartCup').onclick=()=>{book.run=pending;League.write(book);go('rematch')};
$('#resumeCup').onclick=()=>{if(book.run){cup=true;pending=book.run;go('rematch')}};
$('#config').onclick=()=>go('settings');$('#audio').onclick=()=>{sound.start();toggle('audio')};
$('#guide').onclick=()=>go('help');$('#stop').onclick=()=>go('pause');
$('#okay').onclick=$('#exit').onclick=back;
$('#fullscreen').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{}};
for(const b of all('[data-go]'))b.onclick=()=>go(b.dataset.go);
for(const b of all('[data-opt]'))b.onclick=()=>toggle(b.dataset.opt);
for(const b of all('[data-level]'))b.onclick=()=>{level=+b.dataset.level;setup();sound.play('select')};
for(const b of all('[data-mode]'))b.onclick=()=>{cup=b.dataset.mode==='cup';setup();sound.play('select')};
$('#brutal').onclick=()=>duel.choose();$('#mercy').onclick=()=>duel.choose(true);
function focusLost(){clear();pauseReel();if(view==='fight'&&!dialog)go('pause')}
document.addEventListener('visibilitychange',()=>{
 if(document.hidden)focusLost();
 sound.suspend(document.hidden);last=0;
});
window.addEventListener('blur',focusLost);
window.addEventListener('pagehide',()=>{focusLost();sound.suspend(true)});
window.addEventListener('pageshow',()=>sound.suspend(false));
document.addEventListener('contextmenu',ev=>{if(view==='fight')ev.preventDefault()});
const keymap={KeyA:'left',ArrowLeft:'left',KeyD:'right',ArrowRight:'right',ArrowDown:'down',KeyS:'down',ArrowUp:'jump',KeyW:'jump',KeyJ:'punch',KeyK:'kick',KeyL:'block',KeyI:'special',Space:'block'};
const pad=new Map(all('[data-key]').map(b=>[b.dataset.key,b]));
function directions(){
 const down=key=>[...contacts.values()].includes(key);
 keys.left=stickX<-.24||down('left');keys.right=stickX>.24||down('right');
 keys.down=stickY>.46||down('down');
 keys.axis=keys.left||keys.right?(down('left')||down('right')?1:clamp(Math.abs(stickX)*1.5,.4,1)):0;
 const x=stickId===null?+keys.right- +keys.left:stickX;
 const y=stickId===null?+keys.down- +down('jump'):stickY;
 knob.style.setProperty('--dx',x*53+'%');knob.style.setProperty('--dy',y*53+'%');
 move.classList.toggle('active',stickId!==null||!!x||!!y);
}
function drag(e){
 if(stickId!==e.pointerId)return;
 e.preventDefault();
 const b=move.getBoundingClientRect(),r=b.width*.32;
 const x=(e.clientX-b.left-b.width*.5)/r,y=(e.clientY-b.top-b.height*.5)/r;
 const m=Math.max(1,Math.hypot(x,y));
 stickX=x/m;stickY=y/m;
 if(stickY<-.55&&!jumped){jumped=true;duel.key('jump')}
 if(stickY>-.26)jumped=false;
 directions()
}
move.onpointerdown=e=>{
 if(stickId!==null||paused||film||e.button!==0)return;
 stickId=e.pointerId;try{move.setPointerCapture(stickId)}catch{}drag(e)
};
move.onpointermove=drag;
function liftFinger(e){
 release(e.pointerId);
 if(e.pointerId===stickId){stickId=null;stickX=stickY=0;jumped=false;directions()}
}
move.onlostpointercapture=liftFinger;
for(const type of ['pointerup','pointercancel'])window.addEventListener(type,liftFinger,true);
function press(id,key){
 if(view!=='fight'||paused||film||contacts.get(id)===key)return;
 contacts.set(id,key);keys[key]=true;pad.get(key)?.classList.add('held');directions();
 if(keys.down&&key==='kick')duel.key('lowkick');
 else if(keys.down&&key==='punch')duel.key('uppercut');
 else duel.key(key)
}
function release(id){
 const key=contacts.get(id);if(!key)return;
 contacts.delete(id);if([...contacts.values()].includes(key))return;
 keys[key]=false;pad.get(key)?.classList.remove('held');directions()
}
for(const [key,b] of pad){
 b.onpointerdown=e=>{
   e.preventDefault();if(e.button!==0)return;
   try{b.setPointerCapture(e.pointerId)}catch{}
   press(e.pointerId,key);
 };
 b.onlostpointercapture=liftFinger;
 b.onpointermove=e=>{
   if(!contacts.has(e.pointerId))return;
   const hit=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-key]')?.dataset.key;
   if(hit&&hit!==contacts.get(e.pointerId)){release(e.pointerId);press(e.pointerId,hit)}
 };
}
window.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.altKey||e.metaKey||e.repeat)return;
 if(film?.preview){
   if(e.code==='Escape'){e.preventDefault();endFilm()}
   else if(e.code==='KeyP'||e.code==='Space'){e.preventDefault();playReel.click()}
   else if(e.code==='ArrowRight'||e.code==='ArrowLeft'){
     e.preventDefault();film.seek(film.position+(e.code==='ArrowRight'?1:-1)/138);pauseReel();paintFilm()
   }
   return
 }
 if(e.code==='Escape'||e.code==='KeyP'){e.preventDefault();back();return}
 if(dialog)return;
 if(film){if(e.code==='Space'||e.code==='Enter'&&document.activeElement?.id!=='cutPause'){e.preventDefault();endFilm()}return}
 if(e.code==='Enter'&&view!=='fight'&&document.activeElement?.tagName!=='BUTTON'){
   e.preventDefault();if(view==='home')go('roster');else if(view==='choose')next.click();else kickOff();return
 }
 const offsets={ArrowLeft:-1,ArrowRight:1,ArrowUp:-4,ArrowDown:4};
 if(view==='choose'&&offsets[e.code]){
   let id=selected;do{id=(id+offsets[e.code]+12)%12}while(pickingEnemy&&id===hero);
   select(id);e.preventDefault();return;
 }
 if(view==='fight'&&keymap[e.code]){e.preventDefault();press(e.code,keymap[e.code])}
});
window.addEventListener('keyup',e=>release(e.code));
const seek=$('#seek'),playReel=$('#playReel'),slow=$('#slow'),track=$('#cutTrack i');
function syncReel(){
 const fixed=film.still;
 playReel.querySelector('use').setAttribute('href',fixed?'#play':'#pause');
 playReel.setAttribute('aria-label',film.finished?'Смотреть заново':fixed?'Продолжить просмотр':'Пауза просмотра');
 const slowed=film.speed===.5;
 mark(slow,slowed);write(slow,slowed?'½×':'1×');
 slow.setAttribute('aria-label',slowed?'Вернуть обычную скорость':'Замедлить вдвое')
}
function startFilm(f,d,preview=false){
 clear();
 film=new XRayFilm(f.id,d.id,f.sign||1,preview);
 write($('#cutHero'),f.name+'   /   X-RAY');write($('#cutLabel'),f.special);
 screen.style.setProperty('--ac',tints[f.id]);
 screen.hidden=false;
 $('#skip').hidden=$('#cutPause').hidden=preview;
 $('#closePreview').hidden=$('#playback').hidden=!preview;
 $('#cutTrack').hidden=preview;
 $('#fight').inert=$('#choose').inert=$('#utilities').inert=true;
 if(preview)syncReel();
 sound.music('silence');sound.play('xray');
 paintFilm()
}
function endFilm(){
 if(!film)return;
 const preview=film.preview;
 sound.stopFilm();film=null;screen.hidden=true;clear();
 $('#fight').inert=$('#choose').inert=$('#utilities').inert=!!dialog;
 if(!paused)sound.music(preview?'menu':'fight');
 if(preview)$('#watch').focus({preventScroll:true})
}
$('#watch').onclick=()=>{
 if(!unlocked(selected))return;
 const target=pickingEnemy?hero:enemy!==selected?enemy:selected===0?1:0;
 sound.start();startFilm(CAST[selected],CAST[target],true)
};
$('#closePreview').onclick=$('#skip').onclick=endFilm;
$('#cutPause').onclick=()=>go('pause');
function pauseReel(){
 if(!film?.preview)return;
 film.still=true;sound.stopFilm();syncReel()
}
playReel.onclick=()=>{
 if(!film?.preview)return;
 if(film.finished)sound.play('xray');
 film.toggle();if(film.still)sound.stopFilm();syncReel();paintFilm()
};
slow.onclick=()=>{
 if(!film?.preview)return;
 film.speed=film.speed===1?.5:1;
 if(film.finished)playReel.click();else syncReel()
};
seek.onpointerdown=pauseReel;
seek.oninput=()=>{
 if(!film?.preview)return;
 film.seek(Number(seek.value)/1000);pauseReel();paintFilm()
};
function paintFilm(){
 const t=film.position;
 if(film.preview){
   const value=Math.round(t*1000);
   seek.value=value;seek.style.setProperty('--scrub',value/10+'%')
 }else track.style.transform='scaleX('+t+')';
 screen.style.opacity=film.opacity;
 scan.setTransform(1,0,0,1,0,0);scan.globalAlpha=1;
 scan.clearRect(0,0,scan.canvas.width,scan.canvas.height);
 scan.save();boneScene(scan,film.hero,film.rival,film.sign,t,reduced||!opts.shake);scan.restore()
}
function cinema(dt){
 if(film.still)return;
 film.tick(dt,cue=>{
   sound.play(cue,film.hero);
   if(cue==='crack')sound.voice(film.rival,'hurt',true)
 });
 if(film.finished&&!film.preview){endFilm();return}
 paintFilm();
 if(film.finished)syncReel()
}
function resize(){
 const wasPortrait=portrait;
 width=game.clientWidth;height=game.clientHeight;portrait=width/height<=1.2;stageRatio=(world.clientWidth||width)/width;
 if(view==='fight'&&wasPortrait!==undefined&&wasPortrait!==portrait)focusLost();
 dust.width=480;dust.height=Math.round(480*height/width);
}
window.addEventListener('resize',resize);
new ResizeObserver(resize).observe(game);
const motes=Array.from({length:75},()=>({x:rand(),y:rand(),s:.5+rand()*1.25,speed:5+rand()*18,hot:rand()>.65}));
// Preserve all gameplay and input timing when the device misses frames.
let sparkleAt=-1,lite=reduced,frameDebt=0,stamp=0;
function adapt(now){
 if(lite||document.hidden||paused||!last)return;
 const elapsed=now-last;
 if(elapsed>0&&elapsed<750)frameDebt=clamp(frameDebt+(elapsed>42?1:-.35),0,16);
 if(frameDebt>=9){
   lite=true;
   dust.hidden=true;
   game.classList.add('lite');
   sky.style.transform='';
 }
}
function sparks(){
 if(lite||clock<sparkleAt)return;
 sparkleAt=clock+1/24;
 air.clearRect(0,0,dust.width,dust.height);
 if(reduced)return;
 const time=clock;
 for(const m of motes){
   const y=((m.y*dust.height-time*m.speed)%dust.height+dust.height)%dust.height;
   const x=(m.x*480+Math.sin(m.y*10+time)*6+time*3)%480;
   air.globalAlpha=clamp(Math.sin(y/dust.height*Math.PI)*.65+Math.sin(m.y*8+time*4)*.16);
   air.fillStyle=m.hot?'#ffd18a':'#ff5222';air.fillRect(x|0,y|0,Math.ceil(m.s),Math.ceil(m.s/1.5))
 }
}
function message(s,t=1.1){write(note,s);tip=t}
function title(s,t){flash=s;flashTime=t}
function onEvent(name,a,b){
 if(name==='phase'){
   if(a!=='fight')clear();finish.hidden=a!=='choice';ctl.hidden=!['intro','fight'].includes(a);
   write(warning,'');write(chain,'');write(note,'');tip=chainTime=0;
   if(a==='intro'){
     zoom=1;cam=320;bell=false;parts.length=0;spots.length=0;bursts.length=0;flare=0;
     for(const f of b.units)write(side[f.slot].name,f.name);
     sound.play('round');sound.voice(b.units[(b.round-1)%2].id,'intro');title('РАУНД '+b.round,1.14);
     if(cup)message('ТУРНИР · БОЙ '+(matchStep+1)+' / 5',1.64);
   }else if(a==='fight'){title('БОЙ!',.46);sound.play('bell')}
   else if(a==='ko'){
     sound.play('ko');title(b.winner===-1?'НИЧЬЯ':b.time===0?'ВРЕМЯ!':'НОКАУТ',1.45)
   }else if(a==='choice'){
     title('',0);sound.music('silence');sound.play('ready')
   }else if(a==='finish'){
     title('',0);sound.play('special')
   }else if(a==='result'){
     outcome(b)
   }
   return;
 }
 if(name==='jump')sound.play('jump');
 if(name==='swing')sound.play('whoosh',a.action.kind);
 if(name==='windup'&&a.action.kind==='special'){sound.play('windup');sound.voice(a.id,'special');message(a.special.toUpperCase()+'!',.8)}
 if(name==='warn'&&opts.hints)sound.play('warn');
 if(name==='need')message('ЗАРЯД '+a.energy+' / 100',.72);
 if(name==='charged'&&!a.slot){sound.play('charge');message('X-RAY ГОТОВ',1.3)}
 if(name==='hit'){
   const {f,d,kind,block,perfect}=a;
   const big=kind==='special',point=fighterContact(f,d,kind);
   if(f.action)f.action.contact=point;
   sound.play(perfect?'parry':block?'guard':kind);
   if(!block&&!big&&rand()<.52)sound.voice(d.id,'hurt');
   if(big&&!block&&opts.xray)startFilm(f,d);
   if(!block&&opts.blood)sound.play('blood');
   if(f.slot===0&&!block&&f.combo>1){write(chain,'КОМБО ×'+f.combo);chainTime=.89}
   if(a.perfect&&!d.slot)message('ИДЕАЛЬНЫЙ БЛОК',.68);
   else if(a.counter&&!f.slot)message('КОНТРАТАКА',.7);
   else if(a.proc&&!f.slot&&f.energy!==100)message(a.proc.toUpperCase(),.68);
   else if(block&&!d.slot)message('БЛОК',.45);
   smash(point.x,GROUND+point.y,Impact.hitStyle(a,tints[f.id]))
 }
 if(name==='shatter'){
   sound.play(opts.blood?'finish':'ko');
   smash(b.x-6,GROUND-(halves(a)?69:119),{s:1,guard:false,tone:'#ff452f',k:2.55,slope:0,kind:'finish'});
   flare=.21
 }
}
const GROUND=299;
const reds=['#65001e','#b00119','#f5021e','#ff291d','#ff4936','#c5051f'];
function splash(x,y,s,k,slope=0){
 if(!opts.blood)return;
 for(let i=0;i<(lite?14:22)*k;i++){
   const v=rand()*213*k;
   parts.push({x,y,vx:s*(v*.53*Math.cos(slope)+rand()*90-32),vy:v*.57*Math.sin(slope)-rand()*190-(k>2?84:5)+32,
    life:1.55,sz:1+Math.floor(rand()*Math.min(6,k*2.7+1)),color:reds[Math.floor(rand()*6)],z:GROUND+rand()*12-5})
 }
}
function smash(x,y,style){
 const {tone,k,s,guard,slope}=style;
 impactColor=tone;flare=guard?.035:k*.058;
 bursts.push({...style,x,y,life:guard?.18:.16+.032*k,t:0});
 for(let i=0;i<(lite?5:10)*k;i++){
   const a=slope+(rand()-.5)*(guard?5.8:3.4),speed=rand()*235+43;
   parts.push({x,y,vx:s*Math.cos(a)*speed,vy:Math.sin(a)*speed,sz:1+Math.floor(rand()*2),color:rand()>.45?tone:'#fff0af',life:.1+rand()*.21})
 }
 if(!guard)splash(x,y,s,k,slope)
}
function dynamics(dt){
 const slowed=duel.hold>0?.15:duel.phase==='finish'?.69:1;
 if((tip-=dt)<=0)write(note,'');
 if((chainTime-=dt)<=0)write(chain,'');
 if((flashTime-=dt)<=0)flash='';
 flare=Math.max(0,flare-dt);
 const d=dt*slowed;
 if(opts.blood&&duel.phase==='finish'&&duel.fin.hit){
   const f=duel.units[1],t=duel.elapsed-1.02;
   if(t<.5&&parts.length<180)splash(f.x+23*t,GROUND-(halves(duel.fin.type)?63:119)+t*60,1,.26);
   if(t>.75&&spots.length<370)spots.push({x:f.x+(rand()-.4)*105,y:GROUND+rand()*10-4,w:rand()*11,c:'#9f061a'})
 }
 for(let i=bursts.length-1;i>=0;i--)if((bursts[i].t+=d)>bursts[i].life)bursts.splice(i,1);
 for(let i=parts.length-1;i>=0;i--){
   const o=parts[i];o.x+=o.vx*d;o.y+=o.vy*d;o.vy+=(o.z?785:330)*d;o.life-=d;
   if(o.z&&o.y>=o.z){
     spots.push({x:o.x,y:o.z,w:o.sz*(1+rand()*2.9),c:rand()>.5?'#660d1e':'#8c0714'});
     if(spots.length>380)spots.shift();o.life=0
   }
   if(o.life<=0)parts.splice(i,1)
 }
}
function ellipse(x,y,w,h,c){
 ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(x,y,w,h,0,0,Math.PI*2);ctx.fill()
}
function effects(){
 for(const o of parts){
   ctx.fillStyle=o.color;
   ctx.fillRect(Math.round(o.x),Math.round(o.y),o.sz,o.sz);
   if(o.z){
     ctx.fillStyle='#830620';
     for(let j=1;j<=3;j++)ctx.fillRect(Math.round(o.x-o.vx*j*.011),Math.round(o.y-o.vy*j*.011),Math.ceil(o.sz*(1-.2*j)),Math.ceil(o.sz*(1-.2*j)));
     if(o.sz>3){ctx.fillStyle='#ff6645';ctx.fillRect(Math.round(o.x),Math.round(o.y),2,1)}
   }
 }
 for(const o of bursts)Impact.burst(ctx,o,reduced)
}
function aimAtOpponent(f){
 const a=f.action;
 return a?.contact||(a&&!a.connected?fighterContact(f,duel.units[1-f.slot],a.kind):null)
}
function body(f,pose,t=0,x=f.x,y=GROUND-f.y){
 drawFighter(ctx,f.id,x,y,f.sign,pose,t,clock,opts.blood?f.hp:100,{
   contact:aimAtOpponent(f),hitKind:f.hitKind,glint:f.glint,walk:f.walk*f.sign,stride:duel.phase==='finish'&&pose==='walk'?(f.x-duel.fin.sx)/11:f.stride,vy:f.vy,reduced
 })
}
function halves(id){return [1,2,4,7,10,11].includes(id)}
function split(f,t){
 if(!opts.blood){body(f,'down',clamp(t/.78));return}
 const hit=duel.fin.type;
 const drift=1;
 if(!halves(hit)){
   body(f,'headless',clamp(t/.86));
   const span=[1.12,1,1,.87,1,1.34,.98,1,.81,1.25][hit],b=clamp(t/span),u=clamp((t-span)/.51);
   const x=f.x-8+drift*(103*b+34*u),y=GROUND-14-110*(1-b)-(hit===5?125:hit===8?44:hit===9?108:81)*Math.sin(Math.PI*b)-23*Math.sin(Math.PI*u);
   ctx.save();ctx.translate(x,y);ctx.rotate((b*7+u*1.6)*drift);body(f,'head',0,0,0);ctx.restore()
 }else{
   const a=clamp(t/(hit===10?1.59:hit===2?.82:1.26)),b=clamp((t-.18)/.77);
   ctx.save();ctx.translate(f.x-6*b,GROUND-37*b);ctx.rotate(1.51*b);body(f,'lower',0,0,0);ctx.restore();
   ctx.save();ctx.translate(f.x+drift*(hit===7?83:hit===10?45:116)*a,GROUND-31-68*(1-a)-(hit===10?122:hit===4?55:90)*Math.sin(Math.PI*a));
   ctx.rotate((hit===7?7.94:hit===11?-1.8:1.82)*a*drift);body(f,'upper',0,0,99);ctx.restore()
 }
}
function renderUnit(f){
 const {phase,winner,elapsed:t,finished}=duel;
 if(phase==='intro'){body(f,'intro',clamp(t/1.52));return}
 if(f.freeze>0||f.burn>0){
   const cold=f.freeze>0,col=cold?'#65ddff':'#ff6119';
   for(let j=0;j<20;j++){
     const y=(clock*77+j*21)%117,x=f.x+Math.sin(j*21+clock)*34;
     ctx.fillStyle=j%3?col:'#fffabc';ctx.fillRect(Math.round(x),Math.round(GROUND-y-f.y),2,cold?3:6)
   }
 }
 if(phase==='ko'){
   if(t<.24&&f.action){body(f,f.action.kind,f.action.p);return}
   if(t<.24&&f.stun&&winner!==f.slot){body(f,'hurt',1-f.stun/f.stunMax);return}
   if(winner===-1){body(f,'idle');return}
   if(winner===f.slot)body(f,'win',clamp((t-.28)/1.21));
   else if(finished&&winner===0&&!f.hp)body(f,'dizzy');
   else body(f,'down',clamp((t-.18)/.95));return;
 }
 if(phase==='choice'){body(f,f.slot?'dizzy':'idle');return}
 if(phase==='finish'){
   if(f.slot){if(t<1.02)body(f,'dizzy');else split(f,t-1.02)}
   else if(t<.55)body(f,'walk');
   else if(t<1.71)body(f,'special',clamp((t-.55)/1.09));
   else body(f,'win',clamp((t-1.71)/1.3));return;
 }
 if(f.stun>0){body(f,'hurt',1-f.stun/f.stunMax);return}
 if(f.guard){body(f,'block');return}
 if(f.crouch){body(f,'crouch');return}
 if(f.warning){body(f,f.warning.kind,.13*(1-f.warning.left/f.warning.span));return}
 if(f.action){
   const a=f.action;
   if(!reduced)Impact.ribbon(ctx,f,aimAtOpponent(f),GROUND,tints[f.id]);
   if(a.kind==='special'&&a.p<.64&&!reduced){
     if(!lite)for(let i=2;i>0;i--){ctx.globalAlpha=.26-i*.077;body(f,a.kind,Math.max(0,a.p-i*.043),f.x-i*13*f.sign)}
     ctx.globalAlpha=1;
     ctx.lineWidth=2;ctx.strokeStyle=tints[f.id];
     for(let i=0;i<5;i++){
       const y=GROUND-43-i*17;
       ctx.beginPath();ctx.moveTo(f.x-54*f.sign,y+5);ctx.lineTo(f.x-100*f.sign-rand()*12,y+5);
       ctx.lineTo(f.x-80*f.sign,y+2);ctx.lineTo(f.x-129*f.sign,y);ctx.stroke()
     }
   }
   body(f,a.kind,a.p);return
 }
 body(f,f.y?'jump':f.walk?'walk':'idle')
}
function render(dt){
 const {units,phase,elapsed:t}=duel,[a,b]=units;
 const ratio=stageRatio,span=640/ratio;
 const [dx,dy,push]=opts.shake&&!reduced?Impact.impulse(bursts[bursts.length-1]):[0,0,0];
 const cinema=phase==='finish'||phase==='choice';
 const aim=(cinema?1.19:phase==='ko'?1.11:1)+push;
 const target=Math.min(aim,span/(duel.gap+181));
 zoom+=(target-zoom)*Math.min(1,dt*(push>0?16:6));
 // Keep the duel away from the touch pads as the fighters move into a corner.
 const midpoint=(a.x+b.x)*.5;
 const track=portrait?midpoint:320+(midpoint-320)*.78;
 cam+=(track-cam)*Math.min(1,dt*8.5);
 const tx=320-zoom*cam+dx,ty=227-zoom*227+dy;
 // Move the stage and characters together. Extend the arena for wide screens.
 const stageShift=(320-cam)*(portrait?.32:.126)+dx*.38;
 const sx=1+(portrait?.02:.09)+Math.max(0,zoom-1)*.52;
 const sy=1.02+Math.max(0,zoom-1);
 const yShift=47*(1-sy)+dy*.38;
 if(!lite)sky.style.transform='translate('+((stageShift|0)/6.4)+'%,'+((yShift|0)/3.6)+'%) scale('+sx.toFixed(3)+','+sy.toFixed(3)+')';
 ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,640,360);
 ctx.setTransform(zoom,0,0,zoom,tx,ty);ctx.imageSmoothingEnabled=false;
 for(const o of spots){ellipse(o.x,o.y,o.w,1.35,o.c)}
 for(const f of units){
   ellipse(f.x,GROUND+1,60-f.y*.23,6,'#11051996');ellipse(f.x,GROUND,41-f.y*.1,3,'#0e0618b3')
 }
 const front=a.action||phase==='finish'?a:b;
 renderUnit(front===a?b:a);renderUnit(front);
 if(phase==='finish'&&t>=.08&&t<2.44)ritual(ctx,a.id,b.x,GROUND-85,(t-.08)/2.36,reduced);
 effects();ctx.setTransform(1,0,0,1,0,0);
 if(!reduced&&flare>0){ctx.fillStyle=impactColor;ctx.globalAlpha=Math.min(.14,flare*.66);ctx.fillRect(0,0,640,360);ctx.globalAlpha=1}
 if(phase==='intro'&&t>1.18&&!bell){bell=true;title('ГОТОВ?',.58)}
 write(callout,flash);
 write($('#clock'),Math.ceil(duel.time));
 for(const f of units){
   const s=side[f.slot],hp='scaleX('+f.hp/100+')';
   s.fill.style.transform=hp;s.trail.style.transform=hp;
   s.hp.classList.toggle('danger',f.hp<=25);
   s.charge.style.transform='scaleX('+f.energy/100+')';
   s.energy.classList.toggle('full',f.energy===100);
   s.dots.forEach((v,i)=>v.classList.toggle('won',duel.wins[f.slot]>i));
 }
 special.classList.toggle('ready',a.energy===100);
 const alert=b.warning||b.action&&b.action.p<.408;
 write(warning,phase==='fight'&&alert&&opts.hints&&!a.guard?'БЛОК!':'');
 if(warning.textContent){
   const pos=.5+((b.x-cam)*zoom/640)*ratio;
   warning.style.left=clamp(pos*100,12,88)+'%';
 }
}
function frame(now){
 adapt(now);
 const dt=last?Math.min(.16,(now-last)/1000):1/60;last=now;
 if(!paused&&!document.hidden){
   clock+=dt;sparks();
   if(film){cinema(dt)}
   else if(view==='fight'){
     acc+=dt;
     while(acc>=1/120&&!paused&&!film){
       const held=duel.hold>0;
       duel.tick(1/120,keys);acc-=1/120;
       // Even a slow display must paint the contact frame before recovery.
       if(!held&&duel.hold>0)break
     }
     if(duel.phase!=='result'){dynamics(dt);render(dt)}
     if(film)acc=0;
   }else if(view==='choose'&&now-stamp>(lite?80:33)){
     stamp=now;model.clearRect(0,0,186,174);
     const elapsed=clock-previewStart;
     drawFighter(model,selected,93,167,1,elapsed<.98&&!reduced?'intro':'idle',clamp(elapsed/.98),clock,100)
   }
 }
 requestAnimationFrame(frame)
}
resize();syncPrefs();resumeButton();sound.music('menu');requestAnimationFrame(frame);
})();
