/* v7: bolani jalb qiluvchi interaktivlik —
   jonli olam (bosiladigan narsalar), sehrli tuxum va do'stcha, sovg'ali shar, seriya quvvati,
   stiker sahnalari va bo'yash kitobi. Hammasi matnsiz: rasm, ovoz va harakat. */

/* ---------- tovushlar (sintez) ---------- */
const sweep=(f1,f2,d,type="sine",v=.12,t=0)=>slide(f1,f2,d,t,type,v);
const ZFX={
 drip(){for(let i=0;i<8;i++)tone(1300+Math.random()*900,.05,i*.08,"sine",.05)},
 splash(){sweep(900,120,.35,"triangle",.1);for(let i=0;i<5;i++)tone(1500+Math.random()*800,.04,.1+i*.05,"sine",.04)},
 honk(){tone(330,.16,0,"square",.07);tone(330,.26,.22,"square",.07)},
 chime(){[784,988,1175,1568].forEach((f,i)=>tone(f,.3,i*.08,"sine",.08))},
 giggle(){[700,840,720,900,760,1000].forEach((f,i)=>tone(f,.07,i*.09,"triangle",.09))},
 boing(){sweep(180,620,.25,"sine",.14);sweep(620,300,.2,"sine",.08,.22)},
 chirp(){sweep(1800,2600,.08,"sine",.08);sweep(1900,2800,.08,"sine",.08,.12)},
 whistle(){sweep(600,1400,.5,"sine",.07)},
 pop(){sweep(900,200,.12,"square",.08)},
 magic(){[523,659,784,1047,1319].forEach((f,i)=>tone(f,.35,i*.07,"triangle",.07))}};

/* ekran ustida effekt qatlami */
function fxSpan(ch,x,y,size=36,cls=""){const s=h(`<span class="fxs ${cls}">${ch}</span>`);s.style.left=x+"px";s.style.top=y+"px";s.style.fontSize=size+"px";document.body.appendChild(s);return s}
const anim=(el,kf,o)=>{const a=el.animate(kf,o);a.onfinish=()=>el.remove();return a};

/* ---------- 1. Jonli olam: xaritadagi bosiladigan narsalar ---------- */
function liveDecor(wide){const P=wide?[["cloud",270,300,78],["cloud",760,300,70],["sun",525,40,74],["fish",400,575,50],["fish",690,590,46],["octo",975,560,56]]
 :[["sun",440,95,70],["cloud",300,200,70],["fish",300,470,48],["cloud",300,740,66],["octo",300,880,54]];
 const E={cloud:"☁️",sun:"🌞",fish:"🐠",octo:"🐙"};
 return P.map(([k,x,y,s],i)=>`<text class="tapx tx-${k}" data-fx="${k}" x="${x}" y="${y}" font-size="${s}" style="--i:${i}">${E[k]}</text>`).join("")}
