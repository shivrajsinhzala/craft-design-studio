/* Added features. Each block runs only on pages that have its markup. */
{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
document.documentElement.classList.add('js');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,cl=(t,a=0,b=1)=>Math.max(a,Math.min(b,t)),mix=(a,b,t)=>a+(b-a)*t,seg=(p,a,b)=>cl((p-a)/(b-a)),sm=t=>t*t*(3-2*t);
const near=(el,f,m='60% 0px')=>new IntersectionObserver((e,o)=>{if(e.some(x=>x.isIntersecting)){o.disconnect();f()}},{rootMargin:m}).observe(el);
const live=[];let H=innerHeight;addEventListener('resize',()=>H=innerHeight);
// one loop for everything that follows the scroll; a section works only while it is on screen
const follow=(el,f)=>{const o={el,f,on:false};new IntersectionObserver(e=>o.on=e[e.length-1].isIntersecting,{rootMargin:'10%'}).observe(el);live.push(o)};
const loop=now=>{for(const o of live)if(o.on)o.f(o.el.getBoundingClientRect(),now);requestAnimationFrame(loop)};

/* WhatsApp button: after the first screen, and out of the way of the brief and the footer */
const wa=$('#wa');if(wa){wa.href+='?text='+encodeURIComponent(wa.dataset.msg);const hide=new Set(),io=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?hide.add(e.target):hide.delete(e.target));set()});const set=()=>wa.classList.toggle('on',scrollY>H*.7&&!hide.size);
 $$('#form,footer.foot,.cta,#rev').forEach(x=>io.observe(x));addEventListener('scroll',set,{passive:true});set()}

/* guided brief */
const form=$('#form');if(form&&form.classList.contains('brief')){
 const qs=$$('fieldset',form),bk=$('.bk',form),nx=$('.nx',form),num=$('.bnum',form),d=form.dataset,key='craft-brief';let at=0;
 const val=n=>form.elements[n]&&form.elements[n].value.trim();
 const write=()=>{const n=val('name'),t=[d.hi+(n?', '+d.me.replace('{name}',n):'')+'.'];qs.slice(0,3).forEach(q=>{const v=val(q.dataset.n);if(v)t.push(q.dataset.k+': '+v)});if(val('note'))t.push(val('note'));const m=t.join('\n');$('.bmsg',form).textContent=m;$('#send').href='https://wa.me/918758395671?text='+encodeURIComponent(m);
  const r=form.elements.size,i=[...r].findIndex(x=>x.checked);$('.size g',form).style.transform=`scale(${[.34,.52,.74,1,.6][i]??.6})`;
  try{sessionStorage.setItem(key,JSON.stringify({at,v:Object.fromEntries(['room','size','look','name','note'].map(k=>[k,val(k)]))}))}catch(e){}};
 const go=(i,focus)=>{at=cl(i,0,qs.length-1);qs.forEach((q,j)=>q.classList.toggle('on',j===at));bk.disabled=!at;nx.hidden=at===qs.length-1;num.textContent=`${at+1} / ${qs.length}`;form.style.setProperty('--p',(at+1)/qs.length);write();if(focus){const f=$('input:checked,input,textarea',qs[at]);f&&f.focus({preventScroll:true});const y=form.getBoundingClientRect().top;if(y<0||y>H*.6)form.scrollIntoView({block:'start',behavior:calm?'auto':'smooth'})}};
 try{const o=JSON.parse(sessionStorage.getItem(key));if(o){for(const k in o.v)if(o.v[k]&&form.elements[k])form.elements[k].value=o.v[k];at=o.at}}catch(e){}
 form.addEventListener('input',write);form.onsubmit=e=>{e.preventDefault();go(at+1,true)};bk.onclick=()=>go(at-1,true);
 // a tap answers and moves on; arrow keys only choose, so keyboard users press Next
 let tapped=false;form.addEventListener('pointerdown',e=>tapped=!!e.target.closest('label'));form.addEventListener('keydown',()=>tapped=false);
 form.addEventListener('click',e=>{if(e.target.type==='radio'&&tapped){const i=at;setTimeout(()=>{if(at===i)go(i+1,true)},340)}});
 go(at)}

