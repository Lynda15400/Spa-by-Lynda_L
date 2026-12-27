const cart={},price={};
const f=x=>x.toLocaleString('fr-FR')+' DA';
for(const k in D){const r=document.querySelector('#'+k+' .row');
 const card=x=>`<article><img src="${x.i}" alt="${x.n}"><h3>${x.n}</h3><p>${x.d}</p><strong>${f(x.p)}</strong><button data-n="${x.n}">Ajouter au panier</button></article>`;
 D[k].forEach(x=>price[x.n]=x.p);
 r.innerHTML=D[k].map(card).join('').repeat(2);
 let stop=0,pos=0;
 ['pointerenter','pointerdown','focusin'].forEach(e=>r.addEventListener(e,()=>stop=1));
 ['pointerleave','pointerup','pointercancel','focusout'].forEach(e=>r.addEventListener(e,()=>setTimeout(()=>{stop=0;pos=r.scrollLeft},1200)));
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches)(function go(){if(!stop){const h=(r.children[D[k].length].offsetLeft-r.children[0].offsetLeft);pos=(pos+.6)%h;r.scrollLeft=pos}requestAnimationFrame(go)})();
}
function draw(){let t=0,n=0;l.innerHTML=Object.entries(cart).map(([k,q])=>{t+=q*price[k];n+=q;return `<li>${q} × ${k}<button data-r="${k}">Retirer</button></li>`}).join('')||'<li>Ajoutez un produit pour commander.</li>';document.getElementById('t').textContent='Total : '+f(t);document.getElementById('n').textContent=n}
document.onclick=e=>{const a=e.target.dataset;if(a.n){cart[a.n]=(cart[a.n]||0)+1;draw()}if(a.r){if(!--cart[a.r])delete cart[a.r];draw()}};
document.getElementById('open').onclick=()=>{msg.textContent='';d.showModal()};
ok.onclick=()=>msg.textContent=!Object.keys(cart).length?'Votre panier est vide.':!(nom.value&&tel.value&&adr.value)?'Remplissez le nom, le téléphone et l’adresse.':'Démonstration : la commande est complète, mais elle n’est pas encore envoyée.';
draw();