function liveTap(el){const r=el.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,k=el.dataset.fx;LASTTOUCH=Date.now();
 el.classList.remove("hop");void el.getBBox;requestAnimationFrame(()=>el.classList.add("hop"));setTimeout(()=>el.classList.remove("hop"),700);
 if(k==="cloud"){ZFX.drip();for(let i=0;i<14;i++){const d=fxSpan("💧",cx-r.width*.4+Math.random()*r.width*.8,cy+r.height*.2,14+Math.random()*10);anim(d,[{transform:"translateY(0)",opacity:1},{transform:`translateY(${120+Math.random()*90}px)`,opacity:0}],{duration:700+Math.random()*500,delay:i*45,easing:"ease-in"})}
  setTimeout(()=>{const rb=fxSpan("🌈",cx,cy-r.height*.2,r.width*1.3);anim(rb,[{opacity:0,transform:"translate(-50%,-50%) scale(.4)"},{opacity:1,transform:"translate(-50%,-50%) scale(1)",offset:.3},{opacity:0,transform:"translate(-50%,-60%) scale(1.1)"}],{duration:2200})},700)}
 else if(k==="sun"){ZFX.chime();for(let i=0;i<10;i++){const a=i/10*6.283,s=fxSpan("✨",cx,cy,22);anim(s,[{transform:"translate(-50%,-50%)",opacity:1},{transform:`translate(${Math.cos(a)*90-11}px,${Math.sin(a)*90-11}px) scale(1.4)`,opacity:0}],{duration:900,easing:"ease-out"})}const g=fxSpan("😎",cx,cy,r.width*.9,"cent");anim(g,[{opacity:0},{opacity:1,offset:.2},{opacity:1,offset:.8},{opacity:0}],{duration:1400})}
 else if(k==="fish"){ZFX.splash();anim(fxSpan("🐠",cx,cy,r.width,"cent"),[{transform:"translate(-50%,-50%) rotate(0)"},{transform:"translate(-10%,-260%) rotate(-40deg)",offset:.5},{transform:"translate(40%,-40%) rotate(-140deg)"}],{duration:900,easing:"ease-in-out"});el.style.opacity=0;setTimeout(()=>{el.style.opacity="";for(let i=0;i<8;i++){const d=fxSpan("💧",cx+40,cy,14);anim(d,[{transform:"translate(0,0)",opacity:1},{transform:`translate(${(Math.random()-.5)*90}px,${-30-Math.random()*50}px)`,opacity:0}],{duration:600})}},850)}
 else if(k==="octo"){ZFX.boing();el.dataset.h=((+el.dataset.h||0)+70)%360;el.style.filter=`hue-rotate(${el.dataset.h}deg)`;for(let i=0;i<6;i++){const b=fxSpan("🫧",cx+(Math.random()-.5)*40,cy,18+Math.random()*12);anim(b,[{transform:"translateY(0)",opacity:1},{transform:`translateY(${-90-Math.random()*80}px)`,opacity:0}],{duration:1100+Math.random()*500,delay:i*90})}}
 else if(k==="whale"){ZFX.splash();const s=fxSpan("💦",cx+10,cy-r.height*.6,r.width*.9,"cent");anim(s,[{transform:"translate(-50%,-20%) scale(.2)",opacity:1},{transform:"translate(-50%,-90%) scale(1.3)",opacity:1,offset:.5},{transform:"translate(-50%,-100%) scale(1.5)",opacity:0}],{duration:1100,easing:"ease-out"})}
 else if(k==="boat"){ZFX.honk();const s=fxSpan("🎶",cx+20,cy-20,28);anim(s,[{transform:"translate(0,0)",opacity:1},{transform:"translate(30px,-60px)",opacity:0}],{duration:1200})}}
/* Zukkoni qitiqlash */
let ZTICK=0;function tickle(el){LASTTOUCH=Date.now();const z=el.querySelector(".zk");if(z){z.classList.remove("tickle");void z.offsetWidth;z.classList.add("tickle")}ZFX.giggle();const r=el.getBoundingClientRect();for(let i=0;i<5;i++){const s=fxSpan(pick(["😂","💛","✨","🎵"]),r.left+r.width/2,r.top+20,24);anim(s,[{transform:"translate(-50%,0)",opacity:1},{transform:`translate(${(Math.random()-.5)*120}px,-${70+Math.random()*60}px)`,opacity:0}],{duration:1000,delay:i*80})}
 if(Date.now()-ZTICK>2500){ZTICK=Date.now();speak(["z_tick"+(1+rnd(3))])}}

/* ---------- 2. Sehrli tuxum va do'stcha ---------- */
const PET=[{at:0,e:"🥚"},{at:12,e:"🥚",crack:1},{at:25,e:"🐣"},{at:60,e:"🐥"},{at:110,e:"🐤"},{at:180,e:"🦜"},{at:280,e:"🦚"}];
const petLv=k=>{let l=0;PET.forEach((p,i)=>{if(k.stars>=p.at)l=i});return l};
function petHTML(k,big){const l=petLv(k),P=PET[l],nx=PET[l+1];const pr=nx?Math.min(1,(k.stars-P.at)/(nx.at-P.at)):1;
 return `<button class="petbox ${big?"big":""}" id="petB" aria-label="pet"><svg class="petring" viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" class="bg"/><circle cx="50" cy="50" r="44" class="fg" style="stroke-dasharray:${276*pr} 276"/></svg><span class="nest">🪺</span><span class="pet ${P.crack?"crack":""} ${l<2?"egg":""}">${P.e}</span>${P.crack?`<span class="cracks">⚡</span>`:""}</button>`}
