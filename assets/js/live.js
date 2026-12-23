// Three small live motion pieces, drawn only while they are on screen.
(()=>{
const C=[...document.querySelectorAll('[data-live]')].map(c=>({c,x:c.getContext('2d'),k:c.dataset.live,on:false}));
const io=new IntersectionObserver(es=>es.forEach(e=>C.find(o=>o.c==e.target).on=e.isIntersecting));C.forEach(o=>io.observe(o.c));
const cols=['#F2F2F2','#9A9A9A','#5C5C5C'];
const draw={
flow(o,x,W,H,t,fresh){if(fresh||!o.p){o.p=[...Array(W<600?380:950)].map((_,i)=>({x:Math.random()*W,y:Math.random()*H,c:i%14?cols[i%3]:'#D8F34E',l:Math.random()*220}));x.fillStyle='#0b0b0b';x.fillRect(0,0,W,H)}
 x.fillStyle='rgba(11,11,11,.055)';x.fillRect(0,0,W,H);x.lineWidth=1.5;for(const p of o.p){const a=Math.sin(p.x*.0042+t*.25)*2.1+Math.cos(p.y*.0065-t*.2)*2.1+Math.sin((p.x+p.y)*.002)*1.5,X=p.x,Y=p.y;p.x+=Math.cos(a)*2.3;p.y+=Math.sin(a)*2.3;x.strokeStyle=p.c;x.beginPath();x.moveTo(X,Y);x.lineTo(p.x,p.y);x.stroke();if(p.x<0||p.x>W||p.y<0||p.y>H||p.l--<0){p.x=Math.random()*W;p.y=Math.random()*H;p.l=220}}},
type(o,x,W,H,t){x.fillStyle='#D8F34E';x.fillRect(0,0,W,H);x.fillStyle='#0B0C08';x.textAlign='center';x.textBaseline='middle';const f=H*.86;x.font=`900 ${f}px "Darker Grotesque"`;const n=26,w=['PLAY','CUT','LOOP'],i=Math.floor(t/2.4)%3,u=(t/2.4)%1,e=ease(span(u,.72,1)),s=H/n;for(let j=0;j<n;j++){const d=Math.sin(j*.38+t*3.2)*W*.035*(1-e)+(j%2?1:-1)*e*W;x.save();x.beginPath();x.rect(0,j*s,W,s+.6);x.clip();x.fillText(w[i],W/2+d,H*.44);x.fillText(w[(i+1)%3],W/2+d-(j%2?1:-1)*W,H*.44);x.restore()}},
wave(o,x,W,H,t){x.fillStyle='#0b0b0b';x.fillRect(0,0,W,H);for(let r=0;r<30;r++){const z=r/29,s=.35+z*1.1;x.beginPath();for(let c=0;c<=70;c++){const u=c/70-.5,h=Math.sin(u*9+t*1.5+z*4)*Math.cos(z*7-t)*Math.exp(-u*u*9),X=W/2+u*W*1.5*s,Y=H*(.2+z*.75)-h*H*.24*s;c?x.lineTo(X,Y):x.moveTo(X,Y)}x.strokeStyle=r==21?'#D8F34E':cols[2-(r/10|0)];x.globalAlpha=.25+z*.75;x.lineWidth=1+z*1.4;x.fillStyle='#0b0b0b';x.stroke();x.globalAlpha=1}}};
window.live=t=>C.forEach(o=>{if(!o.on)return;const D=Math.min(1.5,devicePixelRatio||1),W=o.c.clientWidth,H=o.c.clientHeight,f=o.c.width!=Math.round(W*D);if(f){o.c.width=Math.round(W*D);o.c.height=Math.round(H*D)}o.x.setTransform(D,0,0,D,0,0);draw[o.k](o,o.x,W,H,t/1000,f)});
// Pages without their own animation loop run the pieces here.
if(!document.getElementById('gl')&&C.length){const f=t=>{live(still?6000:t);if(!still)requestAnimationFrame(f)};requestAnimationFrame(f);if(still)setTimeout(f,400)}
})();
