/* Bilimdon Bolajon v9 — «Ajoyib olam» oroli: ranglar, hayvonlar ovozi, guruhlash, yashash joyi, fasllar, kasblar.
   Hammasi matnsiz: diktor ovozi + rasm. Qiyinlik d (1–10) variantlar soni va «tayanch» (namuna) bilan boshqariladi. */
const COLS=[ // id, rang, shu rangdagi narsalar
 ["red","#ef4444",["🍎","🍓","🍒","🚒","🌹"]],["yellow","#facc15",["🍌","🍋","🌻","🐥","⭐"]],["green","#22c55e",["🥒","🐸","🍀","🥦","🌲"]],["blue","#3b82f6",["🐳","💧","🧢","💙","🫐"]],
 ["orange","#fb923c",["🍊","🥕","🎃","🦊","🏀"]],["purple","#a855f7",["🍇","🍆","🔮","💜","☂️"]],["pink","#f472b6",["🌸","🐷","🎀","💗","🦩"]],["brown","#8b5a2b",["🐻","🌰","🪵","🍫","🥔"]],
 ["white","#ffffff",["⛄","🥛","☁️","🐑","🦷"]],["black","#1f2937",["🎩","🎱","🕷️","🖤","🐈‍⬛"]]];
const COL=Object.fromEntries(COLS.map(c=>[c[0],c]));
const SOUNDS=["cat","dog","cow","sheep","rooster","duck","frog","bee","owl","horse","lion"];
/* guruhlash to'plamlari: qutilar (ikonka + namuna) va har bir buyumning to'g'ri qutisi */
const SORTSETS={
 fv:{key:"i_sort_fv",bins:[["meva","🧺",["apple","pear"]],["sabzavot","🪴",["carrot","tomato"]]],of:id=>LX[id].c==="meva"&&id!=="melon"?"meva":LX[id].c==="sabzavot"?"sabzavot":null},
 aw:{key:"i_sort_aw",bins:[["uy","🏡",["cow","hen"]],["yovvoyi","🌲",["lion","bear"]]],of:id=>id==="frog"||id==="turtle"?null:LX[id].c==="uy"?"uy":LX[id].c==="yovvoyi"?"yovvoyi":null},
 tr:{key:"i_sort_tr",bins:[["yer","🛣️",["car"]],["suv","🌊",["ship"]],["osmon","☁️",["plane"]]],of:id=>({car:"yer",bus:"yer",train:"yer",bike:"yer",tractor:"yer",taxi:"yer",scooter:"yer",metro:"yer",ship:"suv",boat:"suv",plane:"osmon",helicopter:"osmon",rocket:"osmon",kite:"osmon"})[id]||null}};
const HABITAT={bins:[["ferma","🏡"],["orman","🌲"],["dengiz","🌊"],["issiq","🌴"]],
 of:{cow:"ferma",horse:"ferma",sheep:"ferma",hen:"ferma",goat:"ferma",duck:"ferma",rooster:"ferma",camel:"ferma",
  bear:"orman",fox:"orman",wolf:"orman",deer:"orman",hedgehog:"orman",rabbit:"orman",owl:"orman",
  fish:"dengiz",whale:"dengiz",dolphin:"dengiz",octopus:"dengiz",crab:"dengiz",
  lion:"issiq",elephant:"issiq",zebra:"issiq",giraffe:"issiq",monkey:"issiq",donkey:"ferma",turkey:"ferma",squirrel:"orman",snail:"orman",shark:"dengiz",seal:"dengiz",kangaroo:"issiq",crocodile:"issiq",hippo:"issiq",rhino:"issiq",parrot:"issiq",flamingo:"issiq"}};
const SEAS={winter:{bg:"linear-gradient(180deg,#bfdbfe,#f8fafc)",sc:["❄️","⛄","🌲"],it:["🛷","🧤","⛸️","🎿","🧣","🥶"]},
 spring:{bg:"linear-gradient(180deg,#bbf7d0,#fef9c3)",sc:["🌷","🌱","🐣"],it:["🌸","🐝","🦋","🌈","🌷","🐣"]},
 summer:{bg:"linear-gradient(180deg,#7dd3fc,#fde68a)",sc:["☀️","🌻","🏖️"],it:["🍉","🏊","🍦","🩳","🏖️","🕶️"]},
 autumn:{bg:"linear-gradient(180deg,#fed7aa,#fde68a)",sc:["🍂","🍁","🌧️"],it:["🍄","🍇","☂️","🎒","🍂","🎃"]}};