function petTap(btn,k){LASTTOUCH=Date.now();const p=btn.querySelector(".pet");const l=petLv(k);const tr=pick(["pjump","pspin","pwig"]);p.classList.remove("pjump","pspin","pwig");void p.offsetWidth;p.classList.add(l<2?"pwig":tr);
 const r=btn.getBoundingClientRect();if(l<2){ZFX.boing();if(!btn.dataset.said){btn.dataset.said=1;speak(["p_egg"])}}else{ZFX.chirp();for(let i=0;i<4;i++){const s=fxSpan("💗",r.left+r.width/2,r.top+10,22);anim(s,[{transform:"translate(-50%,0)",opacity:1},{transform:`translate(${(Math.random()-.5)*90}px,-${60+Math.random()*50}px)`,opacity:0}],{duration:900,delay:i*90})}}}
function petCheck(k){const l=petLv(k);if(k.petLv===undefined){k.petLv=l;save();return false}if(l<=k.petLv)return false;const from=PET[k.petLv].e;k.petLv=l;save();
 const ov=overlay(`<div class="evo"><span class="evfrom">${from}</span><span class="evto">${PET[l].e}</span><div class="rays"></div></div><div class="acts"><button class="btn g big" id="evok">👍</button></div>`,"evoov");
 ZFX.magic();setTimeout(()=>{confetti(innerWidth/2,innerHeight/2,160,1.1,true);SFX.win()},1100);speak([l===2?"p_hatch":"p_grow"]);ovHint(ov,"#evok",4000);ov.querySelector("#evok").onclick=()=>{SFX.tap();ov.remove()};return true}

/* ---------- 3. Sovg'ali shar (kutilmagan mukofot) ---------- */
function giftBalloon(k){if(document.querySelector(".gballoon"))return;ZFX.whistle();
 const b=h(`<button class="gballoon" aria-label="gift"><span class="gb">🎈</span><span class="gg">🎁</span></button>`);document.body.appendChild(b);
 const fromL=Math.random()<.5;b.style.left=(fromL?6:70)+"vw";
 const a=b.animate([{transform:"translate(0,0)"},{transform:`translate(${fromL?18:-18}vw,-55vh)`,offset:.5},{transform:`translate(${fromL?4:-4}vw,-118vh)`}],{duration:7500,easing:"linear"});a.onfinish=()=>b.remove();
 b.onpointerdown=e=>{e.preventDefault();e.stopPropagation();a.pause();const r=b.getBoundingClientRect();b.remove();ZFX.pop();ZFX.magic();confetti(r.left+r.width/2,r.top+r.height/2,90,.8,true);
  const left=STICKERS.filter(s=>!k.stickers.includes(s));let got;if(left.length&&Math.random()<.45){got=pick(left);k.stickers.push(got)}else{k.stars+=2;got="⭐⭐"}save();
  const s=fxSpan(got,r.left+r.width/2,r.top+r.height/2,70,"cent");anim(s,[{transform:"translate(-50%,-50%) scale(.3)",opacity:0},{transform:"translate(-50%,-50%) scale(1.3)",opacity:1,offset:.3},{transform:"translate(-50%,-50%) scale(1)",opacity:1,offset:.7},{transform:"translate(-50%,-160%) scale(.6)",opacity:0}],{duration:1800});
  const p=$("starPill");if(p)p.querySelector("b").textContent=bal(k);speak(["b_got"],{queue:true})}}