/* clay to finished */
$$('.clay').forEach(c=>{const r=$('input',c);let own=false;const set=v=>{c.style.setProperty('--v',v+'%')};r.addEventListener('input',()=>{own=true;set(r.value)});
 if(calm){set(50);return}set(96);r.value=96;new IntersectionObserver((e,o)=>{if(!e[e.length-1].isIntersecting)return;o.disconnect();const t0=performance.now();(function f(n){if(own)return;const t=cl((n-t0)/2300),v=t<.7?mix(96,24,sm(t/.7)):mix(24,50,sm((t-.7)/.3));set(v);r.value=v;if(t<1)requestAnimationFrame(f)})(t0)},{threshold:.45}).observe(c)});

/* line drawings: rows draw themselves once, the large one follows the scroll */
$$('.draw').forEach(s=>{if(calm)return;const ps=$$('path',s),n=ps.length,L=9,put=p=>ps.forEach((x,i)=>{const q=cl((p*(n+L)-i)/L);if(x._q===q)return;x._q=q;if(x.classList.contains('p')){x.style.opacity=q>=1?1:0;return}x.style.strokeDashoffset=1-q;x.style.strokeDasharray=q>=1?'none':'';x.style.fillOpacity=q>=1?1:0});put(0);
 if(s.closest('#way')){s._put=put;return}
 if(s.closest('.big')){let m=0;follow(s,r=>{m=Math.max(m,cl((H*.92-r.top)/(H*.35+r.height*.55)));put(m)})}
 else new IntersectionObserver((e,o)=>{if(!e[e.length-1].isIntersecting)return;o.disconnect();const t0=performance.now();(function f(k){const t=cl((k-t0)/2200);put(t);if(t<1)requestAnimationFrame(f)})(t0)},{threshold:.3}).observe(s)});

/* scattered overview */
const sc=$('#scatter');if(sc){const as=$$('a',sc),p=$('p',sc),say=p.textContent;let tx=0,ty=0,x=0,y=0;
 new IntersectionObserver((e,o)=>{if(e[e.length-1].isIntersecting){sc.classList.add('on');o.disconnect()}},{threshold:.18}).observe(sc);
 const pick=a=>{sc.classList.toggle('pick',!!a);as.forEach(b=>b.classList.toggle('me',!!a&&b.dataset.p===a.dataset.p));p.textContent=a?a.dataset.p:say};
 if(matchMedia('(hover:hover) and (min-width:861px)').matches)as.forEach(a=>{a.addEventListener('mouseenter',()=>pick(a));a.addEventListener('mouseleave',()=>pick());a.addEventListener('focus',()=>pick(a));a.addEventListener('blur',()=>pick())});
 sc.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){tx=e.clientX/innerWidth*2-1;ty=e.clientY/H*2-1}});
 if(!calm)follow(sc,r=>{x=mix(x,tx,.06);y=mix(y,ty,.06);const s=(r.top+r.height/2-H/2)/H,wide=innerWidth>860;as.forEach(a=>{const d=+a.dataset.d;a.style.setProperty('--dx',(wide?-x*d*52:0)+'px');a.style.setProperty('--dy',((wide?-y*d*30:0)+s*d*(wide?150:60))+'px')})})}

