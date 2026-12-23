const scene=document.getElementById('scene'),says=[...document.querySelectorAll('.say')];
const orbs=covers().map((src,i,all)=>{const d=document.createElement('div');d.className='orb';d.innerHTML='<img alt="">';d.firstChild.src=src;document.getElementById('orbs').append(d);return{d,a:i/all.length*6.283}});
// Scroll holds on each shape, then moves to the next.
const step=p=>span(p,.09,.27)+span(p,.38,.55)+span(p,.66,.83);
function frame(t){if(!still)requestAnimationFrame(frame);if(scene.getBoundingClientRect().bottom<0)return;const p=progress(scene),s=still?Math.round(step(p)):step(p),W=innerWidth,H=innerHeight,mob=W<760,T=still?9000:t;core(s,T);
 const o=1-span(p,.03,.13),rot=T*.0003;orbs.forEach(({d,a})=>{const th=a+rot+p*6,z=Math.sin(th),ex=1+p*4;d.style.opacity=o*(z<0?.5:1);d.style.visibility=o?'visible':'hidden';d.style.zIndex=z<0?0:1;d.style.transform=`translate(-50%,-50%) translate(${Math.cos(th)*W*(mob?.42:.37)*ex}px,${(z*.2+(mob?-.05:.05))*H*ex}px) perspective(700px) rotateY(${Math.cos(th)*-34}deg) scale(${.6+.4*(z+1)/2})`});
 [1-span(p,.05,.12),Math.min(span(p,.22,.28),1-span(p,.38,.43)),Math.min(span(p,.5,.56),1-span(p,.66,.71)),span(p,.78,.84)].forEach((v,i)=>{says[i].style.opacity=v;says[i].style.zIndex=v>.5?3:2;says[i].style.transform=`translateY(${(1-v)*40}px)`})}
requestAnimationFrame(frame);if(still)addEventListener('scroll',()=>frame(0),{passive:true});
const bars=document.getElementById('bars');if(bars)new IntersectionObserver(e=>e.forEach(v=>v.isIntersecting&&v.target.style.setProperty('--g',1)),{threshold:.3}).observe(bars);