/* ---------- 4. Seriya quvvati ---------- */
function powHTML(){return `<div class="pow" id="pow"><i></i><i></i><i></i></div>`}
function powUpdate(n){const p=$("pow");if(!p)return;[...p.children].forEach((x,i)=>x.classList.toggle("on",i<n));if(n>0){p.classList.remove("bump");void p.offsetWidth;p.classList.add("bump")}}
function superCombo(k){const g=$("gm");const z=g&&g.querySelector(".zk");if(z){z.classList.remove("flip");void z.offsetWidth;z.classList.add("flip")}ZFX.magic();
 for(let i=0;i<4;i++)setTimeout(()=>confetti(innerWidth*(.2+.6*Math.random()),innerHeight*(.25+.3*Math.random()),70,.9,true),i*260);
 k.stars++;const p=$("starPill");if(p)p.querySelector("b").textContent=bal(k);const s=fxSpan("🔥 +1 ⭐",innerWidth/2,innerHeight*.35,54,"cent");anim(s,[{transform:"translate(-50%,-50%) scale(.3)",opacity:0},{transform:"translate(-50%,-50%) scale(1.2)",opacity:1,offset:.3},{transform:"translate(-50%,-80%) scale(1)",opacity:0}],{duration:1600})}

/* ---------- 5. Stiker sahnalari ---------- */
const SCENES={meadow:{ic:"🌼",bg:"linear-gradient(#8fd3ff 0 55%,#7ed957 55%)",d:[["🌳",12,48,70],["☀️",86,12,60],["🌷",30,80,28],["🌷",70,86,28]]},
 sea:{ic:"🌊",bg:"linear-gradient(#bde9ff 0 22%,#38bdf8 22%,#0b6aa8)",d:[["🪸",10,86,48],["🌿",88,84,44],["🐚",50,92,26]]},
 space:{ic:"🪐",bg:"radial-gradient(circle at 70% 30%,#4c1d95,#0b1030 70%)",d:[["🪐",84,18,60],["🌙",14,14,46],["✨",40,30,24],["✨",62,62,20]]},
 forest:{ic:"🌲",bg:"linear-gradient(#d9f99d 0 48%,#4d7c0f 48%)",d:[["🌲",8,44,80],["🌲",90,46,76],["🍄",26,84,32],["🏕️",60,58,50]]}};
