const $=i=>document.getElementById(i),scene=$('scene'),words=$('words'),rows=$('rows'),ws=[...words.children],rs=[...rows.children];
// Where each cover starts and how fast it flies past.
const SPOTS=[[63,18,.95,1.5],[6,22,1.15,1.2],[74,17,1.6,1.9],[30,20,1.75,1.4],[62,23,2.05,1.35],[5,17,2.2,1.75],[42,17,2.7,1.9]];
const F=covers().slice(0,7).map((src,i)=>{const [x,w,y,s]=SPOTS[i],d=document.createElement('div');d.className='fly';d.innerHTML='<img alt="">';d.firstChild.src=src;$('fly').append(d);return{d,x,w,y,s,i}});
const box=e=>e.getBoundingClientRect();
function frame(t){if(!still)requestAnimationFrame(frame);const H=innerHeight,mob=innerWidth<=760,T=still?6000:t;
 const p=progress(scene),mo=box($('motion')),sp=box($('mspace')),so=box($('solid')),vi=box($('video')),ct=box($('contact'));
 const m=clamp((H-mo.top)/H),mp=clamp((H-sp.top)/(sp.height+H)),v=clamp((H*.9-vi.top)/H);
 F.forEach(({d,x,w,y,s,i})=>{d.style.cssText=`--w:${mob?w*1.9:w}%;--x:${mob?Math.min(x,52):x}%;transform:translateY(${(y-p*2.9*s)*H}px) rotate(${(i%2?-1:1)*(3-p*5)}deg)`});
 words.style.visibility=m<1?'visible':'hidden';words.style.opacity=1-m;ws.forEach((l,i)=>l.style.transform=`translateX(${(i%2?1:-1)*(p*8+m*40)}vw)`);
 const on=m>.15&&sp.bottom>-H*.1;rows.style.visibility=on?'visible':'hidden';rows.style.opacity=Math.min(span(m,.3,1),span(sp.bottom/H,0,.7));rs.forEach((l,i)=>l.style.transform=`translateX(${i%2?-70+mp*60:-mp*70}vw) skewX(${i%2?8:-8}deg)`);
 // Skip the heavy graphics while opaque sections cover the screen.
 const covered=(so.top<=0&&so.bottom>=H)||ct.top<=0||(sp.bottom<-H*.25&&v<=0);$('gl').style.visibility=covered?'hidden':'visible';
 // The object steps back whenever project work is on screen.
 const clip=box($('video').querySelector('.clip'));$('gl').style.opacity=v>0?.12+.88*span(clip.top/H,.45,.95):Math.max(1-.8*span(p,.06,.2),m)*(.1+.9*span(sp.bottom/H,.35,1));
 if(!covered){const k=v>0?2+ease(v):ease(m)+ease(span(mp,.5,.8));chrome3d(k,T,v>0?(mob?0:.42):Math.sin(p*3)*.12,v>0?(mob?.25:.3):.05,(mob?.92:.98)*(1+m*.12)*(sp.bottom<0&&v<=0?.75:1))}
 if(window.live)live(T)}
requestAnimationFrame(frame);if(still)addEventListener('scroll',()=>frame(0),{passive:true});
document.querySelectorAll('.shot').forEach(s=>{const im=[...s.children];im[0].classList.add('on');s.parentNode.addEventListener('pointermove',e=>{if(still||e.pointerType=='touch')return;s.style.transform=`perspective(1100px) rotateY(${(e.clientX/innerWidth-.5)*14}deg) rotateX(${(.5-e.clientY/innerHeight)*10}deg)`});if(im.length<2)return;const dots=document.createElement('div');dots.className='dots';let k=0,hold=still;const bs=im.map((_,i)=>{const b=document.createElement('button');b.setAttribute('aria-label','Show design '+(i+1)+' of '+im.length);b.onclick=()=>{hold=true;set(i)};dots.append(b);return b});s.nextElementSibling.lastElementChild.append(dots);function set(i){k=i;im.forEach((m,j)=>{m.classList.toggle('on',j==i);bs[j].setAttribute('aria-pressed',j==i)})}set(0);setInterval(()=>{if(!hold)set((k+1)%im.length)},2600)});
