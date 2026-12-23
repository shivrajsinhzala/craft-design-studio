/* Homepage 3D section: the Sthapatya bedroom modelled in code (three.js r128).
   Scroll drives plan > walls > furniture > materials > layers > light. The room turns all the way round:
   whichever walls stand between the camera and the room drop to the floor. */
window.room3d=function(sec){
const T=THREE,$=s=>sec.querySelector(s),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,small=()=>innerWidth<861;
const cl=(t,a=0,b=1)=>Math.max(a,Math.min(b,t)),mix=(a,b,t)=>a+(b-a)*t,seg=(p,a,b)=>cl((p-a)/(b-a)),sm=t=>t*t*(3-2*t),back=t=>1+2.2*Math.pow(t-1,3)+1.2*Math.pow(t-1,2);
const pin=$('.pin3'),cv=$('canvas');
let R;try{R=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:'high-performance'})}catch(e){sec.hidden=true;return}
R.outputEncoding=T.sRGBEncoding;R.toneMapping=T.ACESFilmicToneMapping;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.debug.checkShaderErrors=false;
const S=new T.Scene(),cam=new T.PerspectiveCamera(26,1,.5,80),room=new T.Group();S.add(room);
const C=h=>new T.Color(h).convertSRGBToLinear();

/* ---- soft studio reflections ---- */
{const e=new T.Scene(),b=(w,h,d,x,y,z,c,k=1)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshBasicMaterial({color:C(c).multiplyScalar(k),side:T.DoubleSide}));m.position.set(x,y,z);e.add(m)};
 b(20,12,20,0,0,0,'#8d857b');b(7,.1,7,0,5.8,0,'#fff6e8',5);b(.1,5,8,9.8,1,2,'#ffffff',3.2);b(8,4,.1,-2,1,9.8,'#ffe9cc',1.8);b(20,.1,20,0,-5.9,0,'#4b433b');
 const g=new T.PMREMGenerator(R);S.environment=g.fromScene(e,.035).texture;g.dispose()}