SCREENS.scene=(v,bg="meadow")=>{const k=kid();k.scenes=k.scenes||{};const L=(k.scenes[bg]=k.scenes[bg]||[]);const S=SCENES[bg];
 v.innerHTML=`<div class="scnscr"><header class="hud"><button class="ibtn" id="bk">${ICON.back}</button><div class="ttl">🏞️</div><div class="scnsel">${Object.entries(SCENES).map(([id,x])=>`<button data-b="${id}" class="${id===bg?"on":""}">${x.ic}</button>`).join("")}</div>${musBtn()}</header>
 <div class="scnwrap"><div class="scnboard" id="sb" style="background:${S.bg}">${S.d.map(([e,x,y,s])=>`<span class="sdec" style="left:${x}%;top:${y}%;font-size:${s}px">${e}</span>`).join("")}</div></div>
 <div class="stray" id="tray">${k.stickers.length?k.stickers.map(s=>`<button class="sstk" data-s="${s}">${s}</button>`).join(""):`<span class="stnone">🔒 🦄 ⭐ → 🎁</span>`}<span class="trash">🗑️</span></div></div>`;
 const sb=$("sb");
 const place=(o,i)=>{const e=h(`<span class="pst" data-i="${i}" style="left:${o.x}%;top:${o.y}%;font-size:${44*(o.z||1)}px">${o.s}</span>`);sb.appendChild(e);bindPlaced(e);return e};
 const bindPlaced=e=>{let st=null,moved=false,lastTap=0;e.onpointerdown=ev=>{ev.preventDefault();e.setPointerCapture(ev.pointerId);st=[ev.clientX,ev.clientY];moved=false;e.classList.add("drag")};
  e.onpointermove=ev=>{if(!st)return;if(Math.hypot(ev.clientX-st[0],ev.clientY-st[1])>6)moved=true;if(!moved)return;const r=sb.getBoundingClientRect();const o=L[+e.dataset.i];o.x=clamp((ev.clientX-r.left)/r.width*100,0,100);o.y=clamp((ev.clientY-r.top)/r.height*100,0,104);e.style.left=o.x+"%";e.style.top=o.y+"%";$("tray").classList.toggle("del",ev.clientY>r.bottom)};
  e.onpointerup=ev=>{e.classList.remove("drag");$("tray").classList.remove("del");const r=sb.getBoundingClientRect();
   if(moved&&ev.clientY>r.bottom){L.splice(+e.dataset.i,1);save();ZFX.pop();redraw();return}
   if(!moved){const o=L[+e.dataset.i];if(Date.now()-lastTap<350){o.z=o.z>=2?1:(o.z||1)+.5;e.style.fontSize=44*o.z+"px";ZFX.magic()}else{ZFX.boing();e.classList.remove("wig");void e.offsetWidth;e.classList.add("wig")}lastTap=Date.now()}else SFX.tap();save();st=null}};
 const redraw=()=>{sb.querySelectorAll(".pst").forEach(x=>x.remove());L.forEach(place)};redraw();
 /* lentadan sahnaga surish */
 v.querySelectorAll(".sstk").forEach(b=>b.onpointerdown=ev=>{ev.preventDefault();const g=fxSpan(b.dataset.s,ev.clientX,ev.clientY,52,"cent drag");SFX.tap();
  const mv=e=>{g.style.left=e.clientX+"px";g.style.top=e.clientY+"px"};const up=e=>{removeEventListener("pointermove",mv);removeEventListener("pointerup",up);g.remove();const r=sb.getBoundingClientRect();
   if(e.clientX>r.left&&e.clientX<r.right&&e.clientY>r.top&&e.clientY<r.bottom){L.push({s:b.dataset.s,x:(e.clientX-r.left)/r.width*100,y:(e.clientY-r.top)/r.height*100,z:1});if(L.length>40)L.shift();save();ZFX.boing();redraw();const n=sb.lastElementChild;n&&n.classList.add("wig")}};
  addEventListener("pointermove",mv);addEventListener("pointerup",up)});
 v.querySelectorAll(".scnsel button").forEach(b=>b.onclick=()=>{SFX.whoosh();go("scene",b.dataset.b)});$("bk").onclick=()=>go("album");
 speak(["s_scene"]);const first=v.querySelector(".sstk");if(first&&!L.length)setTimeout(()=>{if(SCR==="scene")coachDrag(first,sb,2)},2600)};

