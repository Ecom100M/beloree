(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],P=window.PRODUITS,R=document.body.dataset.r||'',by=Object.fromEntries(P.map(p=>[p.id,p]));
const eur=n=>n.toLocaleString('fr-FR',{style:'currency',currency:'EUR',minimumFractionDigits:n%1?2:0}),esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const mem=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch{return d}},put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
let pan=mem('panier',{}),fav=mem('favoris',[]),cmp=[];const url=p=>R+'produits/'+p.id+'.html',nom=p=>(p.m?p.m+' ':'')+p.n;
const vis=p=>`<span class="vis ${p.u}">${p.img?`<img src="${R+p.img.replace('/produits/','/petit/')}" alt="">`:`<span class="vide">${ICONES[p.c]}</span>`}</span>`;
const pu=p=>p.pu||p.p,um=p=>p.b?' / m²':'',dec=n=>n.toLocaleString('fr-FR',{maximumFractionDigits:2}),bt=(p,n)=>n+(n>1?' boîtes':' boîte')+', soit '+dec(n*p.b)+' m²';
const eu2=c=>(c/100).toLocaleString('fr-FR',{style:'currency',currency:'EUR'}),cts=(i,n=pan[i])=>Math.round(pu(by[i])*100)*n,svg=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const POUB=svg('<path d="M10 11v6M14 11v6M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>');
const valid=()=>Object.keys(pan).filter(i=>by[i]&&by[i].p);
function maj(){const n=valid().reduce((s,i)=>s+pan[i],0);$$('[data-nbp]').forEach(e=>e.textContent=n||'');$$('[data-nbf]').forEach(e=>e.textContent=fav.filter(i=>by[i]).length||'');$$('[data-fav]').forEach(b=>b.setAttribute('aria-pressed',fav.includes(b.dataset.fav)));
 const l=valid(),H=(s,v)=>$$(s).forEach(e=>e.innerHTML=v),foc=document.activeElement?.dataset?.q;
 $$('[data-siplein]').forEach(e=>e.hidden=!l.length);$$('[data-sivide]').forEach(e=>e.hidden=!!l.length);
 H('[data-cpt]',`(${n} article${n>1?'s':''})`);H('[data-total]',eu2(l.reduce((s,i)=>s+cts(i),0)));
 const Q=i=>`<div class="p-qte"><button type="button" data-q="${i},-1" aria-label="Diminuer la quantité">−</button><output>${pan[i]}</output><button type="button" data-q="${i},1" aria-label="Augmenter la quantité">+</button></div>`;
 H('[data-panier]',l.map(i=>{const p=by[i];return `<div class="p-l"><a href="${url(p)}" tabindex="-1" aria-hidden="true">${vis(p)}</a><div><div class="p-h"><a href="${url(p)}">${esc(nom(p))}</a><b>${eu2(cts(i))}</b></div><p>${eu2(cts(i,1))} / ${p.b?'boîte':'unité'}${p.b?'<br>'+bt(p,pan[i]):''}</p><div class="p-b">${Q(i)}<button class="p-sup" data-sup="${i}" aria-label="Supprimer ${esc(nom(p))}">${POUB}<span>Supprimer</span></button></div></div></div>`}).join(''));
 H('[data-lignes]',l.map(i=>{const p=by[i];return `<div class="c-l"><div class="c-v">${vis(p)}<span>${pan[i]}</span></div><div><p title="${esc(nom(p))}">${esc(nom(p))}</p><div>${Q(i)}<button type="button" class="c-sup" data-sup="${i}">Supprimer</button></div></div><b>${eu2(cts(i))}</b></div>`}).join(''));
 if(foc)$(`[data-q="${foc}"]`)?.focus();
 const f=$('[data-favoris]');if(f){const L=fav.filter(i=>by[i]);f.innerHTML=L.length?L.map(i=>`<div class="lg">${vis(by[i])}<div><a href="${url(by[i])}"><b>${esc(nom(by[i]))}</b></a><small>${esc(by[i].a)}</small></div><button class="fav" data-fav="${i}" aria-label="Retirer des favoris" aria-pressed="true">${COEUR}</button></div>`).join(''):`<div class="vide-msg"><p>Aucun favori pour l'instant. Touchez le cœur d'un produit pour le retrouver ici.</p><a class="btn" href="${R}catalogue.html">Voir le catalogue</a></div>`}}
