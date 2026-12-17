/* BLOOD RIVALS — breakable scenery in the same 640×360 coordinates as the fight.
   The simulation never consumes the combat RNG. Geometry persists until reset. */
(()=>{
'use strict';
const {sin,cos,round,floor,abs,max,min,PI}=Math;
const palettes=[
 ['#120c1b','#412039','#823549','#bf6a60','#ff5437','#ffdb83'],
 ['#092545','#164776','#248ccb','#83d9ff','#71faff','#efffff'],
 ['#1d1020','#422534','#8f4435','#cc8060','#ff6017','#fff484'],
 ['#160e28','#341340','#672776','#b559ce','#ec59ff','#fff1ff'],
 ['#170f22','#34213a','#673340','#bf6260','#ff331a','#ffe6a5']
];
const limit=(v,a,b)=>max(a,min(v,b));
const frac=x=>x-floor(x);
const rand=(i,k=1)=>frac(sin(i*22.531+k*9.163)*18445.652);
const points=Array.from({length:104},(_,n)=>[rand(n),rand(n,2),rand(n,3),rand(n,4)]);
const props=[],chips=[],scars=[],rubble=[],haze=[];
let map=0,colors=palettes[0],time=0,serial=0,rumble=0;
function line(c,color,w,...p){
 c.strokeStyle=color;c.lineWidth=w;c.beginPath();c.moveTo(p[0],p[1]);
 for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);
 c.stroke()
}
function poly(c,color,...p){
 c.fillStyle=color;c.beginPath();c.moveTo(p[0],p[1]);
 for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);
 c.closePath();c.fill()
}
function dot(c,color,x,y,w=1,h=w){c.fillStyle=color;c.fillRect(round(x),round(y),w,h)}
function oval(c,color,x,y,w,h){
 c.beginPath();c.ellipse(x,y,w,h,0,0,2*PI);c.fillStyle=color;c.fill()
}
function glow(c,x,y,size,color){
 const g=c.createRadialGradient(x,y,0,x,y,size);
 g.addColorStop(0,color+'ac');g.addColorStop(.36,color+'4b');g.addColorStop(1,color+'00');
 c.fillStyle=g;c.fillRect(x-size,y-size,size*2,size*2)
}
function reset(id){
 map=palettes[id]?Number(id):0;colors=palettes[map];time=0;rumble=serial=0;
 props.length=chips.length=scars.length=rubble.length=haze.length=0;
 const row=[282,279,269,270,280][map];
 const positions=[[83,185,304,437,553],[93,202,353,456,565],[79,191,326,440,538],[83,202,334,452,557],[74,204,372,454,565]][map];
 positions.forEach((x,i)=>{
   const scale=[1.11,.79,.55,.72,1.08][i],y=row+[5,0,-3,1,6][i];
   props.push({i,x,y,scale,life:1.75+scale*.79,wear:0,broken:false,shake:0})
 })
}
function debris(x,y,n,power){
 const [ink,shade,base,edge,hot,light]=colors;
 const shades=[shade,base,edge,hot,ink,light];
 for(let i=0;i<n;i++){
   const k=i+serial*83,v=(rand(k,2)-.5)*power;
   const size=i%3===0?2+floor(rand(k,6)*3):1;
   chips.push({x,y,vx:v,vy:-power*(.25+rand(k,3)*.65),water:291+rand(k,4)*24,
     size,color:shades[(i+serial)%6],age:0,bounce:0,spin:rand(k,8)*PI})
 }
 if(chips.length>82)chips.splice(0,chips.length-82)
}
function hit(x,y,strength=1){
 if(!Number.isFinite(x+y+strength)||strength<=0)return false;
 const k=limit(strength,0,3);
 serial++;rumble=max(rumble,min(k*.26,.58));
 if(k<.73)return false;
 const ground=299+floor(rand(serial,11)*11),reach=26*k;
 if(k>=1.2||y>247||serial%3===0){
   const cracks=[];
   for(let j=0;j<(k>1.5?5:3);j++){
     const a=PI*(j*.62+.4*rand(serial+j)),dx=cos(a)*reach,dy=sin(a)*reach*.34;
     const sx=x+(rand(j+serial,6)-.5)*9,sy=ground+rand(j+serial,2)*4;
     cracks.push([x,ground,sx+dx*.33,sy+dy*.29,sx+dx*.52,sy+dy*.64-3,x+dx,ground+dy])
   }
   scars.push({cracks,age:0});
   if(scars.length>11)scars.shift();
   debris(x,ground-1,4,91*k)
 }
 let target=null,dist=k>1.65?189:121;
 for(const p of props){
   const d=abs(p.x-x);
   if(!p.broken&&d<dist){dist=d;target=p}
 }
 if(!target)return false;
 const p=target;
 p.wear+=k*(k>=1.85?1.4:1);p.shake=.23;
 p.broken=p.wear>=p.life;
 debris(p.x,p.y-25*p.scale,p.broken?21:6,p.broken?203:109);
 if(p.broken)haze.push({x:p.x,y:p.y-16*p.scale,life:.46});
 return p.broken
}
function step(dt){
 rumble=max(0,rumble-dt);
 for(const p of props)p.shake=max(0,p.shake-dt);
 for(const v of scars)v.age+=dt;
 for(let i=haze.length-1;i>=0;i--)if((haze[i].life-=dt)<=0)haze.splice(i,1);
 for(let i=chips.length-1;i>=0;i--){
   const o=chips[i];
   o.age+=dt;o.x+=o.vx*dt;o.vy+=480*dt;o.y+=o.vy*dt;
   if(o.y>=o.water&&o.vy>0){
     o.y=o.water;o.vx*=.47;o.vy*=-.29;
     if(o.bounce++||o.size===1){
       if(o.size>1)rubble.push(o);
       if(rubble.length>41)rubble.shift();
       chips.splice(i,1)
     }
   }
 }
}
function shrine(c,p,t,lite,reduced){
 const [ink,shade,base,edge,hot,light]=colors;
 c.save();c.translate(round(p.x),round(p.y));c.scale(p.scale,p.scale);
 oval(c,'#06081790',2,1,23,3.8);
 dot(c,ink,-15,-5,30,7);dot(c,shade,-13,-5,26,4);dot(c,base,-13,-5,23,1);
 if(p.broken){
   poly(c,ink,-12,-4,-10,-14,-5,-9,-3,-12,4,-7,11,-11,13,-4);
   poly(c,base,-10,-5,-10,-14,-4,-8,2,-5);poly(c,shade,1,-5,9,-10,11,-5);
   dot(c,edge,-10,-13,2,4);dot(c,edge,6,-8,4,1);
   if(map===2||map===4){
     const u=frac(t*.73+p.i*.42);
     if(map===2){
       if(!lite)glow(c,0,-10,11,hot);
       for(let j=0;j<(lite?2:6);j++){
         const a=frac(u+j/6),r=2+5*a;
         oval(c,'#ffd7af27',-3+sin(t*3+j)*a*7,-12-37*a,r,r*.75)
       }
     }else{
       line(c,ink,3,-4,-6,-2,-17,6,-13);
       if(u>.84)line(c,'#fff3c9',1,5,-13,8,-17,5,-19,11,-26)
     }
   }
   c.restore();return
 }
 if(!reduced)c.translate(round(p.shake*7*sin(p.shake*76)),0);
 const pulse=sin(t*4.76+p.i*2.7),lamp=32+round(2*pulse);
 if(map===0){
   // Gothic lantern with pointed arches, cut glass and a live flame.
   poly(c,ink,-9,-5,-6,-26,0,-32,7,-24,9,-5);
   poly(c,shade,-7,-6,-4,-25,0,-26,0,-7);dot(c,base,-6,-18,2,11);
   for(const s of [-1,1]){
     poly(c,ink,s*7,-19,s*15,-40,s*13,-20,s*6,-15);
     line(c,edge,1,s*8,-18,s*13,-29,s*14,-36)
   }
   poly(c,ink,-13,-22,0,-41,13,-22,7,-18,-7,-18);
   poly(c,base,-11,-22,0,-37,10,-22,5,-19,-6,-19);
   poly(c,shade,-9,-22,0,-33,9,-22);
   if(!lite)glow(c,0,-30,25+3*pulse,hot);
   poly(c,hot,-5,-23,-7,-lamp,-2,-28,1,-lamp-10,4,-29,7,-33,6,-23,0,-20);
   poly(c,light,-3,-23,1,-lamp,4,-24,0,-22);
   dot(c,ink,-13,-23,26,2);dot(c,edge,-12,-21,23,1);
   dot(c,edge,0,-17,1,8);dot(c,edge,-2,-15,5,1)
 }else if(map===1){
   // Three irregular facets in the ice share a drifting specular highlight.
   for(const [x,tip,h,w] of [[-5,-16,26,6],[4,14,32,7],[0,-3,48,8]]){
     const mid=(h*.66)|0;
     poly(c,ink,x-w,-3,tip-w,-mid,tip,-h,tip+w,-mid,x+w,-3);
     poly(c,base,x-w+1,-4,tip-w+1,-mid,tip,-h+2,x+1,-4);
     poly(c,shade,x+1,-4,tip,-h+2,tip+w-1,-mid,x+w-1,-4);
     poly(c,edge,tip,-h+2,tip+w-1,-mid,tip-w+1,-mid);
     line(c,hot,1,tip-w+1,-mid,tip,-h+2,x+1,-4);
     if(!lite)line(c,'#e1fbff99',1,tip-w+2,-mid+6+pulse*2,tip+w-1,-mid+2+pulse*2)
   }
   if(!lite)glow(c,0,-7,18,base);
   dot(c,light,-4,-46,2,5)
 }else if(map===2){
   // Steel pressure vessel with heat vents and a moving needle.
   for(const s of [-1,1]){
     line(c,ink,5,s*7,-18,s*15,-18,s*15,-5);line(c,edge,1,s*7,-19,s*15,-19,s*15,-5)
   }
   dot(c,ink,-12,-37,24,33);dot(c,shade,-10,-35,20,29);dot(c,base,-8,-35,4,29);
   for(const y of [-36,-22,-9]){dot(c,ink,-13,y,26,4);dot(c,edge,-12,y,23,1)}
   for(let i=0;i<4;i++){dot(c,hot,-6+i*4,-17,2,6);dot(c,light,-6+i*4,-16,1,4)}
   oval(c,ink,0,-27,6,6);oval(c,edge,0,-27,4,4);line(c,ink,1,0,-27,2+pulse,-30);
   dot(c,ink,-6,-43,12,6);dot(c,base,-4,-42,7,3);dot(c,hot,-8,-45,16,2);
   if(!lite)glow(c,0,-13,16+2*pulse,hot)
 }else if(map===3){
   // Ritual focus suspended inside a two-pronged stone cradle.
   for(const s of [-1,1]){
     poly(c,ink,0,-3,s*13,-12,s*17,-36,s*11,-29,s*8,-16,0,-11);
     line(c,base,2,0,-6,s*11,-14,s*15,-31);
     line(c,edge,1,0,-9,s*10,-15,s*13,-29)
   }
   c.save();c.translate(0,-29+pulse*2);
   if(!lite)glow(c,0,0,25,hot);
   poly(c,ink,-8,0,0,-14,8,0,0,14);
   poly(c,base,-6,0,0,-11,6,0,0,10);poly(c,edge,-6,0,0,-11,0,8);
   oval(c,light,0,0,5,2.4);oval(c,ink,pulse*2,0,1.5,2.3);c.restore()
 }else{
   // Concrete barrier and a blinking airport obstruction light.
   poly(c,ink,-16,-4,-9,-24,9,-24,16,-4);
   poly(c,shade,-13,-5,-8,-22,8,-22,13,-5);
   for(let x=-10;x<8;x+=8)poly(c,'#e6803e',x,-8,x+4,-17,x+8,-17,x+4,-8);
   dot(c,edge,-9,-23,17,2);dot(c,ink,-4,-34,8,12);dot(c,base,-3,-33,2,10);
   dot(c,ink,-7,-42,14,10);dot(c,shade,-5,-40,10,6);dot(c,edge,-6,-43,12,1);
   if(sin(t*4+p.i*.54)>.18){
     if(!lite)glow(c,0,-37,18,hot);
     dot(c,hot,-5,-40,10,6);dot(c,light,-4,-39,8,2)
   }
 }
 if(p.wear>0){
   line(c,ink,2,-8,-6,1,-17,-3,-19,6,-27);
   line(c,edge,1,-8,-4,2,-17,-2,-19,7,-27)
 }
 c.restore()
}
function flock(c,t,lite){
 const origin=frac(t*.044)*820-80;
 for(let i=0;i<(lite?4:9);i++){
   const [u,v,w]=points[i],x=origin-i*10+u*5,y=93+22*sin(u+t*.8)+v*36;
   const d=(2+3*w)*cos(10*t+i*3);
   line(c,'#190d23',1.7,x-6,y-d,x-3,y-d*.78,x,y+1,x+3,y-d*.84,x+6,y-d)
 }
}
function chains(c,t,lite){
 c.save();c.lineWidth=1.6;
 for(const [x,h,s] of [[121,152,-1],[151,94,1],[507,118,-1],[561,175,1]]){
   c.save();c.translate(x,-64);c.rotate(s*.11+.08*sin(t*1.35+x)+rumble*.17*cos(t*11));
   const size=lite?15:10;
   for(let y=1;y<h+64;y+=size){
     const w=2+(y%4===1?2:0);
     c.beginPath();c.ellipse(0,y,w,size*.64,0,0,PI*2);c.strokeStyle='#251425';c.lineWidth=2.8;c.stroke();
     if(!lite){c.beginPath();c.ellipse(0,y,w,size*.64,0,-1.28,1.42);c.strokeStyle='#c8633488';c.lineWidth=1;c.stroke()}
   }
   c.translate(0,h+63);dot(c,'#1d1020',-4,-3,8,7);
   line(c,'#1d1020',4,0,0,1,7,-4,12,-3,18,3,20,7,17,8,13);
   line(c,'#bd6639',1,-3,18,3,20,7,17,8,13);
   c.restore()
 }
 c.restore()
}
function abyss(c,t,lite){
 // Fleeting, localized electricity between the two spires. No full-screen flashes.
 const period=floor(t/6.4),phase=frac(t/6.4);
 if(!lite&&phase>.88){
   const x=180+rand(period)*286,y=139+rand(period,2)*41;
   const bolt=[x,0,x+16,y*.33,x+4,y*.6,x+22,y*.63,x-4,y];
   c.save();c.globalAlpha=.52*sin(PI*(phase-.88)/.12)**2;
   line(c,'#bd44ec',5,...bolt);line(c,'#fdf1ff',1.4,...bolt);
   line(c,'#ec9ef7',1.2,x+4,y*.6,x-13,y*.5,x-21,y*.63,x-39,y*.77);
   c.restore()
 }
 for(const s of [-1,1]){
   c.save();c.translate(s<0?27:615,254);c.scale(-s,1);
   const wobble=sin(t*1.4+s)*13,tail=17*cos(t*1.07+s);
   const arm=[-5,3,-10,-21,2,-50,21,-69+wobble*.5,46,-84+wobble,66,-83+wobble,84,-68+wobble,87+tail*.3,-48+wobble,76+tail*.5,-35+wobble,61+tail,-42+wobble];
   // Build a tapered silhouette with a pale rim and a line of suckers.
   const rows=[],count=arm.length/2;
   for(let j=0;j<count;j++){
     const a=max(0,j-1)*2,b=min(count-1,j+1)*2;
     const vx=arm[b]-arm[a],vy=arm[b+1]-arm[a+1],len=Math.hypot(vx,vy);
     const width=(count-j)+2*sin(j*.65);
     rows.push([arm[j*2],arm[j*2+1],-vy/len*width,vx/len*width])
   }
   function band(color,lo,hi){
     c.fillStyle=color;c.beginPath();
     for(const [x,y,a,b] of rows)c.lineTo(x+a*lo,y+b*lo);
     for(let j=count-1;j>=0;j--){
       const [x,y,a,b]=rows[j];c.lineTo(x+a*hi,y+b*hi)
     }
     c.closePath();c.fill()
   }
   band('#1a112b',-1.11,1.11);band('#472255',-.87,.94);
   band('#81367a',-.79,-.56);band('#a84a99',.25,.84);
   for(let j=1;j<count-2;j++){
     const [x,y,w,h]=rows[j],r=(count-j)*.37;
     oval(c,'#d58ec1',x+w*.57,y+h*.57,r,r);
     oval(c,'#4d185e',x+w*.57,y+h*.57,r*.68,r*.61)
   }
   oval(c,'#1c1027',-5,3,17,3);oval(c,'#e739f86a',-5,4,13,1)
   c.restore()
 }
}
function helicopter(c,t,lite){
 const x=frac(t*.036+.19)*846-110,y=110+19*sin(t*.4);
 c.save();c.translate(x,y);
 if(!lite){
   const end=19+sin(t*.72)*39;
   poly(c,'#ffe68814',8,5,12,5,end+39,143,end-30,143)
 }
 const shade='#291328';
 poly(c,shade,-27,-3,-11,-1,-5,-5,6,-5,12,-2,15,3,11,6,-6,6,-14,2,-25,0,-30,-7,-27,-7);
 poly(c,'#d46a42',4,-4,7,-4,12,0,5,0);
 line(c,shade,1,-7,4,-6,8,10,8,13,6);dot(c,shade,4,5,1,3);
 dot(c,shade,-1,-9,2,6);const r=8+14*abs(sin(t*27));
 line(c,shade,1,-r,-8,r,-9);dot(c,'#fff8bc',10,5,2);
 if(sin(t*5)>.62)dot(c,'#ffe0ce',-30,-7,2);
 c.restore()
}
function weather(c,t,lite){
 const snow=map===1,embers=map===2;
 const count=lite?13:snow?79:embers?53:27;
 const color=colors[4],bright=colors[5];
 for(let i=0;i<count;i++){
   const [a,b,d,f]=points[i],speed=10+d*(snow?32:embers?64:27);
   const x=frac(a+(snow?.034:.009)*t+sin(2*b+t*1.2)*.012)*784-72;
   const y=frac(b+(snow?1:-1)*t*speed/308)*308;
   const opacity=(.38+.42*f)*min(1,y/20,(308-y)/33);
   c.globalAlpha=opacity;
   if(snow)dot(c,i%2?bright:color,x,y,f>.78?2:1,f>.8?2:1);
   else dot(c,d>.7?bright:color,x,y,1,embers&&f>.6?3:1)
 }
 c.globalAlpha=1
}
function draw(c,dt,clock,lite=false,reduced=false,propOffset=0){
 dt=limit(dt,0,.18);
 step(dt);
 time=reduced?0:clock;
 const t=time;
 c.save();
 if(!reduced){
   if(map===0)flock(c,t,lite);
   if(map===2)chains(c,t,lite);
   if(map===3)abyss(c,t,lite);
   if(map===4)helicopter(c,t,lite);
   weather(c,t,lite)
 }
 const groundInk=colors[0],light=colors[3];
 c.save();c.translate(0,propOffset);
 for(const p of props)shrine(c,p,t,lite||reduced,reduced);
 c.restore();
 c.lineJoin='miter';
 for(let i=lite?max(0,scars.length-6):0;i<scars.length;i++){
   const scar=scars[i],lit=scar.age<.57&&!reduced;
   for(const path of scar.cracks){
     line(c,lit?colors[4]:light+'77',2.55,...path);
     line(c,groundInk,1.6,...path)
   }
 }
 for(const o of rubble){
   const x=round(o.x),y=round(o.y);
   dot(c,groundInk,x,y,o.size+1,2);dot(c,o.color,x,y-o.size+2,o.size,o.size-1)
 }
 if(!reduced){
   for(const v of haze){
     const q=v.life/.46;
     c.globalAlpha=q;
     if(!lite)glow(c,v.x,v.y,16+18*(1-q),colors[4]);
     for(let j=0;j<5;j++)oval(c,colors[3]+'59',v.x+sin(22*j)*23*(1-q),v.y-20*(1-q)*points[j][2],13-10*q,7-5*q)
   }
 }
 c.restore()
}
function front(c,lite=false,reduced=false){
 if(reduced)return;
 c.save();
 for(let i=0;i<chips.length;i++){
   const o=chips[i];
   if(lite&&o.size===1&&i%2)continue;
   if(o.size===1){dot(c,o.color,o.x,o.y,1,2);continue}
   const x=round(o.x),y=round(o.y),s=o.size,r=round(s*sin(o.spin+o.age*17));
   poly(c,colors[0],x-r-1,y-s,x+s,y,x+r,y+s,x-s-1,y);
   poly(c,o.color,x-r,y-s,x+s-1,y,x+r,y+s-1,x-s,y)
 }
 if(!lite&&map===1){
   c.globalAlpha=.45;
   for(let j=82;j<99;j++){
     const [a,b]=points[j],x=frac(a+time*.09)*741-40,y=frac(b+time*.2)*329;
     line(c,'#cffbff',1.2,x,y,x+2,y+2)
   }
 }
 c.restore()
}
reset(0);
globalThis.Arena={reset,hit,draw,front};
})();
