// YouTube loads only after a click, so pages stay fast.
document.querySelectorAll('[data-yt]').forEach(b=>b.addEventListener('click',()=>{const f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+b.dataset.yt+'?autoplay=1&rel=0';f.title=b.getAttribute('aria-label').replace('Play ','');f.allow='autoplay; encrypted-media; picture-in-picture';f.allowFullscreen=true;b.replaceWith(f);f.focus()}));
// Certificate filter. The address keeps the choice, so certificates/#cms can be shared.
const certs=document.getElementById('certs');
if(certs){const bs=[...document.querySelectorAll('[data-f]')],items=[...certs.children];
 const show=f=>{let n=0;items.forEach(i=>{const on=!f||i.dataset.fields.split(' ').includes(f);i.hidden=!on;n+=on});bs.forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===f));document.getElementById('shown').textContent=n+(n===1?' certificate':' certificates')};
 const read=()=>{const f=location.hash.slice(1);show(bs.some(b=>b.dataset.f===f)?f:'')};
 bs.forEach(b=>b.addEventListener('click',()=>{history.replaceState(null,'',b.dataset.f?'#'+b.dataset.f:location.pathname);show(b.dataset.f)}));addEventListener('hashchange',read);read()}
