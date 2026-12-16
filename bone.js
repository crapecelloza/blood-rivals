/* BLOOD RIVALS · supernatural break cinematics. All drawing uses a 640×360 surface. */
(()=>{
'use strict';
const {sin,cos,PI,min,max,exp,abs}=Math, tau=2*PI;
const cl=x=>min(1,max(0,x)), smooth=x=>cl(x)**2*(3-2*cl(x));
const pick=(i,s=0)=>{let r=sin(i*137.927+s*19.73)*17394.431;return r-Math.floor(r)};
const color=['#ff3547','#c054ff','#23ebff','#ff7135','#84ff4b','#ff460f','#78e8ff','#a078ff','#ffac30','#ffd054','#ff3177','#28ffce'];
// Composition, camera tilt and scale are authored separately for each sigil.
const focus=[[-8,-24,1.53,-.13],[3,-137,1.9,.16],[-47,-51,1.72,-.24],[11,4,1.48,.21],[1,-10,1.39,-.08],[-2,42,1.51,-.14],[13,-51,1.57,.14],[0,-133,1.76,-.22],[35,-26,1.52,-.22],[-54,-55,1.61,.14],[-9,-95,1.54,.21],[0,2,1.25,-.11]];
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
function anatomy(c){
 c.lineCap=c.lineJoin='round';
 mirror(c,()=>{
   const body='M-1 -190Q36 -190 40 -155L38 -143Q44 -150 44 -139Q41 -126 35 -129L28 -112Q19 -103 20 -89Q26 -78 66 -72Q111 -71 103 -22L109 4Q109 29 120 47Q129 66 124 102L128 124L144 144L140 167L133 163L122 171L113 159L111 148L106 157L103 151L112 125Q98 109 96 81L91 61L82 43L68 0Q49 44 55 68L64 106Q77 138 68 194L66 221L71 274L36 276L32 230L18 186L9 159L-1 157Z';
   const g=c.createLinearGradient(0,0,124,0);
   g.addColorStop(0,'#052d56b8');g.addColorStop(.41,'#184878be');g.addColorStop(1,'#1173a6a2');
   fill(c,body,g);
   const p=new Path2D(body.slice(0,-1));stroke(c,p,'#127dd83b',13);stroke(c,p,'#0cb7ff50',5);stroke(c,p,'#40c9fdc9',1.45);
   stroke(c,'M20 -92Q26 -59 5 -51M59 -62Q83 -66 83 -18M83 11L97 45L108 92M46 38Q57 13 54 -11M36 129L61 196','#4bdaff4f',1.5);
   plate(c,'M13 105Q29 88 51 98Q64 103 54 124L45 133Q37 126 32 136L15 152L1 147L0 139L13 134L20 125Z','#36aadd90');
   oval(c,25,134,8,7,indigo,-.55);bone(c,'M43 136L49 141Q43 171 48 199L56 228L53 243',11);
   oval(c,42,138,8,7,pale);bone(c,'M53 264L52 286',8);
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
   line(c,[112,135,107,146,106,152],pale,2.2);
 });
 bone(c,'M0 -112Q-5 -54 0 0T0 114',10);
 for(let i=0;i<30;i++){
   c.save();c.translate(2*sin(i*.27),-101+i*7.54);const w=Math.min(1.25,.7+i*.023);
   c.scale(w,1);plate(c,'M-12 -1L-14 -4L-6 -2L-4 -4L4 -4L6 -2L14 -4L12 0L6 2L5 3L-5 3L-7 1Z','#3c99c8','#8eebff');
   line(c,[-4,1,0,2,4,1],pale,1.5);c.restore();
 }
 mirror(c,()=>{
   for(let j=0;j<11;j++){
     const y=-55+j*8.6,w=28+33*sin(.65+j*.2)+j*.66,q=j<7?5+j*.58:13+(j-7)*7;
     const back='M3 '+y+' C'+w*.85+' '+(y-12)+' '+w+' '+(y-4)+' '+w+' '+(y+12);
     stroke(c,back,'#0077b082',5);stroke(c,back,'#98eeff8d',2);
     const front='M'+w+' '+(y+9)+' C'+(w+4)+' '+(y+28)+' '+(q+22)+' '+(y+(j>6?11:24))+' '+q+' '+(y+(j>6?3-j+6:10));
     bone(c,front,4.2-j*.066);
   }
   bone(c,'M5 -49C24 -67 48 -54 62 -66L73 -63',5.3);
   oval(c,73,-62,5.3,4.2,pale,.28);
 });
 plate(c,'M-8 -50L0 -47L8 -50L10 -40L5 -32L5 -10L2 15L0 20L-5 12L-7 -32L-10 -40Z','#83e1f3');
 stroke(c,'M1 -40L1 10','#ebffffbb',3);
 for(let j=0;j<6;j++)line(c,[-4,-30+j*7,4,-30+j*7],'#2895ce',.9);
 c.save();c.translate(0,-146);c.rotate(-.07);
 const skull='M-30 3Q-34 -8 -31 -20Q-26 -37 -1 -38Q25 -38 31 -20Q36 -8 30 3L31 12L23 16L20 27L13 29L12 32L-12 32L-15 28L-20 27L-23 16L-30 12Z';
 const g=c.createRadialGradient(-7,-12,5,0,-8,40);g.addColorStop(0,'#1479a68c');g.addColorStop(.68,'#64cdf3da');g.addColorStop(1,pale);
 plate(c,skull,g);stroke(c,'M-29 -14Q-23 -34 -3 -34Q10 -35 19 -28','#e9ffffbc',2.2);
 stroke(c,'M-10 -34l5 8l-3 6l4 4L-1 -8M-5 -26L8 -29L19 -27','#23709db2',1);
 mirror(c,()=>{
   plate(c,'M4 1Q7 -7 20 -6Q30 0 23 10Q18 15 9 10Q4 7 4 1Z','#03162b','#defcff');
   stroke(c,'M3 -1Q10 -10 23 -6',pale,2.8);
   stroke(c,'M11 13L16 16L25 14','#f4ffff',2.1);
   plate(c,'M1 7L6 18L1 17Z',night);
   bone(c,'M25 21L21 33L10 41L1 42',4.6);
   line(c,[13,25,10,31,11,35],'#77dfff',1.3);
   for(let j=0;j<4;j++){
     const x=j*3.2;
     line(c,[x+1.5,23+j*.5,x+1.3,28+j*.2],pale,2.38);
     line(c,[x+1.3,30+j*.15,x+1,33-j*.3],aqua,2.13)
   }
 });
 c.restore();
}
let cached=null;
function skeleton(c){
 if(cached===null){
   let b;
   try{
     if(typeof OffscreenCanvas!=='undefined')b=new OffscreenCanvas(648,1000);
     else{b=document.createElement('canvas');b.width=648;b.height=1000}
     const pen=b.getContext('2d');pen.scale(2,2);pen.translate(162,200);anatomy(pen);cached=b;
   }catch{cached=false}
 }
 if(cached)c.drawImage(cached,-162,-200,324,500);else anatomy(c)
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
function fracture(c,id,advance,col){
 const n=[6,5,8,7,4,10,6,7,5,9,6,11][id];
 for(let j=0;j<n;j++){
   c.save();c.rotate(j/n*tau+pick(j,id)*.54);
   const size=21+pick(24+j,id)*37;
   const crack=[0,0];
   for(let k=1;k<=6;k++){
     const a=cl(advance*6-k+1);
     if(a<=0)break;
     const y=(pick(k+j*9,id)-.5)*16;
     const x=(k-1+a)*size/6;
     crack.push(x,crack[crack.length-1]*(1-a)+y*a);
     if(k===4&&advance>.52)line(c,[x,y,x+2,y-9,x+13,y-17],col,1.2)
   }
   if(crack.length>2){line(c,crack,'#000713',4.8);line(c,crack,col,2.6);line(c,crack,'#ffffea',.82)}
   c.restore()
 }
}
function pieces(c,id,age,col,red){
 for(let i=0;i<36;i++){
   const j=pick(i,id),a=pick(310+i,id)*tau,L=(80+110*j)*age*(red?.24:1);
   const x=L*cos(a)+age*32,y=L*sin(a)+age*age*42;
   c.save();c.translate(x,y);c.rotate(a+j*age*9);
   if(i%3===0){line(c,[0,0,-6-j*24,2],col,1.3)}
   else{
     c.scale(.28+j*.7,.4+j*.83);
     fill(c,'M-6 2L7 -4L4 5L-4 4Z',i%3?aqua:col);
     fill(c,'M-6 2L7 -4L-2 3Z','#f1ffff');line(c,[7,-4,3,5,-4,4],blue,.96)
   }
   c.restore()
 }
}
globalThis.boneScene=function(c,attackerID,defenderID,facing,t,reduced=false){
 if(t<=0||t>=1)return;
 c.save();
 const id=(attackerID|0)%12,did=(defenderID|0)%12,col=color[id],alpha=smooth(t/.115)*smooth((1-t)/.138);
 const [fx,fy,mag,tilt]=focus[id],age=cl((t-.38)/.62),q=smooth((t-.065)/.335)*(1-smooth((t-.78)/.22));
 const strike=age>0?exp(-age*8)*sin(age*PI*7):0;
 const scale=reduced?.88:.75+q*(mag-.75)+strike*.14;
 const x=339+(reduced?0:26*q+strike*33),y=180+(reduced?0:strike*12);
 const px=fx*q,py=fy*q;
 c.globalAlpha=alpha;c.lineCap='round';c.lineJoin='round';
 if(facing===-1){c.translate(640,0);c.scale(-1,1)}
 c.fillStyle='#020818';c.fillRect(0,0,640,360);
 glow(c,315,180,287,'#093e70');glow(c,68,209,182,col,'38');
 c.save();c.translate(x,y);c.rotate(tilt*.3);
 for(let i=-16;i<=16;i++)line(c,[i*26,-260,i*26,260],'#4cd5ff16',.6);
 for(let i=-9;i<=9;i++)line(c,[-440,i*26,440,i*26],'#4cd5ff16',.6);
 for(let i=0;i<8;i++){
   const a=tau*i/8+(reduced?0:t*.42);
   ring(c,0,0,134,aqua+'4b',.8,a,a+.43);ring(c,0,0,147,col+'7f',1.3,a-.21,a+.03);
   ring(c,0,0,209,aqua+'50',.7,-a,-a+.13)
 }
 c.restore();
 c.save();c.translate(x,y);c.rotate(reduced?0:tilt*q+strike*.06);c.scale(scale,scale);c.translate(-px,-py);
 c.imageSmoothingEnabled=true;skeleton(c);
 const eyecolor=color[did];
 for(const s of [-1,1]){
    glow(c,15*s,-143,10,eyecolor);oval(c,s*15,-143,4,1.3,eyecolor,-s*.2);
 }
 c.translate(fx,fy);
 if(t<.38){
   const z=smooth(t/.38);
   const dist=reduced?10:(1-z)*224;
   const phase=1-z;
   glow(c,-dist,0,50+z*13,col,'93');
   for(let i=0;i<8;i++){
     const sy=(pick(i,id)-.5)*70;
     line(c,[-dist-218,sy*1.2,-dist-93,sy,-dist,sy*phase],col+'af',1+pick(i,9)*2);
   }
   c.save();c.translate(-dist,0);c.scale(.54+z*.46,.54+z*.46);
   seal(c,id,0,col,t,reduced);
   oval(c,0,0,5,5,'#fff7dd');c.restore()
 }else{
   const advance=smooth(age/.25),dissolve=1-smooth((age-.39)/.56);
   c.globalAlpha=alpha*dissolve;
   glow(c,0,0,74+age*41,col,'c2');
   seal(c,id,reduced?.32:advance,col,t,reduced);
   if(!reduced){ring(c,0,0,15+age*234,col+'ca',max(.5,3-age*5));ring(c,0,0,10+age*201,pale+'b2',1)}
   pieces(c,id,age,col,reduced);
   c.globalAlpha=alpha;fracture(c,id,smooth(age/.32),col);
   if(id===7||id===11){ring(c,0,0,12,col,2);oval(c,0,0,10,10,night)}
   else{glow(c,0,0,22,col);oval(c,0,0,4,4,'#fffde5')}
 }
 c.restore();
 c.globalAlpha=alpha;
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
