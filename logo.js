/* Hand-lettered arcade logotype, stamped on a low-res grid. */
(()=>{
const c=document.getElementById('logo'),p=c.getContext('2d'),W=c.width,H=c.height;
let seed=173747;
const r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
function tri(x,y,a,b,w,col){
  p.fillStyle=col;p.beginPath();p.moveTo(x,y);p.lineTo(x+a,y+b);p.lineTo(x+w,y+w*.16);p.fill();
}
for(let i=0;i<140;i++){
 const x=r()*480+25,y=r()*215+49,s=r()**5*10+1;
 p.fillStyle=r()<.5?'#b40920':'#680b20';p.fillRect(x|0,y|0,s|0,s|0);
 if(i%3===0)tri(x,y,65*r()-36,r()*108-45,s,'#94081d');
}
const letters={
 B:[82,'M0 0H68L82 14V47L69 60L82 72V107L69 120H0Z M30 21V49H50L53 45V25L49 21Z M30 70V98H50L54 94V74L50 70Z'],
 L:[68,'M0 0H31V94H68L65 120H0Z'],
 O:[82,'M0 14L14 0H68L82 14V106L68 120H14L0 106Z M31 26V93L35 97H48L52 93V26L48 22H35Z'],
 D:[84,'M0 0H62L84 21V99L63 120H0Z M31 24V96H45L53 89V31L46 24Z'],
 R:[82,'M0 0H69L82 14V61L67 72L86 124L51 120L37 78H31V120H0Z M31 23V56H47L52 51V27L48 23Z'],
 I:[32,'M0 0H32V120H0Z'],
 V:[87,'M0 0H33L45 80L56 0H87L64 120H23Z'],
 A:[87,'M22 0H64L87 120H56L53 100H33L30 120H0Z M43 32L35 78H51Z'],
 S:[80,'M0 14L14 0H80V26H31V43L80 65V106L66 120H0V94H49V78L0 56Z']
};
function word(s,x,y,width,warm){
 const shape=new Path2D();let pen=0;
 for(const ch of s){const [w,d]=letters[ch];shape.addPath(new Path2D(d),new DOMMatrix().translate(pen,0));pen+=w+5}
 p.save();p.translate(x,y);p.transform(width/(pen-5),0,-.214,1,0,0);
 p.lineJoin='miter';p.miterLimit=2.3;
 function layer(x,y,fill,stroke,w){
  p.save();p.translate(x,y);p.strokeStyle=stroke;p.lineWidth=w;p.stroke(shape);p.fillStyle=fill;p.fill(shape,'evenodd');p.restore()
 }
 layer(0,11,'#090710','#090710',13);
 layer(0,6,warm?'#910819':'#886465','#120713',10);
 layer(0,4,warm?'#78051b':'#8c6260',warm?'#7b081b':'#6c5057',2);
 const g=p.createLinearGradient(0,0,0,120);
 const colors=warm?['#ff6a30','#ff3817','#f61814','#ca071d','#a60b1f']:['#fffced','#fff4d9','#ffeccb','#e3c2a8','#ce9e8e'];
 colors.forEach((v,i)=>g.addColorStop([0,.27,.54,.88,1][i],v));
 layer(0,0,g,warm?'#ef2416':'#fff3d4',1);
 p.clip(shape,'evenodd');
 p.save();p.translate(0,2.4);p.strokeStyle=warm?'#ff8b48':'#fffdf3';p.lineWidth=4;p.stroke(shape);p.restore();
 for(let i=0;i<880;i++){
   const x=r()*pen,y=r()*120;
   p.fillStyle=r()<.35?'#fff5b527':'#25091642';p.fillRect(x|0,y|0,1+(r()*2|0),1+(r()*2|0));
   if(i%29===0)tri(x,y,-4-r()*28,5+r()*14,r()*7+1,warm?'#490a19':'#481223');
 }
 p.restore()
}
word('BLOOD',85,22,413,false);
word('RIVALS',61,142,454,true);
for(const [x,y,h,w] of [[53,248,39,4],[59,256,22,3],[114,248,25,4],[126,255,36,3],[193,252,27,3],[198,259,16,2],[269,249,41,4],[275,255,24,2],[368,253,26,4],[427,249,38,5],[435,252,19,3],[459,254,15,2]]){
  tri(x,y,w*.2,h,w+2,'#ac091f');p.fillStyle='#be0d1d';p.fillRect(x,y,w,h-4);p.fillRect(x-1,y+h-5,w+2,5);
}
let img=p.getImageData(0,0,W,H),d=img.data;
for(let i=3;i<d.length;i+=4)d[i]=d[i]>105?255:0;
p.putImageData(img,0,0);
})();
