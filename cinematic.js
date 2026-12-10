/* Cinematic engine. Original procedural art; no external dependencies. */
(()=>{'use strict';
const $=s=>document.querySelector(s),root=document.documentElement,Atmos=window.ElyndraAtmosphere,Regression=window.ElyndraRegression;
const INTRO=Regression?.TIMING||{still:2100,rewind:6200,impact:8300,rebirth:11000,end:11800};
const palette={home:[199,164,106],world:[154,175,145],history:[197,141,97],aevaryn:[213,184,226],inscriptions:[227,191,123],characters:[160,180,211],reclamation:[168,138,216]};
const titles={home:'Chronicle',world:'Elyndra',history:'Forgotten ages',aevaryn:'Primordial authorities',inscriptions:'Fourfold inscription',characters:'Character archive',reclamation:'The Reclamation'};
const glyphs={home:'✧',world:'❖',history:'⌛',aevaryn:'◈',inscriptions:'✦',characters:'◇',reclamation:'⟐'};
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n)),mix=(a,b,t)=>a+(b-a)*t;
function random(seed){let x=seed>>>0;return()=>{x=(Math.imul(1664525,x)+1013904223)>>>0;return x/4294967296}}
const rad=Math.PI/180;
let id=0;
function seal(label='',simple=false){
 const uid='s'+(++id);let ticks='',runes='',geometry='',stars='';
 for(let i=0;i<96;i++){const a=i*2*Math.PI/96,outer=179,inner=i%8===0?167:i%4===0?171:175;ticks+='<path d="M'+(200+inner*Math.cos(a)).toFixed(2)+' '+(200+inner*Math.sin(a)).toFixed(2)+'L'+(200+outer*Math.cos(a)).toFixed(2)+' '+(200+outer*Math.sin(a)).toFixed(2)+'" stroke-width="'+(i%8===0?1.7:.7)+'"/>'}
 const letters=['ᚠ','ᚢ','ᚦ','ᚨ','ᚱ','ᚲ','ᚷ','ᚹ','ᚺ','ᚾ','ᛁ','ᛃ','ᛇ','ᛈ','ᛉ','ᛊ','ᛏ','ᛒ','ᛖ','ᛗ','ᛚ','ᛜ','ᛞ','ᛟ'];
 for(let i=0;i<letters.length;i++){const a=i*15;const x=200+150*Math.sin(a*rad),y=200-150*Math.cos(a*rad);runes+='<text x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" transform="rotate('+a+' '+x.toFixed(1)+' '+y.toFixed(1)+')" text-anchor="middle" dominant-baseline="middle">'+letters[i]+'</text>'}
 for(let i=0;i<8;i++){const a=i*45;geometry+='<path d="M200 82L224 130L200 143L176 130Z" transform="rotate('+a+' 200 200)" fill="currentColor" fill-opacity=".035"/><circle cx="200" cy="88" r="3" transform="rotate('+a+' 200 200)" fill="currentColor"/>'}
 for(let i=0;i<12;i++){let a=i*30;stars+='<path d="M200 12v18M191 21h18" transform="rotate('+a+' 200 200)" opacity=".45"/>'}
 return '<div class="sigil detailed" aria-hidden="true"><svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="'+uid+'"><stop offset="0" stop-color="currentColor" stop-opacity=".17"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></radialGradient></defs><circle cx="200" cy="200" r="196" fill="url(#'+uid+')" class="halo"/><g fill="none" stroke="currentColor" opacity=".72"><circle cx="200" cy="200" r="186" stroke-width=".6"/><circle cx="200" cy="200" r="181" stroke-width=".8"/><circle cx="200" cy="200" r="163" stroke-width=".7"/><circle cx="200" cy="200" r="138" stroke-width="1.1"/><circle cx="200" cy="200" r="127" stroke-width=".5"/><circle cx="200" cy="200" r="106" stroke-width=".8"/><g class="wheel">'+ticks+stars+'</g><g class="counter-wheel" opacity=".84">'+geometry+'<path d="M200 73L327 200L200 327L73 200Z M110 110H290V290H110Z"/><circle cx="200" cy="200" r="117" stroke-dasharray="1 7"/></g><g class="inner-wheel"><path d="M200 105L282.3 247.5H117.7Z M200 295L117.7 152.5H282.3Z"/><circle cx="200" cy="200" r="77" stroke-dasharray="3 7"/></g><g class="core"><circle cx="200" cy="200" r="43" stroke-width=".6"/><path d="M200 157L210 190L243 200L210 210L200 243L190 210L157 200L190 190Z" fill="currentColor" fill-opacity=".15" stroke-width="1.5"/><circle cx="200" cy="200" r="4" fill="currentColor"/></g></g><g fill="currentColor" opacity=".72" font-family="serif" font-size="11" class="wheel">'+(simple?'':runes)+'</g></svg>'+(label?'<span class="seal-label">'+label+'</span>':'')+'</div>'
}
function cathedral(){
 const rnd=random(849),v=[];
 for(let i=0;i<8;i++){const depth=i/8,x=80+i*57,y=100+i*26,bot=900-i*57,ww=56-i*4;
  for(const xx of [x,1600-x-ww]){v.push('<g opacity="'+(1-depth*.28)+'"><path d="M'+xx+' '+bot+'V'+(y+120)+'Q'+(xx+ww/2)+' '+(y+12)+' '+(xx+ww)+' '+(y+120)+'V'+bot+'" fill="url(#col)" stroke="#6f5c49" stroke-width="'+(2-depth)+'"/><path d="M'+(xx+ww*.28)+' '+bot+'V'+(y+126)+'M'+(xx+ww*.75)+' '+bot+'V'+(y+126)+'" stroke="#d0af7e" opacity=".32" stroke-width="2"/><path d="M'+(xx-9)+' '+(bot-27)+'h'+(ww+18)+'v27h-'+(ww+18)+'Z" fill="#5a4d42"/><path d="M'+(xx-8)+' '+(y+110)+'h'+(ww+16)+'v14h-'+(ww+16)+'Z" fill="#8d775a"/></g>')}}
 let floor='';for(let i=-9;i<=9;i++)floor+='<path d="M800 466L'+(800+i*215)+' 960"/>';for(let i=0;i<17;i++){const y=470+Math.pow(i/16,2.2)*440;floor+='<path d="M0 '+y+'H1600"/>'}
 let ornament='';for(let i=0;i<24;i++){const a=i*Math.PI/12;ornament+='<path d="M'+(800+49*Math.cos(a))+' '+(329+49*Math.sin(a))+'L'+(800+61*Math.cos(a))+' '+(329+61*Math.sin(a))+'"/>'}
 let dust='';for(let i=0;i<140;i++){dust+='<circle cx="'+(rnd()*1600).toFixed(1)+'" cy="'+(rnd()*900).toFixed(1)+'" r="'+(.25+rnd()*1.9).toFixed(1)+'" opacity="'+(.09+rnd()*.33).toFixed(2)+'"/>'}
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#352e38"/><stop offset=".6" stop-color="#897761"/><stop offset="1" stop-color="#c1a374"/></linearGradient><linearGradient id="floor" x2="0" y2="1"><stop stop-color="#a38b66"/><stop offset="1" stop-color="#29222b"/></linearGradient><linearGradient id="col"><stop stop-color="#342c30"/><stop offset=".44" stop-color="#9a8567"/><stop offset=".76" stop-color="#78634d"/><stop offset="1" stop-color="#332b30"/></linearGradient><radialGradient id="sun"><stop stop-color="#fff0ba"/><stop offset=".12" stop-color="#f3d99a" stop-opacity=".95"/><stop offset="1" stop-color="#e1b866" stop-opacity="0"/></radialGradient><linearGradient id="beam" x2="0" y2="1"><stop stop-color="#f6d698" stop-opacity=".36"/><stop offset="1" stop-color="#f6d698" stop-opacity="0"/></linearGradient><radialGradient id="shade"><stop offset=".3" stop-color="#100b16" stop-opacity="0"/><stop offset="1" stop-color="#0c0913" stop-opacity=".75"/></radialGradient><filter id="stonegrain"><feTurbulence type="fractalNoise" baseFrequency=".13" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter></defs><path d="M0 0H1600V900H0Z" fill="url(#sky)"/><path d="M0 900V0H1600V900L1140 470V270Q800 -100 460 270V470Z" fill="#372f36"/><path d="M460 470V270Q800 -100 1140 270V470" fill="none" stroke="#ac9675" stroke-width="12"/><path d="M510 470V275Q800 -35 1090 275V470" fill="none" stroke="#68594c" stroke-width="5"/><path d="M655 470V300Q800 100 945 300V470Z" fill="#322a31" stroke="#b19870" stroke-width="5"/><path d="M680 470V305Q800 147 920 305V470Z" fill="#e0c084" opacity=".37"/><circle cx="800" cy="329" r="70" fill="#53443e" stroke="#d0b27c" stroke-width="3"/><circle cx="800" cy="329" r="62" fill="none" stroke="#cfb17d"/><g stroke="#d7bf89" fill="none">'+ornament+'<path d="M800 267L854 360H746Z M800 391L746 298H854Z"/></g><circle cx="800" cy="329" r="36" fill="#f9dca0" opacity=".8"/><path d="M790 470V265M810 470V265M680 394H920" stroke="#574737" stroke-width="6" opacity=".75"/><path d="M0 900L460 470H1140L1600 900Z" fill="url(#floor)"/><g stroke="#c3a773" opacity=".25" fill="none">'+floor+'</g><g>'+v.reverse().join('')+'</g><path d="M770 304L350 900H1240L830 304Z" fill="url(#beam)"/><circle cx="800" cy="330" r="405" fill="url(#sun)" opacity=".36"/><g fill="#ffedbb">'+dust+'</g><rect width="1600" height="900" filter="url(#stonegrain)" opacity=".08" style="mix-blend-mode:overlay"/><rect width="1600" height="900" fill="url(#shade)"/></svg>'
}
function splatter(){
 // Original stylised cinematic artwork, rendered above the 3D particle
 // layer at native SVG resolution in every quality mode.
 const r=random(91),parts=[],pt=(x,y)=>x.toFixed(1)+' '+y.toFixed(1);
 const colors=['#8b1628','#751021','#5c0b1a','#991c2c','#460814'];
 const ink=()=>colors[Math.floor(r()*colors.length)];
 const poly=(points,fill,opacity,cls='',delay=0)=>'<path '+(cls?'class="'+cls+'" style="--drop-delay:'+delay+'ms" ':'')+'d="'+points.map((p,i)=>(i?'L':'M')+pt(...p)).join('')+'Z" fill="'+fill+'" opacity="'+opacity.toFixed(2)+'"/>';
 parts.push('<defs><linearGradient id="slash-ink" x1="0%" y1="100%" x2="100%" y2="0%"><stop stop-color="#590918"/><stop offset=".44" stop-color="#901629"/><stop offset="1" stop-color="#610b1b"/></linearGradient></defs>');
 // Broad diagonal composition, with disconnected gaps and knife-sharp tips.
 parts.push('<g class="impact-slash">');
 parts.push('<path d="M1189 619 L1091 558 L1058 550 L1034 531 L1003 526 L977 501 L935 487 L902 461 L866 450 L838 422 L800 410 L776 392 L735 376 L714 358 L658 329 L610 309 L550 270 L617 300 L659 311 L687 331 L733 339 L751 358 L791 366 L805 384 L852 397 L890 427 L920 433 L952 460 L986 470 L1010 497 L1050 506 L1083 537 L1121 562Z" fill="url(#slash-ink)" opacity=".94"/>');
 parts.push('<path d="M1147 603 L1014 553 L989 533 L938 512 L916 492 L873 479 L847 457 L800 435 L746 399 L697 371 L767 399 L802 407 L834 429 L869 434 L914 465 L940 473 L980 507 L1025 521 L1084 561Z" fill="#781021" opacity=".78"/>');
 parts.push('<path d="M826 421 L737 379 L721 360 L680 345 L645 317 L699 339 L724 348 L769 382 L810 395Z" fill="#a02131" opacity=".62"/>');
 parts.push('<path d="M1023 535 L971 505 L930 495 L914 479 L878 466 L938 479 L967 491 L1001 518Z" fill="#350610" opacity=".58"/>');
 parts.push('</g>');
 // Irregular central accent. Narrow pointed branches with no circular mass.
 const cx=990,cy=508;
 const outline=[];
 for(let i=0;i<156;i++){
  const a=i*Math.PI*2/156,spike=i%11===0?55+r()*105:i%7===0?16+r()*45:0;
  const rr=13+r()*12+spike;
  outline.push([cx+Math.cos(a)*rr*1.16,cy+Math.sin(a)*rr*.83])
 }
 parts.push('<g class="impact-burst">');
 parts.push(poly(outline,'#650b1c',.94));
 for(let i=0;i<54;i++){
  const a=3.66+(r()+r()-1)*1.7+(i%8===0?2.7:0),len=55+Math.pow(r(),.54)*410;
  const dx=Math.cos(a),dy=Math.sin(a),w=.5+Math.pow(r(),2)*5;
  const ox=cx+(r()-.5)*60,oy=cy+(r()-.5)*35,bend=(r()-.5)*17;
  const p=[[ox+dy*w,oy-dx*w],[ox+dx*len*.24+dy*(w+bend*.28),oy+dy*len*.24-dx*(w+bend*.28)],[ox+dx*len*.58+dy*(w*.42+bend),oy+dy*len*.58-dx*(w*.42+bend)],[ox+dx*len,oy+dy*len],[ox+dx*len*.65+dy*(bend-w*.3),oy+dy*len*.65-dx*(bend-w*.3)],[ox+dx*len*.23-dy*w*.5,oy+dy*len*.23+dx*w*.5],[ox-dy*w*.6,oy+dx*w*.6]];
  parts.push(poly(p,ink(),.65+r()*.34))
 }
 parts.push('</g>');
 // Broken, isolated splatter along the diagonal and through the peripheral view.
 for(let i=0;i<238;i++){
  const k=Math.pow(r(),.78),a=3.66+(r()+r()-1)*1.55+(i%8===0?2.45:0);
  const len=36+k*620,x=cx+Math.cos(a)*len+(r()-.5)*70,y=cy+Math.sin(a)*len+(r()-.5)*56;
  const size=.55+Math.pow(r(),3.4)*5.8,elong=1.3+Math.pow(r(),1.6)*3.8,dx=Math.cos(a),dy=Math.sin(a);
  const p=[[x+dx*size*elong,y+dy*size*elong],[x+dx*size*.15-dy*size*.75,y+dy*size*.15+dx*size*.75],[x-dx*size*.7-dy*size*.35,y-dy*size*.7+dx*size*.35],[x-dx*size*1.1,y-dy*size*1.1],[x-dx*size*.2+dy*size*.84,y-dy*size*.2-dx*size*.84]];
  parts.push(poly(p,ink(),.53+r()*.45,'impact-bead',Math.round(12+k*62+r()*30)))
 }
 return '<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'+parts.join('')+'</svg>'
}

