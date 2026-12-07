/* Bilimdon Bolajon v10 — «Sog'lomlar bog'i», «Milliy meros», «Maktab ostonasi» o'yinlari.
   Matnsiz: diktor ovozi + rasm (faqat «So'z o'qish»da harflar, «Soat»da raqamlar). */

/* ================= RASMLAR (SVG) ================= */
const svgw=(inner,vb="0 0 100 100",cls="")=>`<svg class="art ${cls}" viewBox="${vb}" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
const ART={
 palov:svgw(`<ellipse cx="50" cy="66" rx="46" ry="20" fill="#2563eb"/><ellipse cx="50" cy="63" rx="40" ry="16" fill="#fff"/><path d="M18 62 Q50 18 82 62 Z" fill="#fde9b0"/><g fill="#fb923c">${[[34,52,-30],[44,44,10],[56,48,-15],[64,56,25],[48,56,0]].map(([x,y,r])=>`<rect x="${x}" y="${y}" width="12" height="3.5" rx="1.5" transform="rotate(${r} ${x} ${y})"/>`).join("")}</g><g fill="#7c2d12"><circle cx="40" cy="38" r="5"/><circle cx="56" cy="34" r="5.5"/><circle cx="50" cy="44" r="4.5"/></g><g fill="#fef3c7">${[[28,58],[36,48],[60,42],[70,58],[52,54]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2"/>`).join("")}</g>`),
 non:svgw(`<circle cx="50" cy="52" r="42" fill="#d97706"/><circle cx="50" cy="52" r="34" fill="#f59e0b"/><circle cx="50" cy="52" r="20" fill="#fcd34d"/><g fill="#92400e">${[...Array(12)].map((_,i)=>{const a=i*Math.PI/6;return`<circle cx="${50+12*Math.cos(a)}" cy="${52+12*Math.sin(a)}" r="1.8"/>`}).join("")}<circle cx="50" cy="52" r="2"/></g><g fill="#fff7" >${[...Array(8)].map((_,i)=>{const a=i*Math.PI/4+.3;return`<circle cx="${50+27*Math.cos(a)}" cy="${52+27*Math.sin(a)}" r="1.5"/>`}).join("")}</g>`),
 somsa:svgw(`<path d="M50 14 Q56 14 60 22 L88 74 Q92 84 82 86 L18 86 Q8 84 12 74 L40 22 Q44 14 50 14 Z" fill="#f59e0b" stroke="#b45309" stroke-width="3"/><path d="M30 70 Q50 60 70 70" stroke="#b45309" stroke-width="2" fill="none"/><g fill="#fffbeb">${[[44,40],[54,46],[48,56],[60,62],[38,62],[64,74],[34,76]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="2" ry="1.2"/>`).join("")}</g>`),
 choynak:svgw(`<path d="M76 50 Q94 38 92 30 L88 30 Q86 40 72 44 Z" fill="#1d4ed8"/><path d="M24 44 Q8 46 10 60 Q12 72 26 68" stroke="#1d4ed8" stroke-width="5" fill="none"/><ellipse cx="50" cy="62" rx="30" ry="26" fill="#2563eb"/><rect x="30" y="34" width="40" height="8" rx="4" fill="#1e40af"/><circle cx="50" cy="30" r="5" fill="#1e40af"/><g fill="#fff">${[[40,58],[58,66],[48,74],[62,52]].map(([x,y])=>`<g transform="translate(${x} ${y})"><circle r="3.2"/><circle cx="-3" cy="-2.5" r="2.4"/><circle cx="3" cy="-2.5" r="2.4"/><circle cy="-4" r="2.4"/></g>`).join("")}</g>`),
 piyola:svgw(`<path d="M14 40 L86 40 Q84 78 50 84 Q16 78 14 40 Z" fill="#fff" stroke="#93c5fd" stroke-width="2"/><ellipse cx="50" cy="40" rx="36" ry="8" fill="#e0f2fe" stroke="#93c5fd" stroke-width="2"/><path d="M18 52 Q50 60 82 52" stroke="#2563eb" stroke-width="4" fill="none"/><g fill="#2563eb">${[30,42,58,70].map(x=>`<circle cx="${x}" cy="66" r="3"/>`).join("")}</g><ellipse cx="50" cy="84" rx="14" ry="3" fill="#bfdbfe"/>`),
 doppi:svgw(`<path d="M16 72 L22 34 Q50 22 78 34 L84 72 Q50 80 16 72 Z" fill="#111827"/><path d="M16 72 Q50 80 84 72 L84 78 Q50 86 16 78 Z" fill="#374151"/><g fill="#fff">${[[30,52,-20],[50,48,0],[70,52,20]].map(([x,y,r])=>`<path transform="translate(${x} ${y}) rotate(${r})" d="M0 -12 Q7 -4 3 8 Q0 12 -3 8 Q-7 -4 0 -12 Z"/>`).join("")}</g><path d="M22 34 Q50 22 78 34" stroke="#fff" stroke-width="2" stroke-dasharray="3 3" fill="none"/>`),
 beshik:svgw(`<path d="M10 82 Q50 98 90 82" stroke="#92400e" stroke-width="6" fill="none"/><rect x="16" y="30" width="8" height="54" rx="3" fill="#dc2626"/><rect x="76" y="30" width="8" height="54" rx="3" fill="#dc2626"/><path d="M20 30 Q50 6 80 30" stroke="#f59e0b" stroke-width="6" fill="none"/><rect x="22" y="56" width="56" height="20" rx="6" fill="#fcd34d" stroke="#b45309" stroke-width="2"/><path d="M26 62 H74 M26 70 H74" stroke="#dc2626" stroke-width="2"/><circle cx="20" cy="28" r="5" fill="#f59e0b"/><circle cx="80" cy="28" r="5" fill="#f59e0b"/>`),
 qozon:svgw(`<path d="M8 84 Q20 70 30 84 Q40 66 50 84 Q60 68 70 84 Q80 72 92 84 Z" fill="#f97316"/><path d="M16 40 L84 40 Q84 80 50 82 Q16 80 16 40 Z" fill="#1f2937"/><ellipse cx="50" cy="40" rx="36" ry="9" fill="#374151"/><rect x="6" y="40" width="12" height="6" rx="3" fill="#1f2937"/><rect x="82" y="40" width="12" height="6" rx="3" fill="#1f2937"/><path d="M36 28 Q40 20 36 12 M50 28 Q54 20 50 12 M64 28 Q68 20 64 12" stroke="#cbd5e1" stroke-width="3" fill="none" stroke-linecap="round"/>`),
 doira:svgw(`<circle cx="50" cy="50" r="42" fill="#7c2d12"/><circle cx="50" cy="50" r="34" fill="#fde68a"/><circle cx="50" cy="50" r="34" fill="none" stroke="#a16207" stroke-width="1" stroke-dasharray="2 3"/>${[...Array(10)].map((_,i)=>{const a=i*Math.PI/5;return`<circle cx="${50+38*Math.cos(a)}" cy="${50+38*Math.sin(a)}" r="3.4" fill="none" stroke="#e5e7eb" stroke-width="2"/>`}).join("")}`),
 dutor:svgw(`<g transform="rotate(-35 50 50)"><rect x="47" y="2" width="6" height="58" rx="2" fill="#92400e"/>${[10,18,26,34,42,50].map(y=>`<rect x="46" y="${y}" width="8" height="1.5" fill="#fde68a"/>`).join("")}<ellipse cx="50" cy="76" rx="16" ry="20" fill="#b45309"/><ellipse cx="50" cy="78" rx="11" ry="14" fill="#d97706"/><line x1="48.5" y1="4" x2="48.5" y2="90" stroke="#f8fafc" stroke-width=".8"/><line x1="51.5" y1="4" x2="51.5" y2="90" stroke="#f8fafc" stroke-width=".8"/><rect x="44" y="0" width="12" height="5" rx="2" fill="#78350f"/></g>`),
 karnay:svgw(`<g transform="rotate(-30 50 50)"><rect x="4" y="47" width="74" height="6" rx="3" fill="#eab308"/><path d="M76 50 L96 36 L96 64 Z" fill="#ca8a04"/><ellipse cx="96" cy="50" rx="3" ry="14" fill="#fde047"/>${[20,40,60].map(x=>`<rect x="${x}" y="45" width="3" height="10" rx="1" fill="#a16207"/>`).join("")}<rect x="2" y="46" width="5" height="8" rx="2" fill="#a16207"/></g>`),
 nay:svgw(`<g transform="rotate(-20 50 50)"><rect x="4" y="44" width="92" height="12" rx="6" fill="#d4a373"/><rect x="4" y="44" width="92" height="4" rx="2" fill="#e9c46a"/>${[30,42,54,66,78].map(x=>`<circle cx="${x}" cy="50" r="2.6" fill="#5b3716"/>`).join("")}<circle cx="14" cy="50" r="3" fill="#5b3716"/><rect x="22" y="44" width="2" height="12" fill="#8d5a2b"/><rect x="88" y="44" width="2" height="12" fill="#8d5a2b"/></g>`)
};
/* bola gavdasi: ko'rinadigan rasm + kattalashtirilgan bosish zonalari */
function bodySVG(){return `<svg class="art body" viewBox="0 0 200 300" xmlns="http://www.w3.org/2000/svg"><g class="bvis">
 <rect x="76" y="210" width="20" height="62" rx="9" fill="#1d4ed8"/><rect x="104" y="210" width="20" height="62" rx="9" fill="#1d4ed8"/>
 <ellipse cx="82" cy="282" rx="20" ry="10" fill="#7c2d12"/><ellipse cx="118" cy="282" rx="20" ry="10" fill="#7c2d12"/>
 <path d="M70 128 L36 182" stroke="#f97316" stroke-width="18" stroke-linecap="round"/><path d="M130 128 L164 182" stroke="#f97316" stroke-width="18" stroke-linecap="round"/>
 <circle cx="34" cy="190" r="13" fill="#f2c39b"/><circle cx="166" cy="190" r="13" fill="#f2c39b"/>
 <rect x="64" y="116" width="72" height="104" rx="22" fill="#f97316"/><ellipse cx="100" cy="176" rx="20" ry="16" fill="#fdba74"/><circle cx="100" cy="176" r="2.5" fill="#c2410c"/>
 <rect x="92" y="104" width="16" height="16" fill="#f2c39b"/>
 <circle cx="55" cy="72" r="11" fill="#eab08a"/><circle cx="145" cy="72" r="11" fill="#eab08a"/>
 <circle cx="100" cy="68" r="44" fill="#f2c39b"/>
 <path d="M56 62 Q58 18 100 20 Q144 18 146 62 Q132 40 100 38 Q70 40 56 62 Z" fill="#3f2a1d"/>
 <circle cx="83" cy="66" r="6" fill="#1f2937"/><circle cx="117" cy="66" r="6" fill="#1f2937"/><circle cx="85" cy="64" r="2" fill="#fff"/><circle cx="119" cy="64" r="2" fill="#fff"/>
 <ellipse cx="100" cy="80" rx="6" ry="5" fill="#e59a74"/><path d="M86 94 Q100 106 114 94" stroke="#be123c" stroke-width="4" fill="none" stroke-linecap="round"/>
 <circle cx="74" cy="86" r="6" fill="#fda4af" opacity=".6"/><circle cx="126" cy="86" r="6" fill="#fda4af" opacity=".6"/></g>
 <g class="bhit" fill="transparent">
 <ellipse data-p="feet" cx="82" cy="282" rx="24" ry="16"/><ellipse data-p="feet" cx="118" cy="282" rx="24" ry="16"/>
 <circle data-p="hands" cx="34" cy="190" r="22"/><circle data-p="hands" cx="166" cy="190" r="22"/>
 <ellipse data-p="tummy" cx="100" cy="174" rx="34" ry="30"/>
 <circle data-p="ears" cx="52" cy="72" r="16"/><circle data-p="ears" cx="148" cy="72" r="16"/>
 <circle data-p="head" cx="100" cy="68" r="44"/>
 <path data-p="hair" d="M52 62 Q56 12 100 14 Q148 12 150 62 Q132 38 100 36 Q70 38 52 62 Z"/>
 <circle data-p="eyes" cx="83" cy="66" r="12"/><circle data-p="eyes" cx="117" cy="66" r="12"/>
 <circle data-p="nose" cx="100" cy="81" r="10"/>
 <ellipse data-p="mouth" cx="100" cy="97" rx="18" ry="9"/></g></svg>`}
const BODY_EASY=["head","hands","feet","tummy","nose","mouth"],BODY_ALL=BODY_EASY.concat(["eyes","ears","hair"]);
function tlightSVG(c){const on={red:"#ef4444",yellow:"#facc15",green:"#22c55e"},off="#3f3f46";
 return `<svg class="art tl" viewBox="0 0 70 170"><rect x="27" y="140" width="16" height="30" fill="#52525b"/><rect x="5" y="5" width="60" height="140" rx="16" fill="#18181b"/>${["red","yellow","green"].map((k,i)=>`<circle cx="35" cy="${32+i*44}" r="17" fill="${k===c?on[k]:off}" ${k===c?`filter="url(#glw)"`:""}/>`).join("")}<defs><filter id="glw"><feGaussianBlur stdDeviation="2.5"/></filter></defs>${["red","yellow","green"].map((k,i)=>k===c?`<circle cx="35" cy="${32+i*44}" r="15" fill="${on[k]}"/>`:"").join("")}</svg>`}
function clockSVG(hh,mm){const ha=((hh%12)+mm/60)*30-90,ma=mm*6-90,r=Math.PI/180;
 return `<svg class="art clk" viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#fff" stroke="#4f46e5" stroke-width="5"/>${[...Array(12)].map((_,i)=>{const a=(i+1)*30-90;return`<text x="${50+36*Math.cos(a*r)}" y="${50+36*Math.sin(a*r)+4}" text-anchor="middle" font-size="11" font-weight="800" fill="#1e1b4b">${i+1}</text>`}).join("")}
 <line x1="50" y1="50" x2="${50+22*Math.cos(ha*r)}" y2="${50+22*Math.sin(ha*r)}" stroke="#1e1b4b" stroke-width="6" stroke-linecap="round"/><line x1="50" y1="50" x2="${50+33*Math.cos(ma*r)}" y2="${50+33*Math.sin(ma*r)}" stroke="#ef4444" stroke-width="3.5" stroke-linecap="round"/><circle cx="50" cy="50" r="4" fill="#1e1b4b"/></svg>`}
const IKAT=[["#dc2626","#fde047"],["#2563eb","#ffffff"],["#16a34a","#fde047"],["#7c3aed","#f9a8d4"],["#ea580c","#1e3a8a"]];
function ikatSVG(i){const[a,b]=IKAT[i];return `<svg class="art ikat" viewBox="0 0 60 100"><path d="M30 4 L56 50 L30 96 L4 50 Z" fill="${a}"/>${[-1,1].map(s=>[20,35,50,65,80].map(y=>`<path d="M${30+s*(26-Math.abs(50-y)*.52)} ${y} l${s*5} -3 l0 6 z" fill="${a}"/>`).join("")).join("")}<path d="M30 24 L44 50 L30 76 L16 50 Z" fill="${b}"/><path d="M30 40 L36 50 L30 60 L24 50 Z" fill="${a}"/></svg>`}

/* ================= SOG'LOM ================= */
const HYG={hands:{key:"i_hyg_hands",st:["🚰","🧼","👐","💦","🧻"]},teeth:{key:"i_hyg_teeth",st:["🪥","🦷","🚰","😁"]},bed:{key:"i_hyg_bed",st:["🛁","🪥","📖","😴"]}};
const DANG={no:["🔥","🔪","🔌","💊","✂️","🧪","🪒","🧯","🪓","🕯️","💉"],ok:["🧸","⚽","📚","🖍️","🧩","🎈","🪀","🥁","🪁","🧦","🎨","🛝"]};
const FOOD={good:["🍌","🥦","🥛","🍐","🥒","🍇","🥚","🍞","🍊","🍎","🥕","🍚","🧀","🍲","🥝","🍅","🐟"],sweet:["🍩","🍫","🥤","🍰","🧁","🍦","🍪","🍬","🍭","🍮","🥧"]};
function mixItems(pools,n,excl=[]){const per=pools.map(p=>shuffle(p.filter(x=>!excl.includes(x))));const out=[];let j=0;while(out.length<n&&per.some(p=>p.length)){const p=per[j%per.length];if(p.length)out.push(p.pop());j++}return shuffle(out)}

/* ketma-ketlikni tartib bilan bosish */
function seqTap(ctx,{key,steps,vis=""}){const order=steps.slice();let next=0,err=0;ctx.prompt([key],vis);
 const track=row("seqtrack");order.forEach((_,i)=>track.appendChild(h(`<div class="slot"><b>${i+1}</b></div>`)));const r=row();ctx.stage.appendChild(track);ctx.stage.appendChild(r);
 const btns=shuffle(order.map((e,i)=>({e,i}))).map(o=>{const b=h(`<button class="opt emo">${o.e}</button>`);b.dataset.i=o.i;r.appendChild(b);return b});
 const hint=()=>coachTap(btns.find(b=>+b.dataset.i===next));ctx.setHint(hint);
 btns.forEach(b=>b.onclick=()=>{if(!ctx.alive()||b.disabled)return;if(+b.dataset.i===next){SFX.ok();b.disabled=true;b.classList.add("used");const sl=track.children[next];sl.innerHTML=b.textContent;sl.classList.add("got");burst(sl,8);next++;
  if(next>=order.length)ctx.done(err===0?1:err<=1?.7:err<=3?.4:.1,{err},track);else ctx.setHint(hint)}else{err++;ctx.wrong(b)}})}

Object.assign(TASKS,{
body(ctx){const pool=ctx.d<=3?BODY_EASY:BODY_ALL;const p=pick(pool);ctx.prompt(["bp_"+p],"");const wrap=h(`<div class="bodyw">${bodySVG()}</div>`);ctx.stage.appendChild(wrap);let tries=0;
 const hit=[...wrap.querySelectorAll("[data-p]")];ctx.setHint(()=>coachTap(hit.find(x=>x.dataset.p===p)));
 hit.forEach(el=>el.addEventListener("click",e=>{e.stopPropagation();if(!ctx.alive())return;if(el.dataset.p===p){hit.filter(x=>x.dataset.p===p).forEach(x=>x.classList.add("ok"));ctx.done(tries===0?1:tries===1?.4:0,null,wrap)}
  else{tries++;ctx.wrong(wrap);if(tries>=2&&DB.set.hints)hit.filter(x=>x.dataset.p===p).forEach(x=>x.classList.add("hint"))}}))},
hygiene(ctx){if(ctx.d<=2)return seqTap(ctx,{key:"i_hyg_hands",steps:HYG.hands.st.slice(0,3)});const H=ctx.d<=4?HYG[pick(["teeth","bed"])]:HYG[pick(["hands","teeth","bed"])];seqTap(ctx,{key:H.key,steps:H.st})},
danger(ctx){const n=[3,3,4,4,4,5,5,6,6,6][ctx.d-1];const ex=["🧸","⚽","🔥","🔪"];const items=mixItems([DANG.no,DANG.ok],n,ctx.d>=3?ex:[]);
 binSort(ctx,{intro:"i_danger",bins:[["ok","🙂",["🧸","⚽"]],["no","⛔",["🔥","🔪"]]],items,binOf:x=>DANG.no.includes(x)?"no":"ok",showEx:ctx.d<=6})},
food(ctx){const n=[3,3,4,4,4,5,5,6,6,6][ctx.d-1];const ex=["🍎","🥕","🍬"];const items=mixItems([FOOD.good,FOOD.sweet],n,ctx.d>=3?ex:[]);
 binSort(ctx,{intro:"i_food",bins:[["good","💪",["🍎","🥕"]],["sweet","🍭",["🍬"]]],items,binOf:x=>FOOD.sweet.includes(x)?"sweet":"good",showEx:ctx.d<=6})},
traffic(ctx){const r=row();if(ctx.d>=4&&Math.random()<.35){ctx.prompt(["tl_who"],"🛣️");ctx.stage.appendChild(r);
  return choice(ctx,{items:shuffle(["👩‍👧","🧒","🐕"]),cls:"opt emo",parent:r,render:x=>x,isRight:x=>x==="👩‍👧"})}
 const c=ctx.d<=2?pick(["red","green"]):pick(["red","yellow","green"]);ctx.prompt(["tl_"+c],"");const w=h(`<div class="tlw">${tlightSVG(c)}</div>`);ctx.stage.appendChild(w);ctx.stage.appendChild(r);
 choice(ctx,{items:shuffle(["stop","go"]),cls:"opt emo",parent:r,render:x=>x==="stop"?"✋":"🚶",isRight:x=>x===(c==="green"?"go":"stop"),after:x=>speak([x==="go"?"tl_go":"tl_stop"],{queue:true})})}
});

/* ================= MILLIY MEROS ================= */
const MILLIY=["palov","non","somsa","choynak","piyola","doppi","beshik","qozon"];
const INSTR=["doira","dutor","karnay","nay"];
const HOLS={navruz:{sc:["🌷","🥣","☀️"],it:["🌱","🪁"]},newyear:{sc:["🎄","❄️","🕛"],it:["🎅","⛄"]},bday:{sc:["🎂","🎈","🎉"],it:["🥳","🕯️"]},indep:{sc:["🇺🇿","🎆","🎊"],it:[]}};
/* cholg'u ovozlari — WebAudio sintez (internetsiz ishlaydi) */
function playInstr(id){let c;try{c=actx()}catch(e){return 0}const t0=c.currentTime+.05,out=c.createGain();out.gain.value=.9;out.connect(c.destination);
 if(MUS.g){const g=MUS.g.gain;g.cancelScheduledValues(c.currentTime);g.setTargetAtTime(.005,c.currentTime,.05);g.setTargetAtTime(.055,c.currentTime+3.2,.4)}
 const noise=d=>{const b=c.createBuffer(1,c.sampleRate*d,c.sampleRate),a=b.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1;const s=c.createBufferSource();s.buffer=b;return s};
 const env=(node,t,a,d,v)=>{const g=c.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.001,t+d);node.connect(g);g.connect(out);return g};
 if(id==="doira"){const pat=[[0,"dum"],[.32,"tak"],[.48,"tak"],[.8,"dum"],[1.12,"tak"],[1.28,"tak"],[1.6,"dum"],[1.76,"tak"],[1.92,"tak"],[2.24,"dum"]];
  pat.forEach(([dt,k])=>{const t=t0+dt;if(k==="dum"){const o=c.createOscillator();o.frequency.setValueAtTime(140,t);o.frequency.exponentialRampToValueAtTime(60,t+.25);env(o,t,.005,.35,.9);o.start(t);o.stop(t+.4)}
   const n=noise(.2),f=c.createBiquadFilter();f.type="highpass";f.frequency.value=k==="dum"?900:3000;n.connect(f);env(f,t,.002,k==="dum"?.12:.18,k==="dum"?.25:.45);n.start(t);n.stop(t+.2)});return 2.7}
 if(id==="dutor"){const notes=[220,247,262,294,262,247,220,196,220];notes.forEach((f,i)=>{const t=t0+i*.3,N=Math.round(c.sampleRate/f),len=c.sampleRate*1.2|0,b=c.createBuffer(1,len,c.sampleRate),a=b.getChannelData(0),buf=new Float32Array(N).map(()=>Math.random()*2-1);
  for(let j=0;j<len;j++){const k=j%N,nx=(k+1)%N;a[j]=buf[k];buf[k]=.996*.5*(buf[k]+buf[nx])}const s=c.createBufferSource();s.buffer=b;const lp=c.createBiquadFilter();lp.type="lowpass";lp.frequency.value=2600;s.connect(lp);env(lp,t,.003,1.1,.7);s.start(t);s.stop(t+1.2)});return 3.2}
 if(id==="karnay"){[[0,1.1,116],[1.25,1.4,155]].forEach(([dt,d,f])=>{const t=t0+dt;[1,2.01,3].forEach((m,i)=>{const o=c.createOscillator();o.type="sawtooth";o.frequency.setValueAtTime(f*m*.97,t);o.frequency.linearRampToValueAtTime(f*m,t+.25);
   const lfo=c.createOscillator(),lg=c.createGain();lfo.frequency.value=5.5;lg.gain.value=f*m*.012;lfo.connect(lg);lg.connect(o.frequency);lfo.start(t);lfo.stop(t+d);const lp=c.createBiquadFilter();lp.type="lowpass";lp.frequency.value=1400;o.connect(lp);
   const g=c.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.28/(i+1),t+.15);g.gain.setValueAtTime(.28/(i+1),t+d-.2);g.gain.linearRampToValueAtTime(0,t+d);lp.connect(g);g.connect(out);o.start(t);o.stop(t+d+.05)})});return 2.8}
 if(id==="nay"){const mel=[[587,.45],[659,.3],[698,.3],[784,.6],[698,.3],[659,.3],[587,.7]];let t=t0;mel.forEach(([f,d])=>{const o=c.createOscillator();o.type="sine";o.frequency.value=f;const lfo=c.createOscillator(),lg=c.createGain();lfo.frequency.value=5;lg.gain.value=f*.01;lfo.connect(lg);lg.connect(o.frequency);lfo.start(t);lfo.stop(t+d+.1);
  const g=c.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.32,t+.06);g.gain.setValueAtTime(.3,t+d-.05);g.gain.linearRampToValueAtTime(0,t+d+.05);o.connect(g);g.connect(out);o.start(t);o.stop(t+d+.1);
  const n=noise(d+.1),bp=c.createBiquadFilter();bp.type="bandpass";bp.frequency.value=f*2;bp.Q.value=2;n.connect(bp);const ng=c.createGain();ng.gain.value=.05;bp.connect(ng);ng.connect(out);n.start(t);n.stop(t+d);t+=d});return 3.2}
 return 0}
const hcard=(hk,small)=>`<div class="scard hcard ${small?"sm":""}" style="background:${{navruz:"linear-gradient(180deg,#bbf7d0,#fef9c3)",newyear:"linear-gradient(180deg,#bfdbfe,#f8fafc)",bday:"linear-gradient(180deg,#fbcfe8,#fef3c7)",indep:"linear-gradient(180deg,#bae6fd,#dcfce7)"}[hk]}">${HOLS[hk].sc.map(e=>`<span>${e}</span>`).join("")}</div>`;
Object.assign(TASKS,{
milliy(ctx){const k=nopt(ctx,ctx.d<=2?2:ctx.d<=5?3:4);const pool=ctx.d<=3?MILLIY.slice(0,5):MILLIY;const tgt=pick(pool);const items=shuffle([tgt,...sample(MILLIY.filter(x=>x!==tgt),k-1)]);
 ctx.prompt(["i_milliy","ml_"+tgt],"");const r=row();ctx.stage.appendChild(r);choice(ctx,{items,cls:"opt artopt",parent:r,render:x=>ART[x],isRight:x=>x===tgt})},
instr(ctx){const k=nopt(ctx,ctx.d<=3?2:ctx.d<=6?3:4);const tgt=pick(INSTR);const items=shuffle([tgt,...sample(INSTR.filter(x=>x!==tgt),k-1)]);
 const r=row();const play=()=>{const b=$("bub");b&&b.classList.add("playing");const d=playInstr(tgt);setTimeout(()=>b&&b.classList.remove("playing"),d*1000)};
 ctx.prompt(["i_instr"],`<button class="replay" id="rep">🎵</button>`);ctx.stage.appendChild(r);SPEAKING.then(()=>wait(200)).then(()=>{if(ctx.alive())play()});
 const rb=$("rep");if(rb)rb.onclick=e=>{e.stopPropagation();play()};
 choice(ctx,{items,cls:"opt artopt",parent:r,render:x=>ART[x],isRight:x=>x===tgt,after:x=>speak(["ins_"+x],{queue:true})})},
holiday(ctx){const r=row("seas");const base=["navruz","newyear","bday"];
 if(ctx.d<=5){const opts=ctx.d<=2?shuffle(sample(base,2)):ctx.d<=4?shuffle(base):shuffle(base.concat("indep"));const tgt=pick(opts);ctx.prompt(["hol_"+tgt,"i_hol_find"],"");ctx.stage.appendChild(r);
  return choice(ctx,{items:opts,cls:"opt scopt",parent:r,render:x=>hcard(x),isRight:x=>x===tgt})}
 const tgt=pick(base),it=pick(HOLS[tgt].it);ctx.prompt(["i_hol_when"],`<span class="big">${it}</span>`);ctx.stage.appendChild(r);
 choice(ctx,{items:shuffle(base),cls:"opt scopt",parent:r,render:x=>hcard(x,1),isRight:x=>x===tgt,after:x=>speak(["hol_"+x],{queue:true})})},
atlas(ctx){const pats=ctx.d<=3?["AB"]:ctx.d<=6?["AB","AAB","ABB"]:["ABC","AAB","ABB","ABCB"];const P=pick(pats);const cols=sample([0,1,2,3,4],3);const unit=P.split("").map(ch=>cols["ABC".indexOf(ch)]);
 const len=ctx.d<=3?5:ctx.d<=6?6:7;const seq=[...Array(len+1)].map((_,i)=>unit[i%unit.length]);const ans=seq[len];
 ctx.prompt(["i_atlas"],"");const strip=h(`<div class="atlas">${seq.slice(0,len).map(i=>`<div class="ik">${ikatSVG(i)}</div>`).join("")}<div class="ik q">?</div></div>`);ctx.stage.appendChild(strip);
 const opts=shuffle([...new Set([ans,...cols])].slice(0,3));const r=row();ctx.stage.appendChild(r);
 choice(ctx,{items:opts,cls:"opt artopt ikopt",parent:r,render:i=>ikatSVG(i),isRight:i=>i===ans,after:i=>{const q=strip.querySelector(".q");q.innerHTML=ikatSVG(i);q.classList.remove("q");q.classList.add("got")}})}
});

/* ================= MAKTAB OSTONASI ================= */
/* harf/raqam shakllari: 100×140 maydonda chiziqlar (har bir chiziq — nuqtalar ro'yxati) */
const arcP=(cx,cy,rx,ry,a0,a1,n)=>{n=n||Math.max(6,Math.round(Math.abs(a1-a0)/12));return[...Array(n+1)].map((_,i)=>{const a=(a0+(a1-a0)*i/n)*Math.PI/180;return[cx+rx*Math.cos(a),cy+ry*Math.sin(a)]})};
const J=(...parts)=>parts.flat(1);
const GLY={
 "0":[arcP(50,70,36,60,-90,-450)],"1":[[[28,32],[56,10],[56,130]]],"2":[J(arcP(50,44,32,32,-165,30),[[16,130],[86,130]])],"3":[J(arcP(48,40,30,28,-150,90),arcP(48,98,34,32,-90,150))],
 "4":[[[62,10],[12,95],[90,95]],[[66,48],[66,130]]],"5":[J([[80,12],[26,12],[22,62]],arcP(50,94,34,34,-130,150))],"6":[J([[74,12],[44,30],[24,64],[18,96]],arcP(50,98,32,32,180,-180))],
 "7":[[[12,12],[88,12],[40,130]]],"8":[J(arcP(50,38,25,26,90,450),arcP(50,98,32,34,-90,-450))],"9":[J(arcP(50,42,30,30,0,-360),[[80,42],[76,130]])],
 A:[[[50,10],[12,130]],[[50,10],[88,130]],[[28,86],[72,86]]],B:[[[20,10],[20,130]],J([[20,10],[52,10]],arcP(52,38,24,28,-90,90),[[20,66]]),J([[20,66],[56,66]],arcP(56,98,28,32,-90,90),[[20,130]])],
 C:[arcP(56,70,40,60,-40,-320)],D:[[[20,10],[20,130]],J([[20,10],[42,10]],arcP(42,70,40,60,-90,90),[[20,130]])],E:[[[82,10],[20,10],[20,130],[82,130]],[[20,70],[70,70]]],
 F:[[[82,10],[20,10],[20,130]],[[20,68],[70,68]]],G:[J(arcP(56,70,40,60,-40,-320),[[86,76],[58,76]])],H:[[[20,10],[20,130]],[[80,10],[80,130]],[[20,70],[80,70]]],I:[[[50,10],[50,130]]],
 J:[J([[70,10],[70,98]],arcP(46,98,24,30,0,180))],K:[[[22,10],[22,130]],[[80,10],[22,82]],[[42,64],[84,130]]],L:[[[22,10],[22,130],[80,130]]],M:[[[14,130],[14,10],[50,82],[86,10],[86,130]]],
 N:[[[20,130],[20,10],[80,130],[80,10]]],O:[arcP(50,70,38,60,-90,-450)],P:[[[20,130],[20,10]],J([[20,10],[52,10]],arcP(52,40,28,30,-90,90),[[20,70]])],
 Q:[arcP(50,70,38,60,-90,-450),[[58,104],[88,136]]],R:[[[20,130],[20,10]],J([[20,10],[52,10]],arcP(52,40,28,30,-90,90),[[20,70]]),[[44,70],[84,130]]],
 S:[J(arcP(50,38,30,28,-20,-270),arcP(50,100,32,32,-90,150))],T:[[[10,10],[90,10]],[[50,10],[50,130]]],U:[J([[20,10],[20,96]],arcP(50,96,30,34,180,0),[[80,10]])],
 V:[[[12,10],[50,130],[88,10]]],W:[[[6,10],[26,130],[50,50],[74,130],[94,10]]],X:[[[16,10],[84,130]],[[84,10],[16,130]]],Y:[[[16,10],[50,70]],[[84,10],[50,70],[50,130]]],Z:[[[16,10],[84,10],[16,130],[84,130]]],
 "Б":[[[80,10],[22,10],[22,130]],J([[22,68],[52,68]],arcP(52,99,30,31,-90,90),[[22,130]])],"Г":[[[82,10],[22,10],[22,130]]],"И":[[[20,10],[20,130],[80,10],[80,130]]],"Л":[[[12,130],[40,10],[82,10],[82,130]]],
 "П":[[[20,130],[20,10],[80,10],[80,130]]],"У":[[[14,10],[52,78]],[[86,10],[38,130]]],"Ш":[[[14,10],[14,130],[86,130],[86,10]],[[50,10],[50,130]]]};
const CYR2LAT={"А":"A","В":"B","Е":"E","К":"K","М":"M","Н":"H","О":"O","Р":"P","С":"C","Т":"T","Х":"X"};
const glyphOf=ch=>GLY[ch]||GLY[CYR2LAT[ch]];
function writeSet(lang,d){if(d<=3)return["1","2","3","4","5","7","0"];if(d<=5)return["6","8","9","0","1","2","3","4","5","7"];
 const L=ALPH[lang].map(a=>a[0]).filter(ch=>glyphOf(ch));const easy=L.filter(ch=>"LTIHEFOCГПНТ".includes(ch));return d<=7&&easy.length>=4?easy:L}
function resample(pts,step=5){const out=[pts[0]];for(let i=1;i<pts.length;i++){const[a,b]=[pts[i-1],pts[i]];const d=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(d/step));for(let j=1;j<=n;j++)out.push([a[0]+(b[0]-a[0])*j/n,a[1]+(b[1]-a[1])*j/n])}return out}
Object.assign(TASKS,{
write(ctx){const lang=klang(),ch=pick(writeSet(lang,ctx.d)),G=glyphOf(ch).map(s=>resample(s));const isNum=/\d/.test(ch);const key=isNum?"n_"+ch:"ab_"+ch;
 ctx.prompt([key,"i_write"],`<b class="bignum">${ch}</b>`);const pth=s=>"M"+s.map(p=>p.map(v=>v.toFixed(1)).join(" ")).join(" L");
 const wrap=h(`<div class="writew"><svg viewBox="-12 -12 124 164" class="wsvg"><g class="wbase">${G.map(s=>`<path d="${pth(s)}"/>`).join("")}</g><g class="wguide">${G.map(s=>`<path d="${pth(s)}"/>`).join("")}</g><g class="wink"></g><circle class="wstart" r="7"/><path class="warrow" d=""/></svg></div>`);ctx.stage.appendChild(wrap);
 const sv=wrap.querySelector("svg"),ink=wrap.querySelector(".wink"),st=wrap.querySelector(".wstart"),ar=wrap.querySelector(".warrow");let si=0,pi=0,err=0,stray=false,drawing=false;const TOL=ctx.d<=4?20:15;
 const inkPath=h2=>{let p=ink.querySelector(`[data-s="${si}"]`);if(!p){p=document.createElementNS("http://www.w3.org/2000/svg","path");p.dataset.s=si;ink.appendChild(p)}p.setAttribute("d",pth(G[si].slice(0,Math.max(1,pi+1))))};
 const mark=()=>{const s=G[si];const p=s[Math.min(pi,s.length-1)];st.setAttribute("cx",p[0]);st.setAttribute("cy",p[1]);const q=s[Math.min(pi+4,s.length-1)];const a=Math.atan2(q[1]-p[1],q[0]-p[0]);
  ar.setAttribute("d",`M${p[0]+12*Math.cos(a)} ${p[1]+12*Math.sin(a)} l${-7*Math.cos(a-.5)} ${-7*Math.sin(a-.5)} M${p[0]+12*Math.cos(a)} ${p[1]+12*Math.sin(a)} l${-7*Math.cos(a+.5)} ${-7*Math.sin(a+.5)}`);
  wrap.querySelectorAll(".wguide path").forEach((x,i)=>x.classList.toggle("on",i===si))};
 const toSvg=e=>{const pt=sv.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;return pt.matrixTransform(sv.getScreenCTM().inverse())};
 const hint=()=>{const s=G[si];coachPath?coachPath(s.slice(pi).map(p=>{const pt=sv.createSVGPoint();pt.x=p[0];pt.y=p[1];const q=pt.matrixTransform(sv.getScreenCTM());return[q.x,q.y]})):coachTap(st)};
 ctx.setHint(hint);mark();
 const move=e=>{if(!drawing||!ctx.alive())return;const p=toSvg(e),s=G[si];let adv=false;for(let k=pi;k<Math.min(s.length,pi+5);k++){if(Math.hypot(s[k][0]-p.x,s[k][1]-p.y)<TOL){pi=k+1;adv=true}}
  if(adv){inkPath();if(pi>=s.length){SFX.ok();burst(wrap,6);si++;pi=0;drawing=false;if(si>=G.length){ctx.done(err===0?1:err<=2?.7:.4,{err},wrap);return}mark();ctx.setHint(hint)}else mark()}
  else{const near=Math.min(...s.map(q=>Math.hypot(q[0]-p.x,q[1]-p.y)));if(near>TOL*2.2&&!stray){stray=true;err++}}};
 sv.addEventListener("pointerdown",e=>{e.preventDefault();sv.setPointerCapture(e.pointerId);drawing=true;stray=false;move(e)});sv.addEventListener("pointermove",move);
 sv.addEventListener("pointerup",()=>{drawing=false});sv.addEventListener("pointercancel",()=>{drawing=false})},
read(ctx){const L=["uz","ru","en","kaa"].indexOf(klang());const ok=w=>{const s=w[3][L];return s&&/^[^\s'ʻ’-]{2,6}$/.test(s)};const pool=LEX.filter(ok);const tgt=pick(pool);const word=w=>w[3][L].toLowerCase();
 let others=pool.filter(w=>w!==tgt&&word(w)!==word(tgt));if(ctx.d<=3)others=others.filter(w=>word(w)[0]!==word(tgt)[0]);else if(ctx.d>=7){const same=others.filter(w=>word(w)[0]===word(tgt)[0]);if(same.length>=2)others=same}
 const items=shuffle([tgt,...sample(others,nopt(ctx,ctx.d<=3?2:3)-1)]);ctx.prompt(["i_read","w_"+tgt[0]],ctx.d<=2?`<span class="big">${tgt[1]}</span>`:"");const r=row();ctx.stage.appendChild(r);
 choice(ctx,{items,cls:"opt wordopt",parent:r,render:w=>`<b>${esc(word(w))}</b>`,isRight:w=>w===tgt,after:(w,b)=>{b.insertAdjacentHTML("beforeend",`<span class="we">${w[1]}</span>`)}})},
clock(ctx){const k=nopt(ctx,ctx.d<=3?2:3);const half=ctx.d>=5;const mk=()=>[rint(1,12),half&&Math.random()<.5?30:0];const tgt=mk();let opts=[tgt];while(opts.length<k){const o=mk();if(!opts.some(x=>x[0]===o[0]&&x[1]===o[1]))opts.push(o)}opts=shuffle(opts);
 const r=row();const dig=x=>`${x[0]}:${x[1]?"30":"00"}`;const same=x=>x[0]===tgt[0]&&x[1]===tgt[1];
 if(ctx.d>=7){ctx.prompt(["i_clock_rd"],"");ctx.stage.appendChild(h(`<div class="clkbig">${clockSVG(...tgt)}</div>`));ctx.stage.appendChild(r);return choice(ctx,{items:opts,cls:"opt wordopt",parent:r,render:x=>`<b>${dig(x)}</b>`,isRight:same})}
 ctx.prompt(tgt[1]?["i_clock"]:["n_"+tgt[0],"i_clock"],`<b class="bignum">${dig(tgt)}</b>`);ctx.stage.appendChild(r);choice(ctx,{items:opts,cls:"opt artopt",parent:r,render:x=>clockSVG(...x),isRight:same})},
coins(ctx){const vals=ctx.d<=3?[1]:ctx.d<=6?[1,2]:[1,2,5];const N=ctx.d<=3?rint(2,5):ctx.d<=6?rint(3,8):rint(5,10);const item=pick(["🍦","🍎","🎈","🧸","🍭","🥤"]);let sum=0,err=0;
 ctx.prompt(["n_"+N,"i_coins"],`<span class="tag">${item}<b>${N}</b>${ctx.d<=4?`<span class="pips">${"<i></i>".repeat(N)}</span>`:""}</span>`);const tray=h(`<div class="tray"></div>`),r=row("coins");ctx.stage.appendChild(tray);ctx.stage.appendChild(r);
 const btns=vals.map(v=>{const b=h(`<button class="coin c${v}"><b>${v}</b></button>`);b.onclick=()=>{if(!ctx.alive())return;SFX.tap();sum+=v;tray.insertAdjacentHTML("beforeend",`<i class="coin sm c${v}"><b>${v}</b></i>`);
   if(sum===N){ctx.done(err===0?1:err===1?.6:.3,{err},tray)}else if(sum>N){err++;ctx.wrong(tray);speak(["i_coins_over"],{queue:true});setTimeout(()=>{if(ctx.alive()){sum=0;tray.innerHTML=""}},700)}};r.appendChild(b);return b});
 ctx.setHint(()=>coachTap(btns[0]))}
});

/* ================= v11: tajribalar, do'kon, sudoku, kun tartibi ================= */
const SCI={
 float:{key:"i_float",bins:[["up","🦆",["🪵","⚽"]],["down","⚓",["🪨","🔑"]]],yes:["🪵","🍃","⚽","🎈","🧽","🍎","🪶","🛶","🦆","🏐"],no:["🪨","🔑","⚓","🔨","🥄","💍","🔩","🧱"]},
 magnet:{key:"i_magnet",bins:[["up","🧲",["📎","🔩"]],["down","🚫",["🧸","📖"]]],yes:["📎","🔩","🔑","🥄","✂️","🧷","⛓️","🪛"],no:["🧸","📖","🍎","🪵","🎈","🧦","🥛","🪶","🧽","🍃"]},
 daynight:{key:"i_daynight",bins:[["up","☀️",["🌞","🏫"]],["down","🌙",["🦉","⭐"]]],yes:["🌞","🏫","🌻","🐓","🏖️","🌈","🦋","🕶️"],no:["🦉","⭐","🌙","🦇","🛌","🌃","🌌","🔦"]},
 alive:{key:"i_alive",bins:[["up","💚",["🐶","🌳"]],["down","🪨",["🚗","🧸"]]],yes:["🐶","🌳","🐦","🐟","🌸","🐝","👶","🐢","🌵","🐞"],no:["🪨","🚗","🧸","📚","⚽","🏠","💡","🥄","✏️","🎈"]}};
function sciTask(id){return ctx=>{const S=SCI[id];const n=[3,3,4,4,4,5,5,6,6,6][ctx.d-1];const ex=S.bins.flatMap(b=>b[2]);const items=mixItems([S.yes,S.no],n,ctx.d>=3?ex:[]);
 binSort(ctx,{intro:S.key,bins:S.bins,items,binOf:x=>S.yes.includes(x)?"up":"down",showEx:ctx.d<=6})}}
const MIX=[["red","yellow","orange"],["blue","yellow","green"],["red","blue","purple"],["red","white","pink"]];
const ROUT={rt_plant:["🕳️","🌰","💧","🌱","🌻"],rt_dress:["🧦","👟","🎒","🏫"],rt_tea:["🚰","🔥","🫖","🍵"],rt_sand:["🍞","🧈","🧀","🥪"]};
Object.assign(TASKS,{
float:sciTask("float"),magnet:sciTask("magnet"),daynight:sciTask("daynight"),alive:sciTask("alive"),
colormix(ctx){const m=pick(MIX);const [a,b,c]=m;const pool=["red","yellow","blue","green","orange","purple","pink","white"];const k=nopt(ctx,ctx.d<=3?3:4);
 const items=shuffle([c,...sample(pool.filter(x=>x!==c),k-1)]);
 ctx.prompt(["i_mix","col_"+a,"col_"+b],`<span class="mixeq">${cdot(COL[a])}<b>+</b>${cdot(COL[b])}<b>=</b><i class="cdot q">?</i></span>`);
 const r=row();ctx.stage.appendChild(r);
 choice(ctx,{items,cls:"opt cbtn",parent:r,render:x=>cdot(COL[x]),isRight:x=>x===c,after:x=>{speak(["col_"+x],{queue:true});const q=$("bub")&&$("bub").querySelector(".cdot.q");if(q&&x===c){q.style.background=COL[c][1];q.textContent="";q.classList.remove("q")}}})},
routine(ctx){const ks=Object.keys(ROUT);const key=ctx.d<=3?pick(["rt_tea","rt_sand"]):pick(ks);const st=ROUT[key];seqTap(ctx,{key,steps:ctx.d<=2?st.slice(-3):st})},
shop(ctx){const n=ctx.d<=2?2:ctx.d<=5?3:ctx.d<=8?4:5;const pool=LEX.filter(w=>["meva","sabzavot","ovqat"].includes(w[2])).map(w=>w[0]);const want=sample(pool,n);
 const extra=sample(pool.filter(x=>!want.includes(x)),Math.min(8,n+2+(ctx.d>5?2:0)));let got=0,err=0;
 const memo=h(`<div class="shoplist">${want.map(x=>`<span>${LX[x].e}</span>`).join("")}</div>`);ctx.stage.appendChild(memo);
 ctx.prompt(["i_shop",...want.map(x=>"w_"+x)],"📝");
 const showMs=1800+n*900;
 SPEAKING.then(()=>wait(showMs)).then(()=>{if(!ctx.alive())return;memo.classList.add("gone");setTimeout(()=>memo.remove(),400);
  const bask=h(`<div class="tray shopbask">🧺</div>`),r=row("shelf");ctx.stage.appendChild(bask);ctx.stage.appendChild(r);speak(["i_shop2"]);
  const btns=shuffle(want.concat(extra)).map(x=>{const b=h(`<button class="opt emo">${LX[x].e}</button>`);b.onclick=()=>{if(!ctx.alive()||b.disabled)return;
   if(want.includes(x)){b.disabled=true;b.classList.add("used");SFX.ok();bask.insertAdjacentHTML("beforeend",`<i class="sitm">${LX[x].e}</i>`);got++;if(got>=n)ctx.done(err===0?1:err===1?.6:err<=3?.3:0,{err},bask)}
   else{err++;ctx.wrong(b)}};r.appendChild(b);return b});
  ctx.setHint(()=>{const b=btns.find(b=>!b.disabled&&want.includes(LEX.find(w=>w[1]===b.textContent)?.[0]));b&&coachTap(b)})})},
sudoku(ctx){const N=ctx.d<=4?3:4;const sym=sample(["🍎","🍌","🍇","🍓","⭐","🌙","🐱","🐶","🌸","⚽"],N);
 let base=[...Array(N)].map((_,i)=>[...Array(N)].map((_,j)=>(i+j)%N));base=shuffle(base);const cp=shuffle([...Array(N).keys()]);base=base.map(r=>cp.map(c=>r[c]));
 const blanks=ctx.d<=3?1:ctx.d<=6?2:3;const rr=sample([...Array(N).keys()],blanks),cc=sample([...Array(N).keys()],blanks);const cells=rr.map((r,i)=>r*N+cc[i]);let cur=0,err=0;
 ctx.prompt(["i_sudoku"],"");const g=h(`<div class="sdk n${N}">${base.flat().map((v,i)=>`<div class="sc ${cells.includes(i)?"blank":""}" data-i="${i}">${cells.includes(i)?"":sym[v]}</div>`).join("")}</div>`);ctx.stage.appendChild(g);
 const r=row();ctx.stage.appendChild(r);
 const mark=()=>{g.querySelectorAll(".sc").forEach(c=>c.classList.toggle("on",+c.dataset.i===cells[cur]))};mark();
 const opts=sym.map((s,v)=>{const b=h(`<button class="opt emo">${s}</button>`);b.onclick=()=>{if(!ctx.alive())return;const ci=cells[cur];const ok=base.flat()[ci]===v;
   if(ok){SFX.ok();const c=g.querySelector(`[data-i="${ci}"]`);c.textContent=s;c.classList.remove("blank","on");c.classList.add("got");cur++;if(cur>=cells.length)ctx.done(err===0?1:err===1?.6:.3,{err},g);else mark()}
   else{err++;ctx.wrong(b)}};r.appendChild(b);return b});
 ctx.setHint(()=>{const ci=cells[cur];coachTap(opts[base.flat()[ci]])})}
});