const pas=n=>{const b=$$('.mini button');if(b.length<2)return;const k=b.findIndex(x=>x.hasAttribute('aria-current')),v=b[(k+n+b.length)%b.length];v.click();$('#zoom>img').src=$('#grande').src};
const sf=$('#surf'),boites=()=>{if(!sf)return;const n=+$('#qte').textContent,b=+sf.dataset.b;$('#calcr').innerHTML=`<b>${bt({b},n)} : ${eur(Math.round(n*sf.dataset.pu*100)/100)}</b>`};
if(sf)sf.addEventListener('input',()=>{const s=parseFloat(sf.value);if(!(s>0))return;$('#qte').textContent=Math.max(1,Math.ceil(Math.min(s,2000)*1.1/sf.dataset.b-1e-9));boites();$('#calcr').insertAdjacentHTML('beforeend','<br>10 % de marge comprise pour les coupes.')});
let minut;const cache=()=>{clearTimeout(minut);$('#ajoute').classList.remove('vu')};
const ajoute=p=>{const a=$('#ajoute');a.innerHTML=`<div class="a-h"><span class="a-ok">${svg('<path d="M20 6 9 17l-5-5"/>')}</span><div><b>Produit ajouté au panier</b><div class="a-p">${vis(p)}<div><p>${esc(nom(p))}</p><b>${eu2(cts(p.id,1))}${p.b?' / boîte':''}</b></div></div></div><button data-cache aria-label="Fermer">×</button></div><div class="a-b"><a href="${R}panier.html">Voir le panier</a><button data-cache>Continuer mes achats</button></div>`;a.classList.add('vu');clearTimeout(minut);minut=setTimeout(cache,5000)};
const ouvre=s=>{const d=$(s);if(d&&!d.open)d.showModal()};
document.addEventListener('click',e=>{const t=e.target.closest('button,a,dialog');if(!t)return;const d=t.dataset;
 if(t.tagName=='DIALOG'){if(e.target==t)t.close();return}
 if(d.ouvre){e.preventDefault();ouvre(d.ouvre)}if('ferme' in d)t.closest('dialog').close();
 if(d.ajout){const q=+($('#qte')?.textContent)||1;pan[d.ajout]=(pan[d.ajout]||0)+(t.closest('.achete')?q:1);put('panier',pan);maj();ajoute(by[d.ajout])}
 if(d.sup){delete pan[d.sup];put('panier',pan);maj()}if('vider' in d){pan={};put('panier',pan);maj()}if('cache' in d)cache();
 if(d.q){const[i,n]=d.q.split(',');pan[i]=(pan[i]||0)+ +n;if(pan[i]<1)delete pan[i];put('panier',pan);maj()}
 if(d.n){const o=$('#qte');o.textContent=Math.max(1,+o.textContent+ +d.n);boites()}
 if(d.fav){fav=fav.includes(d.fav)?fav.filter(x=>x!=d.fav):[...fav,d.fav];put('favoris',fav);maj()}
 if(d.onglet){$$('[data-onglet]').forEach(b=>b.setAttribute('aria-selected',b==t));$$('[data-pan]').forEach(x=>x.hidden=x.dataset.pan!=d.onglet)}
 if(d.rac){const on=t.getAttribute('aria-pressed')!='true';$$('.filtres input').forEach(i=>{if(i.name==d.rac)i.checked=on&&i.value==d.val});filtre()}
 if('zoom' in d){$('#zoom>img').src=$('#grande').src;ouvre('#zoom')}
 if(d.pas)pas(+d.pas);
 if(d.im){$('#grande').src=d.im;if($('#leg')&&d.leg)$('#leg').textContent=$('#grande').alt=d.leg;$$('.mini button').forEach(b=>b.toggleAttribute('aria-current',b==t))}
 if('mega' in d){const o=t.getAttribute('aria-expanded')=='true';$$('[data-mega]').forEach(b=>b.setAttribute('aria-expanded',false));t.setAttribute('aria-expanded',!o)}
 if('filtres' in d)$('.filtres').classList.toggle('ouv');
 if('raz' in d){$$('.filtres input').forEach(i=>i.checked=false);filtre()}
 if('comparer' in d){const L=cmp.map(i=>by[i]),K=[...new Set(L.flatMap(p=>Object.keys(p.s)))];$('#tabcmp').innerHTML='<table><tr><th></th>'+L.map(p=>`<td><a class="lien" href="${url(p)}">${esc(nom(p))}</a></td>`).join('')+'</tr><tr><th>Prix</th>'+L.map(p=>`<td>${p.p?eur(p.p)+um(p):'Sur demande'}</td>`).join('')+'</tr>'+K.map(k=>`<tr><th>${esc(k)}</th>${L.map(p=>`<td>${esc(p.s[k]||'–')}</td>`).join('')}</tr>`).join('')+'</table>';ouvre('#compare')}});
