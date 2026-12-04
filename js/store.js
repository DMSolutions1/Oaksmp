(()=>{
'use strict';
const kits=[
  {id:'diamond',tier:'01',name:'Diamond Kit',shortName:'Diamond Kit',price:'₹49',numericPrice:49,category:'STARTER LOADOUT',description:'Reliable diamond equipment for your first long night in the world.',tone:'#46d8e3',artwork:'assets/images/armory-diamond.webp',items:[
    {name:'Full Diamond Armor',quantity:'SET',type:'armor',hint:'Full four-piece diamond armor set.'},
    {name:'Diamond Tools',quantity:'5',type:'tools',hint:'Five diamond tools.'},
    {name:'Porkchops',quantity:'64',type:'food',hint:'64 porkchops.'},
    {name:'Golden Apples',quantity:'10',type:'apple',hint:'10 golden apples.'}
  ]},
  {id:'enchanted',tier:'02',name:'Enchanted Diamond Kit',shortName:'Enchanted Diamond',price:'₹98',numericPrice:98,category:'MOST POPULAR',description:'Enchanted diamond equipment for players ready to push deeper.',tone:'#a98aff',artwork:'assets/images/armory-enchanted-diamond.webp',items:[{name:'Full Enchanted Diamond Armor',quantity:'SET',type:'armor',hint:'Full enchanted four-piece diamond armor set.'},
    {name:'Enchanted Diamond Tools',quantity:'5',type:'tools',hint:'Five enchanted diamond tools.'},
    {name:'Golden Carrots',quantity:'64',type:'carrot',hint:'64 golden carrots.'},
    {name:'Golden Apples',quantity:'32',type:'apple',hint:'32 golden apples.'},
    {name:'Totems of Undying',quantity:'2',type:'totem',hint:'2 Totems of Undying.'}]},
  {id:'netherite',tier:'03',name:'Netherite Kit',shortName:'Netherite Kit',price:'₹169',numericPrice:169,category:'NETHERITE LOADOUT',tone:'#d9975f',artwork:'assets/images/armory-netherite.webp',description:'The deep-dark upgrade. Built to hold the line.',items:[{name:'Full Netherite Armor',quantity:'SET',type:'armor',hint:'Full four-piece netherite armor set.'},
    {name:'Netherite Tools',quantity:'5',type:'tools',hint:'Five netherite tools.'},
    {name:'Golden Carrots',quantity:'64',type:'carrot',hint:'64 golden carrots.'},
    {name:'Golden Apples',quantity:'64',type:'apple',hint:'64 golden apples.'},
    {name:'Enchanted Golden Apples',quantity:'2',type:'enchanted-apple',hint:'2 enchanted golden apples.'},
    {name:'Totems of Undying',quantity:'4',type:'totem',hint:'4 Totems of Undying.'},
    {name:'Fully Enchanted Trident',quantity:'1',type:'tools',hint:'1 fully enchanted trident.'}]},
  {id:'ultimate',tier:'04',name:'Ultimate Netherite Kit',shortName:'Ultimate Netherite',price:'₹198',numericPrice:198,category:'THE COMPLETE SET',tone:'#b6e947',artwork:'assets/images/armory-ultimate-netherite.webp',description:'The complete armory. Everything you need to become a legend.',items:[{name:'Full Enchanted Netherite Armor',quantity:'SET',type:'armor',hint:'Full enchanted four-piece netherite armor set.'},
    {name:'Enchanted Netherite Tools',quantity:'5',type:'tools',hint:'Five enchanted netherite tools.'},
    {name:'Golden Carrots',quantity:'64',type:'carrot',hint:'64 golden carrots.'},
    {name:'Golden Apples',quantity:'64',type:'apple',hint:'64 golden apples.'},
    {name:'Enchanted Golden Apples',quantity:'8',type:'enchanted-apple',hint:'8 enchanted golden apples.'},
    {name:'Totems of Undying',quantity:'6',type:'totem',hint:'6 Totems of Undying.'},
    {name:'Fully Enchanted Trident',quantity:'1',type:'tools',hint:'1 fully enchanted trident.'},
    {name:'Fully Enchanted Netherite Spear',quantity:'1',type:'tools',hint:'1 fully enchanted netherite spear.'}]}
];

const page=document.querySelector('.armoury-page-main');
const choices=[...document.querySelectorAll('[data-kit-select]')];
const showcase=document.querySelector('.kit-showcase');
const details=document.querySelector('.kit-details');
const inventory=document.querySelector('[data-kit-inventory]');
const modal=document.querySelector('.armory-modal');
const toast=document.querySelector('.toast');
const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let selectedKit=kits.find(kit=>kit.id==='enchanted');
let lastFocus=null;

function itemSvg(type){
  const art={
    armor:'<path d="M8 7 13 4h22l5 5-2 16h-7l-2 6H19l-2-6h-7L8 7Z" fill="currentColor" stroke="#07100d" stroke-width="2"/><path d="M15 11h18v5H15z" fill="#0b1510"/><path d="M12 21h24" stroke="#fff" stroke-opacity=".42" stroke-width="2"/>',
    tools:'<path d="m12 35 4 4 19-19-4-4-19 19Z" fill="#9d704e" stroke="#101610" stroke-width="2"/><path d="M22 17 33 6l10 2-2 10-11 8-8-9Z" fill="currentColor" stroke="#101610" stroke-width="2"/><path d="m23 18 8 8" stroke="#fff" stroke-opacity=".55" stroke-width="2"/>',
    food:'<path d="M10 25c0-8 7-13 15-13s14 5 14 13v9H10z" fill="#d49256" stroke="#101610" stroke-width="2"/><path d="M14 23c4-5 16-5 21 0M17 29h15" fill="none" stroke="#f4d6ad" stroke-width="3"/><path d="M21 10c3-4 7-4 10 0" fill="none" stroke="#c3ec74" stroke-width="3"/>',
    apple:'<path d="M25 13c6-7 14-3 14 5 0 10-7 20-14 20S11 28 11 18c0-8 8-12 14-5Z" fill="#e64939" stroke="#111610" stroke-width="2"/><path d="M25 13c0-6 4-9 9-9-1 6-4 9-9 9Z" fill="#62aa4a" stroke="#111610" stroke-width="2"/><path d="M18 19c2-3 5-4 7-4" stroke="#ffb08a" stroke-width="3"/>',
    carrot:'<path d="m11 13 12 8-9 20-8-2 5-26Z" fill="#f2933c" stroke="#151810" stroke-width="2"/><path d="m11 14-3-9m7 10 3-10m-7 10 10-6" stroke="#77bd59" stroke-width="4"/>',
    'enchanted-apple':'<path d="M25 13c6-7 14-3 14 5 0 10-7 20-14 20S11 28 11 18c0-8 8-12 14-5Z" fill="#d89438" stroke="#17130e" stroke-width="2"/><path d="M25 13c0-6 4-9 9-9-1 6-4 9-9 9Z" fill="#86bb54"/><path d="m16 18 3-4 4 3 4-4 5 5-4 5 3 5-7 3-5-4 1-5Z" fill="#f4e8a0" stroke="#fff4c9" stroke-width="2"/>',
    totem:'<path d="M25 5 39 13l-3 25-11 5-11-5-3-25z" fill="#67a677" stroke="#141a13" stroke-width="2"/><path d="M18 17h14v8H18z" fill="#e0bf7b"/><path d="M20 19h3v4h-3zm8 0h3v4h-3z" fill="#18231a"/><path d="M22 30h7" stroke="#f2d49b" stroke-width="3"/>'
  };
  return `<svg viewBox="0 0 50 50" focusable="false" aria-hidden="true">${art[type]||art.tools}</svg>`;
}

function makeItem(item,modalMode=false){
  const element=document.createElement('div');
  element.className='inventory-item';
  element.setAttribute('role','listitem');
  element.setAttribute('aria-label',`${item.quantity} ${item.name}`);
  element.dataset.tooltip=item.hint;
  element.title=item.hint;
  element.style.setProperty('--item-color',item.type==='armor'||item.type==='tools'?selectedKit.tone:item.type==='totem'?'#d4bd7c':item.type.includes('apple')?'#eaa64a':item.type==='carrot'?'#e89a48':'#d49d68');
  if(modalMode)element.classList.add('inventory-item-modal');
  element.innerHTML=`<span class="inventory-icon" aria-hidden="true">${itemSvg(item.type)}</span><span class="item-label">${item.name}</span><span class="item-quantity">${item.quantity}</span>`;
  return element;
}

function renderInventory(kit){
  inventory.replaceChildren(...kit.items.map(item=>makeItem(item)));
  document.querySelector('[data-inventory-count]').textContent=`${String(kit.items.length).padStart(2,'0')} SLOTS`;
}

function setText(selector,value){const element=document.querySelector(selector);if(element)element.textContent=value;}

function selectKit(kitId,moveFocus=false){
  const kit=kits.find(item=>item.id===kitId);
  if(!kit)return;
  selectedKit=kit;
  choices.forEach((button,index)=>{
    const active=button.dataset.kitSelect===kit.id;
    button.classList.toggle('is-active',active);
    button.setAttribute('aria-selected',String(active));
    button.tabIndex=active?0:-1;
    if(active&&moveFocus)button.focus();
  });
  page.dataset.skin=kit.id;
  showcase.dataset.skin=kit.id;
  const showcaseArtwork=document.querySelector('[data-showcase-art]');
  showcaseArtwork.src=kit.artwork;
  showcaseArtwork.alt=`${kit.name} Minecraft armor and equipment`;
  details.setAttribute('aria-labelledby',`kit-tab-${kit.tier.slice(-1)}`);
  setText('[data-showcase-tier]',`TIER ${kit.tier}`);
  setText('[data-showcase-category]',kit.category);
  setText('[data-showcase-name]',kit.tier);
  setText('[data-showcase-price]',kit.price);
  setText('[data-detail-tier]',`TIER ${kit.tier} / FIXED LOADOUT`);
  setText('[data-detail-name]',kit.name);
  setText('[data-detail-description]',kit.description);
  setText('[data-detail-price]',kit.price);
  renderInventory(kit);
  document.dispatchEvent(new CustomEvent('oaksmp:kit-change',{detail:{kit}}));
  if(window.gsap&&!reduceMotion){
    gsap.fromTo('.kit-details > *',{opacity:.35,y:7},{opacity:1,y:0,duration:.28,stagger:.025,ease:'power2.out',clearProps:'transform'});
    gsap.fromTo('.showcase-caption',{opacity:.4,y:8},{opacity:1,y:0,duration:.35,ease:'power2.out',clearProps:'transform'});
  }
}

choices.forEach((button,index)=>{
  button.addEventListener('click',()=>selectKit(button.dataset.kitSelect));
  button.addEventListener('keydown',event=>{
    let next=index;
    if(event.key==='ArrowDown'||event.key==='ArrowRight')next=(index+1)%choices.length;
    else if(event.key==='ArrowUp'||event.key==='ArrowLeft')next=(index+choices.length-1)%choices.length;
    else if(event.key==='Home')next=0;
    else if(event.key==='End')next=choices.length-1;
    else return;
    event.preventDefault();
    selectKit(choices[next].dataset.kitSelect,true);
  });
});

function openPreview(){
  lastFocus=document.activeElement;
  setText('[data-preview-title]',selectedKit.name);
  setText('[data-preview-price]',selectedKit.price);
  const grid=document.querySelector('[data-preview-inventory]');
  grid.replaceChildren(...selectedKit.items.map(item=>makeItem(item,true)));
  if(typeof modal.showModal==='function')modal.showModal();
  else modal.setAttribute('open','');
  if(window.gsap&&!reduceMotion)gsap.fromTo('.modal-frame',{opacity:0,y:14},{opacity:1,y:0,duration:.28,ease:'power2.out'});
  document.querySelector('[data-close-preview]').focus();
}

function closePreview(){
  if(modal.open)modal.close();
  else modal.removeAttribute('open');
  lastFocus?.focus();
}

document.querySelector('[data-preview-kit]').addEventListener('click',openPreview);
document.querySelector('[data-close-preview]').addEventListener('click',closePreview);
modal.addEventListener('click',event=>{if(event.target===modal)closePreview();});
modal.addEventListener('close',()=>lastFocus?.focus());

function notifyCheckout(){
  if(!toast)return;
  toast.textContent='Checkout is coming soon. No payment has been taken.';
  toast.classList.add('show');
  clearTimeout(window.oaksToastTimer);
  window.oaksToastTimer=setTimeout(()=>toast.classList.remove('show'),3200);
  // Razorpay integration should create an order on a trusted server, then verify its signature before delivery.
}
document.querySelector('[data-buy-kit]').addEventListener('click',notifyCheckout);
document.querySelectorAll('[data-buy-tool]').forEach(button=>button.addEventListener('click',()=>{
  if(!toast)return;
  toast.textContent=`${button.dataset.buyTool} is listed at ₹50. Checkout is coming soon; no payment has been taken.`;
  toast.classList.add('show');
  clearTimeout(window.oaksToastTimer);
  window.oaksToastTimer=setTimeout(()=>toast.classList.remove('show'),3200);
}));


const rankOffers=[
  {id:'phantom',number:'01',name:'Phantom',prefix:'[PHANTOM]',price:'₹228',priceValue:228,interval:'Every 4 days',money:'₹250K',blocks:'10K',shards:'1.00×–1.50×',color:'#45d9e8',art:'assets/images/ranks/phantom-rank.png',kit:'Enchanted Diamond Kit',kitArt:'assets/images/armory-enchanted-diamond.webp',perks:['Enchanted Diamond Kit every 4 days','₹250K in-game money','10K claimed blocks','1.00×–1.50× shard claim speed'],items:['Full Enchanted Diamond Armor','5 Enchanted Diamond Tools','64 Golden Carrots','32 Golden Apples','2 Totems of Undying']},
  {id:'guardian',number:'02',name:'Guardian',prefix:'[GUARDIAN]',price:'₹288',priceValue:288,interval:'Every 6 days',money:'₹500K',blocks:'20K',shards:'1.00×–2.00×',color:'#ffc83d',art:'assets/images/ranks/guardian-rank.png',kit:'Ultimate Netherite Kit',kitArt:'assets/images/armory-ultimate-netherite.webp',perks:['Ultimate Netherite Kit every 6 days','₹500K in-game money','20K claimed blocks','1.00×–2.00× shard claim speed'],items:['Full Enchanted Netherite Armor','5 Enchanted Netherite Tools','64 Golden Carrots','64 Golden Apples','8 Enchanted Golden Apples','6 Totems of Undying','Fully Enchanted Trident','Fully Enchanted Netherite Spear']},
  {id:'overlord',number:'03',name:'Overlord',prefix:'[OVERLORD]',price:'₹308',priceValue:308,interval:'Every 8 days',money:'₹1M',blocks:'50K',shards:'1.00×–3.00×',color:'#b66aff',art:'assets/images/ranks/overlord-rank.png',kit:'Ultimate Netherite Kit',kitArt:'assets/images/armory-ultimate-netherite.webp',perks:['Ultimate Netherite Kit every 8 days','₹1M in-game money','50K claimed blocks','1.00×–3.00× shard claim speed'],items:['Full Enchanted Netherite Armor','5 Enchanted Netherite Tools','64 Golden Carrots','64 Golden Apples','8 Enchanted Golden Apples','6 Totems of Undying','Fully Enchanted Trident','Fully Enchanted Netherite Spear']}
];
const rankGrid=document.querySelector('[data-rank-grid]');
const comparisonBody=document.querySelector('[data-rank-comparison]');
const rankDetailsDialog=document.querySelector('.rank-detail-dialog');
const rankBuyDialog=document.querySelector('.rank-buy-dialog');
let activeRank=null,rankLastFocus=null;
if(rankGrid){
  rankGrid.innerHTML=rankOffers.map(rank=>`<article class="premium-rank-card" data-rank="${rank.id}" style="--rank-color:${rank.color}"><img class="premium-rank-art" src="${rank.art}" alt="${rank.name} rank promotional artwork" loading="lazy" decoding="async"><div class="premium-rank-topline"><span>RANK ${rank.number}</span><span>OAKSMP / CROSSPLAY</span></div><h3>${rank.name}</h3><span class="rank-prefix">${rank.prefix} YourName</span><ul class="premium-rank-perks">${rank.perks.map(perk=>`<li>${perk}</li>`).join('')}</ul><div class="premium-rank-price">${rank.price}</div><div class="premium-rank-actions"><button type="button" data-open-rank-details="${rank.id}">View details</button><button class="rank-buy-button" type="button" data-open-rank-buy="${rank.id}">Buy rank</button></div></article>`).join('');
  comparisonBody.innerHTML=[['Rank price',...rankOffers.map(r=>r.price)],['Kit reward interval',...rankOffers.map(r=>r.interval)],['In-game money',...rankOffers.map(r=>r.money)],['Claimed blocks',...rankOffers.map(r=>r.blocks)],['Shard claim speed',...rankOffers.map(r=>r.shards)],['Username prefix',...rankOffers.map(r=>r.prefix)]].map(row=>`<tr><th scope="row">${row[0]}</th>${row.slice(1).map(value=>`<td>${value}</td>`).join('')}</tr>`).join('');
  rankGrid.addEventListener('click',event=>{
    const detailsButton=event.target.closest('[data-open-rank-details]');
    const buyButton=event.target.closest('[data-open-rank-buy]');
    const rank=rankOffers.find(item=>item.id===(detailsButton?.dataset.openRankDetails||buyButton?.dataset.openRankBuy));
    if(!rank)return;
    activeRank=rank;rankLastFocus=event.target;
    if(detailsButton){
      const content=rankDetailsDialog.querySelector('[data-rank-detail-content]');
      content.innerHTML=`<img class="rank-detail-art" src="${rank.art}" alt="${rank.name} rank promotional artwork"><section class="rank-detail-info" data-rank="${rank.id}"><span class="armory-kicker">RANK ${rank.number} / PREMIUM PRIVILEGES</span><h2 id="rank-detail-title">${rank.name}</h2><span class="rank-detail-prefix">${rank.prefix} YourName</span><ul class="rank-detail-benefits">${rank.perks.map(perk=>`<li>${perk}</li>`).join('')}</ul><div class="rank-kit-block"><h3>Included kit · ${rank.interval}</h3><div class="rank-kit-preview"><img src="${rank.kitArt}" alt="${rank.kit} artwork"><div><h4>${rank.kit}</h4><ul>${rank.items.map(item=>`<li>${item}</li>`).join('')}</ul></div></div></div><div class="rank-detail-footer"><strong>${rank.price} · ONE-TIME</strong><button type="button" data-detail-buy="${rank.id}">Buy rank ↗</button></div></section>`;
      content.querySelector('[data-detail-buy]').addEventListener('click',()=>openRankPurchase(rank));
      rankDetailsDialog.showModal();
      if(window.gsap&&!reduceMotion)gsap.fromTo(content,{opacity:0,y:14},{opacity:1,y:0,duration:.32,ease:'power2.out'});
    }else openRankPurchase(rank);
  });
  if(window.gsap&&!reduceMotion)gsap.fromTo('.premium-rank-card',{y:28,opacity:0},{y:0,opacity:1,duration:.7,stagger:.12,ease:'power2.out',delay:.12});
}
function openRankPurchase(rank){
  activeRank=rank;
  if(rankDetailsDialog.open)rankDetailsDialog.close();
  const form=document.querySelector('[data-rank-buy-form]');
  form.dataset.rank=rank.id;
  form.querySelector('[data-rank-order-summary]').innerHTML=`<span>${rank.name} Rank</span><strong>${rank.price}</strong>`;
  form.querySelector('[data-checkout-state]').textContent='Checkout is coming soon. No payment will be taken.';
  rankBuyDialog.showModal();
  document.querySelector('#rank-edition').dispatchEvent(new Event('change'));
  document.querySelector('#rank-identity').focus();
  if(window.gsap&&!reduceMotion)gsap.fromTo(form,{opacity:0,y:14},{opacity:1,y:0,duration:.28,ease:'power2.out'});
}
document.querySelector('[data-close-rank]').addEventListener('click',()=>{rankDetailsDialog.close();rankLastFocus?.focus();});
document.querySelector('[data-close-buy]').addEventListener('click',()=>{rankBuyDialog.close();rankLastFocus?.focus();});
[rankDetailsDialog,rankBuyDialog].forEach(dialog=>dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();}));
const editionSelect=document.querySelector('#rank-edition');
const identityInput=document.querySelector('#rank-identity');
editionSelect.addEventListener('change',()=>{
  const bedrock=editionSelect.value==='bedrock';
  document.querySelector('[data-identity-label]').textContent=bedrock?'Bedrock gamertag':'Java username';
  document.querySelector('[data-identity-help]').textContent=bedrock?'Enter your Bedrock gamertag. Bedrock identity is handled separately from Java UUIDs.':'Enter your Java username. Java UUIDs and Bedrock identities are handled separately.';
  identityInput.placeholder=bedrock?'Enter your Bedrock gamertag':'Enter your Java username';
  identityInput.maxLength=bedrock?32:16;
});
document.querySelector('[data-rank-buy-form]').addEventListener('submit',event=>{
  event.preventDefault();
  if(!activeRank||!identityInput.value.trim())return;
  const edition=editionSelect.value==='bedrock'?'Bedrock':'Java';
  document.querySelector('[data-checkout-state]').textContent=`${activeRank.name} Rank · ${activeRank.price} · ${edition} identity ${identityInput.value.trim()} is ready. Checkout is coming soon; no payment has been taken.`;
});
rankDetailsDialog.addEventListener('close',()=>rankLastFocus?.focus());
rankBuyDialog.addEventListener('close',()=>rankLastFocus?.focus());

if(typeof window.lucide?.createIcons==='function')window.lucide.createIcons();
selectKit('enchanted');

if(window.gsap&&!reduceMotion){
  gsap.fromTo('.armory-intro > *',{opacity:0,y:17},{opacity:1,y:0,duration:.65,stagger:.1,ease:'power2.out'});
  gsap.fromTo('.kit-selector,.kit-showcase,.kit-details',{opacity:0,y:18},{opacity:1,y:0,duration:.65,stagger:.1,delay:.18,ease:'power2.out'});
}

import('./store-scene.js').then(({createArmoryScene})=>{
  const scene=createArmoryScene(document.querySelector('.showcase-canvas'),selectedKit.id);
  if(!scene)return;
  document.body.classList.add('three-ready');
  document.querySelector('.showcase-loading')?.remove();
}).catch(()=>{
  const loading=document.querySelector('.showcase-loading');
  if(loading)loading.textContent='3D PREVIEW UNAVAILABLE';
});
})();