const JOBS=[["doctor","🧑‍⚕️",["🩺","💉","💊"]],["fire","🧑‍🚒",["🚒","🧯"]],["cook","🧑‍🍳",["🍳","🥘"]],["farmer","🧑‍🌾",["🚜","🌾"]],["teacher","🧑‍🏫",["📚","🏫"]],
 ["builder","👷",["🧱","🏗️"]],["police","👮",["🚓","🚨"]],["pilot","🧑‍✈️",["✈️","🛫"]],["artist","🧑‍🎨",["🎨","🖌️"]]];
const cdot=c=>`<i class="cdot ${c[0]==="white"?"wh":""}" style="background:${c[1]}"></i>`;
const scard=(s,small)=>`<div class="scard ${small?"sm":""}" style="background:${SEAS[s].bg}">${SEAS[s].sc.map(e=>`<span>${e}</span>`).join("")}</div>`;

/* umumiy «qutiga sol» mexanikasi: buyumlar birma-bir chiqadi, bola to'g'ri qutini bosadi */
const EM=x=>LX[x]?LX[x].e:x,SAYW=x=>LX[x]?["w_"+x]:[];
function binSort(ctx,{intro,bins,items,binOf,showEx}){
 {const ic=new Set(bins.map(b=>b[1]));const keep=items.filter(x=>!ic.has(EM(x)));if(keep.length>=2)items=keep}
 let i=0,err=0,errHere=0,busy=false;
 const card=h(`<div class="sitem"><span></span></div>`),r=row("bins");ctx.stage.appendChild(card);ctx.stage.appendChild(r);
 const bel=bins.map(([id,ic,ex])=>{const b=h(`<button class="bin" data-b="${id}"><span class="bic">${ic}</span>${showEx&&ex?`<span class="bex">${ex.map(EM).join("")}</span>`:""}<span class="bin-in"></span></button>`);r.appendChild(b);return b});
 const show=first=>{const it=items[i];card.querySelector("span").textContent=EM(it);card.classList.remove("pop","fly");void card.offsetWidth;card.classList.add("pop");errHere=0;
  if(first)ctx.prompt([intro,...SAYW(it)],"");else if(SAYW(it).length)speak(SAYW(it));ctx.setHint(()=>coachTap(bel.find(b=>b.dataset.b===binOf(items[i]))))};
 bel.forEach(b=>b.onclick=async()=>{if(busy||!ctx.alive())return;const it=items[i];
  if(b.dataset.b===binOf(it)){busy=true;SFX.ok();b.querySelector(".bin-in").insertAdjacentHTML("beforeend",`<i>${EM(it)}</i>`);b.classList.remove("got");void b.offsetWidth;b.classList.add("got");burst(b,10);card.classList.add("fly");i++;
   await wait(520);busy=false;if(!ctx.alive())return;if(i>=items.length){const sc=err===0?1:err<=1?.7:err<=3?.4:.1;ctx.done(sc,{err},r)}else show(false)}
  else{err++;errHere++;ctx.wrong(b);if(errHere>=2&&DB.set.hints){const ok=bel.find(x=>x.dataset.b===binOf(it));ok&&ok.classList.add("hint");setTimeout(()=>ok&&ok.classList.remove("hint"),1600)}}});
 show(true)}