/* apartment film */
const film=$('#film');if(film){
 const pin=$('.fpin',film),v=$('video',pin),[L,C,R]=$$('.nw',pin),head=$('.fhead',pin),name=$('.fname',pin),nb=$('b',name),list=$('.frooms',pin),cv=$('canvas',pin),cx=cv.getContext('2d'),bs=$$('button',list),cut=bs.map(b=>+b.dataset.t),END=15.55,A=.17,B=.97;
 let ready=false,cur=0,room=-1,seen=-1;cv.width=18;cv.height=32;const fade=cx.createRadialGradient(0,0,1,0,0,1e1);fade.addColorStop(0,'#000');fade.addColorStop(1,'transparent');
 const glow=new Map([L,C,R].map(n=>{const i=document.createElement('i');i.className='nwg';pin.insertBefore(i,L);return[n,i]}));
 const paint=src=>{try{cx.globalCompositeOperation='source-over';cx.drawImage(src,0,0,18,32);cx.globalCompositeOperation='destination-in';cx.fillStyle=fade;cx.save();cx.translate(9,16);cx.scale(.88,1.56);cx.fillRect(-11,-11,22,22);cx.restore()}catch(e){}};let painted=0;const im=new Image;im.onload=()=>paint(im);
 // the whole clip is held in memory, so moving back and forth never waits for the network
 near(film,()=>{v.poster=im.src=v.dataset.poster;$$('img',pin).forEach(i=>{i.loading='eager';i.decode?.().catch(()=>{})});const ok=()=>{ready=true;const p=v.play();p&&p.then(()=>v.pause()).catch(()=>{})};v.addEventListener('loadeddata',ok,{once:true});
  const plain=()=>{v.src=v.dataset.src;v.preload='auto';v.load()};fetch(v.dataset.src).then(r=>r.ok?r.blob():Promise.reject()).then(b=>{v.addEventListener('error',()=>{if(v.src.startsWith('blob:'))plain()},{once:true});v.src=URL.createObjectURL(b);v.preload='auto';v.load()}).catch(plain)},'300% 0px');
 v.addEventListener('seeked',()=>{const n=performance.now();if(innerWidth<861||n-painted<160)return;painted=n;paint(v)});
 const show=i=>{if(i===room)return;room=i;bs.forEach((b,j)=>b.setAttribute('aria-current',j===i));if(i<0)return;nb.textContent=bs[i].textContent;name.classList.remove('in');void name.offsetWidth;name.classList.add('in')};
 const put=(el,s,x,y,l,g)=>{const k=[s,x,y,l,g].map(n=>n.toFixed(3)).join();if(el._k===k)return;el._k=k;const at=`translate(-50%,-50%) translate(${x}px,${y}px) `,i=glow.get(el);el.style.transform=at+`scale(${s})`;el.style.opacity=mix(.1,1,l);i.style.transform=at+`scale(${s*4})`;i.style.opacity=l*(innerWidth<861?1-g:1);const no=l<.004&&g>.5?'hidden':'visible';el.style.visibility=i.style.visibility=no};let rad='';
 const state=t=>{const W=pin.clientWidth,h=pin.clientHeight,ph=W<861,g=sm(seg(t,.05,A)),out=0,w=C.offsetWidth,s0=ph?.5:.6,gap=ph?W*.56:w*s0+W*.05,l=[seg(t,-.02,.012),seg(t,-.03,.0),seg(t,-.01,.022)].map(x=>calm?1:x);
  const s=mix(s0,1,g),y0=-h*(ph?.13:.09);put(C,s,0,mix(y0,ph?0:h*.03,g),l[1],g);put(L,s0*mix(1,1.5,g),-gap-g*W*.7,y0*(1-g),l[0]*(1-g),g);put(R,s0*mix(1,1.5,g),gap+g*W*.7,y0*(1-g),l[2]*(1-g),g);
  if(ph){const q=mix(50,0,seg(g,.6,1)).toFixed(1),b=`${q}vw ${q}vw 0 0`;if(b!==rad)C.style.borderRadius=rad=b}
  const hv=1-seg(t,.05,.11);head.style.opacity=hv;head.style.visibility=hv?'visible':'hidden';const on=seg(t,.13,.17);name.style.opacity=on;list.style.opacity=on;list.style.visibility=on?'visible':'hidden'};
 if(calm){state(.0);name.hidden=true;list.hidden=true}else follow(film,r=>{const t=cl(-r.top/(r.height-H));const pre=r.top>0?-r.top/H*.06:0;if(t!==seen||pre){seen=t;state(t+pre)}
  const want=seg(t,A-.02,B)*END;cur=Math.abs(want-cur)<.004?want:mix(cur,want,.2);show(t>.12?cut.findLastIndex(c=>cur>=c-.01):-1);if(ready&&!v.seeking&&Math.abs(v.currentTime-cur)>.02)v.currentTime=cur});
 bs.forEach((b,i)=>b.onclick=()=>{const y=film.getBoundingClientRect().top+scrollY,t=mix(A-.02,B,(cut[i]+.12)/END);scrollTo({top:y+t*(film.offsetHeight-H),behavior:'auto'})});
 const box=$('#reel'),bv=$('video',box);$('[data-watch]',film).onclick=()=>{if(!bv.src){bv.poster=bv.dataset.poster;bv.src=bv.dataset.src}box.showModal();bv.play().catch(()=>{})};const shut=()=>box.close();$('button',box).onclick=shut;box.addEventListener('close',()=>bv.pause());box.addEventListener('click',e=>{if(e.target===box)shut()})}