function scenePlate(key){
 const rng=random(28+Object.keys(palette).indexOf(key)*71),rgb=palette[key].join(','),ink='rgb('+rgb+')',uid='plate-'+key,parts=[];
 let top='#211b31',bottom='#0b0911';
 if(key==='world')top='#304137';if(key==='history')top='#453326';if(key==='reclamation')top='#302144';
 let mountain='';for(let k=0;k<3;k++){let path='M0 600V'+(220+k*80);for(let i=0;i<=16;i++)path+='L'+(i*100)+' '+(220+k*80+rng()*95-Math.sin(i*.8+k)*65).toFixed(1);path+='V600Z';mountain+='<path d="'+path+'" fill="'+['#191522','#13131e','#0f1019'][k]+'" stroke="'+ink+'" stroke-opacity="'+(.12-k*.025)+'"/>'}
 if(key==='home'||key==='world'){
  parts.push(mountain);
  let skyline='';for(let i=0;i<39;i++){const x=530+i*27+rng()*12,y=300+rng()*100,w=13+rng()*22,h=150+rng()*65;skyline+='<path d="M'+x+' 600V'+y+'h'+w+'V600Z" fill="#14121c" stroke="'+ink+'" stroke-opacity=".15"/>';if(i%3===0)skyline+='<path d="M'+(x-6)+' '+y+'L'+(x+w/2)+' '+(y-30-rng()*55)+'L'+(x+w+6)+' '+y+'Z" fill="#24202c" stroke="'+ink+'" stroke-opacity=".18"/>';for(let j=0;j<4;j++)skyline+='<path d="M'+(x+w*.45)+' '+(y+22+j*18)+'v8" stroke="'+ink+'" stroke-opacity="'+(.1+rng()*.3)+'" stroke-width="2"/>'}
  parts.push(skyline);for(const x of [1070,1200,1340])parts.push('<g opacity=".84"><path d="M'+(x-38)+' 600V265H'+(x+38)+'V600Z M'+(x-42)+' 265L'+x+' 150L'+(x+42)+' 265Z" fill="#1b1722" stroke="'+ink+'" stroke-opacity=".35"/><path d="M'+x+' 150V103M'+(x-13)+' 214h26M'+(x-17)+' 296Q'+x+' 256 '+(x+17)+' 296v48h-34Z" fill="none" stroke="'+ink+'" stroke-opacity=".38"/></g>');
  if(key==='world')for(let i=0;i<21;i++){let x=650+rng()*950,y=350+rng()*125,scale=.55+rng()*1.3;parts.push('<g transform="translate('+x+' '+y+') scale('+scale+')" opacity=".75"><path d="M0 0V130M0 27L-28 90H28Z M0 0L-23 60H23Z M0 57L-38 117H38Z" fill="#14251f" stroke="#607d63" stroke-opacity=".35"/></g>')}
 }else if(key==='history'||key==='characters'){
  parts.push(mountain);for(let i=0;i<5;i++){let x=650+i*195;parts.push('<path d="M'+x+' 600V245Q'+(x+70)+' 75 '+(x+140)+' 245V600M'+(x+12)+' 600V250Q'+(x+70)+' 110 '+(x+128)+' 250V600" fill="none" stroke="'+ink+'" stroke-opacity=".21" stroke-width="7"/><path d="M'+(x-9)+' 260h158" stroke="'+ink+'" stroke-opacity=".14"/>');if(key==='characters')for(let row=0;row<4;row++){parts.push('<path d="M'+(x+15)+' '+(300+row*69)+'h110" stroke="'+ink+'" stroke-opacity=".27" stroke-width="3"/>');for(let j=0;j<8;j++){let xx=x+16+j*13,hh=18+rng()*27;parts.push('<rect x="'+xx+'" y="'+(297+row*69-hh)+'" width="'+(7+rng()*4)+'" height="'+hh+'" fill="'+ink+'" fill-opacity="'+(.04+rng()*.12)+'" stroke="'+ink+'" stroke-opacity=".13"/>')}}}
 }else if(key==='aevaryn'||key==='inscriptions'){
  const x=1210,y=280;for(let i=0;i<10;i++){const r=42+i*24;parts.push('<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="none" stroke="'+ink+'" stroke-opacity="'+(.09+i*.012)+'" stroke-width="'+(i%3===0?1.5:.6)+'" '+(i%3===1?'stroke-dasharray="2 9"':'')+'/>')}
  for(let i=0;i<12;i++){const a=i*Math.PI/6;parts.push('<path d="M'+x+' '+y+'L'+(x+245*Math.cos(a))+' '+(y+245*Math.sin(a))+'" stroke="'+ink+'" stroke-opacity=".12"/>')}
  parts.push('<path d="M1210 46L1413 397H1007Z M1210 514L1007 163H1413Z M1210 100L1390 280L1210 460L1030 280Z" fill="none" stroke="'+ink+'" stroke-opacity=".27"/>')
 }else if(key==='reclamation'){
  parts.push(mountain);for(let i=0;i<15;i++){let x=660+i*73,y=165+rng()*240,w=20+rng()*48;parts.push('<path d="M'+x+' 600V'+y+'l'+w+' -'+(15+rng()*80)+'V600Z" fill="#17111e" stroke="'+ink+'" stroke-opacity=".15"/><path d="M'+x+' '+y+'l'+(w*.6)+' 22l-'+(w*.3)+' 34" fill="none" stroke="'+ink+'" stroke-opacity=".38"/>')}
  for(let i=0;i<25;i++){let x=650+rng()*950,y=60+rng()*370,r=3+rng()*27;parts.push('<path d="M'+x+' '+(y-r)+'l'+r+' '+(r*1.8)+'l-'+(r*1.4)+' -'+(r*.3)+'Z" fill="'+ink+'" fill-opacity=".13" stroke="'+ink+'" stroke-opacity=".25"/>')}
 }
 for(let i=0;i<100;i++)parts.push('<circle cx="'+(rng()*1600).toFixed(1)+'" cy="'+(rng()*600).toFixed(1)+'" r="'+(.25+rng()*1.2).toFixed(1)+'" fill="'+ink+'" opacity="'+(.07+rng()*.28).toFixed(2)+'"/>');
 return '<div class="page-scenery" aria-hidden="true"><svg viewBox="0 0 1600 600" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="'+uid+'-bg" x2="0" y2="1"><stop stop-color="'+top+'"/><stop offset="1" stop-color="'+bottom+'"/></linearGradient><radialGradient id="'+uid+'-glow"><stop stop-color="'+ink+'" stop-opacity=".31"/><stop offset="1" stop-color="'+ink+'" stop-opacity="0"/></radialGradient></defs><rect width="1600" height="600" fill="url(#'+uid+'-bg)"/><circle cx="1220" cy="220" r="420" fill="url(#'+uid+'-glow)"/>'+parts.join('')+'</svg></div>';
}

