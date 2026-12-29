'use strict';
// Configure before deployment: international digits only, without + or spaces.
const WHATSAPP_NUMBER = '212624838545';
const ENABLED_MODES = ['dine','take','delivery'];
const L=['fr','en','es','it'];
const words={
fr:{welcome:'Bienvenue chez vous',tagline:'Le goût du fait maison. La chaleur de l’accueil marocain.',discover:'Découvrir le menu  ↓',tradition:'Une tradition de gourmandise',dine:'Sur place',take:'À emporter',delivery:'Livraison',homemade:'Pâtisserie maison',made:'Frais, généreux, préparé avec soin',ourmenu:'Notre Menu',intro:'Vos envies gourmandes, du premier café à la dernière bouchée.',footer:'Le plaisir de bien manger, tout simplement.',prices:'Prix en dirhams marocains (DH).',myorder:'Ma commande',viewcart:'Voir mon panier',total:'Total',yourchoice:'Votre pause gourmande',ordermode:'Comment souhaitez-vous commander ?',name:'Votre nom',table:'Votre table',address:'Adresse de livraison',whatsapp:'Commander sur WhatsApp',orderNote:'Vérifiez votre commande avant de l’envoyer dans WhatsApp.',empty:'Votre panier attend vos envies gourmandes.',items:'article(s)',added:'Ajouté à votre commande',remove:'Supprimer',quantity:'Quantité',variants:'variétés',missingTable:'Veuillez choisir une table.',missingPhone:'Le numéro WhatsApp du restaurant reste à configurer. Votre panier est conservé.',greeting:'Bonjour Restaurant pizzeria pâtisserie soussi !',newOrder:'Nouvelle commande',client:'Client',mode:'Mode',thanks:'Merci !',emptyError:'Ajoutez un produit avant de commander.'},
en:{welcome:'Make yourself at home',tagline:'Homemade flavours. The warmth of Moroccan hospitality.',discover:'Explore the menu  ↓',tradition:'A tradition of good taste',dine:'Dine in',take:'Takeaway',delivery:'Delivery',homemade:'Homemade pastries',made:'Fresh, generous, carefully prepared',ourmenu:'Our Menu',intro:'Something delicious, from your first coffee to the last bite.',footer:'The simple pleasure of good food.',prices:'Prices in Moroccan dirhams (DH).',myorder:'My order',viewcart:'View my basket',total:'Total',yourchoice:'Your delicious break',ordermode:'How would you like to order?',name:'Your name',table:'Your table',address:'Delivery address',whatsapp:'Order on WhatsApp',orderNote:'Review your order before sending it in WhatsApp.',empty:'Your basket is waiting for something delicious.',items:'item(s)',added:'Added to your order',remove:'Remove',quantity:'Quantity',variants:'options',missingTable:'Please choose a table.',missingPhone:'The restaurant WhatsApp number still needs to be configured. Your basket is saved.',greeting:'Hello Restaurant pizzeria pâtisserie soussi!',newOrder:'New order',client:'Customer',mode:'Order type',thanks:'Thank you!',emptyError:'Add an item before ordering.'},
es:{welcome:'Bienvenido a tu casa',tagline:'Sabores caseros. La calidez de la hospitalidad marroquí.',discover:'Descubrir el menú  ↓',tradition:'Una tradición de buen sabor',dine:'En el local',take:'Para llevar',delivery:'A domicilio',homemade:'Pastelería casera',made:'Fresco, generoso, preparado con esmero',ourmenu:'Nuestro Menú',intro:'Un capricho delicioso, del primer café al último bocado.',footer:'El placer de comer bien, simplemente.',prices:'Precios en dírhams marroquíes (DH).',myorder:'Mi pedido',viewcart:'Ver mi cesta',total:'Total',yourchoice:'Tu pausa deliciosa',ordermode:'¿Cómo deseas pedir?',name:'Tu nombre',table:'Tu mesa',address:'Dirección de entrega',whatsapp:'Pedir por WhatsApp',orderNote:'Revisa tu pedido antes de enviarlo por WhatsApp.',empty:'Tu cesta espera tus antojos.',items:'artículo(s)',added:'Añadido a tu pedido',remove:'Eliminar',quantity:'Cantidad',variants:'opciones',missingTable:'Selecciona una mesa.',missingPhone:'Falta configurar el número WhatsApp del restaurante. Tu cesta está guardada.',greeting:'¡Hola Restaurant pizzeria pâtisserie soussi!',newOrder:'Nuevo pedido',client:'Cliente',mode:'Modalidad',thanks:'¡Gracias!',emptyError:'Añade un producto antes de pedir.'},
it:{welcome:'Benvenuto, sei a casa',tagline:'Sapori fatti in casa. Il calore dell’ospitalità marocchina.',discover:'Scopri il menu  ↓',tradition:'Una tradizione di bontà',dine:'Al tavolo',take:'Da asporto',delivery:'Consegna',homemade:'Pasticceria artigianale',made:'Fresco, generoso, preparato con cura',ourmenu:'Il Nostro Menu',intro:'Una pausa golosa, dal primo caffè all’ultimo boccone.',footer:'Il semplice piacere di mangiare bene.',prices:'Prezzi in dirham marocchini (DH).',myorder:'Il mio ordine',viewcart:'Vedi il carrello',total:'Totale',yourchoice:'La tua pausa golosa',ordermode:'Come desideri ordinare?',name:'Il tuo nome',table:'Il tuo tavolo',address:'Indirizzo di consegna',whatsapp:'Ordina su WhatsApp',orderNote:'Controlla il tuo ordine prima di inviarlo su WhatsApp.',empty:'Il tuo carrello aspetta qualcosa di buono.',items:'articolo/i',added:'Aggiunto al tuo ordine',remove:'Rimuovi',quantity:'Quantità',variants:'varianti',missingTable:'Scegli un tavolo.',missingPhone:'Il numero WhatsApp del ristorante deve essere configurato. Il carrello è salvato.',greeting:'Ciao Restaurant pizzeria pâtisserie soussi!',newOrder:'Nuovo ordine',client:'Cliente',mode:'Modalità',thanks:'Grazie!',emptyError:'Aggiungi un prodotto prima di ordinare.'}};
const categories=[
['pizza','◭',['Pizzas','Pizzas','Pizzas','Pizze'],[
[35,'Pizza Thon','Tuna pizza','Pizza de atún','Pizza al tonno'],[35,'Pizza Poulet','Chicken pizza','Pizza de pollo','Pizza al pollo'],[35,'Pizza Viande hachée','Minced beef pizza','Pizza de carne picada','Pizza con carne macinata'],[35,'Pizza Légumes','Vegetable pizza','Pizza de verduras','Pizza alle verdure'],[40,'Pizza Mixte','Mixed pizza','Pizza mixta','Pizza mista'],[30,'Pizza Margherita','Margherita pizza','Pizza margarita','Pizza Margherita']]],
['tacos','◒',['Tacos','Tacos','Tacos','Tacos'],[[40,'Tacos Viande hachée','Minced beef tacos','Tacos de carne picada','Tacos con carne macinata'],[35,'Tacos Poulet','Chicken tacos','Tacos de pollo','Tacos al pollo'],[35,'Tacos Mixte','Mixed tacos','Tacos mixtos','Tacos misti']]],
['sandwich','▱',['Sandwichs','Sandwiches','Bocadillos','Panini'],[[20,'Sandwich Thon','Tuna sandwich','Bocadillo de atún','Panino al tonno'],[25,'Sandwich Viande hachée','Minced beef sandwich','Bocadillo de carne picada','Panino con carne macinata'],[25,'Sandwich Poulet','Chicken sandwich','Bocadillo de pollo','Panino al pollo']]],
['coffee','♨',['Café','Coffee & tea','Café y té','Caffè e tè'],[[10,'Café','Coffee','Café','Caffè'],[10,'Lait au chocolat','Chocolate milk','Leche con chocolate','Latte al cioccolato'],[10,'Thé noir','Black tea','Té negro','Tè nero'],[10,'Verveine (Thé - Lait)','Verbena (tea / milk)','Verbena (té / leche)','Verbena (tè / latte)'],[7,'Lait au sirop','Milk with syrup','Leche con sirope','Latte allo sciroppo']]],
['pastry','❧',['Viennoiseries','Pastries','Bollería','Pasticceria'],[[2,'Croissant','Croissant','Cruasán','Cornetto'],[2,'Petit pain au chocolat','Pain au chocolat','Napolitana de chocolate','Saccottino al cioccolato'],[2,'Baguette','Baguette','Baguette','Baguette'],[2,'Pain aux raisins','Raisin pastry','Caracola de pasas','Girella all’uvetta'],[5,'Millefeuille','Millefeuille','Milhojas','Millefoglie'],[7,'Tranche de gâteau à la crème','Cream cake slice','Porción de tarta de crema','Fetta di torta alla crema'],[80,'Tarte à la crème (1 kg)','Cream tart (1 kg)','Tarta de crema (1 kg)','Crostata alla crema (1 kg)'],[80,'Gâteau marocain (1 kg)','Moroccan cake (1 kg)','Pastel marroquí (1 kg)','Torta marocchina (1 kg)']]],
['juice','♜',['Jus & Boissons','Juices & drinks','Zumos y bebidas','Succhi e bevande'],[[15,"Jus d’orange",'Orange juice','Zumo de naranja','Succo d’arancia'],[20,'Jus d’avocat','Avocado juice','Zumo de aguacate','Succo di avocado'],[20,'Jus de mangue','Mango juice','Zumo de mango','Succo di mango'],[15,'Jus de banane','Banana juice','Zumo de plátano','Succo di banana'],[20,'Jus de pêche','Peach juice','Zumo de melocotón','Succo di pesca'],[20,'Jus d’ananas','Pineapple juice','Zumo de piña','Succo d’ananas'],[20,'Jus de poire','Pear juice','Zumo de pera','Succo di pera'],[20,'Panaché orange','Mixed fruit with orange juice','Batido de frutas con naranja','Frullato di frutta all’arancia'],[20,'Panaché lait','Mixed fruit with milk','Batido de frutas con leche','Frullato di frutta al latte'],[10,'Boisson gazeuse','Soft drink','Refresco','Bibita gassata'],[20,'Salade de fruits','Fruit salad','Ensalada de frutas','Macedonia'],[5,'Yaourt','Yogurt','Yogur','Yogurt']]]];
const iconPaths={pizza:'M4 21 10 3c6 1 9 4 11 10L4 21Z M9 6c4 1 7 3 9 7 M10 13h.01 M8 17h.01 M14 12h.01',tacos:'M3 18a9 9 0 0 1 18 0H3Z M6 14l2-2 3 1 3-2 4 3 M3 21h18',sandwich:'M4 11c0-9 16-9 16 0H4Z M3 15l4-2 5 2 5-2 4 2 M4 18h16l-1 3H5l-1-3Z',coffee:'M4 8h13v8a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V8Z M17 9h2a3 3 0 0 1 0 6h-2 M7 2v3 M11 1v4 M15 2v3',pastry:'M4 10 2 17l5 3 3-4h4l3 4 5-3-2-7-5-5H9l-5 5Z M9 5l1 11 M15 5l-1 11 M4 10l5 2 M20 10l-5 2',juice:'M6 7h12l-2 15H8L6 7Z M5 7h14 M13 7l2-5h4 M8 11h9'};
function icon(id){return `<span class="food-icon food-icon-${id}" aria-hidden="true"></span>`}
const products=categories.flatMap(c=>c[3].map((p,i)=>({id:c[0]+'-'+i,price:p[0],names:p.slice(1),image:'images/'+c[0]+'.webp'})));
const $=s=>document.querySelector(s);const t=k=>words[lang][k];const name=p=>p.names[L.indexOf(lang)];
function read(k,fallback){try{return JSON.parse(localStorage.getItem(k))??fallback}catch{return fallback}}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}
let lang=read('soussi-language','fr');if(!L.includes(lang))lang='fr';
let cart=read('soussi-cart',{});if(!cart||typeof cart!=='object'||Array.isArray(cart))cart={};
cart=Object.fromEntries(Object.entries(cart).filter(([id,n])=>products.some(p=>p.id===id)&&Number.isInteger(n)&&n>0&&n<=999));
let mode=ENABLED_MODES[0],table=null;const urlTable=new URLSearchParams(location.search).get('table');if(/^(?:[1-9]|10)$/.test(urlTable||'')&&ENABLED_MODES.includes('dine')){mode='dine';table=Number(urlTable)}
let toastTimer;const total=()=>products.reduce((s,p)=>s+p.price*(cart[p.id]||0),0);const count=()=>Object.values(cart).reduce((s,n)=>s+n,0);
function render(){document.documentElement.lang=lang;$('#language').value=lang;document.querySelectorAll('[data-i]').forEach(el=>el.textContent=t(el.dataset.i));$('#close-cart').ariaLabel=({fr:'Fermer',en:'Close',es:'Cerrar',it:'Chiudi'})[lang];$('#language').ariaLabel=({fr:'Langue',en:'Language',es:'Idioma',it:'Lingua'})[lang];$('#categories').ariaLabel=t('ourmenu');$('#categories').innerHTML=categories.map(c=>`<a href="#${c[0]}" data-category="${c[0]}"><span class="icon" aria-hidden="true">${icon(c[0])}</span>${c[2][L.indexOf(lang)]}</a>`).join('');$('#catalogue').innerHTML=categories.map(c=>`<section class="category" id="${c[0]}"><div class="section-top"><h2><span class="icon" aria-hidden="true">${icon(c[0])}</span>${c[2][L.indexOf(lang)]}</h2><span class="badge">${c[3].length} ${t('variants')}</span></div><div class="section-body"><img class="food-image" src="images/${c[0]}.webp" alt="${c[2][L.indexOf(lang)]}" loading="lazy" width="600" height="400"><div class="products">${products.filter(p=>p.id.startsWith(c[0]+'-')).map(p=>`<div class="product"><span class="product-name">${name(p)}</span><span class="price">${p.price} DH</span><button class="add" data-add="${p.id}" aria-label="${['Ajouter','Add','Añadir','Aggiungi'][L.indexOf(lang)]} ${name(p)}">+ ${['Ajouter','Add','Añadir','Aggiungi'][L.indexOf(lang)]}</button></div>`).join('')}</div></div></section>`).join('');$('#modes').innerHTML=ENABLED_MODES.map(m=>`<button type="button" data-mode="${m}" class="${mode===m?'selected':''}" aria-pressed="${mode===m}">${t(m)}</button>`).join('');$('#tables').innerHTML=Array.from({length:10},(_,i)=>`<button type="button" data-table="${i+1}" class="${table===i+1?'selected':''}" aria-pressed="${table===i+1}">${i+1}</button>`).join('');renderMode();renderCart();observe();}
let navigationFrame = 0;
let navigationTarget = null;
let navigationTimer;
function reducedMotion() {
  return matchMedia('(prefers-reduced-motion: reduce)').matches;
}
function navigationOffset() {
  return $('#categories').getBoundingClientRect().height + 14;
}
function activateCategory(id, reveal = true) {
  const nav = $('#categories');
  const link = nav.querySelector(`[data-category="${id}"]`);
  if (!link) return;
  nav.querySelectorAll('[data-category]').forEach(item => {
    const active = item === link;
    item.classList.toggle('active', active);
    if (active) item.setAttribute('aria-current', 'true');
    else item.removeAttribute('aria-current');
  });
  if (reveal && nav.scrollWidth > nav.clientWidth) {
    const left = link.offsetLeft - (nav.clientWidth - link.offsetWidth) / 2;
    nav.scrollTo({left, behavior: reducedMotion() ? 'instant' : 'smooth'});
  }
}
function syncCategory() {
  navigationFrame = 0;
  if (navigationTarget) return;
  const sections = [...document.querySelectorAll('.category')];
  const line = navigationOffset() + 8;
  let current = sections[0];
  for (const section of sections) {
    if (section.getBoundingClientRect().top <= line) current = section;
    else break;
  }
  if (current && !$('#categories [aria-current="true"]')?.matches(`[data-category="${current.id}"]`)) {
    activateCategory(current.id);
  }
}
function scheduleCategorySync() {
  if (!navigationFrame) navigationFrame = requestAnimationFrame(syncCategory);
}
function finishNavigation() {
  navigationTarget = null;
  clearTimeout(navigationTimer);
  scheduleCategorySync();
}
function observe() {
  document.documentElement.style.setProperty('--category-offset', navigationOffset() + 'px');
  syncCategory();
}
$('#categories').addEventListener('click', event => {
  const link = event.target.closest('[data-category]');
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  const section = document.getElementById(link.dataset.category);
  if (!section) return;
  event.preventDefault();
  clearTimeout(navigationTimer);
  navigationTarget = section.id;
  activateCategory(section.id);
  history.replaceState(null, '', '#' + section.id);
  window.scrollTo({
    top: Math.max(0, window.scrollY + section.getBoundingClientRect().top - navigationOffset()),
    behavior: reducedMotion() ? 'instant' : 'smooth'
  });
  navigationTimer = setTimeout(finishNavigation, reducedMotion() ? 0 : 1400);
});
window.addEventListener('scroll', scheduleCategorySync, {passive: true});
window.addEventListener('scrollend', finishNavigation);
window.addEventListener('wheel', finishNavigation, {passive: true});
window.addEventListener('touchstart', finishNavigation, {passive: true});
window.addEventListener('resize', () => { observe(); });

