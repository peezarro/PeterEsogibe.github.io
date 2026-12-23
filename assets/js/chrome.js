// Liquid chrome: one ray-marched object that melts between droplets, a ring, a cube and a play button.
(()=>{
const cv=document.getElementById('gl'),gl=cv.getContext('webgl',{alpha:true,antialias:false,premultipliedAlpha:true,powerPreference:'high-performance'});if(!gl){window.chrome3d=()=>{};return}
const g=program(gl,`attribute vec2 v;void main(){gl_Position=vec4(v,0,1);}`,`precision highp float;uniform vec2 r,m,o;uniform float t,s,sc;
mat2 R(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float sm(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
float drops(vec3 p){float d=length(p)-.52;for(int i=0;i<5;i++){float f=float(i);vec3 c=vec3(sin(t*.55+f*2.1),cos(t*.43+f*1.7),sin(t*.37+f*2.9))*vec3(1.05,.72,.6);d=sm(d,length(p-c)-(.27+.05*sin(f*3.)),.42);}return d;}
float ring(vec3 p){p.yz*=R(.9+t*.3);p.xz*=R(t*.23);float a=atan(p.y,p.x);vec2 q=vec2(length(p.xy)-.82,p.z);q*=R(a*1.5+t*.6);q=abs(q)-.13;return length(max(q,0.))+min(max(q.x,q.y),0.)-.085;}
float cube(vec3 p){p.xz*=R(t*.35);p.xy*=R(.6+t*.21);p.xz*=R(p.y*.75*sin(t*.5));vec3 q=abs(p)-.5;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-.13;}
float play(vec3 p){p.xz*=R(sin(t*.6)*.65);p.x+=.12;float k=max(-p.x-.42,dot(vec2(p.x,abs(p.y)),vec2(.5,.866))-.42);vec2 w=vec2(k,abs(p.z)-.17);return min(max(w.x,w.y),0.)+length(max(w,0.))-.13;}
float map(vec3 p){float d;if(s<1.)d=mix(drops(p),ring(p),smoothstep(0.,1.,s));else if(s<2.)d=mix(ring(p),cube(p),smoothstep(0.,1.,s-1.));else d=mix(cube(p),play(p),smoothstep(0.,1.,s-2.));
return d+.014*sin(p.x*6.+t*1.4)*sin(p.y*7.-t)*sin(p.z*6.+t*.7);}
vec3 env(vec3 d){float y=d.y+.25*sin(d.x*2.6+t*.25);vec3 c=vec3(.012);
c+=vec3(.82)*pow(max(0.,1.-abs(y-.48)*3.2),2.);c+=vec3(.2)*pow(max(0.,1.-abs(y+.08)*3.4),2.);c+=vec3(.46)*pow(max(0.,1.-abs(y+.55)*2.6),2.);c+=vec3(.70,.92,.12)*pow(max(0.,1.-abs(d.x-.74)*6.),3.)*1.1;c+=vec3(1.)*pow(max(0.,dot(d,normalize(vec3(-.5,.8,-.6)))),30.)*2.2;return c;}
void main(){vec2 u=((gl_FragCoord.xy*2.-r)/min(r.x,r.y)-o)/sc;vec3 ro=vec3(0,0,-3.6),rd=normalize(vec3(u,2.15));ro.xz*=R(m.x*.3);rd.xz*=R(m.x*.3);ro.yz*=R(m.y*.2);rd.yz*=R(m.y*.2);
float b=dot(ro,rd),q=b*b-dot(ro,ro)+3.4;if(q<0.){gl_FragColor=vec4(0);return;}float z=max(0.,-b-sqrt(q)),e=-b+sqrt(q),d=1.,near=9.;
for(int i=0;i<64;i++){d=map(ro+rd*z);near=min(near,d);if(d<.002||z>e)break;z+=d*.78;}
if(d<.012&&z<e){vec3 p=ro+rd*z;vec2 h=vec2(.003,-.003);vec3 n=normalize(h.xyy*map(p+h.xyy)+h.yyx*map(p+h.yyx)+h.yxy*map(p+h.yxy)+h.xxx*map(p+h.xxx));
float f=pow(1.-max(0.,dot(n,-rd)),3.);vec3 rf=reflect(rd,n);vec3 c=env(rf);c=c*(.85+.4*f)+vec3(.5)*f*.6;float ao=clamp(map(p+n*.16)/.16,0.,1.);c*=.45+.55*ao;c=c/(1.+c*.35);gl_FragColor=vec4(pow(c,vec3(.88)),1);}
else{float a=exp(-near*10.)*.14;gl_FragColor=vec4(vec3(a),a);}}`);
const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.useProgram(g.p);const v=gl.getAttribLocation(g.p,'v');gl.enableVertexAttribArray(v);gl.vertexAttribPointer(v,2,gl.FLOAT,false,0,0);
let q=Math.min(1,900/Math.max(innerWidth,innerHeight)*1.15),slow=0,last=0,mx=0,my=0,tx=0,ty=0;addEventListener('pointermove',e=>{tx=e.clientX/innerWidth*2-1;ty=e.clientY/innerHeight*2-1});
window.chrome3d=(s,t,ox,oy,sc)=>{const dt=t-last;last=t;if(dt>24&&dt<200){if(++slow>30&&q>.35){q*=.8;slow=0}}else slow=Math.max(0,slow-1);const W=Math.round(cv.clientWidth*q),H=Math.round(cv.clientHeight*q);if(cv.width!=W||cv.height!=H){cv.width=W;cv.height=H}gl.viewport(0,0,W,H);mx+=(tx-mx)*.06;my+=(ty-my)*.06;
gl.uniform2f(g.u('r'),W,H);gl.uniform2f(g.u('m'),mx,my);gl.uniform2f(g.u('o'),ox,oy);gl.uniform1f(g.u('t'),t/1000+4);gl.uniform1f(g.u('s'),s);gl.uniform1f(g.u('sc'),sc);gl.drawArrays(gl.TRIANGLES,0,3)};
})();