let motionOff=false,quality='high',page='home',width=1,height=1,dpr=1,last=0,raf=0,playing=false,started=0,phase='',introFocus=null,curtainTimer=0,routeTimer=0;
let mx=.5,my=.5,px=.5,py=.5,visible=false,ox=-100,oy=-100;
const fine=matchMedia('(pointer:fine)'),pref=matchMedia('(prefers-reduced-motion: reduce)');
let ambient,act,tunnel,cx,fx,tx;let particles=[],bursts=[],tunnelStars=[],trail=[],lastTrail=0;
const col=(a,o)=>'rgba('+a.join(',')+','+o+')';
function loadCanvases(){ambient=$('#ambient');act=$('#interaction-fx');tunnel=$('#time-tunnel');cx=ambient.getContext('2d');fx=act.getContext('2d');tx=tunnel.getContext('2d');}
function resize(){
 width=Math.max(1,innerWidth);height=Math.max(1,innerHeight);dpr=Math.min(devicePixelRatio||1,quality==='high'?2:1.25,Math.sqrt((quality==='high'?5500000:2200000)/(width*height)));
 for(const [c,k] of [[ambient,cx],[act,fx],[tunnel,tx]]){if(!c||!k)continue;c.width=Math.round(width*dpr);c.height=Math.round(height*dpr);k.setTransform(dpr,0,0,dpr,0,0)}
 const rng=random(2026);let count=quality==='high'?Math.min(240,Math.max(80,Math.floor(width/6))):Math.min(90,Math.max(35,Math.floor(width/16)));
 particles=Array.from({length:count},(_,i)=>({x:rng()*width,y:rng()*height,z:.18+rng()*.82,r:.45+rng()*2.4,s:rng()*6.283,v:.08+rng()*.32,kind:i%9}));
 tunnelStars=Array.from({length:quality==='high'?270:110},()=>({x:(rng()-.5)*2.5,y:(rng()-.5)*2,z:rng()*3+.06,len:rng()*.08+.02}));
}
function setQuality(q){quality=q==='balanced'?'balanced':'high';document.body.dataset.quality=quality;resize();Atmos?.setQuality(quality)}
function setMotion(off){motionOff=!!off||pref.matches;Atmos?.setMotion(motionOff);document.body.dataset.motion=motionOff?'off':'on';document.body.classList.toggle('cursor-enabled',!motionOff&&fine.matches);if(motionOff){stopIntro(false);clearCurtain();for(const k of [cx,fx,tx])if(k)k.clearRect(0,0,width,height);bursts=[];trail=[];root.style.setProperty('--mx','.5');root.style.setProperty('--my','.5');root.style.setProperty('--sx','0px');root.style.setProperty('--sy','0px')} }
function pageChanged(next){page=palette[next]?next:'home';root.style.setProperty('--accent-rgb',palette[page].join(','));let cards=document.querySelectorAll('.page .card,.page .era');cards.forEach((c,i)=>c.style.setProperty('--delay',Math.min(i,9)*45+'ms'));const content=$('.page');if(content)content.insertAdjacentHTML('afterbegin',scenePlate(page));if(!playing)Atmos?.route(page);const sh=$('.section-head');if(sh)sh.dataset.chapter=String(Object.keys(palette).indexOf(page)).padStart(2,'0');document.querySelectorAll('.authority').forEach((e,i)=>e.dataset.authority=['justice','love','sun','vengeance'][i]||'justice')}
function clearCurtain(){clearTimeout(curtainTimer);clearTimeout(routeTimer);const c=$('#route-curtain');if(c){c.dataset.active='false';c.dataset.to=''}}
function transition(next,swap){
 clearCurtain();if(motionOff||document.hidden){swap();return}
 const c=$('#route-curtain');if(!c){swap();return}c.dataset.active='false';void c.offsetWidth;c.dataset.to=next;c.querySelector('.curtain-orbit').textContent=glyphs[next]||'✧';c.querySelector('.curtain-label').textContent=titles[next]||'Chronicle';c.dataset.active='true';
 routeTimer=setTimeout(swap,345);curtainTimer=setTimeout(()=>{c.dataset.active='false'},780)
}
function setPhase(p,line,sub){phase=p;const n=$('#intro');n.dataset.phase=p;const l=$('#intro-line');l.textContent=line;$('#intro-sub').textContent=sub;l.style.animation='none';void l.offsetWidth;l.style.animation='';}
function playIntro(){
 if(motionOff||playing)return;const n=$('#intro');introFocus=document.activeElement;playing=true;phase='';n.hidden=false;n.style.opacity='1';document.body.style.overflow='hidden';Atmos?.intro();Regression?.begin(quality);started=performance.now();for(const e of document.querySelectorAll('header,main,footer,.skip'))e.inert=true;
 setPhase('still','The world was saved.','Timeline I  /  The final victory');$('#skip-intro').focus({preventScroll:true});$('#intro-progress').style.width='0%';
}
function stopIntro(focus=true){
 const n=$('#intro');if(!n||!playing&&n.hidden)return;playing=false;Regression?.stop();n.hidden=true;n.dataset.phase='';n.style.opacity='';document.body.style.overflow='';for(const e of document.querySelectorAll('header,main,footer,.skip'))e.inert=false;phase='';Atmos?.route(page);try{sessionStorage.setItem('elyndra-intro-v2','seen')}catch{}if(focus){if(introFocus&&introFocus.isConnected&&introFocus.id==='replay')introFocus.focus({preventScroll:true});else $('#main').focus({preventScroll:true})}introFocus=null;
}
function drawTunnel(t,elapsed){
 if(!tx)return;tx.clearRect(0,0,width,height);if(phase!=='rewind'&&phase!=='impact')return;
 const f=clamp((elapsed-INTRO.still)/(INTRO.rewind-INTRO.still),0,1),speed=.2+Math.pow(f,2)*3.2,centerX=width*.5,centerY=height*.46,F=Math.min(width,height)*.63;
 tx.save();tx.globalCompositeOperation='screen';
 const haze=tx.createRadialGradient(centerX,centerY,0,centerX,centerY,Math.max(width,height)*.64);haze.addColorStop(0,'rgba(241,213,158,.11)');haze.addColorStop(.4,'rgba(171,127,206,.06)');haze.addColorStop(1,'rgba(8,4,18,0)');tx.fillStyle=haze;tx.fillRect(0,0,width,height);
 for(let i=0;i<14;i++){const z=((i/14*3.8+f*4.2)%3.8)+.15,rr=F*.35/z;if(rr>Math.max(width,height)*1.5)continue;tx.strokeStyle=col([207,171,111],clamp((1-z/4)*.32,0,.3));tx.lineWidth=clamp(1.4/z,.25,2);tx.beginPath();tx.ellipse(centerX,centerY,rr,rr*.8,0,0,Math.PI*2);tx.stroke();tx.beginPath();for(let j=0;j<=6;j++){const a=j*Math.PI/3-f*1.5+z*.24,x=centerX+rr*Math.cos(a),y=centerY+rr*.8*Math.sin(a);if(j===0)tx.moveTo(x,y);else tx.lineTo(x,y)}tx.stroke()}
 for(const p of tunnelStars){let z=((p.z-f*speed*2.1)%3+3)%3+.05,z2=z+.06+f*.22;let x=centerX+p.x*F/z,y=centerY+p.y*F/z,x2=centerX+p.x*F/z2,y2=centerY+p.y*F/z2;if(Math.abs(x)>width*3||Math.abs(y)>height*3)continue;tx.strokeStyle=col(p.x>0?[228,194,143]:[169,144,214],clamp(.15+.22/z,0,.72)*(.2+f*.8));tx.lineWidth=clamp(.6/z,.3,2.5);tx.beginPath();tx.moveTo(x,y);tx.lineTo(x2,y2);tx.stroke()}
 tx.restore()
}
/* Optical depth, warm/cool atmospheric colour, coherent airflow and soft particle sprites. */
const spriteCache=new Map();
function particleSprite(rgb,type){
 const key=rgb.join(',')+type;if(spriteCache.has(key))return spriteCache.get(key);
 const c=document.createElement('canvas');c.width=c.height=48;const k=c.getContext('2d');if(!k)return null;
 const g=k.createRadialGradient(24,24,0,24,24,24);g.addColorStop(0,col(rgb,type==='bokeh'?.46:1));g.addColorStop(.12,col(rgb,type==='bokeh'?.3:.9));g.addColorStop(.42,col(rgb,.24));g.addColorStop(1,col(rgb,0));k.fillStyle=g;k.fillRect(0,0,48,48);spriteCache.set(key,c);return c;
}
function drawAmbient(t,dt){
 if(!cx)return;cx.clearRect(0,0,width,height);if(motionOff)return;
 const a=palette[page],warm=page==='reclamation'?[177,144,231]:page==='world'?[211,218,170]:[240,207,153];
 const soft=particleSprite(a,'bokeh'),bright=particleSprite(warm,'point');
 cx.save();cx.globalCompositeOperation='screen';
 for(const p of particles){
  const wind=Math.sin(t*.00038+p.y*.007+p.s)*.20+.16;
  const turbulence=Math.cos(t*.0012+p.x*.01+p.s)*.08;
  let fall=page==='world'||page==='characters'?1:page==='reclamation'?.22:-.65;
  p.x+=(wind+turbulence+(page==='reclamation'?.24:0))*p.z*dt;
  p.y+=(fall*p.v+Math.sin(t*.0007+p.s)*.10)*p.z*dt;
  if(p.y<-45)p.y=height+35;if(p.y>height+45)p.y=-35;if(p.x>width+45)p.x=-35;if(p.x<-45)p.x=width+35;
  const x=p.x+(px-.5)*42*p.z,y=p.y+(py-.5)*30*p.z;
  const light=Math.max(.13,1-Math.hypot(x/width-.76,y/height-.26)*1.1),flicker=.55+.45*Math.sin(t*.0013+p.s),alpha=(.055+.24*light)*(.4+.6*p.z)*(.7+.3*flicker);
  const r=p.r*p.z;
  cx.globalAlpha=alpha;
  if(p.kind===1&&page==='world'){
   // Small wind-tossed leaves, with curved blade and a central vein.
   cx.save();cx.translate(x,y);cx.rotate(p.s+t*.00043);cx.fillStyle='#b5b58b';cx.beginPath();cx.moveTo(-r*3,0);cx.quadraticCurveTo(0,-r*2,r*3,0);cx.quadraticCurveTo(0,r*1.5,-r*3,0);cx.fill();cx.strokeStyle='#e5d7a2';cx.lineWidth=.35;cx.beginPath();cx.moveTo(-r*2.5,0);cx.lineTo(r*2.3,0);cx.stroke();cx.restore();
  }else if(page==='reclamation'&&p.kind<3){
   // Irregular ash fragments, not glowing geometric confetti.
   cx.save();cx.translate(x,y);cx.rotate(p.s+t*.00014);cx.fillStyle='#9980ba';cx.beginPath();cx.moveTo(-r*1.8,-r*.45);cx.lineTo(-r*.2,-r*1.1);cx.lineTo(r*1.2,-r*.5);cx.lineTo(r*.7,r*1.2);cx.lineTo(-r*.7,r*.55);cx.closePath();cx.fill();cx.restore();
  }else if(p.z>.82&&p.kind===2&&soft){
   // Defocused motes near the virtual lens.
   const size=10+r*11;cx.globalAlpha=alpha*.46;cx.drawImage(soft,x-size/2,y-size/2,size,size);
  }else if(bright){
   const size=Math.max(2,2+r*5.4);cx.drawImage(bright,x-size/2,y-size/2,size,size);
   if(page==='history'&&p.kind===0){cx.strokeStyle=col(warm,.45);cx.lineWidth=.5;cx.beginPath();cx.moveTo(x,y+2);cx.lineTo(x-.4,y+2+r*4);cx.stroke()}
  }else{cx.fillStyle=col(a,.8);cx.beginPath();cx.arc(x,y,Math.max(.5,r*.6),0,Math.PI*2);cx.fill()}
 }
 cx.restore();
}
function drawInteraction(t){
 if(!fx)return;fx.clearRect(0,0,width,height);if(motionOff)return;
 fx.save();fx.globalCompositeOperation='screen';const a=palette[page],glow=particleSprite(a,'bokeh');
 trail=trail.filter(p=>t-p.t<300);
 for(const p of trail){let q=1-(t-p.t)/300;fx.globalAlpha=q*.24;if(glow)fx.drawImage(glow,p.x-5*q,p.y-5*q,10*q,10*q)}
 bursts=bursts.filter(b=>t-b.t<900);
 for(const b of bursts){
  const age=(t-b.t)/1000,f=clamp(age/.9,0,1),e=1-Math.pow(1-f,3),opacity=(1-f)*(1-f);
  fx.globalAlpha=1;
  // A thin expanding optical shockfront, with a soft secondary glow.
  const rr=4+e*82;fx.strokeStyle=col(b.a,opacity*.33);fx.lineWidth=2.8-f*2;fx.beginPath();fx.arc(b.x,b.y,rr,0,Math.PI*2);fx.stroke();
  fx.strokeStyle=col(b.a,opacity*.12);fx.lineWidth=5.5;fx.beginPath();fx.arc(b.x,b.y,rr-2,0,Math.PI*2);fx.stroke();
  for(const p of b.sparks){
   // Ballistic fragments decelerate and curve down under gravity.
   const d=age*(1-Math.min(.70,age*.56)),x=b.x+p.vx*d,y=b.y+p.vy*d+age*age*66;
   const tail=.018+p.size*.007,x2=x-p.vx*tail,y2=y-(p.vy+132*age)*tail;
   fx.strokeStyle=col(b.a,opacity*.8);fx.lineWidth=p.size*.6+.3;fx.beginPath();fx.moveTo(x2,y2);fx.lineTo(x,y);fx.stroke();
   if(glow){let z=p.size*6+4;fx.globalAlpha=opacity*.55;fx.drawImage(glow,x-z/2,y-z/2,z,z);fx.globalAlpha=1}
  }
 }
 fx.restore()
}
function burst(x,y){
 if(motionOff||playing||$('#profile').open)return;
 const n=quality==='high'?19:9,a=[...palette[page]],rot=Math.random()*Math.PI;
 const sparks=Array.from({length:n},(_,i)=>{const angle=i*Math.PI*2/n+rot+Math.random()*.23,v=45+Math.random()*125;return {vx:Math.cos(angle)*v,vy:Math.sin(angle)*v,size:.45+Math.random()*1.65}});
 bursts.push({x,y,t:performance.now(),a,sparks});if(bursts.length>10)bursts.shift()
}
function frame(t){
 raf=requestAnimationFrame(frame);if(document.hidden)return;if(!playing&&quality==='balanced'&&last&&t-last<31)return;const dt=last?clamp((t-last)/16.67,0,3):1;last=t;
 if(!motionOff){px=mix(px,mx,.075);py=mix(py,my,.075);root.style.setProperty('--mx',px.toFixed(4));root.style.setProperty('--my',py.toFixed(4));root.style.setProperty('--sx',((px-.5)*45).toFixed(1)+'px');root.style.setProperty('--sy',((py-.5)*36).toFixed(1)+'px');const orbit=$('#cursor-orbit');if(fine.matches&&visible){ox=mix(ox,mx*width,.24);oy=mix(oy,my*height,.24);orbit.style.transform='translate3d('+ox.toFixed(1)+'px,'+oy.toFixed(1)+'px,0) translate(-50%,-50%)'}if(!playing)drawAmbient(t,dt);drawInteraction(t)}
 if(playing){
  const e=t-started;$('#intro-progress').style.width=clamp(e/INTRO.end*100,0,100)+'%';
  if(e>=INTRO.end){stopIntro();return}
  if(e>=INTRO.rebirth){
   if(phase!=='arrive'){setPhase('arrive','A different future awaits.','Timeline II  /  Authority transferred');$('#intro').style.opacity='0'}
  }else if(e>=INTRO.impact){
   if(phase!=='rebirth')setPhase('rebirth','The Hero has fallen.','Timeline II  /  The second summoning')
  }else if(e>=INTRO.rewind){
   if(phase!=='impact')setPhase('impact','This time, history changes.','Authority holder  /  Deceased')
  }else if(e>=INTRO.still&&phase!=='rewind'){
   setPhase('rewind','Then time returned.','Temporal regression  /  Reversing chronology')
  }
  Atmos?.tick(t,px,py,true,phase,e);
  const enhanced=Regression?.tick(t,e,phase,quality);
  if(!enhanced)drawTunnel(t,e);
  else if(tx)tx.clearRect(0,0,width,height);
 }else Atmos?.tick(t,px,py,false,phase,0);
}
let hoverCard=null;
function pointer(e){
 if(motionOff||!fine.matches||e.pointerType==='touch')return;mx=clamp(e.clientX/width,0,1);my=clamp(e.clientY/height,0,1);visible=true;const orbit=$('#cursor-orbit');orbit.dataset.visible=String(!playing&&!$('#profile').open);orbit.dataset.hover=String(!!e.target.closest('button,a,select'));if(ox<0||oy<0){ox=e.clientX;oy=e.clientY}
 if(quality==='high'&&!playing&&performance.now()-lastTrail>45){trail.push({x:e.clientX,y:e.clientY,t:performance.now()});lastTrail=performance.now()}
 const c=e.target.closest('.card');if(hoverCard&&hoverCard!==c){hoverCard.style.setProperty('--rx','0deg');hoverCard.style.setProperty('--ry','0deg');hoverCard.style.setProperty('--lx','50%');hoverCard.style.setProperty('--ly','50%')}
 hoverCard=c;if(c&&!playing){const b=c.getBoundingClientRect();const u=clamp((e.clientX-b.left)/b.width,0,1),v=clamp((e.clientY-b.top)/b.height,0,1);c.style.setProperty('--lx',u*100+'%');c.style.setProperty('--ly',v*100+'%');c.style.setProperty('--rx',((.5-v)*7).toFixed(2)+'deg');c.style.setProperty('--ry',((u-.5)*8).toFixed(2)+'deg')}
}
function init(){
 loadCanvases();$('#intro-scene').innerHTML=cathedral();$('#bloodmark').innerHTML=splatter();$('.intro-rebirth').innerHTML=seal('',false);resize();window.addEventListener('resize',resize,{passive:true});
 document.addEventListener('pointermove',pointer,{passive:true});document.addEventListener('pointerleave',()=>{visible=false;$('#cursor-orbit').dataset.visible='false';mx=my=.5});document.addEventListener('pointerdown',()=>$('#cursor-orbit').dataset.down='true');window.addEventListener('pointerup',()=>$('#cursor-orbit').dataset.down='false');window.addEventListener('pointercancel',()=>$('#cursor-orbit').dataset.down='false');document.addEventListener('click',e=>{if(e.detail>0&&e.target.closest('a,button,select'))burst(e.clientX,e.clientY)});document.addEventListener('visibilitychange',()=>{last=0;if(document.hidden){$('#cursor-orbit').dataset.visible='false';if(playing)stopIntro(false)}});fine.addEventListener('change',()=>setMotion(motionOff));requestAnimationFrame(frame)
}
window.ElyndraFX={init,seal,setQuality,setMotion,pageChanged,transition,playIntro,stopIntro,burst,isPlaying:()=>playing,clearCurtain};
})();