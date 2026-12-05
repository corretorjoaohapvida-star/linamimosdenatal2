'use strict';
(() => {
 const gallery=document.querySelector('.bible-pages-gallery');
 if(!gallery)return;
 const track=gallery.querySelector('.bible-photos-track');
 const cards=[...track.querySelectorAll('.bible-photo-card')];
 const prev=gallery.querySelector('.bible-photo-prev');
 const next=gallery.querySelector('.bible-photo-next');
 const status=gallery.querySelector('.bible-photo-status');
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
 const step=()=>cards[0].getBoundingClientRect().width+(parseFloat(getComputedStyle(track).gap)||0);
 const update=()=>{
  if(!track.clientWidth)return;
  const index=Math.min(cards.length-1,Math.round(track.scrollLeft/step()));
  status.textContent='Foto '+(index+1)+' de '+cards.length;
  prev.disabled=track.scrollLeft<2;
  next.disabled=track.scrollLeft+track.clientWidth>=track.scrollWidth-3;
 };
 const move=direction=>track.scrollBy({left:direction*step(),behavior:reduced.matches?'instant':'smooth'});
 prev.addEventListener('click',()=>move(-1));
 next.addEventListener('click',()=>move(1));
 track.addEventListener('scroll',update,{passive:true});
 track.addEventListener('keydown',event=>{
  if(event.key==='ArrowRight'||event.key==='ArrowLeft'){
   event.preventDefault();move(event.key==='ArrowRight'?1:-1);
  }
 });
 new ResizeObserver(update).observe(track);
 update();
})();
