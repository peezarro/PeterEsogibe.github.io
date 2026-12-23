const spine=document.getElementById('spine'),cv=document.getElementById('c'),x=cv.getContext('2d');
if(spine)onScroll(()=>{const s=spine.getBoundingClientRect();spine.style.setProperty('--p',still?1:clamp((innerHeight*.65-s.top)/s.height))});
// A quiet field of dots that gathers into a pharmacy cross and leans away from the pointer.
let mx=-999,my=-999;addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top});
const D=[];for(let i=0;i<30;i++)for(let j=0;j<30;j++){const u=i/29*2-1,v=j/29*2-1;if(Math.abs(u)<.34||Math.abs(v)<.34)D.push({u,v,a:Math.random(),b:Math.random(),d:Math.random()*.5,ox:0,oy:0})}
let t0;function draw(t){if(!still)requestAnimationFrame(draw);t0??=t;const R=devicePixelRatio>1?1.5:1,W=cv.clientWidth,H=cv.clientHeight;if(scrollY>H)return;if(cv.width!=Math.round(W*R)){cv.width=Math.round(W*R);cv.height=Math.round(H*R)}x.setTransform(R,0,0,R,0,0);x.clearRect(0,0,W,H);
 const s=(t-t0)/1000,mob=W<760,S=mob?W*.32:Math.min(H*.27,W*.2),cx=mob?W*.5:W*.77,cy=mob?H*.36:H*.35,out=span(scrollY,0,H*.8),w=Math.sin(s*.45)*.75;
 for(const d of D){const k=(still?1:ease(clamp(s/1.9-d.d)))*(1-ease(out)),c=Math.cos(w),X3=d.u*c,Z=d.u*Math.sin(w)+Math.sin(d.v*3+s)*.05,per=1/(1+Z*.28);let X=lerp(d.a*W,cx+X3*S*per,k),Y=lerp(d.b*H,cy+d.v*S*per,k);const dx=X-mx,dy=Y-my,l=Math.hypot(dx,dy)||1,f=Math.max(0,90-l)*.45;d.ox+=(dx/l*f-d.ox)*.12;d.oy+=(dy/l*f-d.oy)*.12;x.fillStyle=`rgba(11,127,88,${lerp(.16,clamp(.95-Z*.45,.3,1),k)})`;x.beginPath();x.arc(X+d.ox,Y+d.oy,S/62*per*lerp(.8,1.15,k),0,7);x.fill()}}
requestAnimationFrame(draw);
