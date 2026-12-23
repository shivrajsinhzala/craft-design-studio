/* Footer: a slow walk through a Craft home, drawn like an architect's section. White line, one yellow.
   Rooms are still pictures; only the fan, doors, curtains, steam, clock and screen move, each on its own
   layer, so the browser never redraws a room. */
{
const K='#17120e',Y='#eac645',p1='pathLength="1"',
 B=(x,y,w,h,r=0,c='m')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" class="${c}" ${p1}/>`,
 C=(d,c='m')=>`<path d="${d}" class="${c}" ${p1}/>`,
 l=d=>C(d,'l'),t=d=>C(d,'t'),
 E=(x,y,a,b=a,c='m')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" class="${c}" ${p1}/>`,
 N=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const glow=(x,y,a,b=a,o=.5)=>`<g class="late"><ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="url(#wg)" opacity="${o}"/></g>`;
const at=(x,y,w,h,c,s,st='')=>`<div class="${c}" style="--x:${x};--y:${y};--w:${w};--h:${h};${st}">${s}</div>`;
const pic=(w,h,s)=>`<svg viewBox="0 0 ${w} ${h}">${s}</svg>`;
const hatch=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#wh)"/>`;
const slats=(x,y,w,h)=>t(N(Math.floor(w/12)+1,i=>`M${x+i*12} ${y}V${y+h}`));
/* one room between two cut walls */
const room=(w,s,over='')=>`<div class="wr" style="--w:${w}">${pic(w,400,
 t(`M14 336H${w}`)+s+`<rect width="${w}" height="16" fill="${K}"/><rect y="364" width="${w}" height="36" fill="${K}"/><rect width="14" height="400" fill="${K}"/>`+
 hatch(0,2,w,12)+hatch(0,365,w,18)+hatch(1,16,12,348)+l(`M0 1H${w}M14 15H${w}M14 364H${w}M0 384H${w}M0 15V364M14 15V364`))}${over}</div>`;
const leaf='M0 0C-13 -32 -11 -76 0 -102C11 -76 13 -32 0 0Z';
const plant=(x,y,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})">`+[-64,66,-44,46,-23,24,0].map(a=>`<g transform="rotate(${a})">${C(leaf)}${t('M0 -8V-92M0 -34l-7 -12M0 -34l7 -12M0 -56l-7 -12M0 -56l7 -12')}</g>`).join('')+C('M-25 -6H25L18 52H-18Z')+t('M-23 6H23')+'</g>';
const win=(x,y,w,h)=>B(x-7,y-7,w+14,h+14)+B(x,y,w,h)+C(`M${x+w*.7} ${y+h*.14}a15 15 0 1 0 14 21a12 12 0 0 1 -14 -21Z`,'y')+N(8,i=>`<circle cx="${x+w*((i*.37+.12)%.94)}" cy="${y+h*((i*.23+.09)%.55)}" r="1.4" fill="#f6f4f1"/>`)+
 t(`M${x} ${y+h*.76}h${w*.2}v-${h*.12}h${w*.18}v${h*.18}h${w*.14}v-${h*.24}h${w*.2}v${h*.15}H${x+w}`)+N(6,i=>`<rect x="${x+w*(.07+i*.155)}" y="${y+h*(.84+(i%3)*.045)}" width="4" height="5" fill="${Y}"/>`)+l(`M${x+w/2} ${y}V${y+h}`)+B(x-14,y+h+7,w+28,6);