/* reveals: every text block, row and picture below the first screen arrives once, a few at a time */
if(!calm){
 const E='cubic-bezier(.16,1,.3,1)',words=(el,base=0)=>{if(el.children.length)return;const t=el.textContent.trim();el.textContent='';t.split(/\s+/).forEach((w,i)=>{if(i)el.append(' ');const o=document.createElement('span'),n=document.createElement('span');o.className='w';n.textContent=w;n.style.transitionDelay=base+i*32+'ms';o.append(n);el.append(o)})};
 const no='#fly,#model,#film,#scatter,.hero,form,dialog,.up,.draw,.clay,.ph,header,[hidden],.end,.walk',pick='p,h2,h3,li,dt,dd,dl>div,blockquote,summary,details,table,figcaption,.post,.svc,.blk,.cap,.strip,.clay,.toc,.find,.go,.who a,.cols>div,.next .g,form';
 const all=$$('main '+pick.split(',').join(',main ')+',footer '+pick.split(',').join(',footer ')),set=new Set(all.filter(x=>!x.parentElement.closest(no)&&!x.matches('.up,.draw')&&!x.querySelector('.up,.ph')));
 const list=[...set].filter(x=>{for(let p=x.parentElement;p;p=p.parentElement)if(set.has(p))return false;return x.getBoundingClientRect().top>H*.96});
 const io=new IntersectionObserver(es=>{let n=0;for(const e of es){const x=e.target;if(!e.isIntersecting){if(e.boundingClientRect.bottom<0&&x.classList.contains('rv')){x.classList.remove('rv');x.classList.add('go2');io.unobserve(x)}continue}io.unobserve(x);x.classList.remove('rv');
   if(x.classList.contains('ws')){x.classList.add('go2');continue}
   const big=x.matches('.strip,.clay,form');x.animate([{opacity:0,transform:`translateY(${big?60:34}px)`},{opacity:1,transform:'none'}],{duration:big?1300:1000,delay:Math.min(n++,7)*75,easing:E,fill:'backwards'})}},{rootMargin:'0px 0px -7% 0px'});
 list.forEach(x=>{if(x.matches('.lead')&&!x.children.length){words(x);x.classList.add('ws')}else x.classList.add('rv');io.observe(x)});
 // a picture opens when it is itself in view, not when its whole row starts
 const pic=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting||e.boundingClientRect.bottom<0){pic.unobserve(e.target);$('.ph',e.target)?.classList.add('in2')}}),{rootMargin:'0px 0px -12% 0px'});$$('.ph').forEach(x=>{if(!x.closest('.say'))pic.observe(x.parentElement)})}

