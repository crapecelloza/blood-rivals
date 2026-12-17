/* Time-addressable arena and fighter finishers. All geometry is in the
   640 × 360 combat plane. Never advance duel state while drawing a replay. */
(()=>{
'use strict';
const {sin,cos,min,max,round,abs,PI,floor}=Math,turn=PI*2;
const clip=n=>min(1,max(0,n)),ease=n=>clip(n)**2*(3-2*clip(n));
const tween=(a,b,t)=>a+(b-a)*t;
const seq=(time,a,b)=>ease((time-a)/(b-a));
const noise=(n,seed=0)=>{const a=sin(n*59.13+seed*3.94)*37513.984;return a-floor(a)};
const types=['a','b','brutal'];
const data=[
 ['Печать эшафота','Суд без свидетелей','Короткий приговор'],
 ['Голод эха','Глас мёртвых','Третий отзвук'],
 ['Нулевой разряд','Линия разрыва','Сбой тормозов'],
 ['Мёртвая хватка','Второй жернов','Мясной крюк'],
 ['Пир ворон','Украденная минута','Кровопускание'],
 ['Живой уголь','Падение солнца','Пробой топки'],
 ['Хрустальный гроб','Копья севера','Звон оттепели'],
 ['Изнанка зеркала','Плохая примета','Осколок в спине'],
 ['Вой под кожей','Лунная охота','Сорванный ошейник'],
 ['Кольца осады','Падение цитадели','Тяжесть клятвы'],
 ['Кукла без нитей','Алое веретено','Первый ряд'],
 ['Чёрный прилив','Око глубин','Давление бездны']
];
const stages=['Последний звон','Ледопад','Разлив стали','Глотка моря','Крюк крана'];
const entry=(name,kind)=>Object.freeze({name,kind,impact:.40});
const roster=data.map(row=>Object.freeze(row.map((s,i)=>entry(s,types[i]))));
const arenas=stages.map(s=>entry(s,'stage'));
const colors=['#ff3442','#cf64ff','#54eaff','#ff8035','#bffa45','#ff590c','#79e5ff','#b27dff','#ffbf44','#ffd358','#ff3464','#17f5cd'];
const iron='#545370',light='#e8faff',deep='#140f21',grey='#acbdca',black='#070716',bone='#ffe4b9';
const after=[
 ['head','part','ash','part','rise','ash','glass','void','head','crush','rise','sink'],
 ['part','rise','slice','crush','void','crush','pike','slice','head','crush','slice','ash'],
 ['rise','head','part','rise','ash','crush','glass','slice','head','crush','rise','void']
];
const moves=[
 ['uppercut','special','special','punch','uppercut','special','punch','kick','uppercut','lowkick','special','special'],
 ['lowkick','uppercut','punch','special','special','kick','uppercut','punch','special','lowkick','kick','special'],
 ['uppercut','punch','kick','uppercut','special','kick','punch','special','special','lowkick','kick','punch']
];
const stageColor=['#ffbf3b','#8feeff','#ff6705','#35e2bb','#ffec7a'];
const spray=['#63031a','#a70516','#d50729','#f2262d','#ff4c34'];
const pale='#fff9ce';

function draw(c,{hero:id,rival:foe,kind='a',arena=0,t:time,x,y,blood=true,reduced=false,lite=false,skin=0,overlay=false}){
 const t=clip(time),q=clip(t/.4),u=clip((t-.4)/.6),a=seq(q,.28,1);
 const mode=types.indexOf(kind),stage=mode===-1,brutal=mode===2;
 const color=stage?stageColor[arena]:colors[id],seed=stage?36+arena:3*id+mode;
 const finish=stage?['crush','pike','ash','sink','head'][arena]:after[mode][id];
 const pose=stage?'kick':moves[mode][id];
 const fade=1-seq(u,.55,.98),intense=reduced?.28:1;
 const wind=t*3.1,pulse=seq(q,.05,.82);
 const V=48,front=V-9,fx=V-2;
 const lift=(mode===0&&(id===7||id===10)||mode===1&&id===1)?19*seq(q,.4,1):0;
 const neck=-120-lift,waist=-68-lift;
 const center=finish==='head'||finish==='rise'?neck:finish==='part'?waist:finish==='crush'?-83:waist-19;
 const endStep=[-26,-32,-36,-29,-28,-36,-31,-29,-26,-33,-34,-29][id];
 const moveIn=seq(q,.54,.97),stepBack=seq(u,.1,.57);
 const retreat=(brutal?27:16)*seq(q,.04,.48);
 const through=brutal&&id===7;
 const hx=through&&u>.1?tween(endStep,96,seq(u,.1,.29))
   :tween(-48-retreat,endStep,moveIn)-stepBack*(25+(stage?12:0));
 const leap=brutal?[0,0,13,0,0,54,0,0,36,0,29,0][id]:0;
 const hy=-leap*sin(PI*clip((t-.127)/.35));
 const attack=seq(t,.25,.583);
 const retreatPose=through&&u>.29?-1:1;
 const target={reach:V-14-endStep,dy:min(-22,max(-132,center-hy))};
 function frame(x,y,f,angle=0,sx=1,sy=1){
   c.save();c.translate(round(x),round(y));if(angle)c.rotate(angle);
   if(sx!==1||sy!==1)c.scale(sx,sy);
   f();c.restore()
 }
 function alpha(n,fn){
   if(n<=0)return;c.save();c.globalAlpha*=clip(n);fn();c.restore()
 }
 function shape(points){
   c.beginPath();c.moveTo(round(points[0]),round(points[1]));
   for(let i=2;i<points.length;i+=2)c.lineTo(round(points[i]),round(points[i+1]))
 }
 function poly(k,...p){shape(p);c.closePath();c.fillStyle=k;c.fill()}
 function line(k,w,...p){shape(p);c.strokeStyle=k;c.lineWidth=w;c.stroke()}
 function box(k,x,y,w,h){c.fillStyle=k;c.fillRect(round(x),round(y),round(w),round(h))}
 function oval(k,x,y,w,h){c.fillStyle=k;c.beginPath();c.ellipse(round(x),round(y),max(0,w),max(0,h),0,0,turn);c.fill()}
 function ring(k,w,x,y,r,n=20,f=1,offset=0,ratio=1){
   const p=[];for(let i=0;i<=n;i++){const z=offset+i/n*f*turn;p.push(x+cos(z)*r,y+sin(z)*r*ratio)}
   line(k,w,...p)
 }
 function glow(x,y,w,k=color){
   if(lite||reduced||w<1)return;
   const g=c.createRadialGradient(x,y,0,x,y,w);
   g.addColorStop(0,k+'ac');g.addColorStop(.55,k+'49');g.addColorStop(1,k+'00');box(g,x-w,y-w,2*w,2*w)
 }
 function beam(k,w,...p){
   if(!lite)line(k+'4b',w+5,...p);
   line(k,w,...p);line(pale,max(.8,w/3),...p)
 }
 function radial(n,r,angle,fn){
   for(let i=0;i<n;i++){
     const z=angle+turn*i/n;frame(cos(z)*r,sin(z)*r,()=>fn(i),z)
   }
 }
 function metalChain(cx,cy,toX,toY){
   const length=Math.hypot(toX-cx,toY-cy),n=min(36,max(1,round(length/8)));
   line(deep,5,cx,cy,toX,toY);
   frame(cx,cy,()=>{
     for(let i=0;i<n;i++){
       const z=i*length/n,h=i%2?1:3;
       line(iron,4,z,-h,z+6,-h,z+9,0,z+6,h,z,h,z-1,0,z,-h);line(grey,1,z,-h-1,z+6,-h-1,z+8,-1)
     }
   },Math.atan2(toY-cy,toX-cx))
 }
 function spike(x,y,length,angle=0,width=12){
   frame(x,y,()=>{
     poly('#09456b',-width,1,-width*.88,-length*.49,0,-length,width*.85,-length*.7,width,2);
     poly('#17badc',-width*.7,0,-width*.7,-length*.49,0,-length,width*.55,-length*.68,2,0);
     poly('#ceffff',-width*.7,-length*.49,0,-length,-2,-length*.38,width*.6,-length*.64,2,-length*.23);
     line('#a0fdff',2,0,-length,width*.85,-length*.7,width,1)
   },angle)
 }
 function spark(x,y,r,z=0){
   frame(x,y,()=>{poly(pale,0,-r,2,-2,r*.66,0,2,2,0,r,-2,2,-r*.66,0,-2,-2)},z)
 }
 function hero(px,py,stance,p,sign=1,extra={}){
   if(overlay)return;
   drawFighter(c,id,px,py,sign,stance,p,wind,100,{skin,reduced,contact:target,stride:(px+48)/10,...extra})
 }
 function rival(px,py,stance,p=0,extra={}){
   if(overlay)return;
   drawFighter(c,foe,px,py,-1,stance,p,wind,blood?1:100,{skin:id===foe?1-skin:0,reduced,...extra})
 }
 function vignette(){
   alpha(pulse*fade,()=>{
     glow(fx,center,103);
     ring(color+'b9',1,fx,1,29+27*a,18,1,wind,.18);
     ring(color+'69',1,fx,1,40+29*a,24,.75,-wind,.19);
     if(lite||reduced)return;
     for(let i=0;i<18;i++){
       const h=(noise(i,seed)+wind*.48)%1,x=fx+sin(i*4+wind)*59;
       box(i%3?color:pale,x,-12-153*h,2,2)
     }
   });
   if(overlay)return;
   oval('#090311aa',hx,1,46+hy*.29,5);oval('#09031199',V,1,44,5)
 }
 function heroAction(){
   if(brutal&&q<.63){
     const beats=[2,3,2,1,2,1,3,1,1,2,1,3][id];
     const beat=clip(q/.63)*beats,index=floor(beat),part=beat-index;
     const opener=['punch','kick','lowkick','uppercut'][(index+id)%4];
     const px=-48+sin(part*PI)*17*(1-index/beats)-retreat*part;
     hero(px,hy,opener,part,1,{contact:{reach:77,dy:opener==='lowkick'?-28:opener==='uppercut'?-114:-89}});
     if(part>.42&&part<.76)spark(front-4,opener==='lowkick'?-28:opener==='uppercut'?-114:-89,15*sin((part-.42)/.34*PI),.45);
     return
   }
   if(t<.255){
     hero(hx,hy,hy<-4?'jump':q<.51?'walk':'block',q,1,{vy:380*cos(PI*t/.35)});return
   }
   if(t<.598){
     if(brutal&&!lite&&!reduced&&(id===1||id===2||id===7||id===8)){
       for(let j=2;j>0;j--)alpha(.2/j,()=>hero(hx-j*17,hy,pose,max(0,attack-j*.05)))
     }
     hero(hx,hy,pose,attack,retreatPose,{technique:brutal});return
   }
   hero(hx,0,'win',seq(t,.598,.956),retreatPose)
 }
 function clockFace(){
   frame(fx,-87,()=>{
     const r=64+10*pulse;
     ring(deep,7,0,0,r,24);ring(color,3,0,0,r,24);
     ring(pale,1,0,0,r-6,24);
     radial(12,r-11,-PI/2,i=>box(i%3?pale:color,-3,-1,i%3?6:11,2));
     const z=-PI/2-turn*(q+u*1.6)*intense;
     beam(color,3,cos(z)*56,sin(z)*56,0,0,cos(z*.2)*36,sin(z*.2)*36);
     poly(pale,0,-8,8,0,0,8,-8,0)
   })
 }
 function bLayer(){
   switch(id){
    case 0:{
      const blade=tween(-203,-72,seq(q,.65,1))+43*seq(u,0,.2);
      metalChain(fx,-233,fx,blade-15);
      frame(fx,blade,()=>{
        poly(deep,-49,-31,47,-31,48,-4,-48,32);
        poly(iron,-44,-27,44,-27,44,-6,-44,27);
        poly(grey,-44,-9,44,-9,-44,24);poly(light,-44,17,44,-11,44,-6,-44,27);
        line(color,3,-44,28,44,-6);box(deep,-46,-26,92,7);
        for(let i=-1;i<=1;i++)box(grey,34*i-2,-25,4,4);
        poly(deep,0,-19,11,-11,0,1,-11,-11);poly(color,0,-16,6,-11,0,-4,-6,-11)
      });break
    }
    case 1:{
      const tx=V-13-61*seq(u,0,.52),ty=-106-63*a+58*seq(u,0,.6),r=15+11*pulse;
      for(let j=0;j<3;j++){
        const s=(j-1)*11;
        line(color+'b4',2,tx+s,ty+18,tx+s-8*sin(t*24+j),ty+33,front+s,center+8)
      }
      frame(tx,ty,()=>{
        glow(0,0,47);poly('#2a0948',-r,-12,-12,-r,13,-r,r,-13,r,2,15,12,10,r,-10,r,-16,11,-r,8);
        poly('#cb92ff',-22,-12,-11,-21,10,-21,20,-13,22,4,12,9,7,22,-9,21,-12,9,-21,5);
        for(const s of [-1,1])frame(0,0,()=>{
          poly(deep,2,-5,18,-11,14,2,6,3);box(color,8,-4,4,4);
          box(pale,9,-4,2,2);line('#371857',2,4,14,5,21)
        },0,s,1);
        poly(deep,-4,10,0,2,4,10)
      },sin(t*12)*.19);break
    }
    case 2:{
      const h=7+(1-q)*76+u*90;
      for(let j=-1;j<2;j++){
        const yy=-76+h*j;beam(color,2,V-74,yy-3,V+75,yy+3);
        box(deep,V+63,yy-6,12,17);box(color,V+64,yy-3,8,5);
        line(grey,2,V+66,yy+6,V+71,yy+6)
      }
      ring(color,1,fx,-77,23+abs(1-q)*52,8,1,t*3);break
    }
    case 3:{
      for(const s of [-1,1]){
        const loc=V+s*(60-42*seq(q,.36,1)+45*seq(u,.24,.81));
        frame(loc,-69,()=>{
          radial(16,32,0,i=>poly(iron,-2,-5,8,-5,8,5,-2,5));
          oval(deep,0,0,34,34);ring('#8a6977',5,0,0,29,16);ring(color,2,0,0,23,16);
          radial(8,19,0,i=>line(i%2?grey:iron,3,4,0,-13,6));
          oval('#b69e89',0,0,8,8);box(deep,-3,-3,6,6)
        },s*wind*4*intense)
      }break
    }
    case 4: clockFace();break;
    case 5:{
      const cy=-193+111*seq(q,.54,1)+42*seq(u,0,.17),radius=15+q*28+seq(u,0,.13)*20;
      glow(V,cy,radius*1.97);
      frame(V,cy,()=>{
        radial(14,radius-2,0,i=>poly(color,-4,-9,10+12*noise(i),2,7,2,-3,8));
        oval(color,0,0,radius,radius);
        oval('#ffb122',0,0,radius*.79,radius*.79);
        ring('#fffe92',3,0,0,radius*.73,24);
        for(let j=0;j<4;j++)ring('#fff3bc',2,0,0,radius*(.17+.16*j),12,.67,wind+j*2)
      },wind*intense);break
    }
    case 6:{
      for(let i=-2;i<=2;i++){
        const k=seq(q,.44+abs(i)*.07,1);
        spike(V+i*24,3,(190-36*abs(i))*k-65*seq(u,.5,1),i*.13,16);
      }break
    }
    case 7:{
      const p=V+84-17*moveIn;
      line(color,3,p,-159,p,-2);line(light,1,p+4,-159,p+4,-2);
      alpha(.72,()=>hero(p,-3,'punch',attack,-1,{contact:{reach:60,dy:-110},skin:0}));
      for(let i=0;i<4;i++){const d=30+40*abs(1-q);beam(color,2,V-d,-130+i*48,V+d,-174+i*48)}
      break
    }
    case 8:{
      const tx=V-65+63*seq(q,.43,1)+54*seq(u,0,.35);
      const ty=-118-14*sin(q*PI);
      frame(tx,ty,()=>{
        poly('#2b1021',-75,-24,-35,-16,-46,-44,-15,-28,-3,-48,3,-17,27,-10,23,3,6,9,-13,4,8,24,-8,29,-32,14,-67,16,-56,6,-85,8,-64,-5);
        poly(color,-70,-18,-29,-11,-38,-33,-14,-20,-6,-36,0,-13,21,-7,11,0,-13,-5,-26,1,-52,3,-39,-5);
        for(let j=0;j<4;j++)poly(pale,-8+j*8,2,-5+j*8,13-j,-1+j*8,3);
        line(color,3,-31,6,-6,26,10,22);box(pale,-10,-14,8,3)
      },.13);break
    }
    case 9:{
      const h=-200+90*seq(q,.65,1)+68*seq(u,0,.19);
      frame(fx,h,()=>{
        box(deep,-47,-26,94,58);box(iron,-42,-23,84,48);
        for(let i=-2;i<=2;i++){
          box('#3c3b56',17*i-6,-26,13,10);box(grey,17*i-6,-25,13,3);
          poly(deep,17*i-7,29,17*i+7,29,17*i,46);
          poly(color,17*i-4,29,17*i,30,17*i,41)
        }
        box(deep,-44,15,88,11);box(color,-42,17,84,3);
        ring(deep,5,0,-3,14,6);ring(color,2,0,-3,13,6);
        poly(pale,0,-14,5,-4,0,8,-5,-4)
      });break
    }
    case 10:{
      const r=69-45*a+42*seq(u,0,.54),tilt=48*sin(t*6);
      for(const s of [-1,1])for(let i=-2;i<=2;i++){
        const yy=-84+i*26;
        line(color,2,V-r,yy+tilt*s,V+r,yy-tilt*s);
        spark(V-r,yy+tilt*s,5,.3)
      }
      break
    }
    case 11:{
      const ey=-182;
      frame(V,ey,()=>{
        glow(0,0,70);poly(deep,-80,0,-38,-32,0,-42,38,-32,80,0,32,34,0,44,-32,34);
        poly(color,-69,0,-29,-22,0,-25,29,-22,69,0,29,22,0,28,-29,22);
        oval('#0b4252',0,0,23,23);ring(light,1,0,0,17,16);
        poly(deep,-7,0,0,-24,7,0,0,23);box(pale,-6,-10,5,5)
      },0,1,max(.02,seq(q,.05,.35)));
      const power=seq(q,.68,1)*(1-seq(u,.3,.53));
      if(power>0)beam(color,23*power,V,ey+16,V,ey+16+134*power);break
    }
   }
 }
 function environment(){
   switch(arena){
    case 0:{
      const cy=-189+96*seq(q,.62,1)+41*seq(u,0,.15)-55*seq(u,.23,.68);
      metalChain(V,-239,V,cy-26);
      frame(V,cy,()=>{
        poly(deep,-57,37,-42,14,-37,-20,-26,-35,0,-41,26,-35,37,-20,42,14,57,37);
        poly('#86502e',-50,31,-37,14,-31,-18,-22,-31,0,-36,22,-31,31,-18,37,14,50,31);
        poly('#d59635',-41,25,-30,10,-23,-17,-14,-28,3,-34,-10,-20,-11,11,0,23);
        box(deep,-54,31,108,11);box('#ffcb4b',-52,33,104,4);
        line(color,3,-39,19,-7,14,37,19);line(pale,2,-31,-12,-12,-14,31,-12);
        ring(deep,4,0,1,11,6);poly(color,-4,0,0,-9,4,0,0,10)
      },u?sin(u*18)*.14*intense:sin(q*7)*.09);
      if(u>0)for(let i=0;i<3;i++)ring(color+'c9',2,V,cy+35,47+((i*.32+u*1.7)%1)*53,24,1,0,.29);
      break
    }
    case 1:{
      const melt=1-seq(u,.12,.58);
      line('#25597a',9,-29,-235,7,-238,39,-234,85,-240,125,-234);
      for(let i=-3;i<=3;i++){
        const d=abs(i),k=seq(q,.48+d*.05,1);
        spike(V+i*23,-233,(24+141*k*melt+22*seq(u,0,.2)*melt)*(1-.08*d),PI+i*.032,10);
        spike(V+i*23,2,(13+(d===0?90:62)*k*melt)*(1-.09*d),i*.055,11)
      }
      break
    }
    case 2:{
      const tilt=-seq(q,.1,.79)*.91+.91*seq(u,.28,.8);
      frame(V+36,-194,()=>{
        poly(deep,-41,-21,38,-21,33,24,12,35,-18,31,-33,17);
        poly(iron,-33,-17,30,-17,26,19,10,30,-13,28,-27,14);
        box(deep,-43,-21,84,10);box(grey,-41,-20,80,3);
        box('#d63e1d',-36,-15,66,5);box('#ffd451',-36,-15,45,2);
        ring(deep,6,-1,8,11,8);ring(color,3,-1,8,7,8)
      },tilt);
      const h=seq(q,.57,1);
      if(h>0&&u<.55){
        const off=seq(u,.31,.55),len=(103+77*seq(u,0,.16))*h;
        for(let i=-3;i<=3;i++){
          const tx=V+2*i;
          const yy=-176+len*off;
          line(i%2?color:'#ffd349',5,tx,yy,tx+i*.5+sin(i+wind*17)*3,tween(yy,-176+len,.63),tx+i*3,-176+len)
        }
      }
      if(u>0){
        oval('#ff450e',V,1,70*seq(u,0,.22),9);oval('#ffee6a',V,0,58*seq(u,0,.29),6)
      }
      break
    }
    case 3:{
      const cy=-35+27*u;
      oval(black,V,cy,86,33);ring(color,2,V,cy,84,20,1,wind,.37);
      for(const s of [-1,1])frame(V,cy,()=>{
        const dy=104*seq(q,.1,.94)*(1-seq(u,.08,.8));
        const tendril=[75,25,57,-14,61,-dy*.58,48,-dy*.85,14,-dy];
        line(deep,18,...tendril);line('#077f87',12,...tendril);line(color,2,...tendril);
        for(let j=0;j<5;j++)box(pale,44-j*7,-dy*(.84+j*.03)-5,3,3);
        for(let i=0;i<5;i++)poly(bone,5+i*14,19-i,9+i*14,-6-i*2,15+i*14,20-i);
      },0,s,1);break
    }
    case 4:{
      const swing=1-seq(q,.58,1)-seq(u,0,.38)*.7;
      const tx=V+92*swing,ty=-143-43*swing*swing;
      line(deep,5,50,-248,tx,ty);line(grey,2,52,-248,tx+2,ty);
      frame(tx,ty,()=>{
        box(deep,-18,-21,36,26);box('#f09b1c',-15,-19,30,21);
        for(let i=-1;i<=1;i++)poly(deep,9*i-7,-3,9*i,-16,9*i+6,-16,9*i-1,-3);
        const hook=[0,5,0,14,10,21,10,33,0,42,-17,39,-24,24,-17,29];
        line(deep,12,...hook);line(iron,8,...hook);line(light,2,2,7,2,13,13,20,13,32,1,45,-11,43);
      },-.35*swing);break
    }
   }
 }
 // The third variant is a close-up flurry. A brief personal signature
 // follows the last strike rather than replaying the long ritual.
 function flurry(){
   if(q<.5||u>.62)return;
   const v=seq(q,.56,1),release=seq(u,0,.43);
   frame(fx,center,()=>{
     switch(id){
      case 0:
       for(const s of [-1,1])metalChain(87*s,28,-s*44*v,4-66*release);
       break;
      case 1:
       for(let i=0;i<3;i++)ring(color,3,14*i-15,0,8+u*79+i*9,13,1,0,1.3);
       break;
      case 2:
       for(let i=0;i<6;i++)beam(color,2,-120,-25+i*11,-29,-14+i*10,74*release,-18+i*9);
       break;
      case 3:
       for(const s of [-1,1])frame(0,0,()=>{
         const h=80*v-110*release;
         line(deep,11,33,109,33,60,46,22-h,27,6-h,7,22-h,18,19-h);
         line(color,5,33,109,33,60,46,22-h,27,6-h,7,22-h,18,19-h)
       },0,s,1);break;
      case 4:
       radial(8,29+27*release,wind,i=>{line(color,2,-20,0,7,0);box(pale,6,-3,6,6)});
       break;
      case 5:
       for(let i=-2;i<=2;i++)beam(i%2?color:'#ffd343',3,i*9-88,-92,i*8-34,-39,i*10,34+release*36);
       break;
      case 6:
       radial(10,11+48*release,wind*.21,i=>spike(0,0,25+i%3*8,PI/2,6));
       break;
      case 7:
       for(const s of [-1,1])beam(color,4,-66,-69*s,70*v,74*v*s);break;
      case 8:
       for(let i=-1;i<=1;i++)beam(color,3,-46+i*12,-51,-7+i*14,1,57*v+i*13,33);break;
      case 9:
       for(let i=0;i<3;i++)ring(color,3,0,-6+i*7,19+release*67+i*5,13,1,0,.22);break;
      case 10:
       for(let i=-2;i<=2;i++)line(color,2,-65,9*i-27,0,6*i,87,-i*43);break;
      case 11:
       radial(8,65-45*v+32*release,wind,i=>poly(color,-12,-6,9,0,32,2,0,5));break
     }
   })
 }
 function defeat(){
   // Every detached body pose is strictly behind the blood toggle.
   const split=seq(u,0,.69),arc=4*split*(1-split),fall=seq(u,.06,.6);
   if(u===0){
     if(brutal&&q<.66)rival(V,0,'hurt',(q*3)%1,{hitKind:id%2?'kick':'punch'});
     else rival(V,-lift,'dizzy');
     return
   }
   if(!blood){
     if(u<.115)rival(V+u*41,-lift*(1-u*8),'hurt',u*5,{hitKind:pose});
     else rival(V+5-28*fall,0,'down',fall);
     return
   }
   if(finish==='head'||finish==='rise'){
     const high=finish==='rise',dist=high?-19:68;
     rival(V-28*fall,0,'headless',fall);
     const bounce=sin(PI*clip((u-.69)/.19))*12;
     const tx=front+dist*split+(high?-1:1)*12*seq(u,.69,1);
     const ty=tween(neck,-16,split)-(high?126:58)*arc*intense-bounce;
     frame(tx,ty,()=>rival(0,0,'head'),split*(high?-6.4:5.5)*intense);return
   }
   if(finish==='part'||finish==='pike'){
     const high=finish==='pike',pull=high?-1:1;
     frame(V-5*fall,-64+25*fall-18*4*fall*(1-fall),()=>rival(0,64,'lower'),fall*1.48);
     frame(V+14*split,waist+(-33-waist)*split-(high?105:59)*arc*intense,()=>rival(0,64,'upper'),pull*split*1.52);
     return
   }
   if(finish==='slice'){
     for(let i=0;i<4;i++){
       const dir=i%2?1:-1,z=-145+i*43;
       frame(V+dir*(14+17*split)*seq(u,0,.19),z+(-18-z)*split-arc*18,()=>{
         c.beginPath();c.rect(-91,-21,182,43);c.clip();rival(0,-z,'idle')
       },dir*split*.39)
     }return
   }
   if(finish==='sink'||finish==='void'){
     const pull=seq(u,.03,.69),voided=finish==='void';
     c.save();c.beginPath();c.rect(-124,-250,294,250);c.clip();
     if(pull<1)alpha(1-seq(pull,.65,1),()=>frame(V,-69+pull*(voided?0:197),()=>{
       rival(0,69,'hurt',.27,{hitKind:pose})
     },voided?pull*PI*.72*intense:sin(pull*10)*.13,voided?1-pull:1,voided?1-pull:1));
     c.restore();return
   }
   if(finish==='crush'){
     if(u<.34)rival(V-24*seq(u,0,.22),0,'headless',seq(u,.04,.3));
     else rival(V-24,0,'headless',1);
     return
   }
   // Fire, frost and overload break a silhouette into falling fragments.
   const loss=seq(u,.025,.46);
   if(loss<1){
     c.save();c.beginPath();c.rect(V-100,-183+loss*183,205,185*(1-loss));c.clip();
     rival(V,0,'hurt',.32,{hitKind:'special',glint:.06});c.restore()
   }
   const ice=finish==='glass';
   for(let j=0;j<(lite?20:52);j++){
     const n=noise(j,seed),v=clip((u-n*.31)/.61);
     if(!v)continue;
     const z=-154+n*136,len=3+noise(j+120)*8;
     const tx=fx+(noise(j+7)-.5)*(31+137*v);
     const ty=ice?tween(z,-4,v*v)-4*v*(1-v)*42:z-v*68+12*sin(j+v*5);
     alpha(ice?.94:1-v,()=>frame(tx,ty,()=>{
       const tint=j%4?color:light;
       if(ice){poly(tint,0,-len,5,0,-3,len);line(light,1,0,-len,-3,len)}
       else box(j%4===0?deep:tint,0,0,3,len*.68)
     },v*j*intense))
   }
 }
 function hit(){
   if(!u)return;
   if(u<.24){
     const dt=u/.24;
     alpha((1-dt)**2*intense,()=>frame(fx,center,()=>{
       glow(0,0,74);
       radial(lite?7:13,23*dt,.12,i=>{
         const len=(20+31*noise(i,seed))*(1+dt);
         poly(i%3?color:pale,0,-4,len,0,0,4)
       });
       spark(0,0,52-35*dt,-.67)
     }))
   }
   const count=lite?24:66;
   for(let j=0;j<count;j++){
     const z=noise(j,seed),v=clip((u-z*.105)*1.8);
     if(!v)continue;
     const dir=turn*noise(j+140,seed),k=.3+noise(j+1)*.7;
     const vx=(cos(dir)*115+11)*k,vy=(sin(dir)*69-119)*k;
     const px=front+vx*v*intense,py=center+vy*v*intense+375*v*v;
     const s=1+round(z*3);
     if(py<0){
       const tint=blood?spray[j%5]:j%2?color:pale;
       box(tint,px,py,s,s);
       if(!lite){line(tint,max(1,s-1),px,py,px-.038*vx,py-.038*(vy+750*v))}
     }else if(blood){
       const contact=(Math.sqrt((vy*intense)**2-1500*center)-vy*intense)/750;
       oval(spray[j%3],front+vx*contact*intense,z*11-4,s*(1+v),1+z)
     }
   }
 }
 c.save();c.translate(round(x),round(y));c.imageSmoothingEnabled=false;c.lineJoin='bevel';
 vignette();
 if(mode===1&&id===8)alpha(pulse*fade,()=>{oval('#ffcc70',70,-161,44,44);oval('#2a092c',85,-173,39,39)});
 if(blood&&u>0&&finish!=='void'&&finish!=='sink'){
   const pool=seq(u,.17,.9);oval('#550018',V,2,65*pool,8*pool);oval('#ae031d',V-12,3,43*pool,4*pool)
 }
 // The floor occludes limbs after a tumble and keeps fallen silhouettes grounded.
 c.save();c.beginPath();c.rect(-180,-255,360,262);c.clip();if(!overlay)defeat();c.restore();
 if(mode===0)ritual(c,id,fx,center,t,reduced);
 if(mode===1)alpha(pulse*fade,bLayer);
 if(stage)alpha(pulse*fade,environment);
 heroAction();
 if(brutal)alpha(1-seq(u,.06,.56),flurry);
 hit();
 c.restore()
}
globalThis.Finales=Object.freeze({
 list:id=>roster[id]||roster[0],
 stage:index=>arenas[index]||arenas[0],
 draw
});
})();
