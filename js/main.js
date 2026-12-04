const toast=document.querySelector('.toast');
function notify(message){
  if(!toast)return;
  toast.textContent=message;
  toast.classList.add('show');
  clearTimeout(window.oaksToastTimer);
  window.oaksToastTimer=setTimeout(()=>toast.classList.remove('show'),2600);
}

document.querySelectorAll('[data-copy-ip]').forEach(button=>button.addEventListener('click',async()=>{
  const address=button.dataset.copyIp;
  try{await navigator.clipboard.writeText(address);notify('Server address copied.');}
  catch{notify(`Copy unavailable. Server address: ${address}`);}
}));

const menu=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav-links');
function closeMenu(){nav?.classList.remove('open');menu?.setAttribute('aria-expanded','false');menu?.setAttribute('aria-label','Open navigation');}
menu?.addEventListener('click',()=>{
  const open=nav.classList.toggle('open');
  menu.setAttribute('aria-expanded',String(open));
  menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');
});
nav?.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
document.addEventListener('keydown',event=>{if(event.key==='Escape')closeMenu();});

document.querySelectorAll('[data-placeholder]').forEach(link=>link.addEventListener('click',event=>{
  event.preventDefault();notify('Community invite link will be added soon.');
}));

document.querySelectorAll('[data-rank-buy]').forEach(button=>button.addEventListener('click',()=>{
  notify('Rank details and checkout will be available soon.');
}));

const dialog=document.querySelector('.modal');
function makeInventorySlot(item){
  const text=item.textContent.trim();
  const match=text.match(/^(\d+)\s+(.+)$/);
  const count=match?.[1]|| (text.startsWith('Full ')?'SET':'1');
  const label=match?.[2]||text;
  const lower=label.toLowerCase();
  const type=lower.includes('armor')?'armor':lower.includes('tool')?'tool':lower.includes('carrot')?'carrot':lower.includes('apple')?'apple':lower.includes('porkchop')?'porkchop':lower.includes('totem')?'totem':'item';
  const slot=document.createElement('div');slot.className='inventory-slot';slot.setAttribute('role','listitem');
  const glyph=document.createElement('span');glyph.className=`inventory-glyph ${type}`;glyph.setAttribute('aria-hidden','true');
  const quantity=document.createElement('span');quantity.className='slot-count';quantity.textContent=count;
  const name=document.createElement('span');name.className='slot-name';name.textContent=label;
  slot.append(glyph,quantity,name);
  slot.setAttribute('aria-label',`${count} ${label}`);
  return slot;
}
document.querySelectorAll('[data-open-kit]').forEach(button=>button.addEventListener('click',()=>{
  const card=button.closest('[data-kit-card]');
  if(!card||!dialog)return;
  dialog.querySelector('[data-modal-title]').textContent=card.dataset.name;
  dialog.querySelector('[data-modal-price]').replaceChildren(
    Object.assign(document.createElement('strong'),{textContent:card.dataset.price}),
    Object.assign(document.createElement('span'),{textContent:'INR · checkout unavailable'})
  );
  const inventory=dialog.querySelector('[data-modal-items]');
  inventory.replaceChildren(...[...card.querySelectorAll('.product-items li')].map(makeInventorySlot));
  dialog.dataset.skin=card.dataset.skin;
  const cardArtwork=card.querySelector('.kit-artwork');
  const modalArtwork=dialog.querySelector('[data-modal-artwork]');
  if(cardArtwork&&modalArtwork){modalArtwork.src=cardArtwork.src;modalArtwork.alt=cardArtwork.alt;}
  dialog.showModal();
}));
dialog?.querySelector('.modal-close')?.addEventListener('click',()=>dialog.close());
dialog?.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});

const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const animatedCards=document.querySelectorAll('.product,.podium-player,.vote-card,.rule-card,.support-card');
animatedCards.forEach(card=>card.classList.add('reveal'));
const revealItems=document.querySelectorAll('.reveal');
if(reduceMotion){
  document.documentElement.classList.add('reduced-motion');
  revealItems.forEach(item=>item.classList.add('is-visible'));
}else if(window.gsap&&window.ScrollTrigger){
  gsap.registerPlugin(ScrollTrigger);
  gsap.utils.toArray('.reveal').forEach(item=>gsap.fromTo(item,{y:24,opacity:0},{
    y:0,opacity:1,duration:.7,ease:'power2.out',clearProps:'transform',
    onComplete:()=>item.classList.add('is-visible'),
    scrollTrigger:{trigger:item,start:'top 90%',once:true}
  }));
  if(document.querySelector('.hero')){
    gsap.timeline({defaults:{ease:'power3.out'}})
      .from('.hero-kicker',{y:14,opacity:0,duration:.5})
      .from('.hero h1',{y:28,opacity:0,duration:.72},'-=.16')
      .from('.hero-tag,.hero-copy p',{y:15,opacity:0,duration:.52,stagger:.1},'-=.38')
      .from('.hero-actions .btn,.server-box',{y:12,opacity:0,duration:.45,stagger:.08},'-=.24');
    if(document.querySelector('.hero-aside'))gsap.from('.hero-aside',{x:18,opacity:0,duration:.6,delay:.35});
  }
  if(document.querySelector('.about-image'))gsap.to('.about-image',{y:24,ease:'none',scrollTrigger:{trigger:'.about-section',start:'top bottom',end:'bottom top',scrub:.8}});
  ScrollTrigger.refresh();
}else{
  revealItems.forEach(item=>new IntersectionObserver((entries,observer)=>entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}
  }),{threshold:.1}).observe(item));
}