const curtain=(x,y,w,h,k,d=0)=>at(x,y,w,h,'wcurt',pic(w,h,C(`M1.5 2H${w-1.5}V${h-4}${N(5,i=>`q-${(w-3)/10} 5 -${(w-3)/5} 0`)}Z`)+t(N(4,i=>`M${(i+1)*w/5} 4V${h-6}`))),`--k:${k};animation-delay:-${d}s`);
const rail=(a,b,y)=>l(`M${a} ${y}H${b}`)+E(a,y,3.5,3.5,'y')+E(b,y,3.5,3.5,'y');
const lamp=(x,y)=>glow(x,y+18,86,80)+l(`M${x} ${y+38}V${y+70}M${x-14} ${y+70}H${x+14}`)+C(`M${x-15} ${y}H${x+15}L${x+25} ${y+38}H${x-25}Z`,'y');
const pend=(x,y)=>glow(x,y+38,104,92,.55)+l(`M${x} 15V${y}`)+C(`M${x-7} ${y}H${x+7}L${x+27} ${y+30}H${x-27}Z`,'y');
const books=(x,y,a)=>{let p=x;return a.map(([w,h,c])=>{const s=B(p,y-h,w,h,1,c?'y':'m')+(c?'':t(`M${p} ${y-h+6}H${p+w}`));p+=w;return s}).join('')};
const drawer=(x,y,w,h,n)=>B(x,y,w,h,3)+N(n,i=>(i?l(`M${x} ${y+i*h/n}H${x+w}`):'')+t(`M${x+w/2-7} ${y+(i+.5)*h/n}h14`));
const frame=(x,y,w,h,s)=>B(x-8,y-8,w+16,h+16)+B(x,y,w,h,0,'n')+s;
const vase=(x,y)=>C(`M${x-7} ${y}q-13 -22 -1 -34h16q12 12 -1 34Z`)+l(`M${x} ${y-34}q-12 -20 -9 -32M${x} ${y-34}q9 -20 17 -26M${x} ${y-34}v-36`)+E(x-9,y-68,4,4,'y')+E(x+18,y-61,4,4,'y')+E(x,y-73,4,4,'y');

const door=(x,y,w,h,d)=>B(x-9,y-9,w+18,h+9)+B(x,y,w,h);
const doorway=(x,y,w,h,d)=>at(x,y,w,h,'wdoor',pic(w,h,`<rect width="${w}" height="${h}" fill="#f4e6bd"/>`+`<g class="ink">${l(`M0 ${h-24}H${w}`)}${B(w*.36,h*.2,w*.4,h*.19,0,'n')}${t(`M${w*.36} ${h*.35}l16 -20l12 12l9 -8l12 14`)}${l(`M${w*.3} ${h-66}H${w*.86}M${w*.36} ${h-66}V${h-12}M${w*.8} ${h-66}V${h-12}`)}${l(`M${w*.52} ${h-66}l-4 -22h20l-4 22M${w*.58} ${h-88}q-12 -14 -9 -28M${w*.58} ${h-88}q8 -16 16 -20M${w*.58} ${h-88}v-34`)}</g>`)+
 `<div class="wleaf" style="animation-delay:-${d}s">${pic(w,h,`<rect width="${w}" height="${h}" fill="${Y}"/><g class="ink">${t(`M13 15H${w-13}V${h*.44}H13ZM13 ${h*.44+16}H${w-13}V${h-16}H13Z`)}</g><circle cx="${w-15}" cy="${h*.53}" r="5.5" fill="${K}"/>`)}</div>`);
/* hall: the logo and its yellow door */
const hall=(d,mark)=>room(430,(mark?`<svg x="50" y="78" width="146" height="137" viewBox="0 20 630 590" color="#f6f4f1"><use href="#mark"/></svg>`
  :frame(66,84,108,104,E(140,112,14,14,'y')+l('M66 158Q96 122 126 156T174 142')+t('M66 172Q98 140 130 170T174 160')))+
 B(48,288,144,9,2)+l('M58 297V364M182 297V364')+l('M58 336H182')+books(80,336,[[9,24,1],[8,20],[11,26],[7,21],[9,24]])+(mark?vase(120,288):lamp(120,218))+door(244,92,126,272),doorway(244,92,126,272,d));

