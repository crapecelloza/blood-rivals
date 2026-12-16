/* Supernatural finisher flourishes, drawn over the combat layer. */
(()=>{
'use strict';
const {sin,cos,PI,max,min,abs,round}=Math,tau=PI*2;
const palette=['#fe343a','#bb44ff','#3befff','#ff6f1a','#5cff77','#ff490e','#75e4ff','#9848e5','#ffca54','#ffcf4b','#ff275c','#22efc8'];
const cl=x=>min(1,max(0,x)),ease=x=>cl(x)**2*(3-2*cl(x));
const rnd=(i,id)=>{const a=sin((i+id*13.9)*63.641)*98074.77;return a-Math.floor(a)};
globalThis.ritual=function(c,id,x,y,t,reduced=false){
 if(t<=0||t>=1)return;
 c.save();
 const k=palette[id],f=ease(t/.4),u=cl((t-.4)/.6),a=ease(u/.53);
 const amount=ease(t/.16)*(1-ease((u-.34)/.65)),progress=reduced?.42:t;
 const R=1-reduced*.65;
 const glow='#fff8c1',dark='#180f29';
 c.translate(round(x),round(y));c.lineCap='round';c.lineJoin='round';
 c.globalAlpha=amount;
 function path(p){
   c.beginPath();c.moveTo(round(p[0]),round(p[1]));
   for(let i=2;i<p.length;i+=2)c.lineTo(round(p[i]),round(p[i+1]))
 }
 function stroke(p,color,w=1){path(p);c.strokeStyle=color;c.lineWidth=w;c.stroke()}
 function poly(p,color){path(p);c.fillStyle=color;c.fill()}
 function ray(p,w=3){stroke(p,k+'47',w+5);stroke(p,k,w);stroke(p,glow,max(.75,w*.31))}
 function loop(n,cb){
   for(let i=0;i<n;i++){c.save();c.rotate(i*tau/n);cb(i);c.restore()}
 }
 function sym(cb){for(const s of [-1,1]){c.save();c.scale(s,1);cb(s);c.restore()}}
 function circle(r,n,w=1,col=k,start=0,len=tau){
   const v=[];for(let i=0;i<=n;i++)v.push(cos(i*len/n+start)*r,sin(i*len/n+start)*r);
   stroke(v,col,w)
 }
 function block(i,j,r,col){c.fillStyle=col;c.fillRect(round(i),round(j),r,r)}
 function tooth(d,w,h,color){poly([d-w,0,d,h,d+w,0],color)}
 function halo(rad,col){
   const g=c.createRadialGradient(0,0,rad*.15,0,0,rad);
   g.addColorStop(0,col+'00');g.addColorStop(.71,col+'4c');g.addColorStop(1,col+'00');
   c.fillStyle=g;c.fillRect(-rad,-rad,rad*2,rad*2)
 }
 const pulse=sin(f*PI*.5)*(1-u),wide=a*R;
 halo(46+22*pulse+wide*34,k);
 switch(id){
  case 0:{
   const r=77-35*f+45*wide;c.rotate(progress*.83);
   circle(r,8,7,dark,PI/8);circle(r,8,5,'#71839b',PI/8);circle(r-3,8,2,k,PI/8);
   loop(8,i=>{
    c.translate(r-5,0);
    poly([-5,-8,6,-6,9,0,6,6,-5,8,-11,0],dark);
    poly([-4,-6,6,-4,7,0,5,4,-4,6,-9,0],'#8ba4b8');
    poly([-4,-3,3,0,-4,3],k);block(-4,-2,2,glow);
    if(!(i%2))ray([7,-6,22,-4,25,0,22,4,7,6],2.2)
   });break}
  case 1:{
   c.rotate(-.27);
   for(const s of [-1,1]){
    c.save();c.scale(1,s);c.translate(0,-66+56*f-52*wide);
    poly([-64,4,-48,-16,-33,-17,-17,-25,0,-16,16,-24,41,-16,61,1,16,-4,0,1,-35,-5],dark);
    ray([-64,5,-51,-9,-30,-12,-12,-8,0,-14,12,-9,30,-12,51,-8,64,5],3);
    for(let i=-4;i<=4;i++){
     c.save();c.translate(i*12,-6+abs(i)*.56);
     const h=abs(i)===3?27:i%2?13:18;
     tooth(0,6,h,k);tooth(-1,3,h*.82,'#e1ccff');c.restore()
    }
    c.restore()
   }
   break}
  case 2:{
   for(let j=0;j<6;j++){
    const sign=j%2?1:-1,z=j+round(progress*14);
    const ox=sign*(26+13*(j>>1));
    const q=[ox*1.32,-116];
    for(let i=1;i<8;i++){
     let X=ox+24*(rnd(i+z*9,id)-.5)-sign*(1-abs(i-4)*.23)*32*pulse;
     const Y=-117+i*25;
     q.push(X+10*sign,Y-6,X-3*sign,Y)
    }
    ray(q,j<2?3:1.55)
   }
   for(let j=0;j<3;j++){c.save();c.scale(1,.32);c.translate(0,209);circle(36+f*21+j*6,18,1,k,t*3+j,4);c.restore()}break}
  case 3:{
   sym(()=>{
    c.translate(88-f*42+wide*50,-8);c.rotate(-.21+.53*(1-f+wide));
    poly([43,76,15,51,-3,37,-12,7,-4,-20,17,-31,30,-12,29,25,53,60],dark);
    stroke([45,75,15,51,-3,37,-12,7,-4,-20,17,-31,30,-12,29,25,53,60],k,2.7);
    for(let i=0;i<4;i++){
      const X=-10+i*9,Y=-20-i*3;
      const p=[X,Y+20,X+6,Y-3,X-2,Y-18,X-18,Y-21,X-10,Y-29,X+5,Y-24,X+14,Y-4,X+7,Y+14];
      poly(p,'#712440');stroke(p,k,1.9);stroke([X+8,Y-3,X,Y-21,X-15,Y-21],glow,1.45)
    }
    ray([1,22,-13,15,-26,-1,-27,-14,-21,-8,-18,0,-4,1],3);
    ray([5,12,16,1,17,14,10,26,19,42],2)
   });break}
  case 4:{
   for(let i=0;i<7;i++){
    let p=progress*5.2+i*2.39,r=79-39*f+wide*51;
    c.save();c.translate(cos(p)*r,sin(p)*r*.77-u*29);c.rotate(cos(p)*.4);c.scale(-Math.sign(sin(p))||1,1);
    let z=sin(progress*21+i*1.8);
    poly([-24,5,-33,-3,-9,0,1,-4,9,-7,14,-4,22,-1,12,-1,4,6,-8,7],k);
    poly([5,-1,-5,-11*z,-14,-19*z,-13,-10*z,-19,-13*z,-11,-1,-6,3],k);
    stroke([-25,4,-5,4,8,-4,17,-2],glow,1.45);
    block(9,-5,2,dark);c.restore()
   }break}
  case 5:{
   for(let i=-5;i<=5;i++){
    const h=(46+f*87+u*31)*(1+.17*sin(i*8+progress*26));
    c.save();c.translate(i*(10+wide*4),84);
    if(abs(i)<3)c.globalAlpha=amount*.41;
    const wind=sin(i*3+progress*20)*12;
    c.scale(1,(abs(i)<3?.43:1));
    poly([-9,2,-14,-h*.41,wind-6,-h*.71,-9,-h*.66,wind,-h,5,-h*.62,14,-h*.42,9,-h*.52,12,0],k+'ca');
    poly([-7,0,-5,-h*.35,wind-3,-h*.62,4,-h*.54,9,-h*.16,7,0],'#ffc334');
    poly([-5,0,1,-h*.32,7,0],glow);c.restore()
   }break}
  case 6:{
   c.rotate(.28*progress);
   loop(18,i=>{
    const len=19+rnd(i,id)*37;
    c.translate(78-45*f+wide*(34+len),0);c.rotate(u*R*(i%2?2:-2));
    poly([0,0,len*.52,-8,len,1,len*.66,6],k+'b1');
    poly([0,0,len*.52,-8,len*.43,0],glow);
    stroke([len*.52,-8,len,1,len*.43,0,len*.66,6,0,0],'#ecffff',1.15)
   });break}
  case 7:{
   c.save();c.scale(.79,1.15);c.rotate(progress*3);
   loop(9,i=>{
     let r=75-f*29+wide*18;
     circle(r,12,10,dark,.12,.92);circle(r+5,10,2,k,0,.81);
     circle(r-5,13,1.75,'#cdadff',.46,.75);circle(r+11,8,2,dark,.04,.5);
     poly([r-7,1,r+3,19,r-18,54,r-13,27],dark)
   });c.restore();break}
  case 8:{
   sym(()=>{
    c.rotate(-.59);c.translate(0,39*(1-f)+wide*26);
    for(let i=0;i<3;i++){
     const x=-62+i*18;
     c.save();c.translate(x,-87+6*i);
     const h=cl((t-i*.045)/.42)*169;
     poly([0,0,6,h*.32,11,h*.58,16,h,2,h*.55,-1,h*.31],'#fb572e');
     ray([0,0,4,h*.3,8,h*.51,15,h],3);c.restore()
    }
   });break}
  case 9:{
   for(let i=0;i<4;i++){
    c.save();c.translate(0,79-i*10);c.scale(1,.21);c.rotate(.3*i);
    circle(22+f*38+wide*74+i*5,25,5,k);circle(19+f*38+wide*74+i*5,30,3,glow);c.restore()
   }
   c.rotate(progress*1.12);loop(12,i=>{
    const r=66-23*f+wide*38,L=i%3?14:35;
    poly([r-11,0,r,-6,r+L,0,r,6],k);poly([r,0,r,-4,r+L,0],glow)
   });break}
  case 10:{
   sym(()=>{
     for(let i=0;i<5;i++){
       let x=23+i*10+12*sin(i+progress*6),y=-57+i*25-56*wide;
       ray([x+(i-2)*18,-131,x,y,0,28-i*11],1.45);
       c.save();c.translate(x,y);c.rotate(PI*.25);
       block(-4,-4,8,k);block(-2,-2,4,glow);c.restore()
     }
   });break}
  case 11:{
   loop(7,i=>{
     const angle=progress*5+i*2.8;
     let prev;
     for(let j=0;j<20;j++){
       const q=j/19,xx=99-80*q*f+wide*42,yy=sin(q*6+angle)*15+q*29;
       const w=17*(1-q)+2;
       if(prev){
        stroke([...prev,xx,yy],k,w+2.6);stroke([...prev,xx,yy],'#063239',w);
        if(j%3===0)block(xx,yy-3,3,'#e3cf83')
       }
       prev=[xx,yy]
     }
   });break}
 }
 if(t>=.4){
   c.globalAlpha=amount*(1-u);
   for(let i=0;i<32;i++){
     const dir=tau*rnd(i,id),r=24+(58+rnd(i+50,id)*61)*u*R;
     block(cos(dir)*r,sin(dir)*r-11*u,1+round(rnd(i+20,id)*3),i%4?k:glow)
   }
 }
 c.restore()
};
})();
