/* Local career. Practice and gallery playback never count as matches. */
(()=>{
'use strict';
const key='br-records-04',count=n=>Number.isSafeInteger(n)&&n>=0?n:0;
const totals=['wins','losses','streak','best','survival','maxCombo','combos','xray','throws','parries','air','clashes','props','cups','mercy'];
const medals=[
 ['Первый след','Выиграй бой',s=>s.wins>=1],
 ['Свой почерк','Исполни именное комбо',s=>s.combos>0],
 ['Холодный расчёт','Поставь идеальный блок',s=>s.parries>0],
 ['Прочь с дороги','Брось соперника',s=>s.throws>0],
 ['Сломанный ритм','Сведи атаки в столкновении',s=>s.clashes>0],
 ['Над землёй','Попади в воздухе',s=>s.air>0],
 ['Видеть насквозь','Проведи X-Ray',s=>s.xray>0],
 ['Руины','Разрушь часть арены',s=>s.props>0],
 ['Предел','Собери цепочку из шести ударов',s=>s.maxCombo>=6],
 ['Ещё один шанс','Пощади соперника',s=>s.mercy>0],
 ['Без пощады','Выполни Brutality',s=>s.films.some(id=>id.endsWith('.brutal'))],
 ['Три подряд','Выиграй три боя подряд',s=>s.best>=3],
 ['Из последних сил','Победи пятерых в выживании',s=>s.survival>=5],
 ['На троне','Пройди турнир',s=>s.cups>0],
 ['Вторая кожа','Открой все облики',s=>s.victories.every(n=>n>0)]
];
function read(previousChampion=false){
 let o;try{o=JSON.parse(localStorage.getItem(key))}catch{}
 if(!o||typeof o!=='object')o={};
 const s=Object.fromEntries(totals.map(k=>[k,count(o[k])]));
 if(previousChampion&&s.cups===0)s.cups=1;
 const arr=f=>Array.from({length:12},(_,i)=>f(i));
 s.victories=arr(i=>count(o.victories?.[i]));
 s.played=arr(i=>count(o.played?.[i]));
 s.skins=arr(i=>s.victories[i]&&o.skins?.[i]===1?1:0);
 s.films=Array.isArray(o.films)?[...new Set(o.films.filter(k=>typeof k==="string"&&/^(?:[0-9]|1[01])\.(?:a|b|brutal)$|^stage\.[0-4]$/.test(k)))]:[];
 return s
}
function save(s){try{localStorage.setItem(key,JSON.stringify(s));return true}catch{return false}}
const filmKey=(hero,kind,map)=>kind==='stage'?'stage.'+map:hero+'.'+kind;
const empty=()=>({combos:0,maxCombo:0,xray:0,throws:0,parries:0,air:0,clashes:0,props:0});
function finish(s,{hero,won,counts,kind,map,champion,series}){
 const earned=[],before=medals.map(m=>m[2](s));
 s.played[hero]++;
 if(won){
   s.wins++;s.streak++;s.best=Math.max(s.best,s.streak);
   if(++s.victories[hero]===1)earned.push('Открыт облик «'+Costume.names[hero]+'»');
   if(kind==='mercy')s.mercy++;
   else if(kind){
     const id=filmKey(hero,kind,map);
     if(!s.films.includes(id)){s.films.push(id);earned.push('Новое добивание в галерее')}
   }
 }else{s.losses++;s.streak=0}
 if(champion)s.cups++;
 for(const k of Object.keys(empty()))s[k]=k==='maxCombo'?Math.max(s[k],counts[k]):s[k]+counts[k];
 s.survival=Math.max(s.survival,series);
 const newNames=medals.filter((m,i)=>!before[i]&&m[2](s)).map(m=>m[0]);
 if(newNames.length)earned.push('Достижения · '+newNames.join(' / '));
 if(!save(s))earned.push('Браузер не сохранил результат');
 return earned
}
function nextWave(run,hero,hp,random=Math.random){
 const wave=run.wins+1;
 const pool=Array.from({length:11},(_,id)=>id).filter(id=>id!==hero&&id!==run.enemy);
 return {wins:wave,hp:Math.min(100,Math.max(1,Math.ceil(hp))+25),
   enemy:(wave+1)%5===0?11:pool[Math.floor(random()*pool.length)],
   map:(run.map+1+Math.floor(random()*4))%5}
}
globalThis.Records={medals,read,save,filmKey,empty,finish,nextWave};
})();
