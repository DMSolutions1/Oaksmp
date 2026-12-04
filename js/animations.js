// Pointer spotlight and restrained tilt; CSS remains the fallback if GSAP is unavailable.
const hoverMotion=window.matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches;
if(hoverMotion){
  document.querySelectorAll('.product,.feature-card').forEach(card=>{
    const setX=window.gsap?gsap.quickTo(card,'--tilt-x',{duration:.24,ease:'power2.out'}):null;
    const setY=window.gsap?gsap.quickTo(card,'--tilt-y',{duration:.24,ease:'power2.out'}):null;
    card.addEventListener('pointermove',event=>{
      const bounds=card.getBoundingClientRect();
      const x=(event.clientX-bounds.left)/bounds.width-.5;
      const y=(event.clientY-bounds.top)/bounds.height-.5;
      card.style.setProperty('--pointer-glow',`${50+x*20}% ${36+y*20}%`);
      if(setX&&setY){setX(`${x*3}deg`);setY(`${-y*2.5}deg`);}
      else{card.style.setProperty('--tilt-x',`${x*3}deg`);card.style.setProperty('--tilt-y',`${-y*2.5}deg`);}
    });
    card.addEventListener('pointerleave',()=>{
      card.style.removeProperty('--pointer-glow');
      if(setX&&setY){setX('0deg');setY('0deg');}
      else{card.style.setProperty('--tilt-x','0deg');card.style.setProperty('--tilt-y','0deg');}
    });
  });
}
