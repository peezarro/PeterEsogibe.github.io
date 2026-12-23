// Particle engine: one cloud of points that becomes a planet, a bar chart, DNA and a neural network.
(()=>{
const cv=document.getElementById('c'),gl=cv.getContext('webgl',{antialias:false,alpha:false,powerPreference:'high-performance'});
if(!gl){cv.style.background='radial-gradient(circle,#1a3f9e,#030409 60%)';window.core=()=>{};return}
const small=innerWidth<760,N=small?16000:42000,A=new Float32Array(N*16),R=Math.random,TAU=6.28318;
const L=[5,8,9,8,4],node=(l,k)=>[(l-2)*.62,(k-(L[l]-1)/2)*.235,Math.sin(k*2.1+l*1.7)*.42];
for(let i=0;i<N;i++){const o=i*16,s=R();let p;
 if(i%20<9){const y=1-2*R(),r=Math.sqrt(1-y*y),t=Math.round(R()*46)/46*TAU,u=R()<.5;const la=Math.round((y+1)*17)/17-1,yy=u?y:la,rr=Math.sqrt(Math.max(0,1-yy*yy)),tt=u?t:R()*TAU;p=[Math.cos(tt)*rr,yy,Math.sin(tt)*rr]}
 else{const u=R(),r=1.32+Math.pow(u,1.7)*1.25+(R()-.5)*.02,t=R()*TAU;p=[Math.cos(t)*r,(R()-.5)*.03*r,Math.sin(t)*r]}
 A.set(p,o);A[o+3]=i%20<9?0:1;
 const c=i%11,w=(i/11|0)%3,h=.18+1.25*Math.pow(Math.abs(Math.sin(c*.55+w*.8)*.55+c/18),1.2),f=R()*5|0,a=R()-.5,b=R(),bw=.075;let q=[a*2*bw,b,bw];if(f==1)q=[a*2*bw,b,-bw];if(f==2)q=[bw,b,a*2*bw];if(f==3)q=[-bw,b,a*2*bw];if(f==4)q=[a*2*bw,1,(R()-.5)*2*bw];
 A.set([(c-5)*.25+q[0],-.72+q[1]*h,(w-1)*.46+q[2],q[1]*h],o+4);
 const v=R(),yy=(v-.5)*3.6,tw=yy*2.7,k=i%10;let d;if(k<7){const e=k%2?Math.PI:0,j=R()*TAU,rr=.055*Math.sqrt(R());d=[Math.cos(tw+e)*.52+Math.cos(j)*rr,yy+Math.sin(j)*rr,Math.sin(tw+e)*.52+(R()-.5)*.08]}else{const ys=Math.round(v*34)/34*3.6-1.8,z=R()*2-1;d=[Math.cos(ys*2.7)*.5*z,ys+(R()-.5)*.018,Math.sin(ys*2.7)*.5*z]}
 A.set([...d,k<7?0:1],o+8);
 let n,e=-1;if(i%5<2){const l=R()*5|0,m=node(l,R()*L[l]|0),y=1-2*R(),r=Math.sqrt(1-y*y),t=R()*TAU;n=[m[0]+Math.cos(t)*r*.05,m[1]+y*.05,m[2]+Math.sin(t)*r*.05]}else{const l=R()*4|0,m=node(l,R()*L[l]|0),g=node(l+1,R()*L[l+1]|0);e=R();n=m.map((x,j)=>x+(g[j]-x)*e);e+=l}
 A.set([...n,e],o+12)}
const pts=program(gl,`attribute vec4 a0,a1,a2,a3;uniform float p,t,asp,sc,px,ox,oy;uniform vec2 m;varying vec3 c;varying float al;
float h(float n){return fract(sin(n)*43758.5453);}
mat3 ry(float a){float s=sin(a),c=cos(a);return mat3(c,0,-s,0,1,0,s,0,c);}mat3 rx(float a){float s=sin(a),c=cos(a);return mat3(1,0,0,0,c,s,0,-s,c);}
void main(){float r=h(dot(a1.xyz,vec3(12.9,78.2,37.7)));
vec3 s0=a0.xyz;float rad=length(s0.xz);if(a0.w>.5){s0=ry(t*.55/(rad*rad))*s0;s0.y+=.05*sin(rad*9.-t*1.6)*(rad-1.2);s0=rx(.38)*s0;}else{s0=rx(.3)*ry(t*.12)*s0;float w=sin(s0.x*5.+t)*sin(s0.y*6.-t*.8)*sin(s0.z*5.+t*.6);s0*=1.+w*.07;}
vec3 s1=a1.xyz;s1.y=-.72+(s1.y+.72)*(1.+.22*sin(t*1.3+floor(a1.x*4.+.5)*.7+floor(a1.z*2.2+.5)));s1=rx(.42)*ry(.6+sin(t*.2)*.3)*s1;
vec3 s2=ry(t*.45)*a2.xyz;s2=mat3(.9,.436,0,-.436,.9,0,0,0,1)*s2;
vec3 s3=ry(sin(t*.25)*.55)*a3.xyz;
float d=r*.35;float f1=smoothstep(d,d+.65,p),f2=smoothstep(d,d+.65,p-1.),f3=smoothstep(d,d+.65,p-2.);
vec3 q=mix(mix(mix(s0,s1,f1),s2,f2),s3,f3);
float k=4.*(f1*(1.-f1)+f2*(1.-f2)+f3*(1.-f3));q+=k*.42*vec3(sin(q.y*3.+t+r*6.),cos(q.z*3.-t*.7+r*4.),sin(q.x*3.+t*.9));
q=ry(m.x*.35)*rx(m.y*.25)*q;
float z=3.4+q.z;gl_Position=vec4((q.x*sc/asp+ox*z/3.4)*3.4/z,(q.y*sc*-1.*-1.+oy*z/3.4)*3.4/z,0,1);
float near=clamp((1.5-q.z)/2.8,.08,1.);
vec3 ice=mix(vec3(.18,.42,1.),vec3(.45,1.,.88),smoothstep(-.8,.9,q.y));
vec3 c0=a0.w>.5?mix(vec3(.75,.95,1.),mix(vec3(.2,.45,1.),vec3(.55,.2,1.),smoothstep(1.6,2.5,rad)),smoothstep(1.3,1.8,rad)):ice;
vec3 c1=mix(vec3(.12,.3,1.),vec3(.45,1.,.85),clamp(a1.w*1.1,0.,1.));vec3 c2=a2.w>.5?vec3(.35,.5,1.):vec3(.3,1.,.78);
float pu=a3.w<0.?1.:pow(1.-abs(fract(a3.w*.5-t*.35)-.5)*2.,6.);vec3 c3=a3.w<0.?vec3(.5,1.,.9):mix(vec3(.2,.3,1.),vec3(1.),pu);
c=mix(mix(mix(c0,c1,f1),c2,f2),c3,f3);al=near*mix(a0.w>.5?.62:.75,1.,f1)*mix(1.,.3+pu*(a3.w<0.?.25:1.2),f3);
gl_PointSize=px*(1.1+r*1.5+near*1.3+pu*f3*1.3)*3.4/z;}`,
`precision mediump float;varying vec3 c;varying float al;void main(){float d=length(gl_PointCoord-.5);float a=smoothstep(.5,.05,d)*al;gl_FragColor=vec4(c*a,a);}`);
const bg=program(gl,`attribute vec2 v;void main(){gl_Position=vec4(v,0,1);}`,`precision highp float;uniform vec2 r;uniform float t,orb,sc,ox,oy;
float h(vec3 p){return fract(sin(dot(p,vec3(17.1,113.5,71.7)))*43758.5453);}
float n(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){return n(p)*.5+n(p*2.03)*.27+n(p*4.1)*.15+n(p*8.2)*.08;}
void main(){vec2 u=(gl_FragCoord.xy*2.-r)/r.y;u-=vec2(ox*r.x/r.y,oy);float d=length(u);vec3 c=vec3(.008,.01,.026);
float neb=fb(vec3(u*1.1,t*.04));c+=vec3(.05,.1,.42)*pow(neb,2.)*1.1*exp(-d*.75);c+=vec3(.25,.06,.42)*pow(fb(vec3(u*1.5+4.,t*.03)),3.)*.9*exp(-d*.5);
vec2 g=gl_FragCoord.xy/3.;float st=h(vec3(floor(g),1.));c+=step(.9982,st)*(.35+.5*sin(t*2.+st*9e3))*.6;
float R=sc*.86*orb;if(R>.02){float e=d/R;if(e<1.){float z=sqrt(1.-e*e);vec3 q=vec3(u/R,z);float a=t*.16,sa=sin(a),ca=cos(a);q=vec3(q.x*ca+q.z*sa,q.y,q.z*ca-q.x*sa);float w=fb(q*2.4+t*.1),l=fb(q*3.2+w*3.4-t*.13);float vein=pow(1.-abs(l*2.-1.),7.);vec3 k=vec3(.01,.03,.14)+vec3(.05,.2,.95)*pow(w,2.)*1.1+vec3(.35,.95,1.)*vein*.85;float f=pow(1.-z,2.6);k+=vec3(.3,.6,1.)*f*1.25;c=mix(c,k,smoothstep(1.,.985,e)*min(1.,orb*1.5));}
c+=orb*vec3(.16,.38,1.)*exp(-max(0.,d-R)*4.6)*.55*step(1.,e);}
gl_FragColor=vec4(c,1);}`);
const b1=gl.createBuffer(),b2=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b1);gl.bufferData(gl.ARRAY_BUFFER,A,gl.STATIC_DRAW);gl.bindBuffer(gl.ARRAY_BUFFER,b2);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
let q=small?.8:Math.min(1.25,devicePixelRatio||1),slow=0,last=0,mx=0,my=0,tx=0,ty=0;addEventListener('pointermove',e=>{tx=e.clientX/innerWidth*2-1;ty=e.clientY/innerHeight*2-1});
window.core=(p,t)=>{const dt=t-last;last=t;if(dt>24&&dt<200){if(++slow>40&&q>.6){q*=.82;slow=0}}else slow=Math.max(0,slow-1);
 const W=Math.round(cv.clientWidth*q),H=Math.round(cv.clientHeight*q);if(cv.width!=W||cv.height!=H){cv.width=W;cv.height=H}gl.viewport(0,0,W,H);mx+=(tx-mx)*.05;my+=(ty-my)*.05;
 const mob=W<H,s=mob?.5*W/H*1.45:.62,f=ease(clamp(p)),ox=mob?0:.34*f,oy=mob?.16:0,T=t/1000;
 gl.disable(gl.BLEND);gl.useProgram(bg.p);gl.bindBuffer(gl.ARRAY_BUFFER,b2);const v=gl.getAttribLocation(bg.p,'v');gl.enableVertexAttribArray(v);gl.vertexAttribPointer(v,2,gl.FLOAT,false,0,0);
 gl.uniform2f(bg.u('r'),W,H);gl.uniform1f(bg.u('t'),T);gl.uniform1f(bg.u('orb'),1-ease(clamp(p*1.7)));gl.uniform1f(bg.u('sc'),s);gl.uniform1f(bg.u('ox'),ox);gl.uniform1f(bg.u('oy'),oy);gl.drawArrays(gl.TRIANGLES,0,3);gl.disableVertexAttribArray(v);
 gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.useProgram(pts.p);gl.bindBuffer(gl.ARRAY_BUFFER,b1);['a0','a1','a2','a3'].forEach((n,i)=>{const l=gl.getAttribLocation(pts.p,n);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,4,gl.FLOAT,false,64,i*16)});
 gl.uniform1f(pts.u('p'),p);gl.uniform1f(pts.u('t'),T);gl.uniform1f(pts.u('asp'),W/H);gl.uniform1f(pts.u('sc'),mob?s*(1-.24*clamp(p-2)):s);gl.uniform1f(pts.u('px'),H/860);gl.uniform1f(pts.u('ox'),ox);gl.uniform1f(pts.u('oy'),oy);gl.uniform2f(pts.u('m'),mx,-my);gl.drawArrays(gl.POINTS,0,N)};
})();