/* ---------- 6. Bo'yash kitobi ---------- */
const CB=(()=>{const o='stroke="#2b2f77" stroke-width="3" stroke-linejoin="round" fill="#fff" class="cbr"';
 return [
 {ic:"🦁",svg:`<circle cx="100" cy="100" r="78" ${o}/><circle cx="58" cy="52" r="16" ${o}/><circle cx="142" cy="52" r="16" ${o}/><circle cx="100" cy="104" r="52" ${o}/><ellipse cx="100" cy="128" rx="30" ry="20" ${o}/><circle cx="80" cy="94" r="8" ${o}/><circle cx="120" cy="94" r="8" ${o}/><path d="M90 112 h20 l-10 12z" ${o}/><path d="M100 124 q-10 14 -20 6 M100 124 q10 14 20 6" fill="none" stroke="#2b2f77" stroke-width="3"/>`},
 {ic:"🚗",svg:`<rect x="0" y="160" width="200" height="40" ${o}/><path d="M20 140 v-30 q0-10 10-10 h30 l25-30 h50 l25 30 h10 q10 0 10 10 v30z" ${o}/><path d="M92 76 h20 v24 h-40z" ${o}/><path d="M120 76 h12 l20 24 h-32z" ${o}/><circle cx="55" cy="145" r="20" ${o}/><circle cx="145" cy="145" r="20" ${o}/><circle cx="55" cy="145" r="8" ${o}/><circle cx="145" cy="145" r="8" ${o}/><circle cx="174" cy="116" r="7" ${o}/>`},
 {ic:"🏠",svg:`<rect x="0" y="166" width="200" height="34" ${o}/><circle cx="168" cy="32" r="20" ${o}/><rect x="126" y="38" width="18" height="40" ${o}/><path d="M28 92 L100 32 L172 92z" ${o}/><rect x="40" y="92" width="120" height="74" ${o}/><rect x="86" y="116" width="28" height="50" ${o}/><rect x="52" y="104" width="24" height="24" ${o}/><rect x="124" y="104" width="24" height="24" ${o}/><path d="M86 200 l8 -34 h12 l8 34z" ${o}/>`},
 {ic:"🐟",svg:`<circle cx="40" cy="40" r="8" ${o}/><circle cx="58" cy="22" r="6" ${o}/><circle cx="28" cy="14" r="5" ${o}/><path d="M140 100 l50 -38 v76z" ${o}/><ellipse cx="90" cy="100" rx="66" ry="44" ${o}/><path d="M70 58 q20 -30 50 -6z" ${o}/><path d="M78 140 q14 26 34 6z" ${o}/><path d="M104 62 q-14 38 0 76" fill="none" stroke="#2b2f77" stroke-width="3"/><circle cx="52" cy="92" r="11" ${o}/><circle cx="50" cy="92" r="4" ${o}/>`},
 {ic:"🌸",svg:`<rect x="92" y="118" width="16" height="52" ${o}/><ellipse cx="72" cy="146" rx="22" ry="10" transform="rotate(-25 72 146)" ${o}/><ellipse cx="128" cy="140" rx="22" ry="10" transform="rotate(25 128 140)" ${o}/>${[0,60,120,180,240,300].map(a=>`<circle cx="${100+34*Math.cos(a*Math.PI/180)}" cy="${76+34*Math.sin(a*Math.PI/180)}" r="22" ${o}/>`).join("")}<circle cx="100" cy="76" r="22" ${o}/><path d="M64 168 h72 l-10 32 h-52z" ${o}/><rect x="58" y="160" width="84" height="12" rx="4" ${o}/>`},
 {ic:"🦋",svg:`<ellipse cx="62" cy="72" rx="44" ry="40" ${o}/><ellipse cx="138" cy="72" rx="44" ry="40" ${o}/><ellipse cx="68" cy="138" rx="34" ry="30" ${o}/><ellipse cx="132" cy="138" rx="34" ry="30" ${o}/><circle cx="58" cy="70" r="13" ${o}/><circle cx="142" cy="70" r="13" ${o}/><circle cx="70" cy="140" r="10" ${o}/><circle cx="130" cy="140" r="10" ${o}/><ellipse cx="100" cy="108" rx="10" ry="56" ${o}/><circle cx="100" cy="46" r="13" ${o}/><path d="M94 36 q-10 -24 -22 -20 M106 36 q10 -24 22 -20" fill="none" stroke="#2b2f77" stroke-width="3"/>`},
 {ic:"🚀",svg:`<circle cx="30" cy="40" r="7" ${o}/><circle cx="170" cy="60" r="6" ${o}/><circle cx="160" cy="170" r="8" ${o}/><path d="M86 160 l14 34 l14 -34z" ${o}/><path d="M78 132 l-26 30 v-38 l26 -20z" ${o}/><path d="M122 132 l26 30 v-38 l-26 -20z" ${o}/><path d="M78 160 v-90 q0 -40 22 -60 q22 20 22 60 v90z" ${o}/><path d="M80 56 q20 -22 40 0z" ${o}/><circle cx="100" cy="92" r="14" ${o}/>`},
 {ic:"🐢",svg:`<ellipse cx="58" cy="150" rx="14" ry="20" ${o}/><ellipse cx="142" cy="150" rx="14" ry="20" ${o}/><ellipse cx="56" cy="96" rx="12" ry="16" ${o}/><ellipse cx="144" cy="96" rx="12" ry="16" ${o}/><path d="M162 124 l20 8 l-20 6z" ${o}/><circle cx="34" cy="122" r="22" ${o}/><circle cx="28" cy="116" r="4" ${o}/><ellipse cx="100" cy="122" rx="62" ry="46" ${o}/><path d="M100 84 l20 14 v24 l-20 14 l-20 -14 v-24z" ${o}/><path d="M60 110 l20 -12 M60 140 l20 -4 M140 110 l-20 -12 M140 140 l-20 -4" stroke="#2b2f77" stroke-width="3"/>`}]})();
