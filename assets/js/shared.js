const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=(t,a=0,b=1)=>Math.max(a,Math.min(b,t)),lerp=(a,b,t)=>a+(b-a)*t,ease=t=>t*t*(3-2*t);
const span=(p,a,b)=>clamp((p-a)/(b-a));
const progress=el=>{const r=el.getBoundingClientRect();return clamp(-r.top/Math.max(1,r.height-innerHeight))};
const enter=(el,o=.85)=>{const r=el.getBoundingClientRect();return clamp((innerHeight*o-r.top)/(innerHeight*o))};
function onScroll(fn){let q=0;const run=()=>{q=0;fn()};const ask=()=>{if(!q)q=requestAnimationFrame(run)};addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);fn()}
function program(gl,vs,fs){const p=gl.createProgram();[[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]].forEach(([t,s])=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));gl.attachShader(p,o)});gl.linkProgram(p);const c={};return{p,u:n=>n in c?c[n]:c[n]=gl.getUniformLocation(p,n)}}

const covers=()=>JSON.parse(document.getElementById('covers')?.textContent||'[]');