/* living room */
const living=room(960,slats(306,16,384,320)+l('M306 15V336M690 15V336')+
 frame(394,78,88,108,l('M394 164Q424 100 448 140T482 118')+t('M394 176Q428 124 450 156T482 140')+E(424,104,11,11,'y'))+frame(514,78,88,108,l('M556 78Q524 122 562 146T602 186')+t('M570 78Q540 118 574 140T602 164')+l('M522 170h26M522 178h18'))+
 win(772,72,128,186)+rail(738,934,50)+
 l('M322 356V364M664 356V364')+N(3,i=>B(336+i*106,218,102,84,18))+l(N(3,i=>`M${387+i*106} 226V286`)).replace('"l"','"t"')+
 B(330,288,328,34,10)+l('M439 290V320M549 290V320')+B(302,256,44,100,18)+B(644,256,44,100,18)+B(344,320,302,36,4)+t('M308 276Q324 262 340 276M650 276Q666 262 682 276M352 330H638')+
 `<g transform="rotate(-9 384 266)">${B(358,240,50,50,9,'y')}</g><g transform="rotate(8 610 268)">${B(584,242,50,50,9)}${t('M592 254H626M592 266H626M592 278H626')}</g>`+
 C('M464 289Q460 262 494 260Q532 258 540 278Q544 289 536 289Z')+C('M461 270L459 254L469 260Q475 258 480 260L489 253L488 270Q486 286 474 286T461 270Z')+t('M466 273q3 3 6 0M477 273q3 3 6 0M508 268q12 4 12 20')+
 B(422,328,148,8,4)+l('M440 336V364M552 336V364')+B(452,321,46,7,1)+B(457,315,38,6,1,'y')+C('M524 328q-3 -14 8 -14t8 14Z')+
 glow(668,158,112,104,.55)+l('M718 362V172Q718 120 674 118')+E(718,362,20,3.5)+C('M642 142Q644 114 668 114T694 142Z','y')+
 plant(134,312,1)+drawer(214,244,58,120,3)+lamp(243,174),
 curtain(742,53,46,304,1,0)+curtain(884,53,46,304,-1,2.4)+at(528,272,24,26,'wtail',pic(24,26,l('M2 14Q18 17 17 4'))));

/* bedroom, with the fan */
const FX=496,fan=N(3,i=>`<g transform="rotate(${i*120} 150 150)"><path d="M168 145L184 140Q240 130 290 135Q297 150 289 160Q240 165 184 159L168 155Z" fill="${K}" stroke="#f6f4f1" stroke-width="3.4" stroke-linejoin="round"/><path d="M190 149H284" stroke="#f6f4f1" stroke-width="2" opacity=".5"/></g>`)+`<circle cx="150" cy="150" r="21" fill="${K}" stroke="#f6f4f1" stroke-width="3.4"/>`;
const bed=room(1000,slats(284,98,420,238)+l('M284 98H708V336M284 98V336')+glow(496,88,230,70,.4)+
 win(80,76,126,184)+rail(46,240,54)+
 B(320,188,352,140,16)+N(6,i=>B(326+i*57,194,55,122,12))+
 C('M354 264Q350 228 376 228H446Q470 228 466 264Z')+C('M526 264Q522 228 548 228H618Q642 228 638 264Z')+C('M406 268Q403 242 424 242H472Q492 242 490 268Z')+C('M504 268Q502 242 522 242H568Q590 242 588 268Z')+t('M366 240q-4 10 -2 18M628 240q4 10 2 18M416 252H480M514 252H578')+C('M460 270Q459 250 476 250H516Q533 250 532 270Z','y')+
 C('M314 350V282Q314 264 334 264H658Q678 264 678 282V350Z')+l('M314 296Q400 278 496 294T678 292')+l('M314 306Q400 288 496 304T678 302')+t('M314 338Q400 320 496 336T678 334M352 305l-8 34M410 297l-6 32M470 300l-5 34M532 309l4 28M592 312l6 26M640 308l7 28')+B(308,346,376,12,3)+l('M328 358V364M664 358V364')+
 [234,696].map(x=>drawer(x,302,68,62,2)).join('')+lamp(268,232)+lamp(730,232)+
 B(802,90,150,274,2)+l('M877 90V364M868 206V250M886 206V250')+t('M814 102H865V352H814ZM889 102H940V352H889Z')+B(816,62,52,28,2)+B(876,70,46,20,2)+t('M834 74h16M892 80h14'),
 at(FX-150,-84,300,300,'wfan',`<div>${pic(300,300,fan)}</div>`)+at(FX-30,14,60,66,'wo',pic(60,66,l('M27 2V34M33 2V34')+C('M18 2H42L37 9H23Z')+C('M12 42Q12 33 30 33T48 42V52H12Z')+C('M14 52H46Q44 63 30 63T14 52Z','y')))+
 curtain(48,57,46,300,1,1.2)+curtain(192,57,46,300,-1,3.4));

