/* Shared by every inner page: one-room hero, reveals, menu, enquiry form */
{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
document.documentElement.classList.add('js');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,cl=(t,a=0,b=1)=>Math.max(a,Math.min(b,t)),mix=(a,b,t)=>a+(b-a)*t;
let lenis=null;if(window.Lenis&&!calm&&!matchMedia('(hover:none) and (pointer:coarse)').matches)lenis=new Lenis({lerp:.09});
const menu=$('#menu'),nav=$('#nav');
menu.onclick=()=>{const on=nav.classList.toggle('on');menu.setAttribute('aria-expanded',on);menu.textContent=on?menu.dataset.shut:menu.dataset.open};

// Same reconstruction as the homepage: far wall + vanishing point give a room the camera can move in
const R={bed:[1200,1500,603,800,45,441,1059,1087,640,790],twin:[1976,1111,988,548,165,223,2080,880,1000,560],flora:[1200,1500,614,703,95,88,1230,1177,640,900],office:[1200,1500,597,740,27,267,1290,1170,605,760],golden:[1200,1500,565,760,105,358,1290,1165,600,800],silver:[1482,1482,741,743,122,132,1600,1210,760,760],desk:[1200,1500,640,820,130,470,1055,1180,600,800]};
const wake=f=>{const E=['pointermove','pointerdown','touchstart','wheel','scroll','keydown'],g=()=>{E.forEach(e=>removeEventListener(e,g));document.documentElement.classList.add('awake');f()};if(scrollY>4)g();else E.forEach(e=>addEventListener(e,g,{passive:true}))};
const cv=$('#gl'),hero=$('.hero');let draw=null,dirty=true,mx=0,my=0,tx=0,ty=0;
if(cv){
 const r=R[cv.dataset.room],im=$('.hero img');let gl;
 const go=()=>{
  gl=cv.getContext('webgl2',{antialias:false,alpha:false});if(!gl)return;const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);return x},p=gl.createProgram();
  gl.attachShader(p,sh(gl.VERTEX_SHADER,'#version 300 es\nvoid main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0,1);}'));
  gl.attachShader(p,sh(gl.FRAGMENT_SHADER,`#version 300 es
precision highp float;uniform sampler2D t;uniform vec2 res,sz,vp,qc;uniform vec4 bk;uniform vec3 C;uniform float k,asp,b;out vec4 o;
void main(){vec2 s=(gl_FragCoord.xy/res*2.-1.)*vec2(asp,-1.),q=qc+s*k;vec4 w=bk-vp.xyxy;
vec2 x=(mix(w.xy,w.zw,step(0.,q))-C.xy)/(abs(q)+1e-4)*sign(q+1e-5);float d=min(1.-C.z,min(x.x,x.y));vec3 P=C+d*vec3(q,1.);
vec3 c=textureLod(t,clamp((P.xy/max(P.z,.02)+vp)/sz,.001,.999),max(0.,log2(max(k*d/(res.y*.5),1e-3)))).rgb*b;
float g=smoothstep(-.1,1.,s.y);c*=1.-.58*g*g;c*=1.-.34*smoothstep(-.62,-1.,s.y);o=vec4(c,1.);}`));
  gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))return;gl.useProgram(p);gl.bindVertexArray(gl.createVertexArray());
  gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);gl.generateMipmap(gl.TEXTURE_2D);
  for(const [a,v] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,v);
  const u=n=>gl.getUniformLocation(p,n),U={};['res','sz','vp','qc','bk','C','k','asp','b'].forEach(n=>U[n]=u(n));
  draw=now=>{const W=hero.clientWidth,H=hero.clientHeight,A=W/H,D=Math.min(devicePixelRatio||1,1.75),w=W*D|0,h=H*D|0;if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
   const k=Math.min(r[0]/(2*A),r[1]/2)*.95,cx=cl(r[8],k*A+8,r[0]-k*A-8),cy=cl(r[9],k+8,r[1]-k-8),s=cl(scrollY/H),z=s*.42+.02;
   gl.viewport(0,0,w,h);gl.uniform2f(U.res,w,h);gl.uniform2f(U.sz,r[0],r[1]);gl.uniform2f(U.vp,r[2],r[3]);gl.uniform2f(U.qc,cx-r[2],cy-r[3]);gl.uniform4f(U.bk,r[4],r[5],r[6],r[7]);
   gl.uniform3f(U.C,mx*k*.1+(cx-r[2])*Math.max(0,z),my*k*.05+(cy-r[3])*Math.max(0,z),Math.max(0,z));gl.uniform1f(U.k,k*(1+Math.min(0,z)));gl.uniform1f(U.asp,A);gl.uniform1f(U.b,.86*(1-s*.35));
   gl.drawArrays(gl.TRIANGLES,0,3)};
  cv.style.opacity=1;dirty=true};
 wake(()=>im.decode().catch(()=>{}).then(()=>im.naturalWidth&&go()));
 addEventListener('resize',()=>dirty=true);addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){tx=e.clientX/innerWidth*2-1;ty=e.clientY/innerHeight*2-1}});
}
const seen=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');e.target.querySelectorAll(':scope>.ph').forEach(x=>x.classList.add('on'));seen.unobserve(e.target)}}),{threshold:.1});
$$('.up').forEach(x=>seen.observe(x));$$('.ph').forEach(x=>seen.observe(x.parentElement));
const sides=$$('.strip button');sides.forEach(b=>b.onclick=()=>sides.forEach(x=>x.setAttribute('aria-pressed',x===b)));
const shots=$$('.ph img'),bar=$('#bar'),copy=$('.hero .say');let last=0;
let H=innerHeight,W0=innerWidth;addEventListener('resize',()=>{if(innerWidth!==W0||Math.abs(innerHeight-H)>140){W0=innerWidth;H=innerHeight}});
const tick=now=>{lenis&&lenis.raf(now);const y=scrollY,hh=hero.offsetHeight;
 mx=mix(mx,calm?0:tx,.05);my=mix(my,calm?0:ty,.05);
 if(draw&&y<hh&&(dirty||y!==last||Math.abs(mx-tx)+Math.abs(my-ty)>.002)){dirty=false;draw(now)}
 if(!calm&&y<hh)copy.style.transform=`translateY(${y*.22}px)`;
 bar.classList.toggle('day',y>hh-70);if(Math.abs(y-last)>4)bar.classList.toggle('away',y>last&&y>hh-70);last=y;
 if(!calm){const rs=shots.map(i=>i.parentElement.getBoundingClientRect());shots.forEach((i,n)=>{const q=rs[n];if(q.bottom>0&&q.top<H)i.style.transform=`translateY(${-13.8*cl((H-q.top)/(H+q.height))}%)`})}
 requestAnimationFrame(tick)};requestAnimationFrame(tick);
}
