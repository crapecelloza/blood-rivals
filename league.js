/* A run is checkpointed at the start of each match. It is not overwritten
   by quick matches, closing a dialog or trying a different fighter. */
(()=>{
'use strict';
const bios=[
 ['Палач без голоса','Вархейн сам зашил свою маску, чтобы не выдать имя последнего осуждённого. Имя проступило на воротах турнира.'],
 ['Хозяин эха','Некзар возвращает мёртвым голоса, но слышит их и во сне. Он идёт за единственной ночью тишины.'],
 ['Беглый прототип','Кайрекс помнит запах дождя из жизни до сборки. В башне Зарвеха хранится остальная память.'],
 ['Мясник с мельницы','Моргат ушёл под лёд вместе с мельницей. Каждую полночь жернова снова зовут его домой. Он ищет того, кто их крутит.'],
 ['Лекарь в изгнании','Где ступает Севрис, часы идут вспять. Он хочет отмотать всего одну минуту и спасти город, который сам обрёк.'],
 ['Князь пепла','Его сердце заменили углём из вечной печи. Азракор хочет выбрать, что сгорит последним.'],
 ['Страж северных врат','Велькрис застыл на посту три века назад. Теперь ворота открыты изнутри, а по снегу тянется след босых ног.'],
 ['Гость из зеркала','Найвэн родился в отражении пустой комнаты. За победу ему пообещали собственное лицо.'],
 ['Последний из стаи','Гравок узнаёт в рёве зрителей голоса пропавшей стаи. След ведёт под трибуны.'],
 ['Живой бастион','Доспехи Драгмора держат клятву давно погибшего полководца. Он ищет достойного противника, чтобы её исполнить.'],
 ['Хозяйка алых нитей','Иштара сбежала со сцены вместе с тенями зрителей. Осталась одна нить, и второй её конец сжимает Зарвех.'],
 ['Сердце бездны','Зарвех поднимает арену из моря каждое затмение. Ему нужен преемник, способный удержать глубину на месте.']
];
const tints=['#ff5646','#cb6bff','#39e6ff','#ff763f','#a8f54d','#ff8a28','#a6ecff','#ff68ee','#ffbc4c','#ffe292','#ff3c72','#42f0cf'];
const stages=['Кровавый собор','Ледяной склеп','Литейная','Бездна','Крыша Уфы'];
const itinerary=[4,0,1,2,3],key='br-league-v2';
const id=n=>Number.isInteger(n)&&n>=0&&n<12;
const valid=r=>r&&id(r.hero)&&[0,1,2].includes(r.level)&&Array.isArray(r.path)&&r.path.length===5&&r.path.every(id)&&new Set(r.path).size===5&&r.path[4]===11&&r.path.slice(0,4).every(n=>n!==r.hero)&&Number.isInteger(r.step)&&r.step>=0&&r.step<5;
function fresh(hero,level,rand=Math.random){
 const pool=Array.from({length:11},(_,i)=>i).filter(i=>i!==hero);
 const path=[];for(let i=0;i<4;i++)path.push(pool.splice(Math.floor(rand()*pool.length),1)[0]);
 path.push(11);return {hero,level,path,step:0}
}
function restore(){
 let data={};try{data=JSON.parse(localStorage.getItem(key))||{}}catch{}
 const open=data.open===true;
 return {open,run:valid(data.run)&&(data.run.hero!==11||open)?data.run:null};
}
function write(data){try{localStorage.setItem(key,JSON.stringify(data));return true}catch{return false}}
function victory(data){
 if(!valid(data.run))return false;
 if(data.run.step===4){data.open=true;data.run=null;return true}
 ++data.run.step;return false
}
globalThis.League={fresh,restore,write,victory,valid,bios,tints,stages,itinerary};
})();