document.addEventListener('keydown',e=>{if($('#zoom')?.open){if(e.key=='ArrowRight')pas(1);if(e.key=='ArrowLeft')pas(-1)}if(e.key=='Escape')$$('[data-mega]').forEach(b=>b.setAttribute('aria-expanded',false))});
document.addEventListener('change',e=>{const t=e.target;if(t.dataset.cmp){cmp=t.checked?[...cmp,t.dataset.cmp]:cmp.filter(x=>x!=t.dataset.cmp);if(cmp.length>3){t.checked=false;cmp.pop()}const b=$('.cbar');b.hidden=!cmp.length;$('span',b).textContent=cmp.length+(cmp.length>1?' modèles choisis':' modèle choisi, ajoutez-en un');$('button',b).disabled=cmp.length<2}if(t.closest('.filtres')||t.id=='tri')filtre()});
function filtre(){const g=$('#liste');if(!g)return;const F={};$$('.filtres input:checked').forEach(i=>(F[i.name]=F[i.name]||[]).push(i.value));const c=$$('.carte',g);let n=0;c.forEach(k=>{const p=by[k.dataset.id],ok=Object.entries(F).every(([a,v])=>v.includes(a=='Catégorie'?p.r:a=='Marque'?p.m:p.f[a]));k.hidden=!ok;k.style.display=ok?'':'none';n+=ok});const t=$('#tri').value;c.sort((a,b)=>{const x=by[a.dataset.id],y=by[b.dataset.id];return t=='pc'?(x.p||1e9)-(y.p||1e9):t=='pd'?(y.p||0)-(x.p||0):t=='az'?nom(x).localeCompare(nom(y),'fr'):x.i-y.i}).forEach(k=>g.append(k));$('#nb').textContent=n+(n>1?' produits':' produit');$('#rien').hidden=n>0;$$('[data-rac]').forEach(b=>b.setAttribute('aria-pressed',(F[b.dataset.rac]||[]).includes(b.dataset.val)))}
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');P.forEach(p=>p.k=norm([p.m,p.n,p.r,p.a,...Object.values(p.s)].join(' ')));
const ch=$('#q');if(ch){const f=()=>{const w=norm(ch.value).split(/\s+/).filter(Boolean),o=$('#res');if(!w.length){o.innerHTML='<p style="padding:14px 0;color:var(--gris)">Cherchez une marque, un modèle ou une catégorie : Kärcher K5, Dolphin E30, pergola 4 × 3…</p>';return}const L=P.filter(p=>w.every(x=>p.k.includes(x)));o.innerHTML=(L.length?L.slice(0,12).map(p=>`<a class="lg" href="${url(p)}">${vis(p)}<div><b>${esc(nom(p))}</b><small>${esc(p.r)}</small></div><b>${p.p?eur(p.p)+um(p):''}</b></a>`).join(''):'<p style="padding:14px 0">Aucun produit trouvé. Essayez un mot plus court.</p>')};ch.addEventListener('input',f);f();ch.form.addEventListener('submit',e=>{e.preventDefault();const a=$('#res a');if(a)location=a.href})}
const u=new URLSearchParams(location.search);if($('#liste')){const m=u.get('marque');if(m)$$('.filtres input[name=Marque]').forEach(i=>i.checked=i.value==m);u.forEach((v,k)=>$$('.filtres input').forEach(i=>{if(i.name==k&&i.value==v)i.checked=true}));filtre()}maj();
const co=$('.colle'),ac=$('.achete');if(co&&ac){co.hidden=false;const f=()=>co.classList.toggle('vu',ac.getBoundingClientRect().bottom<0);addEventListener('scroll',f,{passive:true});f()}
if(!$('.mini'))$$('.fl').forEach(b=>b.hidden=true);
const ct=$('#contact');if(ct)ct.addEventListener('submit',e=>{e.preventDefault();const f=new FormData(ct);location.href='mailto:'+ct.dataset.mail+'?subject='+encodeURIComponent(f.get('sujet'))+'&body='+encodeURIComponent(f.get('message')+'\n\n'+f.get('nom'))});if(ct&&u.get('sujet'))ct.sujet.value=u.get('sujet');
/* commande : le module de paiement se branche en definissant window.payer(commande) */
const cd=$('#commande');if(cd){const REG={email:[/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,'Indiquez un email valide.'],prenom:[/\S/,'Indiquez votre prénom.'],nom:[/\S/,'Indiquez votre nom.'],telephone:[/^(?:\+33|0033|0)[1-9]\d{8}$/,'Indiquez un téléphone à 10 chiffres.'],adresse:[/\S.*\S/,'Indiquez votre adresse.'],cp:[/^(?!9[78])\d{5}$/,'Indiquez un code postal de France métropolitaine ou de Corse.'],ville:[/\S/,'Indiquez votre ville.']},K=Object.keys(REG),ch=n=>cd.elements[n];
const val=n=>{const v=ch(n).value.trim();return n=='telephone'?v.replace(/[\s.\-()]/g,''):v},ver=n=>{const ok=REG[n][0].test(val(n));$('#e-'+n).textContent=ok?'':REG[n][1];ch(n).setAttribute('aria-invalid',!ok);return ok},info=m=>$$('[data-info]').forEach(e=>{e.textContent=m;e.hidden=!m});
K.forEach(n=>{ch(n).addEventListener('blur',()=>{if(ch(n).value)ver(n)});ch(n).addEventListener('input',()=>{if(ch(n).getAttribute('aria-invalid')=='true')ver(n)})});
cd.addEventListener('submit',e=>{e.preventDefault();info('');const faux=K.filter(n=>!ver(n));if(faux.length){ch(faux[0]).focus();return}
 const l=valid();if(!l.length)return;
 const c={client:Object.fromEntries([...K,'pays'].map(n=>[n,val(n)])),articles:l.map(i=>({id:i,nom:nom(by[i]),quantite:pan[i],prix_centimes:cts(i,1)})),livraison_centimes:0,total_centimes:l.reduce((s,i)=>s+cts(i),0)};
 if(typeof window.payer=='function')window.payer(c);else info("Le paiement en ligne n'est pas encore ouvert. Rien n'a été débité et aucune commande n'a été enregistrée.")});
$('#code').addEventListener('submit',e=>{e.preventDefault();$('#code .err').textContent=e.target.elements.code.value.trim()?"Ce code promo n'est pas valide.":''})}
})();