/* footer: a slow, endless walk past drawn rooms, joined by the yellow door of the logo */
const walk=$('.walk');if(walk)near(walk,()=>{
 const l=d=>`<path d="${d}"/>`,y=d=>`<path class="y" d="${d}"/>`,f=d=>`<path class="f" d="${d}"/>`;
 const shell=(w,s)=>`<svg viewBox="0 0 ${w} 400" style="--w:${w}">${l(`M0 24H${w}M0 372H${w}`)}<path class="t" d="M0 362H${w}"/>${s}</svg>`;
 const door=i=>shell(210,`${l('M40 372V104H170V372M30 372V94H180V372')}<path class="lit" d="M42 371V106H168V371Z"/><g class="leaf" style="animation-delay:${-i*2.3}s"><path class="s" d="M42 106H168V371H42Z"/><circle cx="150" cy="244" r="5"/></g>`);
 const rooms=[
  shell(760,`${l('M250 24V92')}<g class="sw">${l('M0 0V70')}${y('M-46 112Q-40 70 0 70Q40 70 46 112Z')}</g>${l('M330 86H470V186H330ZM330 160L372 122L402 150L428 130L470 166')}${f('M214 372V262Q214 236 240 236H520Q546 236 546 262V372')}${f('M184 372V292Q184 272 206 272Q228 272 228 292V322H532V292Q532 272 554 272Q576 272 576 292V372Z')}${l('M380 236V322')}<g class="y">${l('M262 262L306 256L312 300L268 306Z')}</g>${l('M650 372V190M622 372H678')}<path class="y glow" d="M618 190L634 138H666L682 190Z"/>${l('M96 372L104 318H140L148 372Z')}<g class="leafs">${l('M122 318Q118 250 84 226M122 318Q124 236 128 204M122 318Q130 262 162 238M122 318Q112 284 80 276M122 318Q134 288 166 284')}</g>`),
  shell(780,`${l('M390 24V58')}<g class="fan">${l('M-96 0H-14M14 0H96')}<circle r="13"/></g>${l('M70 90H210V250H70ZM140 90V250M70 170H210')}<g class="sky"><circle class="y" cx="140" cy="170" r="22"/></g>${f('M260 372V206Q260 184 284 184H556Q580 184 580 206V372')}${l('M340 184V272M420 184V272M500 184V272')}${f('M246 372V300Q246 282 266 282H574Q594 282 594 300V372Z')}${f('M286 284Q282 246 318 246H378Q412 246 408 284Z')}${f('M432 284Q428 246 462 246H522Q558 246 554 284Z')}<path class="s" d="M246 318H594V346H246Z"/>${l('M626 372V300H712V372M626 336H712M660 318H678M660 354H678M669 300V268')}<path class="y glow" d="M640 268L652 228H686L698 268Z"/>`),
  shell(800,`${[260,400,540].map((x,i)=>`<g class="sw" style="--x:${x}px;--d:${-i*.7}s">${l('M0 -24V56')}${y('M-26 88L-14 56H14L26 88Z')}</g>`).join('')}${f('M170 372V262H630V372Z')}${f('M154 246H646V262H154Z')}${l('M286 262V372M400 262V372M514 262V372')}${l('M60 110H140M60 170H140M72 110V84H92V110M104 110V74H126V110M70 170V142H98V170M110 170V150H130V170')}<g class="y">${l('M446 246V214Q446 206 454 206H490Q498 206 498 214V246ZM498 216Q516 216 516 228Q516 238 498 238')}</g><g class="steam">${l('M462 196Q454 184 462 172Q470 160 462 148M482 196Q474 184 482 172Q490 160 482 148')}</g>${[230,344,458,572].map(x=>l(`M${x-26} 300H${x+26}M${x-20} 300L${x-26} 372M${x+20} 300L${x+26} 372M${x-23} 340H${x+23}`)).join('')}${l('M690 372V60H770V372M690 200H770M704 150V180M704 220V250')}`),
  shell(760,`${l('M60 60V230M60 60H160V230H60M60 116H160M60 172H160M76 116V82H88V116M94 116V76H106V116M120 116V90H142V116M80 172V140H112V172M122 172V148H134V172')}<circle cx="600" cy="112" r="42"/><g class="hand">${l('M0 0V-30')}</g><g class="hand slow">${l('M0 0V-20')}</g>${f('M250 96H470V226H250Z')}${l('M340 226V256M380 226V256M322 256H398')}<g class="cube">${l('M320 180V134L360 116L400 134V180L360 200ZM320 134L360 152L400 134M360 152V200')}</g>${f('M190 256H610V272H190Z')}${l('M206 272V372M594 272V372M500 272V332H594M500 302H594M540 287H554M540 317H554')}<path class="y glow" d="M206 214L238 190L250 206L222 232Z"/>${l('M214 224L198 256')}${f('M320 288Q320 210 350 210H372Q402 210 402 288Z')}${l('M361 288V340M326 356L361 340L396 356M326 356V366M396 356V366')}`)];
 const row=rooms.map((r,i)=>door(i)+r).join('');walk.innerHTML=`<div class="track">${row}${row}</div>`;
 new IntersectionObserver(e=>walk.classList.toggle('go3',e[e.length-1].isIntersecting)).observe(walk)},'50% 0px');

/* scroll cue: appears when someone stops where there is more to scroll through */
const cue=$('#cue');if(cue){const pins=['#fly','#model','#film'].map(s=>$(s)).filter(Boolean);let t=0,first=true;
 const more=()=>{if($('nav.on')||$('dialog[open]'))return false;if(scrollY<H*.25){cue.dataset.at='fly';return true}return pins.some(s=>{const r=s.getBoundingClientRect(),ok=r.top<=H*.1&&r.bottom>H*1.3;if(ok)cue.dataset.at=s.id;return ok})};
 const wait=()=>{clearTimeout(t);t=setTimeout(()=>{if(more())cue.classList.add('on')},first?1600:1300);first=false},hide=()=>{cue.classList.remove('on');wait()};
 addEventListener('scroll',hide,{passive:true});cue.onclick=()=>scrollBy({top:H*.9,behavior:calm?'auto':'smooth'});wait()}
if(live.length)requestAnimationFrame(loop);
}
