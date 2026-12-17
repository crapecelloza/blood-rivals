/* A single notation for the move book and the progress strip in combat. */
(()=>{
'use strict';
const css=`
#movesContent{--mb-rule:#ffdab52e;text-align:left;line-height:1.16;color:#fff4e3}
#movesContent .mb-tabs{position:sticky;top:0;z-index:1;display:grid;grid-template-columns:1fr 1.48fr 1fr .95fr;gap:4px;padding:3px 2px;background:#1f0f1b}
#movesContent .mb-tabs button{font:700 clamp(14px,2.1dvh,18px)/1.1 OS,sans-serif;letter-spacing:.045em;text-transform:uppercase;min-height:39px;background:#ffffff0b;box-shadow:inset 0 -2px #ffffff2a;color:#f0d7d3;transform:skew(-6deg)}
#movesContent .mb-tabs button[aria-pressed=true]{color:#1e1018;background:#ffdd9b;box-shadow:inset 0 -3px #f49f43}
#movesContent .mb-note,#movesContent .mb-rule p{font:450 clamp(13px,1.8dvh,15px)/1.35 system-ui,sans-serif;color:#f0dee0}
#movesContent .mb-note{margin:8px 0}
#movesContent .mb-grid{display:grid;grid-template-columns:minmax(0,1fr);gap:5px}
#movesContent .mb-item{display:grid;width:100%;text-align:left;grid-template-columns:minmax(0,1fr) max-content;gap:5px .4em;align-items:center;padding:8px 9px;background:linear-gradient(108deg,#ffffff0c,#00000030);border:1px solid var(--mb-rule);letter-spacing:0}
#movesContent .mb-item[aria-pressed=true]{background:linear-gradient(108deg,#a84f273d,#50301940);border-color:#ffbf59;box-shadow:inset 3px 0 var(--gold)}
#movesContent .mb-name,#movesContent .mb-rule b{font:700 clamp(16px,2.3dvh,21px)/1.16 OS,sans-serif;overflow-wrap:anywhere}
#movesContent .mb-pin{display:inline-flex;align-items:center;justify-self:end;gap:4px;text-transform:uppercase;font:700 12px/1.1 OS,sans-serif;letter-spacing:.04em;color:#ffc974}
#movesContent .mb-pin svg{height:14px;width:14px}
#movesContent .mb-facts{justify-self:end;text-align:right;font-size:clamp(13px,1.87dvh,16px);color:#ffdc94;white-space:nowrap}
#movesContent .mb-facts em{color:var(--cold);font-style:normal}
#movesContent .mb-info{grid-column:1/-1;color:#e3c9cc;font:450 13px/1.22 system-ui,sans-serif}
#movesContent .mb-legend{display:flex;gap:5px 13px;flex-wrap:wrap;justify-content:center;padding:6px 0 0;color:#ead6d4;font-size:14px}
#movesContent .mb-legend>span{display:inline-flex;gap:4px;align-items:center}
#movesContent .mb-rule{text-align:left;padding:7px 3px 8px;border-top:1px solid var(--mb-rule)}
#movesContent .mb-rule b{color:#ffcf80}
#movesContent .mb-rule p{margin-top:4px}
#movesContent .mb-rule-head{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
#movesContent .mb-steps,.mb-hud-steps{display:inline-flex;align-items:center;gap:3px;white-space:nowrap;line-height:1;vertical-align:middle;min-width:0}
#movesContent .mb-key,.mb-hud-steps .mb-key{display:inline-flex;align-items:center;justify-content:center;gap:0;flex-shrink:0;height:1.48em;min-width:1.48em;padding:0 .16em;background:#100b18;color:#ffdd95;border:1px solid currentColor;border-radius:4px;font:700 17px/1 OS,sans-serif;text-shadow:none}
#movesContent .mb-key svg,.mb-hud-steps .mb-key svg{width:1em;height:1em}
#movesContent .mb-key .mb-direction,.mb-hud-steps .mb-key .mb-direction{width:.82em;stroke-width:3}
#movesContent .mb-leg,.mb-hud-steps .mb-leg{color:#ff9a8f}
#movesContent .mb-skill,.mb-hud-steps .mb-skill{color:#8ce4ff}
#movesContent .mb-key .mb-also,.mb-hud-steps .mb-key .mb-also{margin:0 1px;font:700 .8em/1 system-ui,sans-serif}
#movesContent .mb-plus,.mb-hud-steps .mb-plus{font:700 13px/1 system-ui,sans-serif;color:#fbe2d6}
#movesContent .mb-legend .mb-key{font-size:14px}
.mb-hud-steps .mb-key{font-size:clamp(12px,min(2.2vw,4dvh),21px);background:#100817e6}
.mb-hud-steps .mb-now{color:#160913;background:#ffdd8e;border-color:#fff1b1;box-shadow:0 0 5px #ff9a485f}
.mb-hud-steps .mb-done{color:#001d18;background:#7af7c0;border-color:#96ffd2}
@media(max-aspect-ratio:6/5){.mb-hud-steps .mb-key{font-size:clamp(13px,4.35vw,22px)}}
@media(min-width:675px) and (max-height:520px) and (min-aspect-ratio:6/5){
 #movesContent .mb-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:4px 7px}
 #movesContent .mb-grid.mb-specials{grid-template-columns:minmax(0,1fr)}
 #movesContent .mb-item{padding:5px 7px;gap:3px .32em}
 #movesContent .mb-name{font-size:15px}
 #movesContent .mb-note{margin:5px 0}
 #movesContent .mb-tabs button{min-height:35px}
 #movesContent .mb-pin,#movesContent .mb-info{font-size:12px}
 #movesContent .mb-key{font-size:14px}
 #movesContent .mb-facts{font-size:13px}
}
@media(max-width:355px){
 #movesContent .mb-key{font-size:14px}
 #movesContent .mb-pin{font-size:11px}
 #movesContent .mb-facts{font-size:12px;white-space:normal}
 #movesContent .mb-tabs button{font-size:13px}
}
@media(hover:hover){#movesContent .mb-item:hover{background:#ffdeaa1a;border-color:#ffcd60}}
`;
let styled=false;
function style(){
 if(styled)return;
 const s=document.createElement('style');s.textContent=css;document.head.append(s);
 styled=true
}
const node=(tag,cls,label)=>{
 const e=document.createElement(tag);e.className=cls;
 if(label!=null)e.textContent=label;
 return e
};
const icon=name=>'<svg aria-hidden="true"><use href="#'+name+'"/></svg>';
const arrow=rotation=>'<svg class="mb-direction" aria-hidden="true" viewBox="0 0 20 24"><path transform="rotate('+rotation+' 10 12)" d="M10 4v16m-7-7 7 7 7-7"/></svg>';
const plus='<span class="mb-also">+</span>';
const keys={
 punch:['Удар рукой',icon('punch')],
 kick:['Удар ногой',icon('kick'),'mb-leg'],
 uppercut:['Вниз и рука',arrow(0)+plus+icon('punch')],
 lowkick:['Вниз и нога',arrow(0)+plus+icon('kick'),'mb-leg'],
 down:['Вниз',arrow(0),'mb-skill'],
 forward:['Вперёд',arrow(-90),'mb-skill'],
 special:['Кнопка X-Ray',icon('bolt'),'mb-skill'],
 block:['Блок',icon('shield'),'mb-skill'],
 jump:['Прыжок',arrow(180)],
 throw:['Захват',icon('grab')]
};
function cap(move){
 const [label,html,extra='']=keys[move];
 const el=node('span','mb-key '+extra);
 el.title=label;el.setAttribute('aria-hidden','true');el.innerHTML=html;
 return el
}
function sequence(seq,done=-1){
 const box=node('span',done<0?'mb-steps':'mb-hud-steps');
 const spoken=seq.map(k=>keys[k][0]).join(seq.includes('special')?' и ':', ');
 box.setAttribute('role','img');
 box.setAttribute('aria-label',spoken+(done<0?'':'. Выполнено '+done+' из '+seq.length));
 seq.forEach((move,i)=>{
   if(move==='special'&&i)box.append(node('span','mb-plus','+'));
   const key=cap(move);
   if(i<done)key.classList.add('mb-done');
   else if(i===done)key.classList.add('mb-now');
   box.append(key)
 });
 return box
}
// A stray earlier hit need not reset a correctly started new sequence.
function completed(seq,history){
 outer:for(let n=Math.min(seq.length,history.length);n>0;n--){
   for(let j=0;j<n;j++)if(history[history.length-n+j]!==seq[j])continue outer;
   return n
 }
 return 0
}
const progress=new WeakMap();
function steps(el,tech,history=[]){
 const prev=progress.get(el);
 if(!tech){
   if(el.firstChild)el.replaceChildren();
   progress.delete(el);return 0
 }
 const done=completed(tech.seq,history||[]);
 if(prev?.seq===tech.seq&&prev.done===done&&prev.strip===el.firstChild)return done;
 style();
 const strip=sequence(tech.seq,done);
 progress.set(el,{seq:tech.seq,done,strip});el.replaceChildren(strip);
 return done
}
const pinSymbol='<svg aria-hidden="true" viewBox="0 0 20 20"><path d="M6 3h8m-7 0v5l-3 4h12l-3-4V3m-3 9v6"/></svg>';
const seconds=s=>String(Math.round(s*100)/100).replace('.',',')+' с';
function moveRow(t,pinned,onChoose){
 const active=pinned!=null&&pinned.id===t.id;
 const b=node('button','mb-item'),pin=node('span','mb-pin'),stats=node('span','mb-facts',t.damage+' урона');
 pin.innerHTML=pinSymbol+(active?'Открепить':'Закрепить');
 b.type='button';b.setAttribute('aria-pressed',String(active));
 if(t.cost)stats.append(node('em','',' · '+t.cost+' заряда'));
 const detail=t.type==='combo'?'Последний удар за '+seconds(t.time):'Удар за '+seconds(t.time);
 b.append(node('span','mb-name',t.name),pin,sequence(t.seq),stats,node('span','mb-info',t.effect+' · '+detail));
 b.onclick=()=>onChoose(t);
 return b
}
function legend(list){
 const map=node('div','mb-legend');
 for(const [key,label] of list){
   const item=node('span','');
   item.append(cap(key),node('span','',label));map.append(item)
 }
 return map
}
const rules=[
 ['Рывок',[],'Дважды толкни джойстик в одну сторону. На клавиатуре дважды нажми A или D. Назад удобно уходить от захвата.'],
 ['Прервать серию',['block'],'Пропустив второй удар подряд, нажми «Блок» (L). Если есть 50 заряда, соперника отбросит.'],
 ['Связка со спецприёмом',['punch','special'],'Сразу после попадания нажми молнию. Зажми вниз или вперёд, чтобы выполнить спецприём до возврата в стойку.'],
 ['Последний шанс',[],'Когда осталось 30 здоровья или меньше, нажми «Шанс» (F). Одна попытка за матч, даже если соперник закроется блоком.'],
 ['Подброс',['uppercut','punch','kick'],'После апперкота продолжай бить в воздухе. Два раза можно подбросить соперника выше, следующий удар собьёт его на землю.'],
 ['Захват',['throw'], 'Подойди вплотную и нажми «Захват» (H). Бросок пробивает блок. Если схватили тебя, сразу нажми ту же кнопку.'],
 ['В воздухе',['jump','punch','kick'],'Прыгни вблизи, ударь рукой и сразу ногой. Второй удар должен попасть до приземления.'],
 ['Апперкот и подсечка',['uppercut','lowkick'],'Удерживай джойстик внизу. Рука даст апперкот, нога — подсечку. Для обычного удара отпусти джойстик.'],
 ['Контратака',['block','punch'],'Поставь блок (L) прямо перед ударом. Отпусти блок и сразу ответь, пока соперник оглушён.'],
 ['Столкновение',[],'Если удары встретятся, бойцов отбросит в стороны. Оба сохранят здоровье.'],
 ['Ярость',[],'Когда здоровье впервые за раунд упадёт до 25 или ниже, на 6 секунд возрастут сила и скорость атак.']
];
function basics(panel){
 const grid=node('div','mb-grid');
 for(const [name,seq,copy] of rules){
   const row=node('div','mb-rule'),head=node('div','mb-rule-head');
   head.append(node('b','',name));if(seq.length)head.append(sequence(seq));
   row.append(head,node('p','',copy));grid.append(row)
 }
 panel.append(grid)
}
function show(el,id,pinned,onChoose){
 style();
 const list=Techniques.list(id),skills=Techniques.specials(id);
 const tabs=node('div','mb-tabs'),panel=node('div','mb-panel');
 tabs.setAttribute('role','group');tabs.setAttribute('aria-label','Разделы приёмов');
 const buttons=['Комбо','Спецприёмы','Основы','Кадры'].map((name,i)=>{
   const b=node('button','',name);b.type='button';b.onclick=()=>open(i);
   tabs.append(b);return b
 });
 function open(page){
   buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===page)));
   panel.replaceChildren();
   const dialog=el.closest('#dialog');if(dialog)dialog.scrollTop=0;
   if(page===2){basics(panel);return}
   if(page===3){
     panel.append(node('p','mb-note','Один кадр равен 1/60 секунды. Чем короче замах, тем раньше можно попасть. Во время восстановления боец уязвим. Данные для одиночных атак без ярости.'));
     const table=node('table','times'),head=node('tr','');
     for(const label of ['Приём','Замах','Удар','Отход','Всего'])head.append(node('th','',label));
     table.append(head);
     for(const row of FrameData.list(id)){
       const tr=node('tr','');
       for(const key of ['name','startup','active','recovery','total'])tr.append(node('td','',row[key]));
       table.append(tr)
     }
     panel.append(table);return
   }
   const special=page===1;
   if(special){
     const art=Arts[id];
     const row=node('div','mb-rule signatureNote');
     row.append(node('b','',art.name+' · U'),node('p','',art.desc+' Урон '+art.damage+'. Перезарядка '+art.cooldown+' с. Заряд X-Ray не тратится.'));
     panel.append(row)
   }
   const note=special
     ?'Удерживай направление и нажми молнию (I). Для X-Ray отпусти джойстик. Удары и блоки пополняют заряд.'
     :'Бей вплотную, слева направо, по три нажатия в секунду. Для удара со знаком «+» удерживай джойстик внизу. Промах прервёт серию.';
   panel.append(node('p','mb-note',note));
   const grid=node('div','mb-grid'+(special?' mb-specials':''));
   for(const t of special?skills:list)grid.append(moveRow(t,pinned,onChoose));
   panel.append(grid,special?legend([['forward','Вперёд'],['down','Вниз'],['special','Приём / X-Ray']]):
     legend([['punch','Рука (J)'],['kick','Нога (K)'],['down','Вниз (S)']]))
 }
 el.replaceChildren(tabs,panel);
 open(pinned&&skills.some(t=>t.id===pinned.id)?1:0)
}
globalThis.MoveBook=Object.freeze({show,steps});
})();
