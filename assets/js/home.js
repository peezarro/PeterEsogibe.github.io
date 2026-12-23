const stage=document.getElementById('stage'),scene=document.getElementById('scene'),h1=document.querySelector('h1'),sub=document.querySelector('.sub'),doors=[...document.querySelectorAll('.door')];
// Up to four covers per world, dealt out evenly around the ring.
const groups=covers(),deck=[];for(let k=0;k<4;k++)groups.forEach((g,i)=>g[k]&&deck.push([g[k],i,k]));
const cards=deck.map(([src,g,k],i)=>{const c=document.createElement('div');c.className='card';c.innerHTML='<img alt=""><u></u>';c.firstChild.src=src;stage.append(c);return{c,u:c.lastChild,g,k,a:i/deck.length*Math.PI*2}});
let W,H,mob,w,spin=0,last=0;
function size(){W=innerWidth;H=stage.clientHeight;mob=W<=760;w=mob?W*.27:Math.min(W*.135,H*.25);stage.style.setProperty('--w',w+'px');
 doors.forEach((d,i)=>Object.assign(d.style,mob?{left:0,right:0,width:'auto',top:i*100/3+'%',height:'33.4%'}:{left:i*100/3+'%',width:'33.4%',top:0,height:'100%'}))}
function frame(t){const dt=Math.min(50,t-last);last=t;let p=progress(scene);if(still)p=p<.4?0:1;else spin+=dt*.00016;
 const gather=ease(span(p,.3,.68)),open=ease(span(p,.42,.74));
 const RX=mob?W*.57:W*.475,RY=mob?H*.27:H*.3,out=1+span(p,0,.3)*.25;
 cards.forEach(({c,u,g,k,a})=>{const th=a+spin+p*4,z=Math.sin(th),tilt=mob?0:-.05;
  let x=Math.cos(th)*RX*out,y=z*RY+x*tilt,s=(.62+.5*(z+1)/2),r=-Math.cos(th)*14;
  const f=k-1.5,bx=mob?W*.27+f*w*.1:W*(g-1)/3+f*w*.2,by=mob?H*((g-1)/3-.055)+f*w*.09:-H*.17+Math.abs(f)*w*.07;
  c.style.transform=`translate(${lerp(x,bx,gather)}px,${lerp(y,by,gather)}px) rotate(${lerp(r*.4,f*9,gather)}deg) scale(${lerp(s,mob?.95:1.4,gather)})`;
  c.style.zIndex=gather>.25?200+k:z>0?150+Math.round(z*40):50+Math.round(z*40);u.style.opacity=lerp(z<0?-z*.6:0,0,gather)});
 h1.style.opacity=1-span(p,.34,.5);h1.style.transform=`translateY(-54%) scale(${1+span(p,.1,.5)*.12})`;sub.style.opacity=1-span(p,.05,.2);
 doors.forEach((d,i)=>{const o=ease(clamp(open*1.5-i*.25));d.style.clipPath=mob?`inset(0 ${(1-o)*100}% 0 0)`:`inset(${(1-o)*100}% 0 0 0)`;d.style.visibility=o>0?'visible':'hidden'});
 document.querySelector('.top').classList.toggle('over',p>.66&&scene.getBoundingClientRect().bottom>60);if(!still)requestAnimationFrame(frame)}
if(still){addEventListener('scroll',()=>frame(0),{passive:true});addEventListener('resize',()=>frame(0))}
addEventListener('resize',size);size();requestAnimationFrame(frame);