function renderMode(){$('#table-field').hidden=mode!=='dine';$('#address-field').hidden=mode!=='delivery';$('#address').required=mode==='delivery';$('#form-message').textContent='';}
function renderCart(){save('soussi-cart',cart);$('#cart-count').textContent=count();$('#cart-caption').textContent=count()+' '+t('items');$('#total').innerHTML=total()+' <small>DH</small>';$('#sheet-total').textContent=total()+' DH';$('#checkout').hidden=count()===0;$('#cart-items').innerHTML=count()?products.filter(p=>cart[p.id]).map(p=>`<div class="cart-row"><img src="${p.image}" alt="" width="64" height="64"><div class="details"><strong>${name(p)}</strong><small>${p.price} DH</small><button class="remove" data-remove="${p.id}" aria-label="${t('remove')} ${name(p)}">×</button></div><div class="quantity" aria-label="${t('quantity')}"><button data-change="${p.id}" data-delta="-1" aria-label="− ${name(p)}">−</button><span>${cart[p.id]}</span><button data-change="${p.id}" data-delta="1" aria-label="+ ${name(p)}">+</button></div><strong>${p.price*cart[p.id]} DH</strong></div>`).join(''):`<p class="empty">${t('empty')}</p>`;}
function notify(message){$('#toast').textContent=message;$('#toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),2200)}
function fly(button,p){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const from=button.getBoundingClientRect(),to=$('.cart-icon').getBoundingClientRect();const img=document.createElement('img');img.src=p.image;img.alt='';img.className='flying';img.style.left=(from.left-10)+'px';img.style.top=from.top+'px';document.body.append(img);const anim=img.animate([{transform:'translate(0,0) scale(1)',opacity:1},{transform:`translate(${to.left-from.left}px,${to.top-from.top}px) scale(.25)`,opacity:.3}],{duration:600,easing:'cubic-bezier(.4,0,.2,1)'});anim.onfinish=()=>{img.remove();$('.cart-icon').classList.remove('bump');void $('.cart-icon').offsetWidth;$('.cart-icon').classList.add('bump')}}
$('#catalogue').addEventListener('click',e=>{const b=e.target.closest('[data-add]');if(!b)return;const p=products.find(p=>p.id===b.dataset.add);cart[p.id]=Math.min(999,(cart[p.id]||0)+1);renderCart();fly(b,p);notify(t('added'))});
$('#cart-items').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.remove)delete cart[b.dataset.remove];if(b.dataset.change){const id=b.dataset.change;cart[id]=Math.min(999,cart[id]+Number(b.dataset.delta));if(cart[id]<=0)delete cart[id]}renderCart()});
$('#language').addEventListener('change',e=>{lang=e.target.value;save('soussi-language',lang);render()});
let returnFocus;function openCart(e){returnFocus=e.currentTarget;$('#cart-dialog').showModal()}$('#open-cart').onclick=openCart;$('#view-cart').onclick=openCart;$('#invitation-cart').onclick=openCart;$('#close-cart').onclick=()=>$('#cart-dialog').close();$('#cart-dialog').addEventListener('close',()=>returnFocus?.focus());$('#cart-dialog').addEventListener('click',e=>{if(e.target===$('#cart-dialog')){const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close()}});
$('#modes').onclick=e=>{const b=e.target.closest('[data-mode]');if(!b)return;mode=b.dataset.mode;document.querySelectorAll('[data-mode]').forEach(x=>{x.classList.toggle('selected',x===b);x.setAttribute('aria-pressed',x===b)});renderMode()};$('#tables').onclick=e=>{const b=e.target.closest('[data-table]');if(!b)return;table=Number(b.dataset.table);document.querySelectorAll('[data-table]').forEach(x=>{x.classList.toggle('selected',x===b);x.setAttribute('aria-pressed',x===b)});$('#form-message').textContent=''};
function buildMessage(customer,address){return [t('greeting'),'',t('newOrder'),'',t('client')+' : '+customer,t('mode')+' : '+t(mode),...(mode==='dine'?[t('table')+' : '+table]:[]),...(mode==='delivery'?[t('address')+' : '+address]:[]),'',...products.filter(p=>cart[p.id]).map(p=>`${cart[p.id]} x ${name(p)} : ${cart[p.id]*p.price} DH`),'',t('total')+' : '+total()+' DH','',t('thanks')].join('\n')}
$('#order-form').onsubmit=e=>{e.preventDefault();const customer=$('#customer-name').value.trim(),address=$('#address').value.trim();if(!count()){$('#form-message').textContent=t('emptyError');return}if(!customer){$('#customer-name').value='';$('#customer-name').reportValidity();return}if(mode==='dine'&&!table){$('#form-message').textContent=t('missingTable');return}if(mode==='delivery'&&!address){$('#address').value='';$('#address').reportValidity();return}if(!/^\d{8,15}$/.test(WHATSAPP_NUMBER)){$('#form-message').textContent=t('missingPhone');return}window.open('https://wa.me/'+WHATSAPP_NUMBER+'?text='+encodeURIComponent(buildMessage(customer,address)),'_blank','noopener,noreferrer')};
render();