const CBCOL=["#e63946","#ff8c1a","#ffd60a","#7ed957","#2bb34a","#38bdf8","#1e6bff","#8e44dd","#ff7eb6","#8b5a2b","#9ca3af","#ffffff"];
SCREENS.color=(v,pi=0)=>{const k=kid();k.cfill=k.cfill||{};const F=(k.cfill[pi]=k.cfill[pi]||{});let col=k.ccol||CBCOL[0];const P=CB[pi];
 v.innerHTML=`<div class="colscr"><header class="hud"><button class="ibtn" id="bk">${ICON.back}</button><div class="ttl">🖍️</div><button class="ibtn y" id="toDraw" aria-label="draw">🎨</button><button class="ibtn y" id="galB" aria-label="gallery">🖼️</button>${musBtn()}${starPill(k)}</header>
 <div class="colmain"><div class="pages">${CB.map((p,i)=>`<button data-p="${i}" class="${i===pi?"on":""}">${p.ic}</button>`).join("")}</div>
 <div class="cbook"><svg id="cbs" viewBox="0 0 200 200">${P.svg}</svg></div>
 <div class="cpal">${CBCOL.map(c=>`<button data-c="${c}" style="--c:${c}" class="${c===col?"on":""}"></button>`).join("")}<button class="tb" id="cclr">🧽</button><button class="tb done" id="csv">💾</button></div></div></div>`;
 const svg=$("cbs"),rgs=[...svg.querySelectorAll(".cbr")];rgs.forEach((r,i)=>{if(F[i])r.setAttribute("fill",F[i])});
 rgs.forEach((r,i)=>r.addEventListener("pointerdown",e=>{e.preventDefault();LASTTOUCH=Date.now();r.setAttribute("fill",col);F[i]=col;save();tone(500+i*40,.08,0,"triangle",.08);r.classList.remove("fillpop");void r.getBBox();r.classList.add("fillpop");
  if(rgs.every((x,j)=>F[j]&&F[j]!=="#fff")&&!F.done){F.done=1;save();setTimeout(()=>{ZFX.magic();burst(svg,50)},200)}}));
 v.querySelectorAll(".cpal [data-c]").forEach(b=>b.onclick=()=>{col=b.dataset.c;k.ccol=col;v.querySelectorAll(".cpal [data-c]").forEach(x=>x.classList.toggle("on",x===b));SFX.tap()});
 v.querySelectorAll(".pages button").forEach(b=>b.onclick=()=>{SFX.whoosh();go("color",+b.dataset.p)});
 $("cclr").onclick=()=>{rgs.forEach(r=>r.setAttribute("fill","#fff"));k.cfill[pi]={};save();ZFX.pop();go("color",pi)};
 $("bk").onclick=()=>go("map");$("toDraw").onclick=()=>go("studio");$("galB").onclick=()=>go("album","gal");
 $("csv").onclick=()=>{const s=new XMLSerializer().serializeToString(svg);const im=new Image();im.onload=()=>{const c=document.createElement("canvas");c.width=c.height=420;const x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,420,420);x.drawImage(im,10,10,400,400);
  k.draws.push({d:today(),img:c.toDataURL("image/jpeg",.8)});if(k.draws.length>20)k.draws.shift();k.stars+=2;checkBadges(k);save();SFX.win();confetti(innerWidth/2,innerHeight/3,120,1,true);speak(["m_saved"]);const p=$("starPill");if(p)p.querySelector("b").textContent=bal(k);
  const g=$("galB");g&&g.classList.add("pop")};im.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(s.includes("xmlns")?s:s.replace("<svg",'<svg xmlns="http://www.w3.org/2000/svg"'))};
 speak(["c_book"]);setTimeout(()=>{if(SCR==="color"&&!Object.keys(F).length){coachRun([cTap(v.querySelector(`.cpal [data-c="${CBCOL[2]}"]`)),cTap(rgs[Math.min(1,rgs.length-1)])],1)}},2800)};
