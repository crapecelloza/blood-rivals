(()=>{
'use strict';
const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)];
const game=$('#game'),world=$('#world'),pixel=world.getContext('2d',{willReadFrequently:true}),dust=$('#dust'),air=dust.getContext('2d');
let ctx=pixel;
const sky=$('#sky'),ctl=$('#controls'),finish=$('#finish'),over=$('#overlay');
const note=$('#note'),chain=$('#chain'),warning=$('#telegraph'),callout=$('#callout'),special=$('[data-key=special]');
const side=all('.side').map(el=>({name:el.querySelector('b'),hp:el.querySelector('.hp'),fill:el.querySelector('.hp i'),trail:el.querySelector('.hp div'),dots:[...el.querySelectorAll('.names i')],energy:el.querySelector('.energy'),charge:el.querySelector('.energy i')}));
const model=$('#model').getContext('2d',{willReadFrequently:true}),screen=$('#cut'),scan=$('#bone').getContext('2d');
const move=$('#move'),knob=$('#knob'),roster=$('#roster'),next=$('#next');
const clamp=(n,min=0,max=1)=>Math.max(min,Math.min(max,n)),rand=Math.random;
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
const opts={audio:true,blood:true,shake:!reduced,hints:true,xray:true,voices:85,music:65,quality:0,stick:100,opacity:100};
let hero=0,enemy=1,arena=0,level=0,view='home',dialog='',duel=null,clock=0,acc=0,last=0,paused=false,tip=0,chainTime=0;
let width,height,portrait,stageRatio=1,cam=320,zoom=1,flare=0,impactColor='#ff633d',flash='',flashTime=0,bell=false;
let selected=0,pickingEnemy=false,cup=false,pending=null,activeStage=0,matchStep=0,champion=false;
let previewStart=0,stickId=null,stickX=0,stickY=0,jumped=false,film=null;
const keys={},contacts=new Map(),parts=[],spots=[],bursts=[];
const modes={moves:['#movesContent','КОМБО'],records:['#records','КОЛЛЕКЦИЯ'],help:['#helpContent','КАК ИГРАТЬ'],settings:['#settings','НАСТРОЙКИ'],pause:['#pauseMenu','ПАУЗА'],result:['#result',''],profile:['#dossier',''],replace:['#replaceRun','НОВЫЙ ТУРНИР']};
const {stages,tints,bios,itinerary}=League,book=League.restore();
const unlocked=id=>id!==11||book.open;
try{
 const saved=JSON.parse(localStorage.getItem('br-settings-v1'));
 if(saved){
   for(const k of Object.keys(opts))if(typeof opts[k]==="boolean"&&typeof saved[k]==='boolean')opts[k]=saved[k];
   for(const [k,min,max] of [['voices',0,100],['music',0,100],['stick',75,125],['opacity',25,100],['quality',0,2]])
     if(Number.isInteger(saved[k]))opts[k]=clamp(saved[k],min,max);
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
const career=Records.read(book.open),pins=new Map(),dummies=['idle','guard','attack'],dummyText=['Стоит','Блокирует','Атакует'];
const plinth=$('#pedestal'),theatre=$('#theatre'),fx=document.createElement('canvas');
fx.id='impactLayer';fx.setAttribute('aria-hidden','true');
let graphics,orbit=0,spin=null,dirLast=0,dirTime=-100,dirEdge=0;
function fallback(err){
 console.error('Ошибка 3D',err);
 graphics?.hide();graphics=null;
 world.width=640;world.height=360;
 model.canvas.hidden=scan.canvas.hidden=world.hidden=false;theatre.hidden=true;
 delete game.dataset.graphics;
 write($('#rendererInfo'),'Классическая графика');
}
try{
 graphics=Forge.createGraphics({game,stage:$('#stage'),sky,plinth,cut:screen,classic:world,model:model.canvas,bone:scan.canvas,fx,backdrop:theatre})
}catch(err){fallback(err)}
function renderSettings(){
 return {clock,tints,reduced,lite,quality:opts.quality,skins:career.skins,blood:opts.blood}
}
plinth.onpointerdown=e=>{
 if(!graphics||spin||e.button!==0)return;
 spin={id:e.pointerId,x:e.clientX,from:orbit};plinth.setPointerCapture(e.pointerId)
};
plinth.onpointermove=e=>{if(spin?.id===e.pointerId)orbit=spin.from-(e.clientX-spin.x)*5/plinth.clientWidth};
plinth.onlostpointercapture=()=>{spin=null};
const weapons=['Секира палача','Костяной серп','Разрядные когти','Секач','Игла с ядом','Рукавица горна','Клинок из льда','Зеркальный катар','Когти','Боевой молот','Иглы на алых нитях','Трезубец'];
const castLabels=['КРЮК','ДУХ','ТОК','СЕКАЧ','ЯД','ОГОНЬ','ЛЁД','КАТАР','КОГТИ','РАЗЛОМ','НИТЬ','БЕЗДНА'];
const castPaths=[
 'M10 5a2 2 0 1 1 4 0a2 2 0 1 1-4 0M12 7v9a4 4 0 0 0 8 0v-4l-3 3M5 10l-2 2 2 2m4-4-2 2 2 2',
 'M8 20C-4 9 10 5 17 3Q13 7 19 10Q24 16 15 21l-2-4-3 3M7 12l3 2m4 0 3-2',
 'M13 2 4 14h7l-2 8 11-13h-7l3-7z',
 'M4 20 18 6M10 6l4-4 8 7c1 4-2 7-5 9l-8-8 3-2',
 'M18 3l3 3m-8 0 5 5M3 21l5-5m0-4 6-6 4 4-6 6-4-4zm2 2-2 2',
 'M12 2C14 9 4 9 5 16C6 24 19 24 20 15Q20 9 16 7L15 12Q16 4 12 2ZM12 21Q8 18 13 14Q16 19 12 21',
 'M12 2v20M3 7l18 10M3 17 21 7M9 4l3 3 3-3M9 20l3-3 3 3M4 11l3-2-1-4M18 5l-1 4 3 2M4 13l3 2-1 4M18 19l-1-4 3-2',
 'M2 22l6-6m-4-3 7 7M8 13l2-4 12-7-7 12-4 2zM13 11l4-4',
 'M3 19 6 8l5-5-5 11zM9 20l5-12 4-3-4 11zM15 21l5-11 2-2-2 9z',
 'M3 21 14 10M9 20 4 15M8 6l5-4 9 9-5 5-9-10zM15 5l-5 4',
 'M2 11Q12 1 22 11Q17 16 12 12Q6 6 3 16M5 4l13 17M6 22 19 2',
 'M12 22V2l-3 4m3-4 3 4M12 16Q4 14 4 6l3 3m5 7q8-2 8-10l-3 3'
];
const castButton=$('#castAction');
function setCast(id){
 castButton.style.setProperty('--ac',tints[id]);
 castButton.querySelector('path').setAttribute('d',castPaths[id]);
 write(castButton.querySelector('span'),castLabels[id]);
 castButton.setAttribute('aria-label',Arts[id].name);
}
let lineNo=Math.random()<.5?0:1,listenIndex=0;
function lineFor(id){return sound.lines[id][lineNo]}

const drill=$('#drill'),drillName=drill.querySelector('span'),drillSteps=drill.querySelector('i');
let mode='duel',dummy=0,run=null,counts=Records.empty(),finishKind='',finalX=320;
let highlightUntil=0,guideKey='',galleryHero=hero,archiveTab='stats',pinID=0,fromPause=false;
const training=()=>mode==='practice',survival=()=>mode==='survive';
function chooseMode(value){mode=value;cup=mode==='cup'}
function musicForView(){
 if(paused||film||duel?.phase==='choice')return 'silence';
 if(view==='home')return 'menu';
 if(view!=='fight')return 'select';
 if(duel?.phase==='finish')return 'finish';
 return duel?.enemy===11?'boss':'fight'
}
function prefs(){
 sound.volume(opts.music/100);sound.voices(opts.voices/100);
 game.style.setProperty('--padScale',opts.stick/100);
 game.style.setProperty('--padOpacity',opts.opacity/100);
 for(const slider of all('[data-slider]')){
   slider.value=opts[slider.dataset.slider];
   write(slider.nextElementSibling,slider.value+'%')
 }
 write($('#quality span'),['Авто','Экономное','Высокое'][opts.quality]);
}
for(const input of all('[data-slider]'))input.oninput=()=>{
 opts[input.dataset.slider]=Number(input.value);prefs();save()
};
function tuneQuality(){
 frameDebt=0;lite=reduced||opts.quality===1;
 dust.hidden=lite;game.classList.toggle('lite',lite);sky.style.transform=''
}
$('#quality').onclick=()=>{opts.quality=(opts.quality+1)%3;tuneQuality();prefs();save()};
function outfit(){
 const id=selected,has=!!career.victories[id],equipped=career.skins[id];
 const button=$('#outfit');
 button.disabled=!has;
 write(button,!has?'ОБЛИК ЗАКРЫТ':equipped?'ВЕРНУТЬ БАЗОВЫЙ':'НАДЕТЬ ОБЛИК');
 write($('#unlockSkin'),(has?(equipped?'Надет · ':'Доступен · '):'Победи этим бойцом, чтобы открыть ' )+'«'+Costume.names[id]+'»');
 write($('#weapon'),'Оружие · '+weapons[id]);
 const art=Arts[id];
 $('#artInfo').style.setProperty('--ac',tints[id]);
 write($('#artInfo strong'),art.name+' · '+castLabels[id]);
 write($('#artInfo p'),art.desc);
 write($('#artInfo span'),'Урон '+art.damage+'  ·  Перезарядка '+art.cooldown+' с  ·  Клавиша U');
 $('#seeDeath').hidden=!unlocked(id);
 $('#listenLine').disabled=!opts.audio||!opts.voices
}
$('#outfit').onclick=()=>{
 if(!career.victories[selected])return;
 career.skins[selected]=1-career.skins[selected];Records.save(career);previewStart=clock;
 modal();sound.play('confirm')
};
function openMoves(){
 pinID=view==='fight'?hero:selected;
 fromPause=dialog==='pause';
 modal('moves');
 MoveBook.show($('#movesContent'),pinID,pins.get(pinID)||null,tech=>{
   if(pins.get(pinID)?.id===tech.id)pins.delete(pinID);
   else pins.set(pinID,tech);
   guideKey='';highlightUntil=0;
   modal();sound.play('select');
   if(view==='fight')updateDrill(duel.units[0]);
   else syncPin()
 })
}
function syncPin(){
 const pinned=pins.has(selected);
 $('#openMoves').classList.toggle('pinned',pinned);
 $('#openMoves').hidden=pickingEnemy||!unlocked(selected);
 write($('#openMoves'),pinned?'✓ КОМБО':'КОМБО')
}
function updateDrill(f){
 const tech=pins.get(hero);
 const live=duel.phase==='fight'&&!film;
 drill.hidden=!live||(!training()&&!tech);
 $('#drillReset').hidden=!training()||!live;
 if(drill.hidden)return;
 const complete=highlightUntil>clock;
 const seq=tech?.type==='combo'?(f.history||[]):(keys.down?['down']:keys.right?['forward']:[]);
 const history=complete&&tech?tech.seq:seq;
 const cache=[hero,tech?.id,complete,history.join(',')].join('|');
 if(cache===guideKey)return;
 guideKey=cache;
 drill.classList.toggle('done',complete);drill.classList.toggle('empty',!tech);
 write(drillName,tech?(complete?'✓ ':'')+tech.name:'ВЫБРАТЬ КОМБО');
 if(tech)MoveBook.steps(drillSteps,tech,history);
 else drillSteps.replaceChildren()
}
$('#openMoves').onclick=$('#pauseMoves').onclick=drill.onclick=openMoves;
$('#dummy').onclick=()=>{
 dummy=(dummy+1)%3;duel.setDummy(dummies[dummy]);
 write($('#dummy'),'ЦЕЛЬ · '+dummyText[dummy].toUpperCase());sound.play('select')
};
$('#drillReset').onclick=()=>{
 if(!duel?.training||paused||film)return;
 clear();duel.resetPractice();highlightUntil=0;guideKey='';
 parts.length=bursts.length=spots.length=0;cam=320;zoom=1;
 write(chain,'');message('ПОЗИЦИИ СБРОШЕНЫ',.76)
};
function statRow(root,top,sub,active=true){
 const box=document.createElement('div'),b=document.createElement('b'),span=document.createElement('span');
 box.className='metric'+(active?'':' locked');write(b,top);write(span,sub);
 box.append(b,span);root.append(box)
}
function renderArchive(tab){
 archiveTab=tab;
 for(const b of all('[data-record]'))mark(b,b.dataset.record===tab);
 for(const id of ['stats','badges','gallery'])$('#'+id).hidden=tab!==id;
 const el=$('#'+tab),s=career;
 if(tab==='stats'){
   el.replaceChildren();
   const high=Math.max(...s.played),fav=high?CAST[s.played.indexOf(high)].name:'—';
   for(const [top,sub] of [
     [s.wins,'Победы'],[s.losses,'Поражения'],[fav,'Любимый боец'],[s.best,'Серия побед'],[s.survival,'Выживание'],[s.maxCombo,'Ударов подряд'],
     [s.combos,'Именные комбо'],[s.xray,'Рентген-атаки'],[s.throws,'Броски'],[s.parries,'Идеальные блоки'],[s.films.length+' / 41','Добивания'],[s.cups,'Турниры']
   ])statRow(el,top,sub)
 }else if(tab==='badges'){
   el.replaceChildren();
   for(const [name,desc,done] of Records.medals)statRow(el,(done(s)?'✓ ':'')+name,desc,done(s))
 }else gallery();
 $('#dialog').scrollTop=0
}
function gallery(){
 const grid=$('#galleryGrid'),clips=$('#galleryClips'),id=galleryHero;
 grid.replaceChildren();clips.replaceChildren();
 for(const actor of CAST){
   const b=document.createElement('button');b.className='face';face(b,actor.id);b.disabled=!unlocked(actor.id);
   b.setAttribute('aria-label',actor.name);mark(b,id===actor.id);
   b.onclick=()=>{galleryHero=actor.id;gallery()};grid.append(b)
 }
 write($('#galleryName'),CAST[id].name);
 const list=[{name:CAST[id].special,kind:'xray'},...Finales.list(id),...stages.map((s,i)=>({...Finales.stage(i),map:i}))];
 for(const item of list){
   const b=document.createElement('button'),kind=item.kind;
   const locked=kind!=='xray'&&!career.films.includes(Records.filmKey(id,kind,item.map));
   const label=kind==='stage'?stages[item.map]:kind==='xray'?'X-RAY':kind==='brutal'?'BRUTALITY':'FATALITY';
   const mark=document.createElement('span'),title=document.createElement('strong');
   write(mark,label);write(title,(locked?'':'▶  ')+item.name);b.append(mark,title);
   b.disabled=locked;
   b.onclick=()=>{
     modal();
     const target=id===enemy?(id===0?1:0):enemy;
     startFilm(CAST[id],CAST[target],true,item)
   };
   clips.append(b)
 }
}
$('#archive').onclick=()=>{galleryHero=hero;modal('records');renderArchive(archiveTab)};
for(const b of all('[data-record]'))b.onclick=()=>renderArchive(b.dataset.record);
function finishPanel(){
 const root=$('#finalChoices');root.replaceChildren();
 for(const option of [...Finales.list(hero),Finales.stage(activeStage),{kind:'mercy',name:'Пощадить'}]){
   const b=document.createElement('button'),kind=option.kind;
   b.dataset.kind=kind;
   const label={a:'FATALITY I',b:'FATALITY II',brutal:'BRUTALITY',stage:'АРЕНА',mercy:'ОТПУСТИТЬ'}[kind];
   b.disabled=kind==='brutal'&&!counts.combos;
   const small=document.createElement('small'),title=document.createElement('b');
   write(small,label);write(title,b.disabled?'Нужно комбо':option.name);b.append(small,title);
   b.onclick=()=>{if(duel.phase==='choice'&&!paused){finishKind=kind;duel.choose(kind==='mercy')}};
   root.append(b)
 }
}
function intro(d){
 const speaker=d.units[(d.round-1)%2],id=speaker.id;
 setCast(d.hero);
 if(d.round!==2)lineNo=1-lineNo;
 if(!training()){
   face($('#introCard i'),id);$('#introCard').style.setProperty('--tint',tints[id]);
   write($('#introCard b'),speaker.name);write($('#introCard span'),lineFor(id));
   $('#entrance').hidden=false;
   sound.say(id,lineFor(id));
 }else $('#entrance').hidden=true;
 title(training()?'ТРЕНИРОВКА':survival()?'БОЙ '+(run.wins+1):'РАУНД '+d.round,1.14);
}
function playFinal(c,actor,rival,map,kind,t,x,y){
 Finales.draw(c,{hero:actor,rival,arena:map,kind,t:clamp(t),x,y,blood:opts.blood,reduced,lite,skin:career.skins[actor]})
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
 orbit=0;spin=null;
 if(pickingEnemy&&id===hero)return;
 selected=id;previewStart=clock;
 [...roster.children].forEach((b,i)=>{
   mark(b,i===id);b.disabled=pickingEnemy&&hero===i;b.classList.toggle('locked',!unlocked(i));
   b.setAttribute('aria-label',CAST[i].name+(unlocked(i)?'':' — откроется после турнира'));
 });
 syncPin();$('#watch').hidden=!unlocked(id);
 $('#bio').style.setProperty('--tint',tints[id]);
 write($('#heroName'),CAST[id].name);write($('#epithet'),Arts[id].name);
 write($('#pickTitle'),pickingEnemy?'СОПЕРНИК':'ВЫБЕРИ БОЙЦА');
 next.disabled=!unlocked(id);write(next,next.disabled?'ВЫИГРАЙ ТУРНИР':pickingEnemy?'ВЫБРАТЬ':'ДАЛЕЕ');
 if(!mute){sound.play('select');sound.voice(id,'select')}
}
function profile(){
 const f=CAST[selected];face($('#dossier i'),selected);write($('#listenLine'),'РЕПЛИКА');
 write($('#life'),(selected?bios[selected][0]:'Палач в стальной маске')+'. '+bios[selected][1]);
 write($('#metrics'),'Сила  '+Math.round(f.damage*100)+'   ·   Скорость  '+f.speed+'   ·   Темп  '+Math.round(100/f.rate));
 write($('#skill'),'X-Ray · '+f.special);write($('#perk'),f.perk);outfit();modal('profile')
}
function resumeButton(){
 const r=book.run;
 game.classList.toggle('with-cup',!!r);
 $('#resumeCup').hidden=!r;
 if(r)write($('#resumeCup'),'ПРОДОЛЖИТЬ ТУРНИР  ·  '+(r.step+1)+'/5')
}
function currentRun(){return book.run&&book.run.hero===hero&&book.run.level===level?book.run:null}
function setup(){
 $('#match').dataset.mode=mode;
 if(enemy===hero||!unlocked(enemy))enemy=hero===1?0:1;
 if(!pending||pending.hero!==hero||pending.level!==level)pending=currentRun()||League.fresh(hero,level);
 const pendingStep=pending.step,who=cup?pending.path[pendingStep]:enemy;
 const stage=cup?itinerary[pendingStep]:arena;
 sky.dataset.map=stage;sky.style.transform='';
 for(const b of all('[data-level]')){
   const i=+b.dataset.level;
   mark(b,i===(training()?dummy:level));
   write(b,training()?dummyText[i].toUpperCase():['НОВИЧОК','БОЕЦ','МАСТЕР'][i])
 }
 $('#levels').setAttribute('aria-label',training()?'Поведение соперника':'Сложность');
 for(const b of all('[data-mode]'))mark(b,b.dataset.mode===mode);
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
 if(survival())write($('#arenaLabel'),'Выживание · +25 здоровья за победу');
 if(training())write($('#arenaLabel'),stages[arena]+' · Без лимита времени');
 write($('#battle'),cup?(currentRun()?'ПРОДОЛЖИТЬ':'НАЧАТЬ'):training()?'ТРЕНИРОВАТЬСЯ':'В БОЙ');
 save()
}
function kickOff(){
 if(survival())run={wins:0,hp:100,enemy,map:arena};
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
 if(survival()&&won)run=Records.nextWave(run,hero,d.units[0].hp);
 const awards=Records.finish(career,{hero,won,counts,kind:finishKind,map:activeStage,champion,series:survival()?run.wins:0});
 $('#earned').hidden=!awards.length;write($('#earned'),awards.join('\n'));
 write($('#score'),survival()?'Побед подряд · '+run.wins:d.wins.join('  :  '));
 $('#progress').hidden=!cup&&!survival();
 if(survival())write($('#progress'),won?'Дальше · '+CAST[run.enemy].name+' · '+run.hp+' здоровья':'Рекорд · '+career.survival);
 if(cup)write($('#progress'),champion?'Зарвех доступен для игры':won?'Следующий соперник — '+CAST[book.run.path[book.run.step]].name:'Путь сохранён до боя '+(matchStep+1)+' из 5');
 write($('#rematch'),survival()?(won?'СЛЕДУЮЩИЙ БОЙ':'НОВАЯ СЕРИЯ'):champion?'НОВЫЙ ТУРНИР':cup&&won?'СЛЕДУЮЩИЙ БОЙ':'РЕВАНШ');
 modal('result');sound.play(won?'win':'loss');if(won)sound.say(-1,'Победа!')
}
function clear(){
 dirEdge=dirLast=0;dirTime=-100;
 for(const k of Object.keys(keys))delete keys[k];
 contacts.clear();stickId=null;stickX=stickY=0;jumped=false;
 move.classList.remove('active');knob.style.removeProperty('--dx');knob.style.removeProperty('--dy');
 for(const b of all('[data-key]'))b.classList.remove('held');
 if(duel)duel.queued=null;
}
function modal(name=''){
 clear();dialog=name;over.hidden=!name;
 $('#dialog').dataset.panel=name;
 const visible=view==='fight'&&!name;
 ctl.hidden=!visible||!['intro','fight'].includes(duel?.phase);
 $('#stop').hidden=!visible||duel?.phase==='result';
 $('#utilities').hidden=!!name;
 paused=!!name&&view==='fight';
 sound.suspend(document.hidden);
 sound.music(musicForView());
 if(paused&&film)sound.stopFilm();
 screen.inert=!!name;
 game.querySelectorAll('.view,#utilities').forEach(el=>{el.inert=!!name||!!film});
 if(!name)return;
 if(name==='settings'){
   write($('#rendererInfo'),!graphics?'Классическая графика':graphics.accelerated?'2.5D · WebGL 2':'2.5D · Облегчённая графика');
   $('#classicLink').hidden=view==='fight'||location.protocol==='file:'
 }
 for(const [k,[selector]] of Object.entries(modes))$(selector).hidden=name!==k;
 $('#exit').hidden=name==='result';
 $('#okay').hidden=['pause','result','moves','records'].includes(name);
 $('#pauseMoves').hidden=!!film||duel?.phase!=='fight';
 $('#dummy').hidden=!training()||!!film;
 write($('#dummy'),'ЦЕЛЬ · '+dummyText[dummy].toUpperCase());
 write($('#okay'),name==='settings'?'ГОТОВО':name==='replace'?'ОТМЕНА':'ПОНЯТНО');
 let heading=modes[name][1];
 if(name==='result')heading=champion?'ТУРНИР ПРОЙДЕН':duel.winner===0?'ПОБЕДА':'ПОРАЖЕНИЕ';
 if(name==='moves')heading=CAST[pinID].name.toUpperCase()+' · ПРИЁМЫ';
 if(name==='profile')heading=CAST[selected].name.toUpperCase();
 write($('#modalHeading'),heading);$('#dialog').scrollTop=0
}
function back(){
 if(film?.preview){endFilm();return}
 if(dialog==='moves'){modal(fromPause?'pause':'');return}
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
   if(film)endFilm();graphics?.hide();champion=false;
   modal();sound.play(where==='home'?'select':'confirm');
   sky.style.transform='';pixel.resetTransform();pixel.clearRect(0,0,world.width,world.height);
   if(view==='home'){chooseMode('duel');pending=run=null;resumeButton()}
   if(view==='choose'){
     pickingEnemy=where==='opponent';sky.dataset.map=0;
     if(old==='fight'){chooseMode('duel');run=null}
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
   activeStage=r?itinerary[r.step]:survival()?run.map:arena;
   const rival=r?r.path[r.step]:survival()?run.enemy:enemy;
   Arena.reset(activeStage);counts=Records.empty();finishKind='';highlightUntil=0;guideKey='';
   if(training()&&!pins.has(hero))pins.set(hero,Techniques.list(hero)[0]);
   view='fight';game.dataset.view=view;clear();film=null;acc=0;
   sky.dataset.map=activeStage;world.setAttribute('aria-label','Арена. '+stages[activeStage]);
   const difficulty=survival()?Math.min(2,level+Math.floor(run.wins/3)):level;
   duel=new Duel(hero,difficulty,onEvent,Math.random,rival,{
     training:training(),dummy:dummies[dummy],survival:survival(),hp:survival()?run.hp:100
   });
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
$('#rematch').onclick=()=>{
 if(champion){go('roster');chooseMode('cup')}
 else if(survival()&&duel.winner!==0)kickOff();
 else go('rematch')
};
$('#restartCup').onclick=()=>{book.run=pending;League.write(book);go('rematch')};
$('#resumeCup').onclick=()=>{if(book.run){chooseMode('cup');pending=book.run;go('rematch')}};
$('#config').onclick=()=>go('settings');$('#audio').onclick=()=>{sound.start();toggle('audio')};
$('#guide').onclick=()=>go('help');$('#stop').onclick=()=>go('pause');
$('#okay').onclick=$('#exit').onclick=back;
$('#fullscreen').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{}};
for(const b of all('[data-go]'))b.onclick=()=>go(b.dataset.go);
for(const b of all('[data-opt]'))b.onclick=()=>toggle(b.dataset.opt);
for(const b of all('[data-level]'))b.onclick=()=>{if(training())dummy=+b.dataset.level;else level=+b.dataset.level;setup();sound.play('select')};
for(const b of all('[data-mode]'))b.onclick=()=>{chooseMode(b.dataset.mode);setup();sound.play('select')};

function focusLost(){clear();pauseReel();if(view==='fight'&&!dialog)go('pause')}
document.addEventListener('visibilitychange',()=>{
 if(document.hidden)focusLost();
 sound.suspend(document.hidden);last=0;
});
window.addEventListener('blur',focusLost);
window.addEventListener('pagehide',()=>{focusLost();sound.suspend(true)});
window.addEventListener('pageshow',()=>sound.suspend(false));
document.addEventListener('contextmenu',ev=>{if(view==='fight')ev.preventDefault()});
const keymap={KeyU:'cast',KeyF:'fatal',KeyB:'breaker',KeyH:'throw',KeyA:'left',ArrowLeft:'left',KeyD:'right',ArrowRight:'right',ArrowDown:'down',KeyS:'down',ArrowUp:'jump',KeyW:'jump',KeyJ:'punch',KeyK:'kick',KeyL:'block',KeyI:'special',Space:'block'};
const pad=new Map(all('[data-key]').map(b=>[b.dataset.key,b]));
function directions(){
 const down=key=>[...contacts.values()].includes(key);
 keys.left=stickX<-.24||down('left');keys.right=stickX>.24||down('right');
 keys.down=stickY>.46||down('down');
 keys.axis=keys.left||keys.right?(down('left')||down('right')?1:clamp(Math.abs(stickX)*1.5,.4,1)):0;
 const side=keys.down||Math.abs(stickY)>.5?0:down('right')||stickX>.61?1:down('left')||stickX<-.61?-1:0;
 if(side&&side!==dirEdge&&duel?.phase==='fight'){
   const now=performance.now();
   if(side===dirLast&&now-dirTime<322&&now-dirTime>40){duel.key(side>0?'dash':'backdash');dirLast=0}
   else{dirLast=side;dirTime=now}
 }
 if(!side&&Math.abs(stickX)<.3||side)dirEdge=side;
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
 if(key==='cast'&&duel?.units[0].cooldown>0)return;
 if(key==='block'&&duel.canBreak)duel.key('breaker');
 contacts.set(id,key);keys[key]=true;pad.get(key)?.classList.add('held');directions();
 if(keys.down&&key==='kick')duel.key('lowkick',keys);
 else if(keys.down&&key==='punch')duel.key('uppercut',keys);
 else duel.key(key,keys)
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
   if(hit&&hit!=='fatal'&&hit!=='cast'&&hit!==contacts.get(e.pointerId)){release(e.pointerId);press(e.pointerId,hit)}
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
function startFilm(f,d,preview=false,item=null){
 clear();
 film=new XRayFilm(f.id,d.id,f.sign||1,preview);
 film.gallery=!!item;film.fatal=!!f.action?.fatal;
 film.final=item&&item.kind!=='xray'?item:null;
 if(film.final){
   film.map=item.map??arena;
   scan.canvas.dataset.map=film.map;
   film.pair={units:[{id:f.id,x:274,y:0},{id:d.id,x:366,y:0}],elapsed:0,round:1,phase:'finish'};
   theatre.dataset.map=film.map;theatre.hidden=!graphics
 }else delete scan.canvas.dataset.map;
 write($('#cutHero'),f.name+'   /   '+(film.final?film.final.kind==='stage'?'АРЕНА':film.final.kind==='brutal'?'BRUTALITY':'FATALITY':'X-RAY'));
 write($('#cutLabel'),film.fatal?'Последний шанс':item?.name||f.special);
 $('#closePreview').setAttribute('aria-label',item?'Вернуться в галерею':'К выбору бойца');
 screen.style.setProperty('--ac',tints[f.id]);
 screen.hidden=false;
 $('#skip').hidden=$('#cutPause').hidden=preview;
 $('#closePreview').hidden=$('#playback').hidden=!preview;
 $('#cutTrack').hidden=preview;
 $('#home').inert=$('#fight').inert=$('#choose').inert=$('#utilities').inert=true;
 if(preview)syncReel();
 sound.music('silence');sound.play(film.final?'windup':'xray');
 paintFilm()
}
$('#listenLine').onclick=()=>{
 sound.start();const line=sound.lines[selected][listenIndex++%2];
 const ok=sound.say(selected,line);if(!ok)listenIndex--;
 write($('#listenLine'),ok?'ЕЩЁ РЕПЛИКА':'ПОВТОРИТЬ')
};
$('#seeDeath').onclick=()=>{
 if(!unlocked(selected))return;
 const target=pickingEnemy?hero:enemy===selected?(selected===0?1:0):enemy;
 modal();startFilm(CAST[selected],CAST[target],true,Finales.list(selected)[0]);film.dossier=true;
 $('#closePreview').setAttribute('aria-label','Вернуться в досье')
};
function endFilm(){
 if(!film)return;
 const preview=film.preview,fromGallery=film.gallery,fromProfile=film.dossier;
 sound.stopFilm();film=null;screen.hidden=true;clear();
 graphics?.hide();theatre.hidden=true;
 $('#home').inert=$('#fight').inert=$('#choose').inert=$('#utilities').inert=!!dialog;
 if(!paused)sound.music(musicForView());
 if(fromProfile){profile();return}
 if(fromGallery){modal('records');return}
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
 if(film.finished)sound.play(film.final?'windup':'xray');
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
 if(graphics){
   try{
     if(film.final){
       graphics.fight(film.pair,0,film.map,{...renderSettings(),clock:t*3.1},[0,0,0],
         {hero:film.hero,rival:film.rival,map:film.map,kind:film.final.kind,t,x:320,gallery:true});
       return
     }
     if(graphics.xray(film,renderSettings()))return
   }catch(err){fallback(err)}
 }
 scan.setTransform(1,0,0,1,0,0);scan.globalAlpha=1;
 scan.clearRect(0,0,scan.canvas.width,scan.canvas.height);
 scan.save();
 if(film.final){
   scan.imageSmoothingEnabled=false;
   scan.translate(320,190);scan.scale(1.16,1.16);scan.translate(-320,-190);
   playFinal(scan,film.hero,film.rival,film.map,film.final.kind,t,320,301)
 }else boneScene(scan,film.hero,film.rival,film.sign,t,reduced||!opts.shake);
 scan.restore()
}
function cinema(dt){
 if(film.still)return;
 const before=film.position;
 film.tick(film.final?dt*2.3/3.1:dt,cue=>{
   if(film.final)return;
   sound.play(cue,film.hero);
   if(cue==='crack')sound.voice(film.rival,'hurt',true)
 });
 if(film.final&&before<.4&&film.position>=.4){sound.art(film.hero,true);sound.play(opts.blood?'finish':'ko')}
 if(film.finished&&!film.preview){endFilm();return}
 paintFilm();
 if(film.finished)syncReel()
}
function resize(){
 const wasPortrait=portrait;
 width=game.clientWidth;height=game.clientHeight;portrait=width/height<=1.2;stageRatio=(world.clientWidth||width)/width;
 if(film?.still)paintFilm();
 if(view==='fight'&&wasPortrait!==undefined&&wasPortrait!==portrait)focusLost();
 dust.width=480;dust.height=Math.round(480*height/width);
}
window.addEventListener('resize',resize);
new ResizeObserver(resize).observe(game);
const motes=Array.from({length:75},()=>({x:rand(),y:rand(),s:.5+rand()*1.25,speed:5+rand()*18,hot:rand()>.65}));
// Preserve all gameplay and input timing when the device misses frames.
let sparkleAt=-1,lite=reduced,frameDebt=0,stamp=0;
function adapt(now){
 if(opts.quality!==0||lite||document.hidden||paused||!last)return;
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
function onEvent(name,a,b,shot,blocked){
 if(name==='cast'){
   sound.art(a.id);message(Arts[a.id].name.toUpperCase(),.69);
   return
 }
 if(name==='castHit'){
   globalThis.Forge?.castImpact(duel,shot,blocked,clock);
   sound.play(shot.perfect?'parry':blocked?'guard':'punch');
   if(!blocked)sound.art(a.id,true);
   if(shot.perfect&&!b.slot){counts.parries++;message('ИДЕАЛЬНЫЙ БЛОК',.73)}
   if(!blocked&&!a.slot)counts.maxCombo=Math.max(counts.maxCombo,a.combo);
   if(!blocked&&[0,3,7,8,11].includes(a.id))splash(shot.x,GROUND-shot.y,a.sign,1.08,-.2);
   if(!blocked&&(graphics||Arena).hit(shot.x,GROUND-shot.y,1.55)&&!a.slot)counts.props++;
   bursts.push({tone:tints[a.id],x:shot.x,y:GROUND-shot.y,k:blocked?.51:1.41,s:a.sign,guard:blocked,slope:0,t:0,life:.17,magic:true});
   return
 }
 if(name==='castClash'){
   for(const projectile of [a,b])globalThis.Forge?.castImpact(duel,projectile,true,clock);
   counts.clashes++;message('СТОЛКНОВЕНИЕ',.65);sound.play('clash');return
 }
 if(name==='armor'){message('БРОНЯ',.44);sound.play('guard');return}

 if(name==='phase'){
   $('#entrance').hidden=true;
   if(a!=='fight')clear();finish.hidden=a!=='choice';ctl.hidden=!['intro','fight'].includes(a);
   write(warning,'');write(chain,'');write(note,'');tip=chainTime=0;
   if(a==='intro'){
     zoom=1;cam=320;bell=false;parts.length=0;spots.length=0;bursts.length=0;flare=0;
     for(const f of b.units)write(side[f.slot].name,f.name);
     sound.play('round');intro(b);
     if(cup)title('БОЙ '+(matchStep+1)+' / 5  ·  РАУНД '+b.round,1.14);
   }else if(a==='fight'){title('БОЙ!',.46);sound.play('bell');if(!training())sound.say(-1,'В бой!');sound.tension(0)}
   else if(a==='ko'){
     sound.play('ko');if(b.winner!==-1&&b.time>0)sound.say(-1,'Нокаут!');title(b.winner===-1?'НИЧЬЯ':b.time===0?'ВРЕМЯ!':'НОКАУТ',1.45)
   }else if(a==='choice'){
     title('',0);sound.music('silence');sound.play('ready');sound.say(-1,'Добей!');finishPanel()
   }else if(a==='finish'){
     title('',0);sound.music('finish');finalX=clamp((b.units[0].x+b.units[1].x)*.5,160,480);
     parts.length=bursts.length=0;
   }else if(a==='result'){
     outcome(b)
   }
   return;
 }
 if(name==='dash')sound.play('whoosh','kick');
 if(name==='breaker'){
   sound.play('clash');message('КОМБО ПРЕРВАНО',.92);
   smash(a.f.x,GROUND-a.f.y-82,{kind:'clash',guard:true,perfect:true,tone:'#89edff',k:1.75,slope:0,s:1})
 }
 if(name==='fatal'){sound.play('rage');message('ПОСЛЕДНИЙ ШАНС',1)}
 if(name==='juggle'&&!a.f.slot)message('ПОДБРОС ×'+a.count,.6);
 if(name==='cancel'&&!a.slot)message('СВЯЗКА',.6);
 if(name==='rage'){sound.play('rage');message(a.name.toUpperCase()+' · ЯРОСТЬ',.95)}
 if(name==='grab'){message(a.f.slot?'ЖМИ ЗАХВАТ!':'ЗАХВАТ',.55)}
 if(name==='throw'){sound.play('throw');message('БРОСОК',.6)}
 if(name==='escape'){sound.play('guard');message('ОСВОБОЖДЕНИЕ',.6)}
 if(name==='clash'){
   counts.clashes++;sound.play('clash');message('СТОЛКНОВЕНИЕ',.75);
   smash((a.f.x+a.d.x)/2,GROUND-88,{kind:'clash',guard:true,perfect:true,tone:'#fff39a',k:1.55,slope:0,s:1})
 }
 if(name==='technique'){
   const {f,tech}=a;
   if(!f.slot){
     if(tech.type==='combo')counts.combos++;
     if(tech.type==='xray')counts.xray++;
     if(tech.id===pins.get(hero)?.id)highlightUntil=clock+1.32
   }
   if(tech.type!=='xray')sound.play('technique');
   message(tech.name.toUpperCase(),1.08)
 }
 if(name==='jump')sound.play('jump');
 if(name==='swing')sound.play('whoosh',a.action.kind);
 if(name==='windup'&&a.action.kind==='special'){sound.play('windup');sound.voice(a.id,'special');message(a.special.toUpperCase()+'!',.8)}
 if(name==='warn'&&opts.hints)sound.play('warn');
 if(name==='need')message('ЗАРЯД '+a.energy+' / '+(b||100),.72);
 if(name==='charged'&&!a.slot){sound.play('charge');message('X-RAY ГОТОВ',1.3)}
 if(name==='hit'){
   const {f,d,kind,block,perfect}=a;
   const big=kind==='special',point=fighterContact(f,d,kind);
   if(f.action)f.action.contact=point;
   if(!f.slot&&!block){
     counts.maxCombo=Math.max(counts.maxCombo,f.combo);
     if(a.thrown)counts.throws++;
     if(a.air){counts.air++;message('ВОЗДУШНЫЙ УДАР',.6)}
   }
   if(perfect&&!d.slot)counts.parries++;
   if((graphics||Arena).hit(point.x,GROUND+point.y,block?.5:big?2:kind==='punch'?1:1.4)&&!f.slot)counts.props++;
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
   sound.art(duel.hero,true);
   sound.play(opts.blood?'finish':'ko');
   (graphics||Arena).hit(finalX+40,GROUND-85,3);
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
 if(graphics){
   ctx.save();ctx.lineCap='round';
   for(const o of parts){
     const dark=!!o.z;
     const r=o.sz*(dark?.36:.29),fade=clamp(o.life*(dark?4:6));
     const span=dark?.014:.023;
     ctx.globalAlpha=fade*(dark?.97:.84);
     ctx.strokeStyle=o.color;
     ctx.lineWidth=Math.max(.35,r);
     ctx.beginPath();ctx.moveTo(o.x-o.vx*span,o.y-o.vy*span);ctx.lineTo(o.x,o.y);ctx.stroke();
     if(dark&&r>.7){ellipse(o.x,o.y,r*.73,r*.72,o.color);ellipse(o.x-.15,o.y-.28,.26,.23,'#ffb8ad')}
   }
   for(const o of bursts){
     if(o.magic||reduced)continue;
     const w=clamp(1-o.t/o.life),r=(1-w)*15+12;
     ctx.globalCompositeOperation='lighter';ctx.globalAlpha=w*.42;
     const glow=ctx.createRadialGradient(o.x,o.y,0,o.x,o.y,r);
     glow.addColorStop(0,o.tone);glow.addColorStop(1,'#00000000');
     ctx.fillStyle=glow;ctx.fillRect(o.x-r,o.y-r,r*2,r*2)
   }
   ctx.restore();return
 }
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
 return a?.contact||(a&&a.kind!=='cast'&&!a.connected?fighterContact(f,duel.units[1-f.slot],a.kind):null)
}
function body(f,pose,t=0,x=f.x,y=GROUND-f.y){
 drawFighter(ctx,f.id,x,y,f.sign,pose,t,clock,opts.blood?f.hp:100,{
   skin:f.slot&&duel.hero===duel.enemy?1-career.skins[f.id]:career.skins[f.id],technique:!!f.action?.tech||pose==='special',rage:f.rage>0,gap:duel.gap,
   contact:aimAtOpponent(f),hitKind:f.hitKind,glint:f.glint,walk:f.walk*f.sign,stride:duel.phase==='finish'&&pose==='walk'?(f.x-duel.fin.sx)/11:f.stride,vy:f.vy,reduced
 })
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
 if(duel.grab){body(f,duel.grab.f===f?'grab':'held',clamp(1-duel.grab.left/duel.grab.span));return}
 if(f.thrown&&f.stun>0){body(f,'thrown',clamp(1-f.stun/f.stunMax));return}
 if(f.action?.throw&&f.action.p>=.5){body(f,'toss',clamp(2*f.action.p-1));return}
 if(f.stun>0){body(f,'hurt',1-f.stun/f.stunMax);return}
 if(f.guard){body(f,'block');return}
 if(f.crouch){body(f,'crouch');return}
 if(f.warning){body(f,f.warning.kind==='throw'?'punch':f.warning.kind,.13*(1-f.warning.left/f.warning.span));return}
 if(f.action){
   const a=f.action;
   if(a.kind==='cast'){body(f,'punch',a.p);return}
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
 let projected;
 if(graphics){
   try{
     const final=phase==='finish'?{hero:a.id,rival:b.id,map:activeStage,kind:finishKind,t:t/3.1,x:finalX,gallery:false}:null;
     const r=graphics.fight(duel,dt,activeStage,renderSettings(),[dx,dy,push],final);
     projected=r.warning;
     ctx=r.ink;
     for(const o of spots)ellipse(o.x,o.y,o.w,1.35,o.c);
     if(!graphics.accelerated)Arena.front(ctx,lite,reduced);
     effects();
     ctx.resetTransform();
     if(!reduced&&flare>0){ctx.fillStyle=impactColor;ctx.globalAlpha=Math.min(.14,flare*.66);ctx.fillRect(0,0,r.w,r.h);ctx.globalAlpha=1}
   }catch(err){fallback(err)}finally{ctx=pixel}
 }
 if(!graphics){
 const cinema=phase==='finish'||phase==='choice';
 const entrance=phase==='intro'&&!training()&&!reduced?Math.max(0,1-t/1.28):0;
 const aim=(cinema?1.15:phase==='ko'?1.11:1+.27*entrance)+push;
 const target=phase==='finish'?Math.min(aim,span/351):Math.min(aim,span/(duel.gap+181));
 zoom+=(target-zoom)*Math.min(1,dt*(push>0?16:6));
 // Keep the duel away from the touch pads as the fighters move into a corner.
 const midpoint=(a.x+b.x)*.5;
 const track=phase==='finish'?finalX:(portrait?midpoint:320+(midpoint-320)*.78)+(duel.round%2===1?-47:47)*entrance;
 cam+=(track-cam)*Math.min(1,dt*8.5);if(phase==='finish')cam=finalX;
 const tx=320-zoom*cam+dx,ty=227-zoom*227+dy;
 // Move the stage and characters together. Extend the arena for wide screens.
 const stageShift=(320-cam)*(portrait?.32:.126)+dx*.38;
 const sx=1+(portrait?.02:.09)+Math.max(0,zoom-1)*.52;
 const sy=1.02+Math.max(0,zoom-1);
 const yShift=47*(1-sy)+dy*.38;
 if(!lite)sky.style.transform='translate('+((stageShift|0)/6.4)+'%,'+((yShift|0)/3.6)+'%) scale('+sx.toFixed(3)+','+sy.toFixed(3)+')';
 ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,640,360);
 ctx.setTransform(zoom,0,0,zoom,tx,ty);ctx.imageSmoothingEnabled=false;
 Arena.draw(ctx,dt,clock,lite,reduced);
 for(const o of spots){ellipse(o.x,o.y,o.w,1.35,o.c)}
 if(phase==='finish'){
   playFinal(ctx,a.id,b.id,activeStage,finishKind,t/3.1,finalX,GROUND)
 }else{
   for(const f of units){
     ellipse(f.x,GROUND+1,60-f.y*.23,6,'#11051996');ellipse(f.x,GROUND,41-f.y*.1,3,'#0e0618b3')
   }
   const front=a.action?a:b;
   renderUnit(front===a?b:a);renderUnit(front);
   for(const s of duel.shots){ellipse(s.x,GROUND-s.y,14,7,tints[s.id]);ellipse(s.x,GROUND-s.y,8,4,'#fffbdd')}
 }
 Arena.front(ctx,lite,reduced);
 effects();ctx.setTransform(1,0,0,1,0,0);
 if(!reduced&&flare>0){ctx.fillStyle=impactColor;ctx.globalAlpha=Math.min(.14,flare*.66);ctx.fillRect(0,0,640,360);ctx.globalAlpha=1}
 }
 $('#fight').dataset.phase=phase;
 const block=pad.get('block');
 block.classList.toggle('escape',duel.canBreak);
 write(block.querySelector('span'),duel.canBreak?'СБИТЬ':'БЛОК');
 $('#limit').hidden=!duel.canFatal;
 const wait=a.cooldown||0;
 castButton.classList.toggle('reloading',wait>0);
 castButton.setAttribute('aria-disabled',String(wait>0));
 write(castButton.querySelector('i'),wait?String(Math.ceil(wait)):'');
 if(wait)castButton.style.setProperty('--fill',Math.floor(360*(1-wait/Arts[a.id].cooldown))+'deg');
 if(phase==='intro'&&t>1.38&&!bell){bell=true;title('ГОТОВ?',.42)}
 write(callout,flash);
 updateDrill(a);
 write($('#clock'),training()?'∞':Math.ceil(duel.time));
 if(phase==='fight')sound.tension(clamp((65-Math.min(a.hp,b.hp))/50));
 $('#fight').classList.toggle('hasPin',!drill.hidden);
 $('#fight').classList.toggle('practicing',training());
 for(const f of units){
   const s=side[f.slot],hp='scaleX('+f.hp/100+')';
   s.fill.style.transform=hp;s.trail.style.transform=hp;
   s.hp.classList.toggle('danger',f.hp<=25);
   s.hp.parentNode.classList.toggle('rage',f.rage>0);
   write(s.hp.parentNode.querySelector('small'),f.frozen?'ЛЁД':f.burn?'ОГОНЬ':f.shock?'ШОК':f.bound?'ПУТЫ':f.poison?'ЯД':f.rage>0?'ЯРОСТЬ':f.slot?(training()?dummyText[dummy].toUpperCase():'CPU'):'ТЫ');
   s.charge.style.transform='scaleX('+f.energy/100+')';
   s.energy.classList.toggle('full',f.energy===100);
   s.dots.forEach((v,i)=>v.classList.toggle('won',duel.wins[f.slot]>i));
 }
 const cost=keys.down?35:keys.right?60:100;
 special.classList.toggle('ready',a.energy>=cost);
 write(special.querySelector('span'),cost===100?'X-RAY':'ПРИЁМ '+cost);
 pad.get('throw').classList.toggle('escape',!!a.grabbed);
 write(pad.get('throw').querySelector('span'),a.grabbed?'ВЫРВИСЬ':'ЗАХВАТ');
 const alert=b.warning||b.action&&b.action.p<.408;
 const incomingGrab=b.warning?.kind==='throw'||b.action?.throw;
 write(warning,phase==='fight'&&alert&&opts.hints&&(incomingGrab||!a.guard)?(incomingGrab?'ПРЫЖОК!':'БЛОК!'):'');
 if(warning.textContent){
   const pos=projected??(.5+((b.x-cam)*zoom/640)*ratio);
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
     if(duel.phase!=='result'&&!film){dynamics(dt);render(dt)}
     if(film)acc=0;
   }else if(view==='choose'&&now-stamp>(lite?80:33)){
     stamp=now;model.clearRect(0,0,186,174);
     const elapsed=clock-previewStart;
     if(graphics)try{graphics.preview(selected,career.skins[selected],elapsed,renderSettings(),orbit)}catch(err){fallback(err)}
     if(!graphics)drawFighter(model,selected,93,167,1,elapsed<.98&&!reduced?'intro':'idle',clamp(elapsed/.98),clock,100,{skin:career.skins[selected],reduced})
   }
 }
 requestAnimationFrame(frame)
}
resize();tuneQuality();prefs();syncPrefs();resumeButton();sound.music('menu');requestAnimationFrame(frame);
})();