Object.assign(TASKS,{
/* ===== AJOYIB OLAM ===== */
colors(ctx){const basic=["red","yellow","green","blue"];const pool=ctx.d<=3?basic:ctx.d<=6?basic.concat(["orange","purple","pink","white"]):COLS.map(c=>c[0]);
 const k=nopt(ctx,ctx.d<=2?2:ctx.d<=5?3:4);const tgt=pick(pool);const items=shuffle([tgt,...sample(pool.filter(x=>x!==tgt),k-1)]);const objs=ctx.d>=5;
 ctx.prompt(["col_"+tgt,"i_color"],ctx.d<=1?`<span class="big">${cdot(COL[tgt])}</span>`:"");const r=row();ctx.stage.appendChild(r);
 const em={};items.forEach(c=>em[c]=pick(COL[c][2]));
 choice(ctx,{items,cls:"opt "+(objs?"emo":"cbtn"),parent:r,render:c=>objs?em[c]:cdot(COL[c]),isRight:c=>c===tgt})},
sounds(ctx){const pool=ctx.d<=3?["cat","dog","cow","rooster","duck","sheep"]:SOUNDS;const k=nopt(ctx,ctx.d<=2?2:ctx.d<=5?3:4);const tgt=pick(pool);
 let others=SOUNDS.filter(x=>x!==tgt);if(ctx.d<=3)others=others.filter(x=>pool.includes(x));const items=shuffle([tgt,...sample(others,k-1)]);
 ctx.prompt(["i_sound","snd_"+tgt],`<span class="big">🔊</span>`);const r=row();ctx.stage.appendChild(r);
 choice(ctx,{items,cls:"opt emo",parent:r,render:x=>LX[x].e,isRight:x=>x===tgt,after:x=>speak(["w_"+x],{queue:true})})},
sorting(ctx){const sets=ctx.d<=3?["fv","aw"]:["fv","aw","tr"];const S=SORTSETS[pick(sets)];const n=[3,3,4,4,4,5,5,6,6,6][ctx.d-1];
 const ex=S.bins.flatMap(b=>b[2]);const cand=LEX.map(w=>w[0]).filter(id=>S.of(id)&&(ctx.d<=2||!ex.includes(id)));
 const items=[];const per=S.bins.map(b=>shuffle(cand.filter(id=>S.of(id)===b[0])));let j=0;while(items.length<n&&per.some(p=>p.length)){const p=per[j%per.length];if(p.length)items.push(p.pop());j++}
 binSort(ctx,{intro:S.key,bins:S.bins,items:shuffle(items),binOf:S.of,showEx:ctx.d<=6})},
habitat(ctx){const nb=ctx.d<=3?2:ctx.d<=6?3:4;const bins=ctx.d<=3?sample(HABITAT.bins.slice(0,3),2):HABITAT.bins.slice(0,nb);const ids=bins.map(b=>b[0]);
 const cand=Object.keys(HABITAT.of).filter(a=>ids.includes(HABITAT.of[a]));const n=[3,3,3,4,4,4,5,5,6,6][ctx.d-1];
 const items=[];const per=ids.map(b=>shuffle(cand.filter(a=>HABITAT.of[a]===b)));let j=0;while(items.length<n&&per.some(p=>p.length)){const p=per[j%per.length];if(p.length)items.push(p.pop());j++}
 binSort(ctx,{intro:"i_home",bins,items:shuffle(items),binOf:a=>HABITAT.of[a]})},
seasons(ctx){const all=["winter","spring","summer","autumn"];const r=row("seas");
 if(ctx.d<=5){const opts=ctx.d<=2?shuffle(["winter","summer"]):ctx.d<=3?shuffle(sample(all,3)):shuffle(all);const tgt=pick(opts);
  ctx.prompt(["sea_"+tgt,"i_season_find"],"");ctx.stage.appendChild(r);
  choice(ctx,{items:opts,cls:"opt scopt",parent:r,render:s=>scard(s),isRight:s=>s===tgt});return}
 const tgt=pick(all),it=pick(SEAS[tgt].it);ctx.prompt(["i_season_when"],`<span class="big">${it}</span>`);ctx.stage.appendChild(r);
 choice(ctx,{items:shuffle(all),cls:"opt scopt",parent:r,render:s=>scard(s,1),isRight:s=>s===tgt,after:s=>speak(["sea_"+s],{queue:true})})},
jobs(ctx){const k=nopt(ctx,ctx.d<=2?2:ctx.d<=5?3:4);const pool=ctx.d<=3?JOBS.slice(0,5):JOBS;const J=pick(pool);const tool=pick(J[2]);
 const items=shuffle([J,...sample(JOBS.filter(x=>x!==J),k-1)]);ctx.prompt(["i_job"],`<span class="big">${tool}</span>`);const r=row();ctx.stage.appendChild(r);
 choice(ctx,{items,cls:"opt emo",parent:r,render:x=>x[1],isRight:x=>x===J,after:x=>speak(["job_"+x[0]],{queue:true})})}
});
