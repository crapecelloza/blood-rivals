/* Each streak follows the same joint path as the hand or foot. Impacts
   are anchored in the arena, including when the camera tracks a jump. */
(()=>{
'use strict';
const {cos,sin,PI,min,max,round}=Math;
const unit=n=>min(1,max(0,n));
const strength={punch:1,kick:1.24,lowkick:1.08,uppercut:1.42,special:1.95};
function hitStyle(hit,tint){
 const {kind,f,block,perfect,counter,d}=hit;
 const k=perfect?1.18:block?.66:strength[kind]+(counter?.2:0)+(!d.hp?.27:0);
 const tone=perfect?'#aefff7':block?'#5cefff':kind==='special'?tint:counter?'#fff4a8':kind==='uppercut'?'#ff8b38':'#ffc45c';
 const slope=kind==='uppercut'?-1.17:kind==='lowkick'?.07:kind==='kick'?-.32:kind==='special'?-.12:0;
 return {kind,perfect,tone,k,slope,s:f.sign,guard:block}
}
function ribbon(c,f,point,ground,tint){
 const {kind,p}=f.action;
 if(p<=.24||p>=.59)return;
 const from=max(.2,p-.23),to=min(.46,p);
 const fade=unit((p-.24)*9)*unit((.59-p)*6);
 const wide=kind==='special'?13:kind==='kick'||kind==='uppercut'?9:5;
 const path=[];
 for(let i=0;i<8;i++){
   const k=i/7;
   const [x,y]=strikePoint(f.id,kind,from+(to-from)*k,point);
   path.push([x-(1-k)*(kind==='special'?24:5),y])
 }
 c.save();c.translate(f.x,ground-f.y);c.scale(f.sign,1);
 // Two tapered planes leave the silhouette of the leading limb unobscured.
 const nx=kind==='uppercut'?1:.2,ny=kind==='uppercut'?.28:1;
 for(const side of [-1,1]){
   c.fillStyle=tint;c.globalAlpha=fade*(kind==='special'?.6:.36);c.beginPath();
   for(let i=0;i<8;i++){
     const [x,y]=path[i],w=side*wide*i/7;
     i?c.lineTo(x+nx*w,y+ny*w):c.moveTo(x,y)
   }
   for(let i=7;i>=0;i--)c.lineTo(...path[i]);
   c.fill();
   c.strokeStyle=side>0?tint:'#fff1d4';c.globalAlpha=.68*fade;c.lineWidth=1.2;
   c.beginPath();
   for(let i=0;i<8;i++){
     const [x,y]=path[i],w=side*(wide+3)*i/7;
     i?c.lineTo(x+nx*w,y+ny*w):c.moveTo(x,y)
   }
   c.stroke()
 }
 c.restore()
}
function burst(c,o,reduced){
 const t=unit(o.t/o.life),s=1-t,reach=Math.sqrt(t),power=.61+.37*o.k;
 c.save();c.translate(round(o.x),round(o.y));c.scale(o.s,1);c.rotate(o.slope);
 c.globalAlpha=s;
 if(o.guard){
   // A good parry gives a second, complete ring instead of a blood effect.
   const radius=9+reach*(o.perfect?42:25);
   c.lineWidth=2+2*s;c.strokeStyle=o.tone;c.beginPath();c.ellipse(6,0,radius*.65,radius,-1.62,0,2*PI);c.stroke();
   if(o.perfect){
     c.strokeStyle='#ffffff';c.lineWidth=1.5;
     c.beginPath();c.arc(0,0,radius*1.22,0,PI*2);c.stroke()
   }
 }else if(o.k>1.3&&!reduced){
   c.lineWidth=1+2*s;c.strokeStyle=o.tone;c.globalAlpha=.81*s;
   c.beginPath();c.ellipse(reach*12,0,9+reach*23,10+reach*37*power,0,-1.7,1.7);c.stroke()
 }
 const n=reduced?4:o.guard?8:11;
 for(let j=0;j<n;j++){
   const angle=(j*2*PI/n)+.09*(j%3-1);
   const length=(1.03+reach*.49)*(j===0?37:11+(j*13%19))*power*(reduced?.65:1);
   const r0=length*t*.77,w=(j===0?5:3.1)*s*power;
   const x=cos(angle),y=sin(angle);
   c.globalAlpha=s*.93;c.fillStyle=j%3?o.tone:'#fffad9';
   c.beginPath();c.moveTo(x*r0-y*w,y*r0+x*w);c.lineTo(x*length,y*length);
   c.lineTo(x*r0+y*w,y*r0-x*w);c.closePath();c.fill()
 }
 c.fillStyle='#fffcde';c.beginPath();c.ellipse(0,0,10*s*power,7*s*power,0,0,PI*2);c.fill();
 c.restore()
}
function impulse(o){
 if(!o)return [0,0,0];
 const u=unit(o.t/o.life),power=(1-u)**2;
 const amount=o.k*power;
 return [round(-o.s*cos(o.slope)*amount*3*cos(15*u)),round(amount*(sin(18*u)*1.7-sin(o.slope)*3)),.043*amount]
}
globalThis.Impact={hitStyle,ribbon,burst,impulse};
})();