/* kitchen */
const kitchen=room(980,
 t(N(4,j=>`M250 ${150+j*25}H690`)+N(4,j=>N(11,i=>`M${270+i*40-(j%2?20:0)} ${150+j*25}v25`)))+
 B(250,72,200,78,2)+l('M350 72V150M341 126V140M359 126V140')+B(490,98,200,7,1)+books(504,98,[[14,24],[12,28,1],[15,22],[10,26]])+C('M592 98q-6 -22 8 -26h10q14 4 8 26Z')+N(3,i=>C(`M${638+i*17} 98v-14h12v14Z`)+t(`M${650+i*17} 88q5 1 0 6`))+
 B(250,250,440,9,1)+B(250,259,440,94)+l('M360 259V353M470 259V353M580 259V353M256 353V364M684 353V364')+t(N(4,i=>`M${290+i*110} 272h30`))+
 C('M288 250q-7 -24 11 -29h13q18 5 11 29Z')+l('M322 228q14 1 8 15M297 221q8 -15 17 0')+C('M289 234L272 223L287 246Z')+E(305,216,3.5,3.5,'y')+l('M606 250V214Q606 200 621 200T636 213')+t('M598 250h16')+
 B(716,60,180,304,2)+l('M716 124H896M716 268H896M806 60V124M806 268V364')+B(738,142,136,108,4)+B(752,174,108,62,3)+l('M752 164H860')+E(752,153,3,3,'y')+E(860,153,3,3,'y')+t('M762 226H850M762 216H850M797 104V116M815 104V116M797 282V304M815 282V304M778 186l-14 16M792 186l-22 26')+
 [340,470,600].map(x=>pend(x,104)).join('')+
 B(276,280,390,11,2)+B(290,291,362,73)+slats(302,291,338,73)+
 C('M510 264H586Q580 280 548 280T510 264Z')+E(530,258,9,9)+E(566,258,9,9)+E(548,254,11,11,'y')+C('M510 264H586Q580 280 548 280T510 264Z')+C('M392 280q2 -18 26 -18t26 18Z')+t('M406 267l4 8M418 264l3 9M430 267l3 8')+B(382,275,72,5,2)+
 [350,470,590].map(x=>l(`M${x-13} 312L${x-20} 364M${x+13} 312L${x+20} 364M${x-17} 344H${x+17}`)+B(x-23,304,46,9,4,'y')).join('')+
 plant(124,312,1.04)+frame(80,84,88,70,l('M80 142L106 108L126 130L142 116L168 142')+E(148,102,9,9,'y')),
 at(256,152,40,70,'wsteam',N(2,i=>`<i style="animation-delay:-${i*1.8}s">${pic(40,70,l('M18 68Q8 54 18 40T16 8'))}</i>`)));

/* the studio: on the screen, a plan becomes the room */
const sc=a=>pic(236,140,`<rect width="236" height="140" fill="${a?'#f6f4f1':K}"/>`+(a?`<g class="ink">${l('M0 104H236')}${slats(62,8,120,96)}${l('M62 8V104M182 8V104')}${B(94,18,50,32,0,'w')}${t('M94 44L112 26L124 38L134 30L144 42')}${B(66,64,106,30,9,'w')}${B(56,76,20,34,7,'w')}${B(162,76,20,34,7,'w')}${B(74,88,90,20,4,'w')}${l('M119 90V108M62 110V116M176 110V116')}${B(84,70,20,19,3,'y')}${l('M206 60V114M194 114H218')}${C('M197 40H215L222 60H190Z','y')}${B(14,26,30,46,0,'w')}${l('M29 26V72')}</g>`
 :t(N(8,i=>`M0 ${(i+1)*16}H236`)+N(14,i=>`M${(i+1)*16} 0V140`)).replace('"t"','"t" opacity=".5"')+l('M36 22H200V118H128M100 118H36V22M118 22V62M118 84V96H36M118 62H146M174 62H200')+t('M100 118A28 28 0 0 1 128 90V118M36 12H200M36 8V16M200 8V16M210 22V118M206 22H214M206 118H214')+B(48,34,30,42,3)+B(140,84,44,22,3)));