/* ---- materials: each starts as a flat sheet, turns to clay, then its real finish sweeps across the room ---- */
const U={flat:{value:1},sweep:{value:-9},bg:{value:new T.Color('#bab4ac')},clay:{value:C('#c9c3ba')},up:{value:new T.Vector4(1,1,0,0)}},all=[],glows=[];
function mat(color,o={}){const m=new T.MeshStandardMaterial({color:C(color),roughness:.75,polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:1,...o});
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uFlat:U.flat,uSweep:U.sweep,uBg:U.bg,uClay:U.clay,uUp:U.up});
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>','#include <begin_vertex>\nvW=(modelMatrix*vec4(transformed,1.)).xyz;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 vW;uniform float uFlat,uSweep;uniform vec3 uBg,uClay;uniform vec4 uUp;float rv;
float corner(float d,float n){return 1.-.42*exp(-max(d,0.)/.2)*(1.-n);}
float shade(){vec3 n=abs(normalize(cross(dFdx(vW),dFdy(vW))));return corner(vW.y,n.y)*mix(1.,corner(vW.z+2.2,n.z),uUp.x)*mix(1.,corner(vW.x+2.3,n.x),uUp.y)*mix(1.,corner(2.2-vW.z,n.z),uUp.z)*mix(1.,corner(2.3-vW.x,n.x),uUp.w);}`)
   .replace('#include <map_fragment>','#include <map_fragment>\nrv=smoothstep(-.35,.35,uSweep-(vW.x-vW.z*.6+vW.y*.35));diffuseColor.rgb=mix(uClay,diffuseColor.rgb,rv);')
   .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(.95,roughnessFactor,rv);')
   .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance*=rv;')
   .replace('#include <aomap_fragment>','float cs=shade();reflectedLight.directDiffuse*=mix(1.,cs,.6);reflectedLight.indirectDiffuse*=cs;reflectedLight.indirectSpecular*=cs*cs;')
   .replace('#include <dithering_fragment>','#include <dithering_fragment>\ngl_FragColor.rgb=mix(gl_FragColor.rgb,uBg,uFlat);')};
 if(o.emissive)glows.push([m,m.emissiveIntensity]);all.push(m);return m}
const line=new T.LineBasicMaterial({color:'#17120e',transparent:true});

/* ---- textures, drawn from tiling noise. One tile is one metre unless repeat says otherwise ---- */
let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
const L=Float32Array.from({length:4096},rnd);
const vn=(x,y,px,py)=>{const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,u=f*f*(3-2*f),v=g*g*(3-2*g),h=(a,b)=>L[(((a%px)+px)%px*57+((b%py)+py)%py*131)&4095];return mix(mix(h(i,j),h(i+1,j),u),mix(h(i,j+1),h(i+1,j+1),u),v)};
const fbm=(x,y,px,py,n)=>{let s=0,a=.5,t=0;for(let k=0;k<n;k++){s+=a*vn(x,y,px,py);t+=a;a*=.5;x*=2;y*=2;px*=2;py*=2}return s/t};
function tex(w,h,f,rep=1,after){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');
 if(f){const d=g.createImageData(w,h),o=[0,0,0];for(let y=0,i=0;y<h;y++)for(let x=0;x<w;x++,i+=4){f(x/w,y/h,o);d.data[i]=o[0];d.data[i+1]=o[1];d.data[i+2]=o[2];d.data[i+3]=255}g.putImageData(d,0,0)}
 after&&after(g,w,h);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rep,rep);t.anisotropy=8;return t}
const mq=small()?512:1024;
const marble=tex(mq,mq,(u,v,o)=>{const a=fbm(u*4,v*4,4,4,4),b=fbm(u*5+a*1.6,v*5+3,5,5,3),n=fbm(u*3+b*1.3,v*3+a*1.3,3,3,4),k=Math.pow(1-Math.min(1,Math.abs(n-.5)*30),2)*cl(a*2.4-.8)*.75,k2=Math.pow(1-Math.min(1,Math.abs(b-.48)*34),2)*.3,c=.7+a*.55,q=cl(k+k2*a);o[0]=mix(113*c,205,q);o[1]=mix(103*c,194,q);o[2]=mix(95*c,181,q)},.42,(g,w)=>{g.strokeStyle='rgba(52,45,39,.8)';g.lineWidth=w/700;for(const k of [0,w/2]){g.strokeRect(k,-9,w/2,w+18);g.strokeRect(-9,k,w+18,w/2)}});
const plaster=tex(512,512,(u,v,o)=>{const a=fbm(u*6,v*6,6,6,5),b=fbm(u*16+a*3,v*16,16,16,3),c=172+a*70+(b>.56?16:0)*(b-.4)*6-(b<.4?20:0);o[0]=o[1]=o[2]=c},.8);
const wood=tex(512,512,(u,v,o)=>{const a=fbm(u*5,v*2,5,2,3),r=fbm(u*40+a*5,v*3,40,3,3),f=fbm(u*120,v*5,120,5,2),c=.62+a*.35+r*.34-(f>.62?.12:0);o[0]=158*c;o[1]=120*c;o[2]=90*c});
const weave=tex(128,128,null,5,(g,w,h)=>{g.fillStyle='#85817d';g.fillRect(0,0,w,h);for(let y=0;y<h;y+=4)for(let x=0;x<w;x+=4){g.fillStyle=(x+y)/4%2?`rgba(255,255,255,${.08+rnd()*.14})`:`rgba(0,0,0,${.1+rnd()*.14})`;g.fillRect(x,y,3,3)}});
const suede=tex(256,256,(u,v,o)=>{const a=fbm(u*4,v*4,4,4,4),b=fbm(u*50,v*50,50,50,2);o[0]=o[1]=o[2]=178+a*70+b*22},1.2);
const quilt=tex(128,128,null,9,(g,w,h)=>{g.fillStyle='#d9d9d9';g.fillRect(0,0,w,h);g.strokeStyle='#fff';g.lineWidth=5;g.setLineDash([9,6]);for(const k of [-w,0,w]){g.beginPath();g.moveTo(k,0);g.lineTo(k+w,h);g.moveTo(k+w,0);g.lineTo(k,h);g.stroke()}});
const art=tex(256,340,null,1,(g,w,h)=>{g.fillStyle='#232a33';g.fillRect(0,0,w,h);const b=(c,p)=>{g.fillStyle=c;g.beginPath();g.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=6)g.bezierCurveTo(...p.slice(i,i+6));g.fill()};
 b('#58697a',[256,40,200,60,150,150,190,220,220,270,256,250,256,300]);b('#c46a2f',[0,190,60,170,110,230,90,340,50,340,20,340,0,340]);b('#c46a2f',[200,0,190,60,230,120,256,110,256,60,256,20,256,0]);b('#efe9e0',[20,150,90,120,120,170,165,60,190,40,175,130,150,180,130,240,150,280,120,300,90,280,110,220,20,200]);
 g.strokeStyle='rgba(239,233,224,.8)';g.lineWidth=1.3;for(let i=0;i<6;i++){g.beginPath();g.moveTo(0,215+i*13);g.bezierCurveTo(80,150+i*18,150,300-i*8,256,170+i*24);g.stroke()}});
const screen=tex(128,80,null,1,(g,w,h)=>{g.fillStyle='#101010';g.fillRect(0,0,w,h);g.fillStyle='#eee';g.font='700 40px Arial';g.textAlign='center';g.fillText('2 58',w/2,h/2+14)});
const halo=tex(128,128,null,1,(g,w)=>{const d=g.createRadialGradient(64,64,0,64,64,64);for(let i=0;i<=8;i++)d.addColorStop(i/8,`rgba(255,255,255,${Math.pow(1-i/8,2.2)})`);g.fillStyle='#000';g.fillRect(0,0,w,w);g.fillStyle=d;g.fillRect(0,0,w,w)});
const wash=tex(64,4,null,1,(g,w)=>{for(let x=0;x<w;x++){const v=255*Math.pow(1-x/w,2.4)|0;g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(x,0,1,4)}});wash.wrapS=T.ClampToEdgeWrapping;

const two={side:T.DoubleSide};
const M={beige:mat('#a99c8c',{roughness:.9}),cream:mat('#bdb3a6',{roughness:.5}),plaster:mat('#a9a49e',{map:plaster,roughness:.92}),dark:mat('#1d1b1a',{roughness:.45}),wood:mat('#c9b7a8',{map:wood,roughness:.55}),floor:mat('#b4aea8',{map:marble,roughness:.24}),rug:mat('#d8d4cf',{map:weave,roughness:1}),bed:mat('#7d5c3a',{map:suede,roughness:.8}),linen:mat('#bfbab2',{roughness:.95,...two}),blue:mat('#39435f',{map:quilt,roughness:.95,...two}),grey:mat('#807d7a',{map:weave,roughness:1}),brass:mat('#b48a44',{roughness:.3,metalness:.7}),art:mat('#ffffff',{map:art}),tv:mat('#0b0b0c',{roughness:.12}),
 drape:mat('#9b8d7d',{roughness:1,...two}),sheer:mat('#f3efe8',{roughness:1,transparent:true,opacity:.86,emissive:C('#fff8ec'),emissiveIntensity:.22,...two}),sky:mat('#e8eef2',{emissive:C('#e6eef6'),emissiveIntensity:.5}),screen:mat('#222222',{map:screen,emissive:C('#ffffff'),emissiveMap:screen,emissiveIntensity:.7}),
 cove:mat('#fff3de',{emissive:C('#ffe2b4'),emissiveIntensity:1}),strip:mat('#ffffff',{emissive:C('#fff0d8'),emissiveIntensity:1.1}),shade:mat('#fff4e2',{emissive:C('#ffd9a0'),emissiveIntensity:.85}),inner:mat('#b08055',{map:wood,emissive:C('#c98a4e'),emissiveIntensity:.3}),glass:mat('#cfd6d6',{transparent:true,opacity:.12,roughness:.05,depthWrite:false}),leaf:mat('#4f7040',{roughness:.6,...two}),slab:mat('#978e84')};
const shirts=['#d9d4cb','#55607a','#8b8f96','#c3a983','#39404e','#b9bdc2'].map(c=>mat(c,{roughness:1}));

/* ---- geometry helpers ---- */
function merge(gs){const P=[],N=[],V=[],I=[];let o=0;for(const g of gs){for(const v of g.attributes.position.array)P.push(v);for(const v of g.attributes.normal.array)N.push(v);for(const v of g.attributes.uv.array)V.push(v);const n=g.attributes.position.count;if(g.index)for(const i of g.index.array)I.push(i+o);else for(let i=0;i<n;i++)I.push(i+o);o+=n}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('uv',new T.Float32BufferAttribute(V,2));g.setIndex(I);return g}
const at=(g,x,y,z)=>g.translate(x,y,z);
// b: [w,h,d, x,y,z] with y at the bottom of the box. Texture coordinates are in metres; turn lays the grain along x
const box=(b,turn)=>{const g=new T.BoxGeometry(b[0],b[1],b[2]),u=g.attributes.uv,s=[[b[2],b[1]],[b[2],b[1]],[b[0],b[2]],[b[0],b[2]],[b[0],b[1]],[b[0],b[1]]],ox=b[3]*1.37+b[5]*.71,oy=b[4]*.9+b[5]*.33;
 for(let i=0;i<24;i++){const q=s[i>>2],a=u.getX(i)*q[0]+ox,c=u.getY(i)*q[1]+oy;turn?u.setXY(i,c,a):u.setXY(i,a,c)}return at(g,b[3],b[4]+b[1]/2,b[5])};
function rbox(w,h,d,r,x,y,z){const g=new T.BoxGeometry(w,h,d,10,10,10),p=g.attributes.position,n=g.attributes.normal,v=new T.Vector3,c=new T.Vector3,H=[w/2,h/2,d/2];
 const map=(t,k)=>{const s=Math.sign(t),i=Math.round(Math.abs(t)/k*5);return i<1?0:s*(k-r+r*Math.sin((i-1)/4*Math.PI/2))};
 for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const a=[v.x,v.y,v.z].map((t,j)=>map(t,H[j]));v.set(...a);c.set(...a.map((t,j)=>cl(t,-(H[j]-r),H[j]-r)));const q=v.clone().sub(c);if(q.lengthSq()<1e-9)q.fromBufferAttribute(n,i);q.normalize();v.copy(c).addScaledVector(q,r);p.setXYZ(i,v.x,v.y,v.z);n.setXYZ(i,q.x,q.y,q.z)}
 return at(g,x,y+h/2,z)}
// a surface from f(u,v) -> [x,y,z]
function surf(nu,nv,f,su=1,sv=1){const P=[],V=[],I=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){P.push(...f(i/nu,j/nv));V.push(i/nu*su,j/nv*sv);if(i<nu&&j<nv){const a=j*(nu+1)+i,b=a+nu+1;I.push(a,b,a+1,b,b+1,a+1)}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(V,2));g.setIndex(I);g.computeVertexNormals();return g}
// two cushioned faces that meet in a seam with pulled corners
function pillow(w,h,d,x,y,z,tilt=0,turn=0){const k=rnd()*9,side=s=>surf(22,18,(u,v)=>{const a=u*2-1,b=v*2-1,q=Math.pow(cl((1-a*a)*(1-b*b)),.42);return[s*a*w/2*(1-.07*(1-b*b)),b*h/2*(1-.09*(1-a*a)),s*(d/2*q+.012*(fbm(u*4+k,v*4,99,99,2)-.5)*q)]},w,h);const g=merge([side(1),side(-1)]);g.rotateX(tilt);g.rotateY(turn);return at(g,x,y,z)}
// cloth: a cross-section swept along z, with folds
function cloth(pts,z0,z1,amp,end=0,k=0,nu=70,nv=44){const c=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(p[0],p[1],0)),false,'centripetal'),len=c.getLength(),q=new T.Vector3;
 return surf(nu,nv,(u,v)=>{c.getPointAt(u,q);const f=fbm(u*len*2.6+k+v*1.2,v*3.2+k,99,99,3)-.5,g=Math.sin((v*(z1-z0)*24)+Math.sin(u*9+k)*1.5)*.22,e=end*Math.pow(seg(v,.9,1),2);return[q.x+f*amp*.4,Math.max(.012,q.y+(f*1.5+g*.5)*amp-e),mix(z0,z1,v)+f*amp*.9]},len,z1-z0)}
const curtain=(z0,z1,x,y0,y1,amp,n)=>surf(n*8,6,(u,v)=>{const a=u*n*Math.PI*2;return[x+Math.sin(a)*amp*(.75+.4*Math.sin(u*7))*mix(1.15,.8,v),mix(y0,y1,v),mix(z0,z1,u)+Math.cos(a)*amp*.35]});
const cyl=(a,b,h,x,y,z,n=36)=>at(new T.CylinderGeometry(a,b,h,n),x,y+h/2,z);
const rod=(a,b,r)=>{const p=new T.Vector3(...a),q=new T.Vector3(...b),d=q.clone().sub(p),g=new T.CylinderGeometry(r,r,d.length(),8);g.applyMatrix4(new T.Matrix4().makeRotationFromQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d.normalize())));return at(g,...p.add(q).multiplyScalar(.5).toArray())};
function shirt(x,y,z){const s=new T.Shape();[[-.05,0],[-.2,-.07],[-.23,-.42],[-.165,-.43],[-.15,-.2],[-.15,-.64],[.15,-.64],[.15,-.2],[.165,-.43],[.23,-.42],[.2,-.07],[.05,0]].forEach((p,i)=>i?s.lineTo(...p):s.moveTo(...p));const g=new T.ExtrudeGeometry(s,{depth:.022,bevelEnabled:true,bevelSize:.008,bevelThickness:.008,bevelSegments:1});g.rotateY(.08*(rnd()-.5));return at(g,x,y,z)}

const items=[],washes=[];
// side: the wall the piece belongs to (0 bed, 1 wardrobe, 2 desk, 3 window). outline: boxes whose edges make the plan
function add(stage,delay,parts,outline=[],side=-1){const g=new T.Group(),solid=new T.Group();g.add(solid);
 for(const [m,...gs] of parts){const k=new T.Mesh(gs.length>1?merge(gs):gs[0],m);const lit=m===M.glass||m===M.sheer||m===M.sky||m.emissiveIntensity>.6;k.castShadow=!lit;k.receiveShadow=!lit;solid.add(k)}
 for(const b of outline)g.add(new T.LineSegments(new T.EdgesGeometry(b.isBufferGeometry?b:box(b),30),line));
 room.add(g);items.push({g,solid,stage,delay,side,lay:stage&&side!==0&&side<2?1:2});return solid}
// light spilling over a surface, seen only once the lamps are on
function spill(solid,map,w,h,x,y,z,o={}){const m=new T.MeshBasicMaterial({map,color:C(o.c||'#ffc98a'),transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,toneMapped:false}),k=new T.Mesh(new T.PlaneGeometry(w,h),m);if(o.r)k.rotation.set(...o.r);k.position.set(x,y,z);k.renderOrder=2;solid.add(k);washes.push([m,o.i||.5])}
const row=(n,f)=>Array.from({length:n},(_,i)=>box(f(i)));

/* ---- the room: 4.6 wide, 4.4 deep, 2.8 high. Bed wall z=-2.2, wardrobe wall x=-2.3, desk wall z=2.2, window wall x=2.3 ---- */
const Hh=2.8,Z=-2.2,X=-2.3,W=.12;
const ground=new T.Group();room.add(ground);
{const f=box([4.84,.02,4.64,0,-.02,0]);ground.add(Object.assign(new T.Mesh(f,M.floor),{receiveShadow:true}));const s=new T.Mesh(box([4.84,.14,4.64,0,-.1605,0]),M.slab);s.castShadow=true;ground.add(s);ground.add(new T.LineSegments(new T.EdgesGeometry(f),line))}
add(0,0,[[M.beige,box([4.84,.05,W,0,0,Z-W/2]),box([4.84,.05,W,0,0,-Z+W/2]),box([W,.05,4.4,X-W/2,0,0]),box([W,.05,.5,-X+W/2,0,-1.95]),box([W,.05,1,-X+W/2,0,1.7])]]);items[0].lay=0;

/* bed wall */
const wz=Z-W/2,win=[-1.28,1.28];
add(0,0,[[M.beige,box([.86,Hh,W,-1.99,0,wz]),box([1,Hh,W,-.5,0,wz]),box([1,Hh,W,.5,0,wz]),box([.86,Hh,W,1.99,0,wz]),...win.flatMap(x=>[box([.56,.95,W,x,0,wz]),box([.56,.55,W,x,Hh-.55,wz])])],
 [M.dark,...[-1.6,-.95,.95,1.62,1.72].map(x=>box([.008,Hh-.01,.006,x,0,Z+.002]))]],[[4.84,Hh,W,0,0,wz]],0);
{const s=add(0,.12,win.flatMap(x=>[[M.wood,box([.05,1.3,.18,x-.26,.95,Z]),box([.05,1.3,.18,x+.26,.95,Z]),box([.57,.05,.18,x,.95,Z],1),box([.57,.05,.18,x,2.2,Z],1)],[M.dark,...Array.from({length:21},(_,i)=>{const g=new T.BoxGeometry(.46,.004,.05);g.rotateX(.5);return at(g,x,1.32+i*.043,Z-.02)}),box([.47,.02,.04,x,1.2,Z-.05]),box([.47,.02,.04,x,1.12,Z-.05]),box([.47,.02,.04,x,1.05,Z-.05])],[M.sky,box([.47,1.2,.01,x,1,Z-.1])]]),win.map(x=>[.57,1.3,.18,x,.95,Z]),0)}
const cd=1.95; // the plaster runs up the wall, then out over the bed
{const s=add(0,.2,[[M.plaster,box([1.7,Hh-.1,.07,0,0,Z+.035])],[M.dark,...[-.42,-.14,.14,.42].map(x=>box([.012,Hh-.1,.006,x,0,Z+.072]))],[M.cove,...[-1,1].map(k=>box([.02,Hh-.1,.03,k*.862,0,Z+.02]))]],[[1.7,Hh-.02,.07,0,0,Z+.035]],0);
 for(const k of [-1,1]){spill(s,wash,.6,Hh-.1,k*1.17,Hh/2,Z+.008,{r:[0,k>0?0:Math.PI,0],i:.62});spill(s,halo,1.3,1.4,k*1.42,.95,Z+.012,{i:.5})}
 for(const x of [-.45,0,.45])spill(s,halo,.55,1.5,x,1.95,Z+.078,{i:.32});}
add(0,.2,[[M.plaster,box([1.7,.05,cd,0,Hh-.1,Z+cd/2])],[M.cream,box([1.74,.035,cd+.02,0,Hh-.05,Z+cd/2])],[M.dark,...[-.42,-.14,.14,.42].map(x=>box([.012,.006,cd,x,Hh-.104,Z+cd/2]))],[M.cove,...[-1,1].map(k=>box([.02,.022,cd,k*.862,Hh-.08,Z+cd/2])),box([1.74,.022,.02,0,Hh-.08,Z+cd+.012])]],[[1.7,.08,cd,0,Hh-.09,Z+cd/2]],0);items[items.length-1].lay=3;
{const s=add(0,.26,[[M.wood,...row(12,i=>[.032,Hh,.05,-2.27+i*.055,0,Z+.03])],[M.dark,box([.67,Hh,.012,-1.965,0,Z+.006])],[M.strip,box([.018,1.7,.02,-2.06,1.1,Z+.062]),box([.018,1.25,.02,-1.9,1.55,Z+.062])]],[[.67,Hh,.06,-1.965,0,Z+.03]],0);spill(s,halo,.7,2.4,-1.98,1.56,Z+.075,{i:.45})}

/* wardrobe wall */
add(0,.1,[[M.beige,box([W,Hh,4.4,X-W/2,0,0])]],[[W,Hh,4.4,X-W/2,0,0]],1);
const wx=X+.29,D=.56,by=[-.42,.02,.46,.9],ribs=[-.64,-.2,.24,.68,1.12],fx=X+D+.01;
{const s=add(1,0,[[M.cream,...[[-.95,1.08],[.13,1.04],[1.22,1.1]].map(([z,d])=>box([D,.61,d-.012,wx,2.17,z])),...[-1.24,-.77].map(z=>box([D,1.33,.458,wx,.82,z])),...[1.265,1.585].map(z=>box([D,1.33,.312,wx,.82,z]))],
 [M.dark,box([.25,2.7,3.1,X+.13,.04,.15])],
 [M.wood,...row(20,i=>[.024,.76,.03,fx,.05,-1.455+i*.047]),...row(14,i=>[.024,.76,.03,fx,.05,1.13+i*.047]),box([D-.02,.76,.94,wx-.005,.05,-1.0]),box([D-.02,.76,.64,wx-.005,.05,1.43])],
 [M.cream,box([D-.06,.05,3.28,wx-.02,0,.15]),box([D-.01,2.76,.025,wx-.006,.02,1.765]),box([D-.01,2.76,.025,wx-.006,.02,-1.485])]],[[D,.82,3.3,wx,0,.15],[D,1.3,3.3,wx,.82,.15],[D,.62,3.3,wx,2.16,.15]],1);
 // the lit glass bay sits in front of the dark carcass
 add(1,.02,[[M.inner,box([.02,2.1,1.76,X+.27,.04,.24])],[M.wood,...[.04,2.12].map(y=>box([.32,.03,1.76,fx-.17,y,.24])),...by.flatMap((z,i)=>(i<1?[.35,.7,1.05,1.4,1.75]:i<2?[.35,.62,.9]:[.3,.56,.82]).map(y=>box([.3,.02,.42,fx-.17,y,z]))),...ribs.map(z=>box([.3,2.1,.02,fx-.17,.05,z]))],
  [M.dark,...ribs.map(z=>box([.03,2.14,.03,fx+.012,.02,z])),box([.03,.03,1.79,fx+.012,2.13,.24]),box([.03,.03,1.79,fx+.012,.02,.24]),box([.016,.5,.014,fx,1.1,-1.0]),box([.016,.5,.014,fx,1.1,1.43])],
  [M.brass,...by.slice(1).map(z=>rod([fx-.17,2.0,z-.2],[fx-.17,2.0,z+.2],.008))],
  [M.strip,...by.map(z=>box([.015,.012,.4,fx-.04,2.105,z])),...[.35,.7,1.05,1.4,1.75].map(y=>box([.012,.008,.38,fx-.04,y-.01,by[0]]))],
  ...shirts.map((m,k)=>[m,...Array.from({length:3},(_,i)=>shirt(fx-.17,1.97,by[1+(k*3+i)%3]-.17+((k*3+i)/3|0)*.056))]),
  [M.cream,box([.24,.05,.3,fx-.17,.92,by[1]]),box([.24,.05,.3,fx-.17,.64,by[1]])],[M.blue,box([.24,.05,.3,fx-.17,.97,by[1]])],
  [M.bed,rbox(.2,.2,.26,.05,fx-.17,.37,by[1]),...[.72,1.42].flatMap(y=>[-.09,.09].map(k=>rbox(.24,.09,.1,.035,fx-.16,y,by[0]+k)))],[M.linen,...[.37,1.07,1.77].flatMap(y=>[-.09,.09].map(k=>rbox(.24,.09,.1,.035,fx-.16,y,by[0]+k)))],[M.dark,...[-.09,.09].map(k=>rbox(.24,.09,.1,.035,fx-.16,.07,by[0]+k))],
  [M.wood,...[.32,.58].flatMap(y=>[by[2],by[3]].map(z=>box([.02,.22,.4,fx-.02,y,z],1)))],
  [M.glass,box([.008,2.1,1.76,fx+.014,.05,.24])]],by.map(z=>[D,2.1,.44,wx,.04,z]),1);
 for(const z of by)spill(items[items.length-1].solid,halo,.42,1.9,fx-.2,1.35,z,{r:[0,Math.PI/2,0],i:.38});
 spill(s,wash,1.6,1.9,fx+.8,.004,.24,{r:[-Math.PI/2,0,0],i:.3})}

/* window wall: sliding door behind sheers and drapes, with the pelmet and air conditioner above */
const gx=-X;
add(0,.16,[[M.beige,box([W,Hh,.5,gx+W/2,0,-1.95]),box([W,Hh,1,gx+W/2,0,1.7]),box([W,.5,2.9,gx+W/2,Hh-.5,-.25])],[M.sky,box([.01,2.3,2.9,gx+.1,0,-.25])],[M.dark,...[-1.67,-.25,1.17].map(z=>box([.06,2.3,.05,gx+.06,0,z])),box([.06,.05,2.9,gx+.06,2.25,-.25]),box([.06,.04,2.9,gx+.06,0,-.25])]],[[W,Hh,.5,gx+W/2,0,-1.95],[W,Hh,1,gx+W/2,0,1.7]],3);
add(1,.1,[[M.beige,box([.26,.42,3.6,gx-.13,Hh-.42,-.35])],[M.sheer,curtain(-1.2,.75,gx-.1,.02,2.4,.03,17)],[M.drape,curtain(-1.85,-1.2,gx-.12,.01,2.4,.045,8),curtain(.75,1.35,gx-.12,.01,2.4,.045,7)],[M.cream,rbox(.22,.27,.86,.07,gx-.36,Hh-.36,-.2)],[M.dark,box([.05,.012,.8,gx-.45,Hh-.33,-.2])]],[[.12,2.4,.65,gx-.1,0,-1.52],[.12,2.4,.6,gx-.1,0,1.05]],3);

/* desk wall */
const dz=-Z;
{const s=add(0,.22,[[M.beige,box([4.84,Hh,W,0,0,dz+W/2])],[M.plaster,box([3.3,Hh-.02,.05,.6,0,dz-.025])],[M.dark,...[-.45,.1,.72,1.35,1.95].map(x=>box([.01,Hh-.02,.004,x,0,dz-.052]))],[M.cove,box([.02,Hh-.02,.03,-1.065,0,dz-.02])]],[[4.84,Hh,W,0,0,dz+W/2]],2);
 spill(s,wash,.75,Hh-.05,-1.45,Hh/2,dz-.01,{r:[0,Math.PI,0],i:.6})}
{const x0=.78,x1=2.08,s=add(1,.34,[[M.wood,...[1.72,2.58].map(y=>box([x1-x0,.03,.32,(x0+x1)/2,y,dz-.21],1)),...[x0+.015,1.42,1.77,x1-.015].map(x=>box([.03,.86,.32,x,1.73,dz-.21])),box([.32,.025,.3,1.92,2.02,dz-.21],1),box([x1-1.42,.025,.3,(x1+1.42)/2,2.3,dz-.21],1),box([.64,.025,.3,1.1,2.3,dz-.21],1)],[M.inner,box([x1-x0,.86,.015,(x0+x1)/2,1.73,dz-.06])],[M.cream,box([.31,.55,.02,.95,1.75,dz-.36]),box([.31,.55,.02,1.265,1.75,dz-.36])],[M.strip,...[2.565,2.29].map(y=>box([x1-x0-.1,.008,.012,(x0+x1)/2,y,dz-.33]))],
  ...shirts.slice(0,5).map((m,k)=>[m,...Array.from({length:4},(_,i)=>box([.022,.17+((i*3+k)%4)*.015,.17,.86+(k*4+i)*.026,2.325,dz-.2]))]),[M.linen,...row(5,i=>[.026,.16,.17,1.84+i*.03,2.045,dz-.2]),box([.2,.05,.2,1.92,1.75,dz-.22]),at(new T.SphereGeometry(.045,20,16),1.92,1.845,dz-.22)],[M.brass,cyl(.03,.015,.13,1.9,2.37,dz-.2),cyl(.03,.035,.03,1.9,2.33,dz-.2),cyl(.035,.045,.22,1.6,1.75,dz-.2)],
  [M.tv,box([1.24,.7,.035,-.2,1.12,dz-.09])],[M.dark,box([1.1,.6,.03,-.2,1.17,dz-.065])]],[],2);
 for(const x of [1.6,1.92])spill(s,halo,.45,.9,x,2.2,dz-.07,{r:[0,Math.PI,0],i:.4})}
add(1,.38,[[M.wood,box([1.32,.045,.56,1.42,.74,dz-.3],1),box([.045,.74,.56,.782,0,dz-.3]),box([1.8,.04,.4,-.14,.5,dz-.22],1),box([1.8,.02,.4,-.14,.16,dz-.22],1),box([1.8,.33,.018,-.14,.175,dz-.02],1)],[M.cream,...[0,1,2].map(i=>box([.42,.2,.46,1.03,.05+i*.212,dz-.27])),...[0,1,2,3].map(i=>box([.442,.31,.38,-.813+i*.449,.185,dz-.22]))],[M.dark,box([1.76,.28,.3,-.14,.2,dz-.2]),box([.34,.012,.24,1.5,.786,dz-.3]),box([.1,.02,.07,1.93,.786,dz-.25])],[M.screen,(()=>{const g=new T.PlaneGeometry(.34,.215);g.rotateY(Math.PI);g.rotateX(.2);return at(g,1.5,.9,dz-.165)})()],[M.linen,box([.13,.02,.19,1.2,.786,dz-.32])]],[[1.32,.78,.56,1.42,0,dz-.3],[1.8,.54,.4,-.14,0,dz-.22]]);
// chair
{const cx=1.5,cz=1.36,seat=surf(26,12,(u,v)=>{const a=mix(-2.0,2.0,u),r=.27-.02*v;return[cx+Math.sin(a)*r,.5+v*.34*(.72+.28*Math.cos(a)),cz-Math.cos(a)*r*.92]},1.2,.4);
 const inner=surf(26,12,(u,v)=>{const a=mix(-2.0,2.0,u),r=.235-.02*v;return[cx+Math.sin(a)*r,.5+v*.34*(.72+.28*Math.cos(a)),cz-Math.cos(a)*r*.92]},1.2,.4);M.grey.side=T.DoubleSide;
 add(1,.44,[[M.grey,seat,inner,rbox(.5,.1,.5,.045,cx,.42,cz)],[M.dark,...[[-1,-1],[1,-1],[-1,1],[1,1]].map(([a,b])=>rod([cx+a*.18,.44,cz+b*.17],[cx+a*.24,0,cz+b*.24],.011))]],[[.52,.8,.5,cx,0,cz]])}

/* bed */
add(1,.12,[[M.rug,box([2.8,.018,2.3,0,0,-.4])]],[[2.8,.018,2.3,0,0,-.4]]);
const bz=-1.02;
add(1,.2,[[M.bed,...[-.8,-.4,0,.4,.8].map(x=>rbox(.41,.34,.3,.1,x,.03,bz+1.1)),...[-1,1].flatMap(s=>[-.7,-.2,.3,.8].map(z=>rbox(.27,.34,.52,.1,s*.92,.03,bz+z))),...[-.78,-.26,.26,.78].map(x=>rbox(.535,.42,.17,.08,x,.6,Z+.18)),...[-.78,-.26,.26,.78].map(x=>rbox(.535,.42,.17,.08,x,.22,Z+.18)),box([1.7,.2,2,0,.05,bz])]],[[2.1,.36,2.36,0,.03,bz],[2.1,1,.17,0,.03,Z+.18]]);
add(1,.3,[[M.linen,rbox(1.66,.27,2,.09,0,.25,bz),cloth([[-.87,.36],[-.87,.47],[-.8,.55],[-.4,.575],[0,.57],[.4,.575],[.8,.55],[.87,.47],[.87,.36]],-1.42,.02,.05,.17,2),cloth([[-.86,.47],[-.82,.575],[-.4,.605],[0,.6],[.4,.605],[.82,.575],[.86,.47]],-1.5,-1.18,.045,0,8,60,14),pillow(.74,.44,.24,-.42,.76,Z+.42,-.42,.05),pillow(.74,.44,.24,.42,.76,Z+.42,-.42,-.05),pillow(.68,.42,.23,-.43,.73,Z+.56,-.55,-.04),pillow(.68,.42,.23,.44,.73,Z+.57,-.55,.06)],
 [M.blue,pillow(.54,.32,.18,.02,.71,Z+.72,-.62,.04),cloth([[.5,.605],[.1,.612],[-.4,.612],[-.78,.6],[-.9,.5],[-1.03,.41],[-1.085,.3],[-1.1,.12],[-1.16,.03],[-1.36,.022]],-.72,-.26,.035,0,5,90,26)]],[[1.68,.26,2.02,0,.27,bz+.02],[.7,.14,.4,-.42,.53,Z+.46],[.7,.14,.4,.42,.53,Z+.46],[1.9,.045,.46,-.15,.5,-.49]]);
for(const s of [-1,1]){const x=s*1.42;add(1,.42+s*.04,[[M.cream,box([.52,.18,.38,x,.1,Z+.27]),box([.52,.18,.38,x,.29,Z+.27])],[M.dark,box([.5,.38,.34,x,.09,Z+.26])],[M.wood,box([.58,.03,.42,x,.47,Z+.26],1),box([.03,.52,.42,x-.28,.06,Z+.26]),box([.03,.52,.42,x+.28,.06,Z+.26]),box([.58,.09,.02,x,.49,Z+.06],1)],[M.dark,rbox(.11,.19,.11,.04,x,.5,Z+.25),cyl(.014,.014,.08,x,.69,Z+.25)],[M.shade,cyl(.1,.12,.17,x,.76,Z+.25)]],[[.58,.5,.42,x,0,Z+.26],cyl(.12,.12,.4,x,.5,Z+.25,18)])}
add(1,.5,[[M.dark,box([.5,.66,.03,.32,1.36,Z+.09])],[M.art,at(new T.PlaneGeometry(.45,.61),.32,1.69,Z+.108)]],[[.5,.66,.03,.32,1.36,Z+.09]],0);

/* fan and track light hang from the plaster ceiling, so they go with the bed wall */
const blades=new T.Group(),fz=-.72;
{const s=add(1,.6,[[M.dark,cyl(.06,.06,.3,0,Hh-.4,fz),box([1.3,.03,.03,0,Hh-.135,-1.35]),...[-.45,0,.45].flatMap(x=>[cyl(.04,.04,.12,x,Hh-.3,-1.35),cyl(.008,.008,.06,x,Hh-.19,-1.35)])],[M.strip,cyl(.05,.05,.012,0,Hh-.414,fz),...[-.45,0,.45].map(x=>cyl(.032,.032,.01,x,Hh-.31,-1.35))]],[],0);
 for(let i=0;i<3;i++){const b=rbox(.62,.012,.1,.005,.36,0,0);b.rotateX(.12);b.rotateY(i*Math.PI*2/3);const m=new T.Mesh(b,M.dark);m.castShadow=true;blades.add(m)}blades.position.set(0,Hh-.36,fz);s.add(blades);items[items.length-1].lay=4}
/* palm beside the console */
{const px=-1.33,pz=2.02,fr=[];for(let i=0;i<26;i++){const a=i*2.4,l=.36+rnd()*.24,b=.25+rnd()*.6;fr.push(surf(14,2,(u,v)=>{const w=(v-.5)*.075*Math.sin(Math.PI*Math.pow(u,.7))*(1-.25*Math.abs(Math.sin(u*40))),r=Math.sin(b)*l*u+.1*u*u,y=Math.cos(b)*l*u*(1.25-.45*u*b);return[px+Math.cos(a)*r-Math.sin(a)*w,.28+y,pz-.05+Math.sin(a)*r*.8+Math.cos(a)*w]}))}
 for(const g of fr){const p=g.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,Math.min(p.getZ(i),dz-.06))}
 add(1,.52,[[M.cream,cyl(.13,.1,.28,px,0,pz-.05)],[M.leaf,...fr]],[cyl(.14,.14,.26,px,0,pz-.05,18)])}

/* soft contact shadows under the furniture */
const contact=new T.MeshBasicMaterial({map:tex(128,128,null,1,(g)=>{const d=g.createImageData(128,128);for(let y=0;y<128;y++)for(let x=0;x<128;x++){const e=t=>sm(cl((1-Math.abs(t/63.5-1))/.34)),i=(y*128+x)*4;d.data[i+3]=255*e(x)*e(y)}g.putImageData(d,0,0)}),transparent:true,opacity:0,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
for(const [w,d,x,z,y] of [[2.6,2.8,0,bz,.02],[.9,.7,-1.42,Z+.3,.003],[.9,.7,1.42,Z+.3,.003],[1,3.9,wx+.12,.15,.004],[2.2,.75,-.14,dz-.2,.003],[.75,.75,1.5,1.36,.003],[.8,.8,1.03,dz-.3,.004],[.5,.5,-1.33,1.97,.005]]){const m=new T.Mesh(new T.PlaneGeometry(w,d),contact);m.rotation.x=-Math.PI/2;m.position.set(x,y,z);m.renderOrder=1;room.add(m)}

/* ---- light ---- */
const hemi=new T.HemisphereLight('#ffffff','#b8a894',.75),key=new T.DirectionalLight('#fff4e4',1.55);key.castShadow=true;key.shadow.mapSize.setScalar(small()?1024:2048);Object.assign(key.shadow.camera,{left:-4.2,right:4.2,top:4.5,bottom:-3.8,near:2,far:22});key.shadow.bias=-.0004;key.shadow.normalBias=.025;S.add(hemi,key,key.target);
const warm=[[-1.42,.98,Z+.52,1.3,2.2],[1.42,.98,Z+.52,1.3,2.2],[0,2.3,-1.5,1.9,3.6],[-1.45,1.4,.3,1.3,2.6],[.1,2.1,.9,1.5,4.4],[1.6,1.55,1.75,1,2.4]].map(([x,y,z,i,d])=>{const l=new T.PointLight('#ffb870',0,d,1.6);l.position.set(x,y,z);l.userData.i=i;room.add(l);return l});
const sh=new T.Mesh(new T.PlaneGeometry(30,30),new T.ShadowMaterial({opacity:.2}));sh.rotation.x=-Math.PI/2;sh.position.y=-.17;sh.receiveShadow=true;S.add(sh);

/* ---- layers: how far each one travels when the room comes apart (floor, furniture, walls, ceiling, lights) ---- */
const LIFT=[-1.55,-.35,.95,2.15,3.05],tags=[...sec.querySelectorAll('.lay span')];
/* ---- the same room at three hours. key: light colour, strength, position (null follows the camera) ---- */
const lin=h=>C(h),TOD={
 day:{glow:.45,sky:1.1,sheer:.42,warm:.04,wash:0,env:.42,hemi:.36,key:1.75,exp:1,x:6.6,y:7.4,z:2.6,cam:0,kc:lin('#fff3dd'),sc:lin('#e6eef6'),hc:lin('#ffffff'),bg:[186,180,172]},
 evening:{glow:1.15,sky:1.3,sheer:.7,warm:.62,wash:.5,env:.2,hemi:.2,key:1.5,exp:1.08,x:8.4,y:3.1,z:1.2,cam:0,kc:lin('#ff9550'),sc:lin('#ff9a5c'),hc:lin('#ffd9c2'),bg:[104,66,49]},
 night:{glow:1.5,sky:.05,sheer:.03,warm:1.25,wash:1,env:.16,hemi:.12,key:.2,exp:1.25,x:5,y:7.5,z:6,cam:1,kc:new T.Color('#8fa4d8'),sc:lin('#dfe8ff'),hc:lin('#ffffff'),bg:[23,18,14]}};
let hour='night';const E={},ease=(k)=>{let far=0;const g=TOD[hour];for(const n in g){const v=g[n];if(typeof v==='number'){E[n]=E[n]===undefined?v:mix(E[n],v,k);far=Math.max(far,Math.abs(E[n]-v))}else if(v.isColor){E[n]=(E[n]||v.clone()).lerp(v,k)}else E[n]=E[n]?E[n].map((a,i)=>mix(a,v[i],k)):[...v]}return far>.004};ease(1);
sec.querySelectorAll('[data-hour]').forEach(b=>b.onclick=()=>{hour=b.dataset.hour;sec.querySelectorAll('[data-hour]').forEach(x=>x.setAttribute('aria-pressed',x===b));if(calm)ease(1);dirty=true});

/* ---- finishes the visitor can change ---- */
const goal=new Map();
sec.querySelectorAll('[data-mat]').forEach(b=>b.onclick=()=>{goal.set(M[b.dataset.mat],C(b.dataset.c));b.parentElement.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));dirty=true});

/* ---- scroll, drag, camera ---- */
let w=0,h=0,p=-1,dirty=true,yaw=0,vy=0,drag=null,moved=0,pitch=0,stage=-1,live=false,mx=0,tx=0,turn=null,lastT=0;
const up=[1,1,0,0],want=[1,1,0,0],out=[[0,-1],[-1,0],[0,1],[1,0]];
const size=()=>{const a=pin.clientWidth,b=pin.clientHeight;if(a===w&&b===h)return;w=a;h=b;R.setPixelRatio(Math.min(devicePixelRatio||1,small()?1.5:1.75));R.setSize(w,h,false);cam.aspect=w/h;dirty=true};addEventListener('resize',size);size();
cv.addEventListener('pointerdown',e=>{drag=[e.clientX,e.clientY];turn=null;vy=0;cv.setPointerCapture(e.pointerId);pin.classList.add('held')});
cv.addEventListener('pointermove',e=>{if(!drag)return;const d=-(e.clientX-drag[0])*.006;yaw+=d;vy=cl(d,-.035,.035);moved=performance.now();if(e.pointerType==='mouse')pitch=cl(pitch+(e.clientY-drag[1])*.003,-.25,.4);drag=[e.clientX,e.clientY];dirty=true});
for(const n of ['pointerup','pointercancel'])cv.addEventListener(n,()=>{if(performance.now()-moved>80)vy=0;drag=null;pin.classList.remove('held')});
pin.addEventListener('pointermove',e=>{if(e.pointerType==='mouse')tx=e.clientX/w*2-1});
sec.querySelectorAll('[data-turn]').forEach(b=>b.onclick=()=>{turn=(turn??yaw)+ +b.dataset.turn;vy=0;dirty=true});
const says=[...sec.querySelectorAll('.st')],bar=$('.pg i'),lines=[];room.traverse(l=>{if(l.isLineSegments)lines.push([l.geometry,l.geometry.attributes.position.count])});
const day=[186,180,172],sunny=C('#fff4e4'),plainSky=C('#e6eef6'),white=C('#ffffff'),q=new T.Vector3(),v3=new T.Vector3();
function paint(now){
 const s=p*6,dt=Math.min(.05,(now-lastT)/1000||.016);lastT=now; // 0 plan, 1 walls, 2 furniture, 3 materials, 4 layers, 5 light
 const rise=sm(seg(s,.65,1.6)),lit=sm(seg(s,5.05,5.6)),open=sm(seg(s,3.85,4.4))*(1-sm(seg(s,4.72,5.12)));if(ease(1-Math.exp(-dt*3.2)))dirty=true;
 // camera: straight above for the plan, then down to a corner view
 const el=mix(1.5698,.52,sm(seg(s,.65,1.7)))-.08*sm(seg(s,5,5.7))-.16*open+pitch*rise,az=mix(0,.72,sm(seg(s,.65,1.7)))+.16*(Math.min(s,3.9)-2+Math.max(0,s-4.9)*.6)*rise*.35+(yaw+mx*.07)*rise,r=mix(14.6,16.4,rise)*(w/h<.8?mix(1.72,2.02,rise)*.46/(w/h):w/h<1.25?1.3:1)-lit*.8;const rr=r*(1+open*(small()?.3:.46));
 // a wall drops once only its outside would be seen
 out.forEach((n,i)=>{const d=n[0]*Math.sin(az)+n[1]*Math.cos(az);if(d>.15)want[i]=0;else if(d<.09)want[i]=1;up[i]=calm?want[i]:mix(up[i],want[i],1-Math.exp(-dt*7));if(Math.abs(up[i]-want[i])<.002)up[i]=want[i];else dirty=true});
 U.up.value.set(...up.map((u,i)=>u*(i<2?1:seg(s,1,1.6))));
 for(const it of items){const a=it.stage?seg(s,1.75+it.delay*.9,2.2+it.delay*.9):seg(s,.8+it.delay,1.4+it.delay),k=(a<=0?0:a>=1?1:it.stage?back(a):sm(a))*(it.side<0?1:sm(up[it.side]));it.g.scale.y=Math.max(.0015,k);it.solid.visible=k>.004;it.g.position.y=LIFT[it.lay]*open}
 ground.position.y=LIFT[0]*open;sh.position.y=-.17+LIFT[0]*open;
 U.flat.value=1-sm(seg(s,.85,1.55));U.sweep.value=mix(-5.2,6,seg(s,2.95,3.75));line.opacity=1-sm(seg(s,1.5,3.1));line.visible=line.opacity>.01;
 const dr=calm?1:seg(s,0,.45);for(const [g,n] of lines)g.setDrawRange(0,Math.ceil(n*dr/2)*2);
 glows.forEach(([m,i])=>m.emissiveIntensity=i*mix(.5,E.glow,lit));M.sky.emissiveIntensity=mix(.7,E.sky,lit);M.sheer.emissiveIntensity=mix(.25,E.sheer,lit);M.sky.emissive.copy(plainSky).lerp(E.sc,lit);M.sheer.emissive.copy(M.sky.emissive);warm.forEach(l=>l.intensity=l.userData.i*mix(.06,E.warm,lit)*seg(s,3,3.6)*(1-open));washes.forEach(([m,i])=>m.opacity=i*lit*E.wash);contact.opacity=mix(.2,.5,seg(s,3,3.7))*sm(seg(s,2,2.7))*(1-Math.min(1,open*4));
 all.forEach(m=>m.envMapIntensity=mix(.4,E.env,lit));
 hemi.intensity=mix(.34,E.hemi,lit);hemi.color.copy(white).lerp(E.hc,lit);key.intensity=mix(1.12,E.key,lit);key.color.copy(sunny).lerp(E.kc,lit);
 v3.set(Math.sin(az+.2)*7.8,7.5,Math.cos(az+.2)*7.8);const own=(1-E.cam)*lit;key.position.set(mix(v3.x,E.x,own),mix(v3.y,E.y,own),mix(v3.z,E.z,own));
 sh.material.opacity=.2*(1-U.flat.value)*(1-lit*E.cam);R.toneMappingExposure=mix(.98,E.exp,lit);
 const bg=day.map((c,i)=>Math.round(mix(c,E.bg[i],lit)));pin.style.backgroundColor=`rgb(${bg})`;pin.classList.toggle('dark',bg[0]<140);
 q.set(0,mix(0,1.0,rise)+open*.75,0);
 cam.position.set(q.x+Math.sin(az)*Math.cos(el)*rr,q.y+Math.sin(el)*rr,q.z+Math.cos(az)*Math.cos(el)*rr);cam.up.set(0,1,0);cam.lookAt(q);
 const ox=small()?.035*w*open:-.17*w,oy=small()?(.035-.04*seg(s,3.6,4.2)-.03*seg(s,4.7,5.2))*h:.03*h;cam.setViewOffset(w,h,ox,oy,w,h);
 if(s>2.2&&!calm)blades.rotation.y=now*.0011;
 R.render(S,cam);
 // names beside the layers, each at the height of its own layer
 if(tags.length){const at=[-.1,.35,1.4,2.75,2.5],ex=small()?w-14:Math.min(w-40,w*.5-ox+h*.52);tags.forEach((t,i)=>{v3.set(0,at[i]+LIFT[i]*open,0).project(cam);t.style.opacity=cl(open*2.4-1.2);t.style.transform=`translate(${ex}px,${(1-v3.y)*h/2}px) translate(-100%,-50%)`})}
 const n=Math.min(5,Math.floor(s+.12));if(n!==stage){stage=n;says.forEach((x,i)=>{x.classList.toggle('on',i===n);x.setAttribute('aria-hidden',i!==n)});pin.classList.toggle('tools',n>=3);pin.classList.toggle('hours',n===5)}
 bar.style.transform=`scaleX(${cl(s/5.7)})`;
}
const see=new IntersectionObserver(e=>live=e[e.length-1].isIntersecting,{rootMargin:'0px'});see.observe(sec);
/* before anyone arrives: hand all materials to the graphics chip, then show it one piece per frame in a single
   pixel, so nothing has to be prepared while the visitor scrolls */
let warming=!calm;if(warming){items.forEach(it=>it.solid.visible=true);cam.position.set(7,8,7);cam.lookAt(0,0,0);R.setScissor(0,0,1,1);R.setScissorTest(true);R.compile(S,cam);let i=0;
 const step=()=>{if(!warming)return;if(i>=items.length){warming=false;R.setScissorTest(false);dirty=true;return}items.forEach((it,j)=>it.solid.visible=j===i);i++;R.render(S,cam);setTimeout(step,24)};setTimeout(step,500)}
(function loop(now){requestAnimationFrame(loop);if(!live)return;
 const r=sec.getBoundingClientRect(),t=calm?.96:cl(-r.top/(r.height-h)),o=p;p=p<0?t:Math.abs(t-p)<.0002?t:mix(p,t,.14);
 if(turn!==null){yaw=mix(yaw,turn,.1);if(Math.abs(turn-yaw)<.003)turn=null;dirty=true}else if(!drag&&Math.abs(vy)>.0004){yaw+=vy;vy*=.93;dirty=true}
 const m=calm?0:tx;mx=mix(mx,m,.05);if(warming){warming=false;R.setScissorTest(false);dirty=true}if(Math.abs(mx-m)>.003)dirty=true;
 goal.forEach((c,m)=>{m.color.lerp(c,.1);dirty=true;if(Math.abs(m.color.r-c.r)+Math.abs(m.color.g-c.g)+Math.abs(m.color.b-c.b)<.002)goal.delete(m)});
 if(dirty||o!==p||(p>.44&&!calm)){R.shadowMap.autoUpdate=!small()||dirty||o!==p;dirty=false;paint(now||0)}})(0);
sec.classList.add('ready');
};
