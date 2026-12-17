/* BLOOD RIVALS · supernatural break cinematics. All drawing uses a 640×360 surface. */
(()=>{
'use strict';
const {sin,cos,PI,min,max,exp,abs}=Math, tau=2*PI;
const cl=x=>min(1,max(0,x)), smooth=x=>cl(x)**2*(3-2*cl(x));
const pick=(i,s=0)=>{let r=sin(i*137.927+s*19.73)*17394.431;return r-Math.floor(r)};
const color=['#ff3547','#c054ff','#23ebff','#ff7135','#84ff4b','#ff460f','#78e8ff','#a078ff','#ffac30','#ffd054','#ff3177','#28ffce'];
// The strike angle is in the opponent's frame. Head, clavicle, vertebrae
// and ribs use their own pivots rather than sharing a screen-space crack.
const strikes=[
 ['ribs',-27,-25,2.08,-.13,-.11],
 ['temple',-24,-151,2.55,.09,-.23],
 ['clavicle',-48,-58,2.09,-.19,-.08],
 ['ribs',27,5,1.98,.16,-.5],
 ['sternum',-3,-13,2.28,-.04,.04],
 ['spine',0,50,2.02,-.08,-.4],
 ['clavicle',38,-59,2.15,.11,-.04],
 ['jaw',-13,-110,2.45,-.16,-.45],
 ['ribs',40,-21,2.13,-.14,-.27],
 ['shoulder',-79,-48,2.09,.1,.25],
 ['neck',-2,-89,2.35,.16,-.28],
 ['sternum',1,5,1.91,-.08,-.16]
];
const pale='#dffbff',aqua='#7befff',blue='#108bdd',indigo='#04284a',night='#011125';
function stroke(c,d,k,w=1){c.strokeStyle=k;c.lineWidth=w;c.stroke(typeof d==='string'?new Path2D(d):d)}
function fill(c,d,k){c.fillStyle=k;c.fill(typeof d==='string'?new Path2D(d):d)}
function line(c,a,k,w=1){
 c.beginPath();c.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)c.lineTo(a[i],a[i+1]);
 c.strokeStyle=k;c.lineWidth=w;c.stroke();
}
function oval(c,x,y,w,h,k,angle=0){c.beginPath();c.ellipse(x,y,w,h,angle,0,tau);c.fillStyle=k;c.fill()}
function ring(c,x,y,r,k,w=1,a=0,b=tau){
 c.beginPath();c.arc(x,y,r,a,b);c.lineWidth=w;c.strokeStyle=k;c.stroke()
}
function glow(c,x,y,r,k,power='ba'){
 const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,k+power);g.addColorStop(.38,k+'43');g.addColorStop(1,k+'00');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);
}
function bone(c,d,w=6){
 const p=typeof d==='string'?new Path2D(d):d;
 stroke(c,p,'#0468cbb0',w+5);stroke(c,p,'#4ad8ff',w+1);
 stroke(c,p,'#2087b7',w-.5);stroke(c,p,'#b3f6ff',w*.63);
 c.save();c.translate(-.56,-w*.22);stroke(c,p,'#ffffffdd',w*.21);c.restore();
}
function plate(c,d,ink='#65ceecbb',bright='#c5f8ff'){
 const p=new Path2D(d);stroke(c,p,'#0a8ee9a0',4);fill(c,p,ink);stroke(c,p,bright,1.4);
}
function mirror(c,cb){for(const i of [-1,1]){c.save();c.scale(i,1);cb(i);c.restore()}}
// Cache static anatomical layers at double resolution. The individual
// joints, fractured ribs and vertebrae are positioned fresh for each frame.
function layer(x,y,w,h,draw){
 let cache;
 return c=>{
   if(cache===undefined){
     cache=null;
     try{
       const b=typeof OffscreenCanvas!=='undefined'?new OffscreenCanvas(w*2,h*2):document.createElement('canvas');
       b.width=w*2;b.height=h*2;
       const pen=b.getContext('2d');pen.scale(2,2);pen.translate(-x,-y);
       pen.lineCap=pen.lineJoin='round';draw(pen);cache=b;
     }catch{}
   }
   if(cache)c.drawImage(cache,x,y,w,h);else draw(c)
 }
}
function tissue(c,d){
 const g=c.createLinearGradient(-24,0,84,0);
 g.addColorStop(0,'#073064ce');g.addColorStop(.55,'#145e8bae');g.addColorStop(1,'#1173a6a2');
 fill(c,d,g);stroke(c,d,'#127dd82b',12);stroke(c,d,'#0cb7ff50',5);stroke(c,d,'#40c9fdc9',1.45)
}
const trunk=layer(-94,-91,188,380,c=>{
 const right='Q25 -78 66 -72Q87 -69 91 -48Q78 -21 68 0Q49 44 55 68L64 106Q77 138 68 194L66 221L71 274L36 276L32 230L18 186L9 159L0 157';
 const left='L-9 159L-18 186L-32 230L-36 276L-71 274L-66 221L-68 194Q-77 138 -64 106L-55 68Q-49 44 -68 0Q-78 -21 -91 -48Q-87 -69 -66 -72Q-25 -78 -18 -83Z';
 tissue(c,'M-18 -83H18'+right+left);
 mirror(c,()=>{
   stroke(c,'M20 -75Q26 -59 5 -51M59 -62Q83 -66 83 -18M46 38Q57 13 54 -11M36 129L61 196','#4bdaff4f',1.5);
   plate(c,'M13 105Q29 88 51 98Q64 103 54 124L45 133Q37 126 32 136L15 152L1 147L0 139L13 134L20 125Z','#36aadd90');
   oval(c,25,134,8,7,indigo,-.55);bone(c,'M43 136L49 141Q43 171 48 199L56 228L53 243',11);
   oval(c,42,138,8,7,pale);bone(c,'M53 264L52 286',8);
   for(let j=0;j<12;j++){
     const [w,y]=rib(j);
     const back='M3 '+y+' C'+w*.85+' '+(y-12)+' '+w+' '+(y-4)+' '+w+' '+(y+12);
     stroke(c,back,'#0077b082',5);stroke(c,back,'#98eeff8d',2)
   }
 })
});
const arm=layer(27,-80,124,261,c=>{
 tissue(c,'M64 -70Q111 -71 103 -22L109 4Q109 29 120 47Q129 66 124 102L128 124L144 144L140 167L133 163L122 171L113 159L111 148L106 157L103 151L112 125Q98 109 96 81L91 61L82 43L68 0Q58 -43 64 -70Z');
 plate(c,'M32 -46L73 -55L66 -35L39 -4Z','#0a7fb56f','#68deff9c');
 bone(c,'M80 -42Q80 -24 87 -6L99 41',9);
 oval(c,80,-48,11,12,aqua,.28);oval(c,80,-47,8,8,'#308ac9');oval(c,79,-50,8,7,pale);
 bone(c,'M97 49Q100 87 113 122',5);
 bone(c,'M104 48Q118 89 119 122',4.5);
 plate(c,'M111 126L119 125L126 131L113 134Z');
 for(let j=0;j<4;j++){
   let x=114+j*3;
   bone(c,'M'+x+' 135l'+(1+j*2)+' 10',2.45);
   line(c,[x+1+j*2,148,x+2+j,157,x+j-1,162],aqua,2.4)
 }
 line(c,[112,135,107,146,106,152],pale,2.2)
});
const vertebra=layer(-18,-8,36,16,c=>{
 plate(c,'M-12 -1L-14 -4L-6 -2L-4 -4L4 -4L6 -2L14 -4L12 0L6 2L5 3L-5 3L-7 1Z','#3c99c8','#8eebff');
 line(c,[-4,1,0,2,4,1],pale,1.5)
});
const skull=layer(-54,-54,108,102,c=>{
 tissue(c,'M-40 -9C-41 -53 37 -59 40 -9L38 3Q44 -4 44 7Q41 20 35 17L28 34Q8 47 -16 39L-28 34L-35 17Q-41 20 -44 7Q-44 -5 -38 3Z');
 const skull='M-30 3Q-34 -8 -31 -20Q-26 -37 -1 -38Q25 -38 31 -20Q36 -8 30 3L31 12L23 16L20 27L13 29L12 27L-12 27L-15 28L-20 27L-23 16L-30 12Z';
 const g=c.createRadialGradient(-7,-12,5,0,-8,40);g.addColorStop(0,'#1479a68c');g.addColorStop(.68,'#64cdf3da');g.addColorStop(1,pale);
 plate(c,skull,g);stroke(c,'M-29 -14Q-23 -34 -3 -34Q10 -35 19 -28','#e9ffffbc',2.2);
 stroke(c,'M-10 -34l5 8l-3 6l4 4L-1 -8M-5 -26L8 -29L19 -27','#23709db2',1);
 mirror(c,()=>{
   plate(c,'M4 1Q7 -7 20 -6Q30 0 23 10Q18 15 9 10Q4 7 4 1Z','#03162b','#defcff');
   stroke(c,'M3 -1Q10 -10 23 -6',pale,2.8);
   stroke(c,'M11 13L16 16L25 14','#f4ffff',2.1);
   plate(c,'M1 7L6 18L1 17Z',night);
   for(let j=0;j<4;j++){
     const x=j*3.2;
     line(c,[x+1.5,23+j*.5,x+1.3,28+j*.2],pale,2.38)
   }
 })
});
const jaw=layer(-32,12,64,39,c=>{
 mirror(c,()=>{
   bone(c,'M25 19L21 33L10 41L1 42',4.6);
   line(c,[13,25,10,31,11,35],'#77dfff',1.3);
   for(let j=0;j<4;j++)line(c,[j*3+1.3,30+j*.15,j*3+1,34-j*.3],aqua,2.13)
 })
});
// A short branching fissure anchored to an individual bone, in local space.
function fissure(c,x,y,angle,length,u,col){
 if(u<=0)return;
 c.save();c.translate(x,y);c.rotate(angle);
 const branch=[0,0],ys=[0,-2.5,1.2,-1.7,-.3,2.3,0];
 for(let i=1;i<=6;i++){
   const k=cl(u*6-i+1);if(!k)break;
   branch.push((i-1+k)*length/6,ys[i-1]+k*(ys[i]-ys[i-1]))
 }
 line(c,branch,night,3.8);line(c,branch,col,1.6);line(c,branch,'#ffe9df',.57);
 if(u>.5){
   const f=(u-.5)*2;
   line(c,[length*.5,-1.7,length*(.55+f*.08),-5*f,length*(.55+f*.3),-10*f],col,1)
 }
 c.restore()
}
function neckAndHead(c,m){
 const {zone,did,force,kick,open,age,col,raw}=m;
 const chin=zone==='jaw',temple=zone==='temple',neck=zone==='neck',face=chin||temple;
 const lead=(face?10:neck?17:5)*force+(face?11:9)*kick;
 const lift=(chin?-13:neck?-6:3)*force;
 const roll=(chin?-.3:neck?.36:temple?.24:.065)*force+.13*kick;
 const step=zone==='spine'?15*force+8*kick:0;
 c.save();
 c.translate(lead*.58,-95+lift*.5);c.rotate(lead*.014);
 tissue(c,'M-21 -23L-24 19Q1 13 24 19L21 -23Z');c.restore();
 // The vertebrae form a damped travelling wave above and below the hit.
 for(let i=0;i<30;i++){
   const y=-101+i*7.54,v=cl((-y-72)/35),q=max(0,1-abs(y-50)/33);
   const shift=step*q*q,offset=neck?(i===2?9:i===1?-4:0)*force:0;
   const wave=raw?sin(15*age-i*.42)*3*kick:0;
   const x=2*sin(i*.27)+lead*v+shift+offset+wave;
   c.save();c.translate(x,y+lift*v);c.rotate(.19*v*force+shift*.027);
   const w=min(1.25,.7+i*.023);
   c.scale(w,1);vertebra(c);
   if((neck&&i===2)||(step&&i>=19&&i<=21))fissure(c,-7,0,neck?-.35:.2*(i-20),15,open,col);
   c.restore()
 }
 c.save();c.translate(lead,-146+lift);c.rotate(roll-.07);
 skull(c);
 const eye=color[did];
 for(const s of [-1,1]){
   glow(c,15*s,3,11,eye);oval(c,s*15,3,4,1.35,eye,-s*.2);
   if([1,5,6,9,11].includes(did)){
     c.save();c.scale(s,1);
     const h=did===6?64:did===1?52:45;
     plate(c,'M22 -23Q41 -30 39 -'+h+'Q48 -36 32 -10Z',eye+'72',aqua);
     c.restore()
   }
 }
 if(temple){
   fissure(c,-25,-6,-.52,40,open,col);
   fissure(c,-25,-6,1.25,24,open,col);
   fissure(c,-14,-13,-1.18,20,open,col)
 }
 const jawDrop=(chin?16:temple?7:neck?5:3)*force+(face?8:3)*kick;
 c.translate((chin?9:2)*force,jawDrop);
 c.rotate((chin?.3:temple?.11:.045)*force);
 jaw(c);
 if(chin){
   fissure(c,-21,30,.63,18,open,col);
   fissure(c,-11,39,-.06,22,open,col)
 }
 c.restore()
}
function shoulders(c,m){
 const {zone,fx,force,kick,open,col}=m;
 mirror(c,s=>{
   const struck=(zone==='clavicle'||zone==='shoulder')&&s===Math.sign(fx);
   const jolt=struck?force*9+kick*8:0,dx=-jolt*.7,dy=jolt*(zone==='shoulder'?1.5:.85);
   c.save();
   c.translate(80+dx,-48+dy);c.rotate((struck?-.25:-.045)*force-.13*kick*s);
   c.translate(-80,48);arm(c);
   if(struck&&zone==='shoulder'){
     fissure(c,72,-50,.2,16,open,col);
     fissure(c,80,-48,1.34,26,open,col)
   }
   c.restore();
   if(struck&&open>0){
     const x=zone==='shoulder'?58:abs(fx);
     bone(c,'M5 -49 Q19 -63 '+(x-2)+' '+(-58+2*force),5);
     bone(c,'M'+(x+2+3*force)+' '+(-58+dy)+' L'+(73+dx)+' '+(-63+dy),5);
     fissure(c,x-7,-59,.32,13,open,col)
   }else bone(c,'M5 -49C24 -67 48 -54 62 -66L73 -63',5.3);
   oval(c,73+dx,-62+dy,5.3,4.2,pale,.28)
 })
}
function rib(j){
 const y=-55+j*8.6,w=28+33*sin(.65+j*.2)+j*.66,q=j<7?5+j*.58:13+(j-7)*7;
 return [w,y,q]
}
// Unbroken ribs are reused on both sides. Only a rib bending under the
// blow is redrawn as two separate shafts.
const ribs=Array.from({length:12},(_,j)=>{
 const [w,y,q]=rib(j),sw=4.2-j*.066;
 const innerY=y+(j>6?9-j:10);
 const path='M'+w+' '+(y+9)+'Q'+((w+q)*.5+13)+' '+(y+30)+' '+q+' '+innerY;
 return {w,y,q,sw,innerY,whole:layer(-2,y-9,78,37,c=>bone(c,path,sw))}
});
function chest(c,m){
 const {zone,force,kick,open,fx,fy,col,id}=m,core=zone==='sternum';
 mirror(c,s=>{
   const side=core||zone==='ribs'&&s===Math.sign(fx);
   for(let j=0;j<12;j++){
     const {w,y,q,sw,innerY,whole}=ribs[j];
     const near=side?cl(1-abs(y+15-fy)/(id===11?32:22)):0;
     const pinch=near*(12*force+7*kick),split=near*open;
     const right=w-pinch*.5;
     if(split>.06){
       const cut=core?q+9:min(right-10,max(q+7,abs(fx)));
       const gap=split*3.1+pinch*.11,lift=(j%2?1:-1)*pinch*.44;
       bone(c,'M'+right+' '+(y+9)+'Q'+right+' '+(y+21)+' '+(cut+gap)+' '+(y+18+lift),sw);
       bone(c,'M'+(cut-gap)+' '+(y+17-lift)+'Q'+(q+5)+' '+(y+15)+' '+q+' '+innerY,sw);
       line(c,[cut-gap-3,y+15-lift,cut-gap,y+17-lift,cut-gap-1,y+20-lift],col,2.5)
     }else whole(c)
   }
 });
 c.save();c.translate(core?force*6:0,core?kick*5:0);c.rotate(core?force*-.14:0);
 plate(c,'M-8 -50L0 -47L8 -50L10 -40L5 -32L5 -10L2 15L0 20L-5 12L-7 -32L-10 -40Z','#83e1f3');
 stroke(c,'M1 -40L1 10','#ebffffbb',3);
 for(let j=0;j<6;j++)line(c,[-4,-30+j*7,4,-30+j*7],'#2895ce',.9);
 if(core){fissure(c,-4,-34,1.46,42,open,col);fissure(c,-4,-18,.45,10,open,col)}
 c.restore()
}
function skeleton(c,m){
 const {kick,force}=m;
 c.save();c.translate(8*force+9*kick,-4*kick);c.rotate(force*.054+kick*.035);
 trunk(c);shoulders(c,m);neckAndHead(c,m);chest(c,m);
 c.restore()
}
function seal(c,id,u,col,t,red){
 const r=28+u*46, a=red?0:t*3;
 c.save();c.rotate(a*.28);c.lineCap='round';c.lineJoin='round';
 const count=[8,3,7,4,8,10,6,3,3,8,9,7][id];
 for(let i=0;i<count;i++){
   c.save();c.rotate((i/count)*tau+a*.2);
   const g=pick(i,id),L=r*(1+g*.34);
   switch(id){
     case 0:
       line(c,[r*.42,-12,r*.8,-13,r*.8,14,r*.46,14,r*.46,2,L+21,0],col,3);
       line(c,[r*.89,3,L,1],pale,1.1);break;
     case 1:
       stroke(c,'M7 0Q36 -94 104 -42Q59 -52 26 -18Q14 5 7 0',col,3);
       ring(c,0,0,r*.88,col+'98',4,0,1.7);break;
     case 2:{
       const z=[8,1,r*.48,-7,r*.65,2,L,-10,L-7,5,L+42,-20,L+72,-16];
       line(c,z,col+'96',6);line(c,z,'#efffff',1.4);break}
     case 3:
       ring(c,0,0,L*.86,col,3,.1,1.04);
       line(c,[r*.95,0,r*.6,8,r*.52,22,r*.25,16],col,3);
       oval(c,L,0,5,5,col);break;
     case 4:
       glow(c,L+6*sin(4*t+i),0,17,col);
       ring(c,L+4,-4,g*9+2,col,1.3);ring(c,L*.48,9,2+g*6,col);break;
     case 5:
       c.scale(L/60,1);
       fill(c,'M2 -3Q34 16 101 -20Q50 12 38 6L53 14Q18 14 2 -3',col+'bd');
       stroke(c,'M18 1Q39 9 79 -9','#ffdc6b',1.6);break;
     case 6:
       line(c,[7,0,L+19,0],col,2.8);line(c,[L-2,-14,L-18,0,L-2,14],pale,1.4);
       line(c,[L-13,-15,L-31,0,L-13,15],col,2.2);break;
     case 7:
       c.rotate(-a*.7);
       ring(c,18,-2,L*.58,col,6,-1,.86);
       ring(c,23,0,L*.72,'#efe0ff',1.4,-1.1,.71);
       ring(c,-3,9,L*.74,col,3,0,1.7);break;
     case 8:
       c.restore();c.save();c.rotate(-.8);c.translate(0,(i-1)*17);
       fill(c,'M-89 5Q-4 -11 91 -7Q-5 -2 -89 5',col);
       line(c,[-52,1,6,-4,69,-6],pale,1.1);break;
     case 9:
       c.rotate(-a*.45);
       line(c,[r*.31,-11,L+12,0,r*.31,11],col,2);ring(c,0,0,r*1.07,pale,2,.03,.7);break;
     case 10:
       line(c,[L,0,-L,-L],col,1.5);
       line(c,[L,0,140,1],col+'99',1);
       oval(c,L,0,4,4,col);oval(c,L,0,2,2,pale);break;
     case 11:
       c.rotate(a*.14);
       c.scale(L/73,1);
       stroke(c,'M4 0C92 -5 72 77 106 21Q108 8 95 18',col+'8f',5);
       stroke(c,'M4 0C92 -5 72 77 106 21Q108 8 95 18',pale,1.3);break;
   }
   c.restore()
 }
 c.restore()
}
// A foreshortened forearm and clenched gauntlet enter from the attacker's
// side. The fist closes on approach, then pulls back to reveal the break.
function gauntlet(c,m,t){
 const {id,age,raw,col,angle,force}=m;
 const inSwing=smooth((t-.155)/.225),out=smooth((age-.06)/.32);
 const dist=raw?155*(1-inSwing)+204*out-6*force:20-16*inSwing;
 const claw=[1,4,7,8,10,11].includes(id),metal=[0,2,6,9].includes(id);
 if(out>=1)return;
 c.save();
 c.globalAlpha=cl(t/.12)*(1-out*.65)*(1-smooth(out));
 c.rotate(angle);c.translate(-dist,0);
 c.rotate((1-inSwing)*-.13+out*.24);
 if(raw&&t<.39){
   for(let j=0;j<7;j++){
     const y=(j-3)*10;
     line(c,[-220,y*1.6,-95,y,-34,y*.8],col+'88',1+pick(j,id)*2)
   }
 }
 glow(c,-13,0,66,col,'aa');
 fill(c,'M-235 -29L-77 -15L-50 -19L-49 14L-87 17L-235 34Z',night);
 stroke(c,'M-234 -29L-77 -15L-50 -19M-235 34L-87 17L-49 14',col,3);
 bone(c,'M-218 -12Q-112 0 -67 -8L-52 -9',6);
 bone(c,'M-217 12Q-151 6 -62 9L-53 10',5);
 for(let i=0;i<3;i++){
   const k=i*10;
   line(c,[-64-k,-21,-58-k,-7,-61-k,19],night,7);
   line(c,[-64-k,-21,-58-k,-7,-61-k,19],col,3)
 }
 // Pointed fingertips reach beyond the palm on the claw strikes.
 if(claw)c.translate(-11,0);
 c.save();c.scale(1,.83+.17*inSwing);
 fill(c,'M-61 -15L-41 -26L-18 -26L-3 -18L-1 16L-17 26L-59 16Z',night);
 stroke(c,'M-61 -15L-41 -26L-18 -26L-3 -18L-1 16L-17 26L-59 16',col,2.4);
 for(let i=0;i<4;i++){
   const y=-16+i*10.5,j=abs(i-1.25);
   const end=-6-j*1.7;
   line(c,[-50,y*.66,-34,y*.9,end-6,y],col+'9e',7);
   line(c,[-50,y*.66,-34,y*.9,end-6,y],pale,2.2);
   oval(c,-39,y*.83,4.2,3.8,col);
   if(claw){
     const reach=10-j*2;
     fill(c,'M'+(end-6)+' '+(y-5)+'Q'+reach+' '+(y-6)+' '+reach+' '+(y+5)+'L'+(end-8)+' '+(y+3)+'Z',col);
     line(c,[end-7,y-4,end+5,y-3,reach,y+4],pale,1.7)
   }else{
     c.save();c.translate(end,y);
     fill(c,'M-9 -5H1L6 -2L5 3L1 5H-10Z',col);
     line(c,[-8,-4,1,-4,4,-2,4,2],pale,2);
     if(metal)line(c,[-5,-2,-1,0,-5,2],night,2);
     c.restore()
   }
 }
 line(c,[-48,8,-35,20,-21,23,-15,18],night,12);
 line(c,[-48,8,-35,20,-21,23,-15,18],col,8);
 line(c,[-47,6,-34,18,-22,21,-17,17],pale,2);
 c.restore();c.restore()
}
function pieces(c,m){
 const {age,id,raw,col,angle}=m;
 if(!age||age>.92)return;
 const count=raw?29:9;
 c.save();c.rotate(angle);
 c.globalAlpha=(1-smooth((age-.49)/.43))*(raw?1:.63);
 for(let i=0;i<count;i++){
   const r=pick(i,id),a=(pick(310+i,id)-.5)*4.5;
   const time=cl(age-(i%3)*.035);if(!time)continue;
   const drift=(raw?1:.24)*time*(62+118*r);
   const x=drift*cos(a)+time*30,y=drift*sin(a)+time*time*(raw?88:9);
   c.save();c.translate(x,y);c.rotate(a+r*time*(raw?9:.6));
   if(i%4===0)line(c,[0,0,-6-r*18,2],col,1.7);
   else{
     c.scale(.27+r*.66,.32+r*.83);
     fill(c,'M-6 2L7 -4L4 5L-4 4Z',i%3?aqua:col);
     fill(c,'M-6 2L7 -4L-2 3Z','#f1ffff');line(c,[7,-4,3,5,-4,4],blue,.96)
   }
   c.restore()
 }
 c.restore()
}
function impact(c,m,t){
 const {id,col,raw,age,kick}=m;
 c.save();
 if(!age){
   const windup=smooth(t/.37);
   c.globalAlpha=windup*.54;c.scale(.5,.5);
   seal(c,id,0,col,t,!raw)
 }else{
   const pulse=1-smooth(age/.39);
   c.globalAlpha=pulse*.8;glow(c,0,0,72+age*38,col,'ae');
   if(raw){
     c.globalAlpha=1-smooth(age/.37);
     const r=11+smooth(age/.46)*137;
     ring(c,0,0,r,col,1+kick*4);
     ring(c,0,0,r*.89,pale,1.3);
     oval(c,0,0,pulse*14,pulse*7,'#fff6dd')
   }
   c.globalAlpha=(raw?.68:.34)*(1-smooth(age/.43));
   c.scale(.78,.78);seal(c,id,raw?smooth(age/.26):.35,col,t,!raw)
 }
 c.restore()
}
globalThis.boneScene=function(c,attackerID,defenderID,facing,t,reduced=false){
 c.save();c.globalAlpha=1;c.lineCap='round';c.lineJoin='round';
 const id=(attackerID|0)%12,did=(defenderID|0)%12,col=color[id];
 const [zone,fx,fy,mag,tilt,angle]=strikes[id],raw=!reduced;
 const age=cl((t-.38)/.62),pullback=(zone==='jaw'||zone==='temple')?.13:.36;
 const q=raw?smooth((t-.03)/.32)*(1-pullback*smooth((t-.73)/.26)):1;
 const kick=raw?exp(-age*8)*sin(age*PI*7):0;
 const force=raw?smooth(age/.115)*(1-.28*smooth((age-.32)/.42)):.53*smooth(age/.21);
 const m={id,did,col,zone,fx,fy,angle,age,kick,force,raw,open:smooth(age/.17)};
 const scale=raw?.79+q*(mag-.79)+kick*.14:mag*.82;
 const x=330+11*q+kick*9-force*24,y=180+kick*7+(zone==='jaw'?40:zone==='temple'?-32:0)*q;
 if(facing===-1){c.translate(640,0);c.scale(-1,1)}
 c.fillStyle='#020818';c.fillRect(0,0,640,360);
 glow(c,315,180,302,'#093e70');glow(c,68,209,182,col,'38');
 c.save();c.translate(x,y);c.rotate(tilt*.3);
 c.beginPath();
 for(let i=-16;i<=16;i++){c.moveTo(i*26,-260);c.lineTo(i*26,260)}
 for(let i=-9;i<=9;i++){c.moveTo(-440,i*26);c.lineTo(440,i*26)}
 c.strokeStyle='#4cd5ff16';c.lineWidth=.6;c.stroke();
 for(let i=0;i<8;i++){
   const a=tau*i/8+(raw?t*.42:0);
   ring(c,0,0,134,aqua+'4b',.8,a,a+.43);ring(c,0,0,147,col+'7f',1.3,a-.21,a+.03);
   ring(c,0,0,209,aqua+'50',.7,-a,-a+.13)
 }
 c.restore();
 c.save();c.translate(x,y);c.rotate(raw?tilt*q+kick*.05:0);
 c.scale(scale,scale);c.translate(-fx*q,-fy*q);c.imageSmoothingEnabled=true;
 skeleton(c,m);
 c.translate(fx,fy);
 gauntlet(c,m,t);impact(c,m,t);pieces(c,m);c.restore();
 for(let i=0;i<32;i++){
   const sx=pick(i,1)*715-39,sy=pick(i,2)*372-(reduced?0:t*24);
   oval(c,sx,sy,1+pick(i,3),.65,i%3?col+'cb':aqua+'90');
 }
 const sweep=reduced?0:16+t*321;
 if(!reduced){
   const beam=c.createLinearGradient(0,sweep-18,0,sweep);beam.addColorStop(0,'#48baff00');beam.addColorStop(1,'#8defff1a');
   c.fillStyle=beam;c.fillRect(0,sweep-18,640,18);line(c,[0,sweep,640,sweep],aqua+'4d',1);
 }
 c.fillStyle='#040a1630';for(let i=0;i<360;i+=3)c.fillRect(0,i,640,1);
 for(const side of [-1,1]){
    c.save();c.translate(320,180);c.scale(side,side);c.translate(-320,-180);
    c.fillStyle='#020511';c.fillRect(0,0,640,13);
    line(c,[13,18,102,18,111,24,189,24],aqua+'63');
    line(c,[636,18,556,18,542,26,526,26],col+'80');
    for(let n=0;n<5;n++)line(c,[116+n*8,18,121+n*8,18],col,1.8);
    c.restore()
 }
 c.restore();
};
})();