const studio=room(960,[116,182].map(y=>B(70,y,190,7,1)).join('')+books(82,116,[[13,36],[10,30],[14,40,1],[11,33],[12,37],[9,29]])+C('M196 116l6 -26h28l6 26Z')+l('M216 90q-12 -14 -10 -26M216 90q8 -16 18 -20M216 90v-32')+B(86,146,46,36,1)+t('M90 178L108 156L128 178')+books(152,182,[[12,34],[14,38,1],[10,30]])+E(226,168,14)+t('M214 162q12 8 24 0')+
 `<g transform="rotate(-2 700 130)">${B(650,74,104,134)}${l('M664 90H740V148H708M664 90V194H740V166M664 140H690M708 148V120')}${t('M690 140A18 18 0 0 1 708 122')}${E(702,78,4,4,'y')}</g><g transform="rotate(2 806 130)">${B(772,90,84,108)}${l('M784 184V138L814 116L844 138V184ZM804 184V158H824V184')}${E(814,96,4,4,'y')}</g>`+
 B(338,92,256,164,7)+C('M448 256H484L490 286H442Z')+B(426,281,80,5,2)+
 B(250,286,440,10,2)+l('M264 296V364M676 296V364')+drawer(566,296,96,54,2)+
 glow(630,248,66,58,.6)+l('M672 286V232L646 208M654 286H686')+C('M616 222Q622 196 648 204L634 232Z','y')+
 l('M290 256l-7 -26M298 256v-32M304 256l8 -24')+C('M284 286v-30h27v30Z')+B(530,280,24,6,3)+
 l('M466 318V346M426 360L466 344L506 360')+E(426,361,3,3)+E(466,361,3,3)+E(506,361,3,3)+B(406,306,120,14,7)+
 plant(870,312,1.02),
 at(348,102,236,140,'wscreen',sc(0)+`<div>${sc(1)}</div><b></b>`)+at(418,246,96,62,'wo',pic(96,62,B(2,2,92,58,15)+t('M14 14H82M14 24H82M14 34H82M14 44H82')))+
 at(872,36,54,54,'wclock',pic(54,54,E(27,27,25)+N(12,i=>`<rect x="26" y="5" width="2" height="${i%3?3:6}" fill="#f6f4f1" transform="rotate(${i*30} 27 27)"/>`))+'<i class="h"></i><i class="m"></i><i class="s"></i>'));

const w=document.querySelector('.walk'),row=hall(0,1)+living+bed+hall(5,0)+kitchen+studio;
w.innerHTML=`<svg width="0" height="0" style="position:absolute"><defs><radialGradient id="wg"><stop offset="0" stop-color="${Y}" stop-opacity=".62"/><stop offset=".4" stop-color="${Y}" stop-opacity=".2"/><stop offset="1" stop-color="${Y}" stop-opacity="0"/></radialGradient><pattern id="wh" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V7" stroke="#f6f4f1" stroke-width="1.6" opacity=".55"/></pattern></defs></svg><div class="track">${row}${row}</div>`;
/* the clock tells the visitor's real time */
const n=new Date(),S=n.getSeconds(),M=n.getMinutes()*60+S,H=(n.getHours()%12)*3600+M;
w.querySelectorAll('.wclock').forEach(c=>{c.style.setProperty('--sd',`-${S}s`);c.style.setProperty('--md',`-${M}s`);c.style.setProperty('--hd',`-${H}s`)});
new IntersectionObserver(e=>w.classList.toggle('go3',e[e.length-1].isIntersecting)).observe(w);
/* the first time it is seen, the lines draw themselves */
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){w.classList.add('sketch');new IntersectionObserver((e,o)=>{if(e.some(x=>x.isIntersecting)){o.disconnect();w.classList.add('drawn');setTimeout(()=>w.classList.remove('sketch','drawn'),2900)}},{threshold:.35}).observe(w)}
}
