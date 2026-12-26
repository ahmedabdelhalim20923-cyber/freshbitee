const LANGS=['ar','en','fr'];
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
let L=store.get('fb-lang',0), view='home', cat='all', query='', vegan=false, tab='overview';
let cart=store.get('fb-cart',{});
const t=(a,e,f)=>[a,e,f][L];
const p=x=>x[L];
const $=s=>document.querySelector(s);
const fmt=(n,d=0)=>n.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});
const egp=n=>`${fmt(n)} ${t('ج.م','EGP','EGP')}`;
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const MAP1='https://www.google.com/maps/search/?api=1&query=Marassi+North+Coast+Egypt';
const MAP2='https://www.google.com/maps/search/?api=1&query=BeFit+Marassi+North+Coast';

const CATS=()=>({all:t('الكل','All','Tout'),breakfast:t('الفطار','Breakfast','Petit-déjeuner'),soup:t('الشوربة','Soups','Soupes'),salad:t('السلطات','Salads','Salades'),main:t('الأطباق الرئيسية','Main courses','Plats'),dessert:t('الحلويات','Desserts','Desserts'),drink:t('العصائر والمشروبات','Juices & drinks','Jus & boissons')});

const head=(e,h,l='')=>`<div class="head"><div class="eyebrow">${e}</div><h2>${h}</h2>${l?`<p class="lead">${l}</p>`:''}</div>`;
const table=(cols,rows,total)=>`<div class="tablebox glass"><table><thead><tr>${cols.map(c=>`<th>${c}</th>`).join('')}</tr></thead><tbody>${rows.map((r,i)=>`<tr class="${total&&i==rows.length-1?'total':''}">${r.map(c=>`<td class="${/^[\d,.% –]+$/.test(c)?'n':''}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

const card=i=>{const x=ITEMS[i];return `<article class="dish glass"><button class="ph" data-dish="${i}" aria-label="${esc(p(x.n))}"><img loading="lazy" src="${x.img}" alt="${esc(p(x.n))}"></button><div class="body"><h4>${p(x.n)}</h4><p>${p(x.d)}</p>${x.v?`<span class="tag">${t('نباتي صرف','Vegan','Végan')}</span>`:''}<div class="row"><span class="price">${egp(x.price)}</span><button class="btn small" data-add="${i}">+ ${t('أضف للطلب','Add','Ajouter')}</button></div></div></article>`};

const VIEWS={
home(){return `
<section class="hero"><div>
<div class="eyebrow">${t('مراسي، الساحل الشمالي','Marassi, North Coast','Marassi, côte nord')}</div>
<h1>${t('كُل صح<br><span class="gold">وعِيش مبسوط</span>','Eat healthy,<br><span class="gold">live happy</span>','Mangez sain,<br><span class="gold">vivez heureux</span>')}</h1>
<p class="lead">${t('مطعم صحي راقٍ بجوار BeFit مراسي: سلطات وبولز ومشويات وعصائر طازجة وحلويات قليلة السكر، بمكونات طازجة وتحضير نظيف.','A refined healthy restaurant beside BeFit Marassi: salads, bowls, grills, fresh juices and low-sugar desserts, made from fresh ingredients.','Un restaurant sain et raffiné à côté de BeFit Marassi : salades, bols, grillades, jus frais et desserts peu sucrés.')}</p>
<div class="actions"><button class="btn primary" data-go="menu">${t('استكشف المنيو','Explore the menu','Découvrir la carte')}</button><button class="btn" data-go="reserve">${t('احجز طاولة','Reserve a table','Réserver une table')}</button></div></div>
<div class="arch"><img src="${ITEMS[12].img}" alt="${esc(p(ITEMS[12].n))}"><div class="float glass"><b dir="ltr">10 AM – 12 AM</b>${t('مواعيد العمل المقررة','Planned opening hours','Horaires prévus')}</div></div></section>
<section class="stats glass">${[['29',t('صنف في المنيو','menu items','plats à la carte')],['60',t('مقعد','seats','places')],['88%',t('يرون المكونات الطازجة مهمة جداً','say fresh ingredients are very important','jugent la fraîcheur très importante')],['72%',t('قالوا إنهم سيزورون المطعم','said they would visit','disent qu’ils viendraient')]].map(([a,b])=>`<div><b>${a}</b><span>${b}</span></div>`).join('')}</section>
<section>${head(t('من اختيارنا','Signature plates','Nos signatures'),t('أطباق تستحق التجربة','Worth tasting','À goûter absolument'))}<div class="grid">${[11,9,7,16].map(card).join('')}</div></section>
<section id="about">${head(t('حكايتنا','Our story','Notre histoire'),t('الأكل الصحي، بطعم وأناقة','Healthy food, with taste and elegance','La cuisine saine, avec goût et élégance'),t('فكرتنا أن يكون الأكل الصحي سهلاً وممتعاً وفي المتناول: مكونات طازجة، وجبات متوازنة، نظافة في التحضير، وخدمة محترفة.','Our idea is to make healthy eating accessible, enjoyable and affordable: fresh ingredients, balanced meals, hygienic preparation and professional service.','Rendre l’alimentation saine accessible, agréable et abordable : ingrédients frais, repas équilibrés, hygiène et service professionnel.'))}
<div class="grid two"><div class="glass pad"><h3>${t('رؤيتنا','Vision','Vision')}</h3><p>${t('أن نكون المطعم الصحي الرائد لعشاق الحياة الصحية، ونربط بين أسلوب الحياة الرياضي وتجربة طعام متوازنة وعالية الجودة، بدايةً من موقعنا بجوار BeFit مراسي.','To be the premier healthy restaurant for health-conscious guests, bridging an athletic lifestyle and high-quality balanced dining, starting beside BeFit Marassi.','Être la référence de la cuisine saine, entre vie sportive et gastronomie équilibrée, à partir de notre adresse voisine de BeFit Marassi.')}</p></div>
<div class="glass pad"><h3>${t('رسالتنا','Mission','Mission')}</h3><p>${t('أن نصبح علامة رائدة تقدم وجبات لذيذة ومغذية بأسعار مناسبة، وتضع معايير عالية للجودة ورضا العملاء والتشغيل المستدام.','To become a leading brand serving delicious, nutritious, affordable meals with high standards of quality, satisfaction and sustainability.','Devenir une marque de référence : des repas savoureux, nutritifs et abordables, avec des standards élevés de qualité et de durabilité.')}</p></div></div></section>
<section><div class="grid two"><img class="logo" src="img/logo.webp" alt="Fresh Bite"><div class="glass pad"><h3>${t('لماذا Fresh Bite؟','Why Fresh Bite?','Pourquoi Fresh Bite ?')}</h3><ul>
<li>${t('مكونات طازجة ومحلية عالية الجودة','Fresh, high-quality local ingredients','Ingrédients locaux, frais et de qualité')}</li>
<li>${t('خيارات نباتية وعالية البروتين','Vegan and protein-rich choices','Options véganes et riches en protéines')}</li>
<li>${t('خطوات من الجيم والشاطئ','Steps from the gym and the beach','À deux pas de la salle et de la plage')}</li>
<li>${t('صالة داخلية وجلسات خارجية، وواي فاي مجاني','Indoor and outdoor seating, free Wi-Fi','Salle et terrasse, Wi-Fi gratuit')}</li>
<li>${t('توصيل للشاليهات والفيلات واستلام من المطعم','Delivery to apartments and villas, plus takeaway','Livraison en appartements et villas, et à emporter')}</li></ul></div></div></section>`},

menu(){const q=query.trim().toLowerCase();const list=ITEMS.map((x,i)=>i).filter(i=>{const x=ITEMS[i];return(cat=='all'||x.c==cat)&&(!vegan||x.v)&&(!q||(x.n.join(' ')+p(x.d)).toLowerCase().includes(q))});
return `${head(t('قائمة الطعام','À la carte','À la carte'),t('المنيو','The Menu','La Carte'),t('اضغط على صورة أي طبق لمعرفة مكوناته.','Tap a photo to see the ingredients.','Touchez une photo pour voir les ingrédients.'))}
<div class="filters">${Object.entries(CATS()).map(([k,v])=>`<button class="chip" data-cat="${k}" aria-pressed="${cat==k}">${v}</button>`).join('')}<button class="chip" data-vegan aria-pressed="${vegan}">${t('نباتي فقط','Vegan only','Végan')}</button><input id="q" type="search" value="${esc(query)}" placeholder="${t('ابحث عن طبق…','Search a dish…','Rechercher un plat…')}" aria-label="${t('بحث','Search','Recherche')}"></div>
<div class="grid">${list.map(card).join('')||`<p class="lead">${t('لا توجد أطباق مطابقة.','No matching dishes.','Aucun plat trouvé.')}</p>`}</div>
<p class="note">${t('تصنيف «نباتي» مبني على مكونات الوصفة. لو عندك حساسية من أي مكون، اسأل فريق المطعم.','The vegan label is based on recipe ingredients. Please tell our team about any allergy.','La mention végan repose sur les ingrédients de la recette. Signalez toute allergie à l’équipe.')}</p>`},

visit(){return `${head(t('زورونا','Visit us','Nous trouver'),t('بجوار BeFit مراسي','Beside BeFit Marassi','À côté de BeFit Marassi'),t('منتجع مراسي (إعمار مصر)، سيدي عبد الرحمن، طريق إسكندرية – مطروح الساحلي، حوالي الكيلو ١٢٥.','Marassi resort (Emaar Misr), Sidi Abdel Rahman, Alexandria–Matrouh coastal road, about km 125.','Resort Marassi (Emaar Misr), Sidi Abdel Rahman, route côtière Alexandrie–Matrouh, km 125 environ.'))}
<div class="grid two"><img class="photo" src="img/marassi.webp" alt="Marassi"><div class="glass pad"><h3>${t('معلومات سريعة','Good to know','En bref')}</h3><ul><li>${t('المواعيد: ١٠ صباحاً – ١٢ منتصف الليل','Hours: 10 AM – 12 midnight','Horaires : 10 h – minuit')}</li><li>${t('موسم الذروة: منتصف يونيو – منتصف سبتمبر','Peak season: mid-June to mid-September','Haute saison : mi-juin à mi-septembre')}</li><li>${t('الموقع المقترح: Marassi Hub / Beach Area','Proposed site: Marassi Hub / Beach Area','Site prévu : Marassi Hub / plage')}</li><li>${t('٦٠ مقعد، جلسات خارجية، واي فاي مجاني','60 seats, outdoor seating, free Wi-Fi','60 places, terrasse, Wi-Fi gratuit')}</li></ul><div class="actions" style="margin-top:20px"><a class="btn primary" target="_blank" rel="noopener" href="${MAP2}">${t('الموقع على الخريطة','Open in Maps','Voir sur la carte')}</a><a class="btn" target="_blank" rel="noopener" href="${MAP1}">Marassi</a></div></div></div>
<section>${head(t('الطريق','Getting here','Accès'),t('وقت الوصول بالسيارة','Driving times','Temps de trajet'))}${table([t('من','From','Depuis'),t('الوقت التقريبي','Approx. time','Durée'),t('الطريق','Route','Itinéraire')],TRAVEL())}<p class="note">${t('الأوقات تقديرية؛ في عطلات الصيف المزدحمة قد تستغرق الرحلة من القاهرة ٤–٥ ساعات.','Estimates; on busy summer weekends Cairo may take 4–5 hours.','Estimations ; les week-ends d’été, comptez 4 à 5 h depuis Le Caire.')}</p></section>
<section>${head(t('حولنا','Around us','Aux alentours'),t('مرافق المنتجع','Resort facilities','Équipements du resort'))}<div class="grid">${[[t('الشواطئ','Beaches','Plages'),t('حوالي ٦٫٥ كم و٦ شواطئ','About 6.5 km, six beaches','Environ 6,5 km, six plages')],[t('المارينا','Marina','Marina'),t('٢٦٧ مرسى','267 berths','267 anneaux')],[t('الجولف','Golf','Golf'),t('١٨ حفرة','18 holes','18 trous')],[t('الترفيه','Leisure','Loisirs'),t('أكوا بارك ومسار جري وممرات دراجات','Water park, jogging and cycle tracks','Parc aquatique, jogging et vélo')]].map(([a,b])=>`<div class="glass pad"><h3>${a}</h3><p>${b}</p></div>`).join('')}</div></section>`},

reserve(){return `${head(t('الحجز','Reservations','Réservation'),t('احجز طاولتك','Book your table','Réservez votre table'))}
<div class="grid two"><form class="form glass pad" id="res">
<label>${t('الاسم','Name','Nom')}<input name="n" required></label>
<label>${t('رقم الموبايل','Mobile number','Téléphone')}<input name="m" type="tel" required dir="ltr"></label>
<label>${t('التاريخ','Date','Date')}<input name="d" type="date" required></label>
<label>${t('الوقت (١٠ ص – ١٢ م)','Time (10 AM – midnight)','Heure (10 h – minuit)')}<input name="h" type="time" min="10:00" max="23:30" required></label>
<label>${t('عدد الأفراد','Guests','Personnes')}<input name="g" type="number" min="1" max="12" value="2" required></label>
<label>${t('الجلسة','Seating','Placement')}<select name="s"><option>${t('داخلية','Indoor','Intérieur')}</option><option>${t('خارجية','Outdoor','Terrasse')}</option></select></label>
<button class="btn primary">${t('تأكيد الحجز','Confirm booking','Confirmer')}</button></form>
<img class="photo" src="${ITEMS[11].img}" alt=""></div>`},

study(){return studyView()}
};

const count=()=>Object.values(cart).reduce((a,b)=>a+b,0);
function chrome(){
 document.documentElement.lang=LANGS[L];document.documentElement.dir=L?'ltr':'rtl';
 const nav={home:t('الرئيسية','Home','Accueil'),menu:t('المنيو','Menu','Carte'),visit:t('الموقع','Location','Accès'),reserve:t('الحجز','Reserve','Réserver'),study:t('دراسة المشروع','The Project','Le Projet')};
 $('.bar').innerHTML=`<span class="brand">Fresh <span class="gold">Bite</span></span><nav>${Object.entries(nav).map(([k,v])=>`<button data-go="${k}" ${view==k?'aria-current="page"':''}>${v}</button>`).join('')}</nav><div class="tools"><div class="langs">${['ع','EN','FR'].map((x,i)=>`<button data-lang="${i}" aria-pressed="${L==i}" lang="${LANGS[i]}">${x}</button>`).join('')}</div><button class="btn small cartbtn" data-cart>${t('طلبك','Order','Panier')} <b>${count()}</b></button></div>`;
 $('footer').innerHTML=`<div class="wrap"><div class="brand">Fresh <span class="gold">Bite</span></div><p>${t('كُل صحي.. عِيش سعيد','Eat Healthy.. Live Happy','Mangez sain.. vivez heureux')}</p><p>${t('مشروع تخرج: عبدالرحمن خالد · الموقع نموذج تعليمي والطلبات والحجوزات لا تُرسل فعلياً.','Graduation project by Abdelrahman Khaled · Concept website: orders and bookings are not actually sent.','Projet de fin d’études d’Abdelrahman Khaled · Site conceptuel : commandes et réservations ne sont pas envoyées.')}</p></div>`;
}
function render(){chrome();$('main').innerHTML=VIEWS[view]();}
function go(v){view=v;render();const m=$('main');m.style.animation='none';m.offsetWidth;m.style.animation='';scrollTo({top:0,behavior:'instant'});}

const dlg=$('dialog');
function open(html){dlg.innerHTML=`<button class="x" data-close aria-label="${t('إغلاق','Close','Fermer')}">✕</button>${html}`;if(!dlg.open)dlg.showModal();}
function dish(i,cost){const x=ITEMS[i];
 const body=cost?table([t('المكون','Ingredient','Ingrédient'),t('الكمية','Qty','Qté'),t('سعر الوحدة','Unit cost','Coût unit.'),t('الإجمالي','Total','Total')],x.ing.map(g=>[p(g[2]),`<bdi>${g[0]} ${g[1]}</bdi>`,fmt(g[3],2),fmt(g[4],2)]))+`<p class="note">${t('تكلفة الحصة','Cost per portion','Coût par portion')}: <b>${fmt(x.cpp,2)}</b> · ${t('نسبة تكلفة الطعام','Food cost','Ratio matière')}: <b>${x.fc}%</b> · ${t('سعر البيع','Price','Prix')}: <b>${egp(x.price)}</b> · ${t('الربح الإجمالي','Gross profit','Marge brute')}: <b>${fmt(x.price-x.cpp,2)}</b><br>${t('الوصفة تكفي حصتين.','Recipe yields two portions.','Recette pour deux portions.')}</p>`
 :`<p class="lead">${p(x.d)}</p><h3 style="margin-top:14px">${t('المكونات','Ingredients','Ingrédients')}</h3><p>${x.ing.map(g=>p(g[2])).join(' · ')}</p><div class="row" style="margin-top:20px"><span class="price">${egp(x.price)}</span><button class="btn primary" data-add="${i}">${t('أضف للطلب','Add to order','Ajouter')}</button></div>`;
 open(`<img class="top" src="${x.img}" alt=""><div class="pad"><h2>${p(x.n)}</h2>${body}</div>`);}
function cartView(){const ids=Object.keys(cart);const total=ids.reduce((a,i)=>a+ITEMS[i].price*cart[i],0);
 open(`<div class="pad"><h2>${t('طلبك','Your order','Votre commande')}</h2>${ids.length?ids.map(i=>`<div class="line"><img src="${ITEMS[i].img}" alt=""><span>${p(ITEMS[i].n)}<br><small class="price" style="font-size:1rem">${egp(ITEMS[i].price*cart[i])}</small></span><div class="qty"><button data-q="${i}" data-d="-1" aria-label="-">−</button><b>${cart[i]}</b><button data-q="${i}" data-d="1" aria-label="+">+</button></div></div>`).join('')+`<div class="row" style="margin:16px 0"><b>${t('الإجمالي','Total','Total')}</b><span class="price">${egp(total)}</span></div>
 <form class="form" id="order"><label>${t('طريقة الاستلام','Service','Service')}<select name="s"><option>${t('توصيل','Delivery','Livraison')}</option><option>${t('استلام من المطعم','Takeaway','À emporter')}</option></select></label><label>${t('الاسم','Name','Nom')}<input name="n" required></label><label>${t('رقم الموبايل','Mobile number','Téléphone')}<input name="m" type="tel" required dir="ltr"></label><label>${t('العنوان (شاليه / فيلا / شاطئ) أو ملاحظات','Address (apartment / villa / beach) or notes','Adresse (appartement / villa / plage) ou remarques')}<textarea name="a" rows="2"></textarea></label><button class="btn primary">${t('إتمام الطلب','Place order','Commander')}</button></form>`:`<p class="lead">${t('لسه ما أضفتش أي طبق.','Your order is empty.','Votre panier est vide.')}</p><button class="btn primary" data-go="menu" style="margin-top:16px">${t('شوف المنيو','See the menu','Voir la carte')}</button>`}</div>`);}
const done=(title,text)=>open(`<div class="pad"><h2>${title}</h2><pre>${esc(text)}</pre><p class="note">${t('هذا نموذج لمشروع تخرج: لم يتم إرسال أي شيء ولن يتم تنفيذ الطلب أو الحجز.','Graduation-project demo: nothing was sent, and no order or booking will be fulfilled.','Démonstration : rien n’a été envoyé, aucune commande ni réservation ne sera honorée.')}</p></div>`);
const save=()=>{store.set('fb-cart',cart);chrome();};

document.addEventListener('click',e=>{const b=e.target.closest('button');if(e.target===dlg)return dlg.close();if(!b)return;const d=b.dataset;
 if(d.go){dlg.close();go(d.go)}
 else if(d.lang){L=+d.lang;store.set('fb-lang',L);render()}
 else if(d.cat){cat=d.cat;render()}
 else if('vegan' in d){vegan=!vegan;render()}
 else if(d.tab){tab=d.tab;render()}
 else if(d.dish)dish(+d.dish)
 else if(d.cost)dish(+d.cost,true)
 else if(d.add){cart[d.add]=(cart[d.add]||0)+1;save();const o=b.innerHTML;if(!b.dataset.busy){b.dataset.busy=1;b.textContent='✓ '+t('تمت الإضافة','Added','Ajouté');setTimeout(()=>{b.innerHTML=o;delete b.dataset.busy},900)}}
 else if(d.q){cart[d.q]+=+d.d;if(cart[d.q]<1)delete cart[d.q];save();cartView()}
 else if('cart' in d)cartView()
 else if('close' in d)dlg.close();
});
document.addEventListener('input',e=>{if(e.target.id=='q'){query=e.target.value;const pos=e.target.selectionStart;render();const q=$('#q');q.focus();try{q.setSelectionRange(pos,pos)}catch(_){}}});
document.addEventListener('submit',e=>{e.preventDefault();const f=Object.fromEntries(new FormData(e.target));
 if(e.target.id=='order'){const lines=Object.keys(cart).map(i=>`${cart[i]} × ${p(ITEMS[i].n)} — ${egp(ITEMS[i].price*cart[i])}`);const total=Object.keys(cart).reduce((a,i)=>a+ITEMS[i].price*cart[i],0);
  const txt=`${f.s}\n${f.n} · ${f.m}\n${f.a}\n\n${lines.join('\n')}\n\n${t('الإجمالي','Total','Total')}: ${egp(total)}`;cart={};save();done(t('ملخص طلبك','Order summary','Récapitulatif'),txt)}
 else done(t('ملخص الحجز','Booking summary','Votre réservation'),`${f.n} · ${f.m}\n${f.d} · ${f.h}\n${t('عدد الأفراد','Guests','Personnes')}: ${f.g}\n${f.s}`);
});
render();
