/* Each cut uses the same normalized clock for the sound cues and the skeleton.
   A preview never advances the current match, grants charge, or awards a win. */
(()=>{
'use strict';
const clamp=x=>Math.min(1,Math.max(0,x));
class XRayFilm{
 constructor(hero,rival,sign,preview=false){
   this.hero=hero;this.rival=rival;this.sign=sign;
   this.preview=preview;this.position=0;this.speed=1;this.still=false;
 }
 get finished(){return this.position>=1}
 get opacity(){return this.preview?1:clamp(Math.min(this.position/.065,(1-this.position)/.1))}
 seek(value){
   if(!this.preview)return;
   this.position=clamp(value);this.still=true
 }
 toggle(){
   if(!this.preview)return;
   if(this.finished){this.position=0;this.still=false}
   else this.still=!this.still
 }
 tick(seconds,cue){
   if(this.still||this.finished)return;
   const before=this.position;
   this.position=clamp(before+Math.max(0,seconds)*this.speed/2.3);
   if(before<.38&&this.position>=.38)cue('crack');
   if(before<.51&&this.position>=.51)cue('splinter');
   if(this.preview&&this.finished)this.still=true
 }
}
globalThis.XRayFilm=XRayFilm;
})();
