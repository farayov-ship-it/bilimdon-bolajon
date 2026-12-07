/* Bilimdon Bolajon — 32 ta vazifa generatori. Har bir vazifa d (1–10) qiyinlik bilan quriladi, diktor ovozi bilan beriladi va ctx.done(ball 0..1, meta) chaqiradi. */
const row=(cls="")=>h(`<div class="row ${cls}"></div>`);
const nopt=(ctx,base)=>clamp(base,2,ctx.A.opt);
function choice(ctx,{items,render,isRight,cls="opt",parent,after,voice}){
 parent=parent||ctx.stage;let tries=0,fin=false,busy=false;
 const btns=items.map(it=>{const b=h(`<button class="${cls}"></button>`);b.innerHTML=render(it);
  b.onclick=async()=>{if(fin||busy||!ctx.alive()||b.classList.contains("no"))return;
   if(voice){busy=true;speak([voice(it)]);await wait(650);busy=false;if(!ctx.alive())return}
   if(isRight(it)){fin=true;b.classList.add("yes");if(after)after(it,b);ctx.done(tries===0?1:tries===1?.4:0,null,b)}
   else{tries++;ctx.wrong(b);b.classList.add("no");if(tries>=2&&DB.set.hints){const r=btns[items.findIndex(isRight)];r&&r.classList.add("hint")}}};
  parent.appendChild(b);return b});
 ctx.setHint&&ctx.setHint(()=>coachTap(btns[items.findIndex(isRight)]));
 return btns}
function numOpts(n,k,lo=1,hi=20){const s=new Set([n]);for(const v of shuffle([n-1,n+1,n+2,n-2,n+3,n-3])){if(s.size>=k)break;if(v>=lo&&v<=hi)s.add(v)}while(s.size<k)s.add(rint(lo,hi));return shuffle([...s])}
const DICE={1:[[1,1]],2:[[0,0],[2,2]],3:[[0,0],[1,1],[2,2]],4:[[0,0],[2,0],[0,2],[2,2]],5:[[0,0],[2,0],[1,1],[0,2],[2,2]],6:[[0,0],[2,0],[0,1],[2,1],[0,2],[2,2]]};
const dotsHTML=(n,col)=>{if(n<=6)return DICE[n].map(([x,y])=>`<i style="left:${14+x*30}%;top:${14+y*30}%;background:${col}"></i>`).join("");
 return shuffle([...Array(12).keys()]).slice(0,n).map(c=>`<i style="left:${8+(c%4)*22+rnd(6)}%;top:${10+Math.floor(c/4)*28+rnd(8)}%;background:${col}"></i>`).join("")};
const LI3=()=>LIX(klang());
const word=id=>LX[id].w[LI3()];
const EASYCATS=["meva","uy","yovvoyi","transport","tabiat","buyum","ovqat","tana","kiyim","qush","sabzavot","hasharot"];
function sylCount(id){const lang=klang(),w=word(id);if(lang==="en")return LX[id].syl;const re=lang==="ru"?/[аеёиоуыэюя]/gi:lang==="kaa"?/[aáeiıoóuú]/gi:/[aeiou]/gi;return (w.match(re)||[]).length}
function firstLetter(id){const lang=klang(),w=word(id).toLowerCase();if(lang==="en"&&["eye","owl"].includes(id))return null;
 const al=ALPH[lang].slice().sort((a,b)=>b[1].length-a[1].length);const f=al.find(a=>w.startsWith(a[1]));
 if(lang==="uz"&&f&&(f[0]==="O"||f[0]==="G")&&/^[og]'/.test(w))return al.find(a=>a[1]===w.slice(0,2))?.[0]||f[0];return f?f[0]:null}

const TASKS={
/* ===== MATEMATIKA ===== */
subitize(ctx){const T=[[1,3,2600],[1,3,1900],[1,4,1700],[2,5,1500],[2,5,1100],[3,6,1300],[4,8,1600],[5,9,1400],[6,10,1300],[6,10,1000]][ctx.d-1];
 const n=rint(T[0],T[1]),col=pick(PALETTE.slice(0,7));ctx.prompt(["i_look"]);
 let html;if(n>5&&ctx.d>=7){const a=rint(Math.max(1,n-5),Math.min(5,n-1));html=`<div class="dice">${dotsHTML(a,col)}</div><div class="dice">${dotsHTML(n-a,col)}</div>`}else html=`<div class="dice ${n>6?"wide":""}">${dotsHTML(n,col)}</div>`;
 const box=h(`<div class="subbox">${html}<div class="cover">❓</div></div>`);ctx.stage.appendChild(box);
 setTimeout(()=>{if(!ctx.alive())return;box.classList.add("covered");SFX.whoosh();ctx.prompt(["i_howmany_was"]);
  const r=row();ctx.stage.appendChild(r);choice(ctx,{items:numOpts(n,nopt(ctx,ctx.d<5?3:4),1,10),render:v=>`<b class="bignum">${v}</b>`,isRight:v=>v===n,parent:r,voice:v=>"n_"+v,after:()=>box.classList.remove("covered")})},T[2]+900)},
count(ctx){const R=[[1,3],[1,4],[2,5],[3,6],[4,8],[5,10],[6,12],[8,14],[10,16],[12,20]][ctx.d-1];const n=rint(R[0],R[1]),f=pick(["🍎","🍌","🍓","🍐","🍊","🍇","🍒","🥕","🍋"]);let c=0;
 ctx.prompt(["i_count"],`<span class="big">${f}</span>`);
 const box=row("fruits");box.innerHTML=Array.from({length:n},()=>`<button class="fruit" style="transform:rotate(${rnd(30)-15}deg)">${f}</button>`).join("");
 box.querySelectorAll(".fruit").forEach(b=>b.onclick=()=>{if(b.classList.contains("c"))return;b.classList.add("c");c++;b.insertAdjacentHTML("beforeend",`<span class="n">${c}</span>`);SFX.step(Math.min(c,14));speak(["n_"+Math.min(c,20)])});
 ctx.stage.appendChild(box);const r=row();ctx.stage.appendChild(r);
 const cb=choice(ctx,{items:numOpts(n,nopt(ctx,3),1,20),render:v=>`<b class="bignum">${v}</b>${ctx.d<=3?`<small class="pips">${"<i></i>".repeat(v)}</small>`:""}`,isRight:v=>v===n,parent:r,voice:v=>"n_"+v});
 ctx.setHint(()=>coachRun([...[...box.querySelectorAll(".fruit:not(.c)")].slice(0,6).map(cTap),cTap(cb.find(b=>b.textContent.trim().startsWith(String(n))))],1))},
compare(ctx){const ratio=[.25,.33,.4,.5,.5,.6,.67,.75,.8,.83][ctx.d-1];const big=rint(ctx.d<4?3:5,ctx.d<4?6:ctx.d<7?9:12);let small=Math.max(1,Math.round(big*ratio));if(small>=big)small=big-1;
 const fewer=ctx.d>=6&&Math.random()<.5,f=pick(["🍎","🍐","⭐","🐞","🐟","🍓"]);const sets=shuffle([big,small]);const target=fewer?small:big;
 ctx.prompt([fewer?"i_less":"i_more"],`<span class="big">${fewer?"🤏":"🙌"}</span>`);const r=row();ctx.stage.appendChild(r);
 choice(ctx,{items:sets,cls:"opt basket",parent:r,render:v=>{const sc=ctx.d>=5?(v===big?.75:1.25):1;return `<div class="bitems">${Array.from({length:v},()=>`<span style="font-size:calc(var(--bi) * ${sc*(ctx.d>=5?.8+Math.random()*.4:1)})">${f}</span>`).join("")}</div><div class="bk">🧺</div>`},isRight:v=>v===target})},
numeral(ctx){const max=[3,4,5,6,7,8,9,10,10,10][ctx.d-1];const n=rint(1,max);const f=pick(["🍎","⭐","🐞","🎈","🌸"]);
 ctx.prompt(["n_"+n,"i_numeral"],`<span class="numcard">${n}</span>`);const r=row();ctx.stage.appendChild(r);
 choice(ctx,{items:numOpts(n,nopt(ctx,ctx.d<=3?2:3),1,Math.max(max,4)),cls:"opt setopt",parent:r,render:v=>`<div class="setg">${Array.from({length:v},()=>`<span>${f}</span>`).join("")}</div>`,isRight:v=>v===n})},
numberline(ctx){const max=ctx.d<=3?5:ctx.d<=7?10:20;const n=rint(1,max-1);let fin=false;
 ctx.prompt(["n_"+n,"i_numline"],`<span class="numcard">${n}</span>`);
 const box=h(`<div class="nlbox"><svg viewBox="0 0 1000 220"><line x1="60" y1="140" x2="940" y2="140" class="nll"/><line x1="60" y1="110" x2="60" y2="170" class="nlt"/><line x1="940" y1="110" x2="940" y2="170" class="nlt"/>
 <text x="60" y="210" class="nln">0</text><text x="940" y="210" class="nln">${max}</text>${ctx.d<=2?`<line x1="500" y1="122" x2="500" y2="158" class="nlt sm"/>`:""}<g class="mk" style="display:none"><text font-size="60" text-anchor="middle">📍</text></g><g class="ok" style="display:none"><text font-size="54" text-anchor="middle">⭐</text></g></svg><div class="nlhit"></div></div>`);
 ctx.stage.appendChild(box);const svg=box.querySelector("svg");
 ctx.setHint(()=>{const r=svg.getBoundingClientRect();coachRun([cTapXY(()=>r.left+(60+n/max*880)/1000*r.width,()=>r.top+140/220*r.height)],2)});
 box.querySelector(".nlhit").onclick=e=>{if(fin||!ctx.alive())return;const r=svg.getBoundingClientRect();const x=(e.clientX-r.left)/r.width*1000;const v=clamp((x-60)/880*max,0,max);fin=true;
  const mk=svg.querySelector(".mk"),ok=svg.querySelector(".ok");mk.style.display="";mk.setAttribute("transform",`translate(${60+v/max*880} 128)`);ok.style.display="";ok.setAttribute("transform",`translate(${60+n/max*880} 96)`);
  const pae=Math.abs(v-n)/max;SFX.tap();setTimeout(()=>ctx.done(clamp(1-pae*5,0,1),{pae:+pae.toFixed(3)},box),700)}},
add(ctx){const mx=[3,4,5,5,6,7,8,9,10,10][ctx.d-1];const sub=ctx.d>=6&&Math.random()<.5;let a,b,res;
 if(sub){a=rint(2,mx);b=rint(1,a-1);res=a-b}else{res=rint(2,mx);a=rint(1,res-1);b=res-a}const f=pick(["🍎","🍐","🐥","🎈","🍪"]);
 ctx.prompt([sub?"i_sub":"i_add"]);const eq=h(`<div class="eq"></div>`);
 eq.innerHTML=sub?`<div class="grp">${Array.from({length:a},(_,i)=>`<span class="${i>=a-b?"gone":""}">${f}</span>`).join("")}</div><b>=</b><b class="q">?</b>`:`<div class="grp">${`<span>${f}</span>`.repeat(a)}</div><b>+</b><div class="grp">${`<span>${f}</span>`.repeat(b)}</div><b>=</b><b class="q">?</b>`;
 ctx.stage.appendChild(eq);const r=row();ctx.stage.appendChild(r);
 choice(ctx,{items:numOpts(res,nopt(ctx,ctx.d<7?3:4),0,10),render:v=>`<b class="bignum">${v}</b>`,isRight:v=>v===res,parent:r,voice:v=>"n_"+v,after:()=>{eq.querySelector(".q").textContent=res}})},
/* ===== NUTQ VA SAVODXONLIK ===== */
vocab(ctx){const cats=ctx.d<=4?EASYCATS:Object.keys(Object.fromEntries(LEX.map(w=>[w[2],1])));const tgt=pick(LEX.filter(w=>cats.includes(w[2])))[0];const k=nopt(ctx,ctx.d<=2?2:ctx.d<=5?3:4);
 let pool=LEX.map(w=>w[0]).filter(x=>x!==tgt);if(ctx.d>=6){const same=pool.filter(x=>LX[x].c===LX[tgt].c);if(same.length>=k-1)pool=same}
 const items=shuffle([tgt,...sample(pool,k-1)]);ctx.prompt(["i_show","w_"+tgt]);const r=row();ctx.stage.appendChild(r);
 choice(ctx,{items,cls:"opt emo",parent:r,render:x=>LX[x].e,isRight:x=>x===tgt})},
assoc(ctx){const p=pick(ASSOC);const ans=x=>x.startsWith("—")?x.slice(1):LX[x].e;const k=nopt(ctx,ctx.d<=4?3:4);
 const items=shuffle([ans(p[1]),...sample(ASSOC.filter(x=>x!==p).map(x=>ans(x[1])),k-1)]);
 ctx.prompt(["i_assoc","w_"+p[0]],`<span class="big">${LX[p[0]].e}</span>`);const r=row();ctx.stage.appendChild(r);
 choice(ctx,{items,cls:"opt emo",parent:r,render:x=>x,isRight:x=>x===ans(p[1])})},
listen(ctx){const s=pick(LISTEN);ctx.prompt(["i_listen"],`<span class="big">👂</span>`,true);
 const ear=h(`<div class="earbox"><div class="ear">👂</div><div class="waves"><i></i><i></i><i></i></div></div>`);ctx.stage.appendChild(ear);
 (async()=>{await wait(400);await speak(["i_listen",s.k]);if(!ctx.alive())return;ear.remove();ctx.prompt([s.q]);
  const r=row();ctx.stage.appendChild(r);choice(ctx,{items:shuffle(s.o.slice(0,nopt(ctx,3))),cls:"opt emo",parent:r,render:x=>LX[x].e,isRight:x=>x===s.a,voice:x=>"w_"+x})})()},
story(ctx){const pool=STORIES.filter(s=>ctx.d<=3?s.length===3:ctx.d>=6?s.length>=4:true);const st=pick(pool.length?pool:STORIES);let pos=0,err=0;
 ctx.prompt(["i_story"]);const slots=row("slots");slots.innerHTML=st.map((_,i)=>`<div class="slot"><small>${i+1}</small></div>`).join("");ctx.stage.appendChild(slots);
 const r=row();ctx.stage.appendChild(r);
 ctx.setHint(()=>coachTap(r.querySelector(`[data-i="${pos}"]`)));
 shuffle(st.map((e,i)=>[e,i])).forEach(([e,i])=>{const b=h(`<button class="opt emo" data-i="${i}">${e}</button>`);b.onclick=()=>{if(!ctx.alive()||b.disabled)return;
  if(i===pos){b.disabled=true;b.classList.add("used");const s=slots.children[pos];s.innerHTML=e;s.classList.add("fill","pop");SFX.step(pos+2);pos++;if(pos===st.length)ctx.done(err===0?1:err===1?.5:0,null,slots)}else{err++;ctx.wrong(b)}};r.appendChild(b)})},
syllables(ctx){const max=ctx.d<=3?2:ctx.d<=6?3:4;const cands=LEX.map(w=>w[0]).filter(x=>{const n=sylCount(x);return n>=1&&n<=max});const tgt=pick(cands),n=sylCount(tgt);
 ctx.prompt(["i_syll","w_"+tgt],`<span class="big">${LX[tgt].e}</span>`);
 const pic=h(`<button class="opt emo wordpic">${LX[tgt].e}<small>${esc(word(tgt))}</small></button>`);pic.onclick=()=>speak(["w_"+tgt]);ctx.stage.appendChild(pic);
 const r=row();ctx.stage.appendChild(r);choice(ctx,{items:Array.from({length:Math.max(3,max)},(_,i)=>i+1).slice(0,ctx.A.opt+1),cls:"opt clapo",parent:r,render:v=>`<span class="claps">${"👏".repeat(v)}</span><b>${v}</b>`,isRight:v=>v===n,voice:v=>"n_"+v})},
letter(ctx){const AL=ALPH[klang()];const t=pick(AL),lower=ctx.d>=6,k=nopt(ctx,ctx.d<=2?3:4);
 const items=shuffle([t,...sample(AL.filter(a=>a!==t),k-1)]);
 ctx.prompt([lower?"i_find_lower":"i_find_letter","ab_"+t[0]],`<b class="big red">${t[0]}</b>`);
 const r=row();ctx.stage.appendChild(r);choice(ctx,{items,cls:"opt lt",parent:r,render:a=>lower?a[1]:a[0],isRight:a=>a===t,voice:a=>"ab_"+a[0]})},
initial(ctx){const cands=LEX.map(w=>w[0]).filter(x=>firstLetter(x)&&!word(x).includes(" "));const tgt=pick(cands),L=firstLetter(tgt);const AL=ALPH[klang()].map(a=>a[0]);const k=nopt(ctx,ctx.d<=6?3:4);
 const items=shuffle([L,...sample(AL.filter(a=>a!==L),k-1)]);const w=word(tgt),rest=w.slice(L.length);
 const vis=ctx.d<=3?`<span class="word"><span class="big">${LX[tgt].e}</span><span class="big"><u>${esc(w.slice(0,L.length))}</u>${esc(rest)}</span></span>`:ctx.d<=7?`<span class="word"><span class="big">${LX[tgt].e}</span><span class="big"><u class="qm">?</u>${esc(rest)}</span></span>`:`<span class="big">${LX[tgt].e}</span>`;
 ctx.prompt(["i_initial","w_"+tgt],vis);const r=row();ctx.stage.appendChild(r);choice(ctx,{items,cls:"opt lt",parent:r,render:a=>a,isRight:a=>a===L,voice:a=>"ab_"+a})},
soundmatch(ctx){const all=LEX.map(w=>w[0]).filter(x=>firstLetter(x));const groups={};all.forEach(x=>(groups[firstLetter(x)]=groups[firstLetter(x)]||[]).push(x));
 const keys=Object.keys(groups).filter(g=>groups[g].length>=2);const L=pick(keys);const[tgt,ans]=sample(groups[L],2);const k=nopt(ctx,ctx.d<=6?3:4);
 const dis=sample(all.filter(x=>firstLetter(x)!==L),k-1);ctx.prompt(["i_soundmatch","w_"+tgt],`<span class="big">${LX[tgt].e}</span>`);
 const r=row();ctx.stage.appendChild(r);choice(ctx,{items:shuffle([ans,...dis]),cls:"opt emo",parent:r,render:x=>LX[x].e,isRight:x=>x===ans,voice:x=>"w_"+x})},
/* ===== DIQQAT VA XOTIRA ===== */
corsi(ctx){const P=[[14,18],[46,14],[82,20],[28,48],[60,44],[86,56],[12,80],[44,82],[76,84]];const span=[2,2,3,3,4,4,5,5,6,6][ctx.d-1],iv=[950,900,850,800,780,750,720,700,660,620][ctx.d-1];
 const seq=[];while(seq.length<span){const v=rnd(9);if(seq[seq.length-1]!==v)seq.push(v)}
 const ar=h(`<div class="corsi wait"></div>`);P.forEach(([x,y],i)=>ar.appendChild(h(`<button class="stone" style="left:${x}%;top:${y}%" data-i="${i}"><span>💎</span></button>`)));ctx.stage.appendChild(ar);
 const st=[...ar.children];let ip=0,fin=false;
 (async()=>{ctx.prompt(["i_corsi"],"",true);await speak(["i_corsi"]);await wait(300);for(let j=0;j<seq.length;j++){if(!ctx.alive())return;const s=st[seq[j]];s.classList.add("lit");SFX.step(seq[j]);await wait(iv*.62);s.classList.remove("lit");await wait(iv*.38)}
  if(!ctx.alive())return;ar.classList.remove("wait");ctx.prompt(["i_your_turn"]);ctx.setHint(()=>coachTap(st[seq[ip]],1))})();
 st.forEach((s,i)=>s.onclick=()=>{if(fin||ar.classList.contains("wait")||!ctx.alive())return;s.classList.add("lit");setTimeout(()=>s.classList.remove("lit"),300);
  if(i===seq[ip]){SFX.step(i);ip++;if(ip===seq.length){fin=true;ctx.done(1,{span},ar)}}
  else{fin=true;ctx.wrong(s);ar.classList.add("wait");(async()=>{await wait(500);for(const j of seq){st[j].classList.add("show");await wait(450);st[j].classList.remove("show")}ctx.done(0,{span:0},null)})()}})},
audmem(ctx){const span=ctx.d<=2?2:ctx.d<=5?3:ctx.d<=8?4:5;const pool=LEX.filter(w=>EASYCATS.includes(w[2])).map(w=>w[0]);const seq=sample(pool,span);const extra=sample(pool.filter(x=>!seq.includes(x)),Math.min(ctx.A.opt+1,span+2)-span+1);
 const ui=h(`<div class="amem"><div class="ear">👂</div><div class="adots">${seq.map(()=>"<i></i>").join("")}</div></div>`);ctx.stage.appendChild(ui);let ip=0,fin=false;
 (async()=>{ctx.prompt(["i_audmem"],"",true);await speak(["i_audmem"]);await wait(300);const ds=ui.querySelectorAll(".adots i");
  for(let j=0;j<seq.length;j++){if(!ctx.alive())return;ds[j].classList.add("on");await speak(["w_"+seq[j]]);await wait(350)}
  if(!ctx.alive())return;ui.querySelector(".ear").remove();ctx.prompt(["i_audmem2"]);const r=row();ctx.stage.appendChild(r);
  ctx.setHint(()=>coachTap(r.querySelector(`[data-w="${seq[ip]}"]`),1));
  shuffle([...seq,...extra]).forEach(x=>{const b=h(`<button class="opt emo" data-w="${x}">${LX[x].e}</button>`);b.onclick=()=>{if(fin||!ctx.alive()||b.disabled)return;
   if(x===seq[ip]){b.disabled=true;b.classList.add("used2");ds[ip].classList.add("ok");SFX.step(ip+2);ip++;if(ip===seq.length){fin=true;ctx.done(1,{span},ui)}}
   else{fin=true;ctx.wrong(b);ctx.done(ip/seq.length*.5,{span:ip>=2?ip:0},null)}};r.appendChild(b)})})()},
gonogo(ctx){const N=[10,10,12,12,14,14,16,16,18,18][ctx.d-1],ms=[1800,1700,1550,1400,1250,1100,1000,900,820,740][ctx.d-1];
 const tr=shuffle(Array.from({length:N},(_,i)=>i<Math.max(3,Math.round(N*.3))?0:1));while(!tr[0])tr.push(tr.shift());
 let hit=0,fa=0,go=tr.filter(x=>x).length,ng=N-go;ctx.prompt(["i_gonogo"],`<span class="big">🦋</span>✔ <span class="big">🐝</span>✖`);
 const ar=h(`<div class="arena"><div class="ginfo"><div><span>🦋</span><b class="okc">✔</b></div><div><span>🐝</span><b class="noc">✖</b></div><button class="btn g big gstart">▶</button></div></div>`);ctx.stage.appendChild(ar);ctx.setHint(()=>coachTap(ar.querySelector(".gstart")));
 ar.querySelector(".gstart").onclick=async()=>{SFX.tap();hush();HINT.fn=null;stopCoach();ar.innerHTML="";
  for(const tt of tr){if(!ctx.alive())return;const b=h(`<button class="gtarget" style="left:${8+rnd(70)}%;top:${6+rnd(64)}%">${tt?"🦋":"🐝"}</button>`);let done=false;
   if(ctx.demo&&tt)setTimeout(()=>{if(!done&&b.isConnected)coachTap(b,1)},150);
   b.onpointerdown=e=>{e.preventDefault();if(done)return;done=true;if(tt){hit++;SFX.pop();b.classList.add("caught");burst(b,10)}else{fa++;SFX.buzz();b.classList.add("stung")}};
   ar.appendChild(b);await wait(ms);done=true;b.classList.add("out");setTimeout(()=>b.remove(),300);await wait(380)}
  if(!ctx.alive())return;const sc=(hit/go+(ng-fa)/ng)/2;ctx.done(sc>=.9?1:clamp((sc-.5)/.4,0,1),{comm:+(fa/ng).toFixed(2),hit:+(hit/go).toFixed(2)},ar)}},
dccs(ctx){const C={r:"#e63946",b:"#1e6bff"},S={s:"star",h:"heart"};const A={c:"r",s:"s"};
 const card=(c,s,gold)=>`<svg viewBox="0 0 100 100" class="dcard ${gold?"gold":""}"><g fill="${C[c]}" transform="translate(10 10) scale(.8)">${SHAPES[S[s]]}</g></svg>`;
 const tests=[["b","s"],["r","h"]];const mixed=ctx.d>=6;
 const trials=[...Array(3)].map(()=>({r:"c",t:pick(tests)})).concat([...Array(4)].map(()=>({r:"s",t:pick(tests),post:1})));
 if(mixed)for(let i=0;i<6;i++){const g=Math.random()<.5;trials.push({r:g?"s":"c",t:pick(tests),gold:g,mix:1})}
 const ui=h(`<div class="dccs"><div class="rule"></div><div class="dmid"></div><div class="dbox"><button class="opt bin" data-b="A"></button><button class="opt bin" data-b="B"></button></div></div>`);ctx.stage.appendChild(ui);
 const rule=ui.querySelector(".rule"),mid=ui.querySelector(".dmid"),bins=[...ui.querySelectorAll(".bin")];let i=0,post=0,postN=0,mix=0,mixN=0,lastR="";
 const setRule=(r,neutral)=>{bins[0].innerHTML=card("r","s")+(neutral?"":r==="c"?`<i class="lab" style="background:${C.r}"></i>`:`<svg class="lab" viewBox="0 0 100 100"><g fill="#8a8fb3">${SHAPES.star}</g></svg>`);
  bins[1].innerHTML=card("b","h")+(neutral?"":r==="c"?`<i class="lab" style="background:${C.b}"></i>`:`<svg class="lab" viewBox="0 0 100 100"><g fill="#8a8fb3">${SHAPES.heart}</g></svg>`);
  rule.innerHTML=neutral?`<span class="big">✨</span>`:r==="c"?`<span class="big">🎨</span>`:`<span class="big">🔷</span>`};
 const show=async()=>{if(!ctx.alive())return;if(i>=trials.length){const sc=mixed?(post/postN+mix/mixN)/2:post/postN;ctx.done(sc>=.85?1:clamp(sc-.25,0,1),{sw:+(post/postN).toFixed(2)},ui);return}
  const T=trials[i];const r=T.mix?(T.gold?"s":"c"):T.r;
  if(T.mix&&lastR!=="mix"){lastR="mix";setRule(r,true);ctx.prompt(["i_dccs_mix"],"",true);await speak(["i_dccs_mix"]);await wait(300)}
  else if(!T.mix&&lastR!==r){if(lastR){rule.classList.add("flash");SFX.whoosh();setRule(r);ctx.prompt(["i_dccs_switch","i_dccs_shape"],"",true);await speak(["i_dccs_switch","i_dccs_shape"]);rule.classList.remove("flash")}else{setRule(r);ctx.prompt(["i_dccs_color"],"",true);await speak(["i_dccs_color"])}lastR=r}
  if(!ctx.alive())return;mid.innerHTML=card(T.t[0],T.t[1],T.gold);mid.classList.remove("in");void mid.offsetWidth;mid.classList.add("in");
  const right=r==="c"?(T.t[0]===A.c?"A":"B"):(T.t[1]===A.s?"A":"B");ctx.setHint(()=>coachTap(bins.find(b=>b.dataset.b===right),1));
  bins.forEach(b=>b.onclick=()=>{bins.forEach(x=>x.onclick=null);const ok=b.dataset.b===right;if(T.post){postN++;if(ok)post++}if(T.mix){mixN++;if(ok)mix++}
   if(ok){SFX.tap();b.classList.add("pop");setTimeout(()=>b.classList.remove("pop"),400)}else{SFX.buzz();b.classList.add("shake");setTimeout(()=>b.classList.remove("shake"),450)}
   mid.classList.add(b.dataset.b==="A"?"toA":"toB");setTimeout(()=>{mid.className="dmid";i++;show()},520)})};
 show()},
pairs(ctx){const p=clamp([2,3,3,4,4,5,6,6,8,8][ctx.d-1],2,ctx.A.opt+2),cols=p<=2?2:p===3?3:4,rows=Math.ceil(p*2/cols);const deck=shuffle(sample(ANIMALS2,p).flatMap(a=>[a,a]));let open=[],found=0,moves=0;
 ctx.prompt(["i_pairs"]);const g=h(`<div class="mem" style="grid-template-columns:repeat(${cols},1fr);--ar:${(cols/rows*.78).toFixed(3)}"></div>`);
 g.innerHTML=deck.map(a=>`<button class="mc" data-a="${a}"><div class="in"><div class="fa"></div><div class="ba">${a}</div></div></button>`).join("");ctx.stage.appendChild(g);
 ctx.setHint(()=>{const cl=[...g.querySelectorAll(".mc:not(.m):not(.f)")];const a=cl[0];if(!a)return;const b=cl.find(x=>x!==a&&x.dataset.a===a.dataset.a);coachSeq([a,b],1)});
 g.querySelectorAll(".mc").forEach(c=>c.onclick=()=>{if(!ctx.alive()||open.length>=2||c.classList.contains("f"))return;c.classList.add("f");SFX.tap();open.push(c);
  if(open.length===2){moves++;const[a,b]=open;if(a.dataset.a===b.dataset.a){setTimeout(()=>{a.classList.add("m");b.classList.add("m");SFX.ok();burst(b,12);open=[];found++;if(found===p)ctx.done(clamp((2.6*p-moves)/(1.6*p),0,1),{eff:+(p/moves).toFixed(2)},g)},380)}
   else setTimeout(()=>{a.classList.remove("f");b.classList.remove("f");open=[]},950)}})},
/* ===== MANTIQ ===== */
pattern(ctx){const U=[["AB"],["AB"],["AAB","ABB"],["ABC","AAB","ABB"],["ABC","AABB"],["AABB","ABBC","ABC"],["ABCD","AABB","ABAC"],["ABAC","AABC","ABCD"],["ABCD","AABC","ABBC"],["ABCD","AABBC"]][ctx.d-1];
 const u=pick(U),len=Math.max(5,u.length*2+rnd(u.length));const kinds=[...new Set(u)];const em=sample(PATPOOL,kinds.length+1);const mp={};kinds.forEach((k,i)=>mp[k]=em[i]);
 const seq=Array.from({length:len+1},(_,i)=>mp[u[i%u.length]]);const miss=ctx.d>=9&&Math.random()<.5?u.length+rnd(len-u.length):len;const ans=seq[miss];
 ctx.prompt(["i_pattern"]);const s=row("seq");s.innerHTML=seq.map((x,i)=>i===miss?`<span class="q">?</span>`:i>len?"":`<span>${x}</span>`).join("");ctx.stage.appendChild(s);
 const r=row();ctx.stage.appendChild(r);const opts=shuffle(kinds.length<4?[...kinds.map(k=>mp[k]),em[kinds.length]]:kinds.map(k=>mp[k])).slice(0,Math.max(kinds.length,nopt(ctx,3)));
 choice(ctx,{items:opts.includes(ans)?opts:shuffle([ans,...opts.slice(1)]),cls:"opt emo",parent:r,render:x=>x,isRight:x=>x===ans,after:x=>{const q=s.querySelector(".q");q.textContent=x;q.className="pop"}})},
odd(ctx){let a,b;if(ctx.d>=6){[a,b]=shuffle(pick(NEAR))}else{const ks=sample(EASYCATS.filter(c=>byCat(c).length>=4),2);a=ks[0];b=ks[1]}const k=nopt(ctx,ctx.d>=7?5:4);
 const pa=byCat(a);const oddId=pick(byCat(b));const items=shuffle([...sample(pa,Math.min(k-1,pa.length)),oddId]);ctx.prompt(["i_odd"]);
 const r=row();ctx.stage.appendChild(r);choice(ctx,{items,cls:"opt emo",parent:r,render:x=>LX[x].e,isRight:x=>x===oddId,voice:x=>"w_"+x})},
shadow(ctx){const n=nopt(ctx,[3,3,4,4,4,5,5,6,6,6][ctx.d-1]);const o=sample(ANIMALS2,n),tt=pick(o);const flip=ctx.d>=8;
 ctx.prompt(["i_shadow"],`<span class="big">${tt}</span>`);const r=row();ctx.stage.appendChild(r);
 choice(ctx,{items:o,cls:"opt",parent:r,render:a=>`<span class="sil" style="${flip&&Math.random()<.5?"transform:scaleX(-1)":""}">${a}</span>`,isRight:a=>a===tt})},
seriation(ctx){const n=clamp([3,3,3,4,4,4,5,5,5,5][ctx.d-1],3,ctx.A.opt+1),lo=ctx.d>=8?.5:.3;const desc=ctx.d>=7&&Math.random()<.5;const f=pick(["🐘","🌳","🏠","🐟","🌸","🎈","⭐","🍎"]);
 const sizes=Array.from({length:n},(_,i)=>lo+(1-lo)*i/(n-1));const order=desc?sizes.slice().reverse():sizes;let pos=0,err=0;
 ctx.prompt([desc?"i_ser_down":"i_ser_up"],desc?"🐘→🐭":"🐭→🐘");
 const slots=row("slots");slots.innerHTML=order.map((_,i)=>`<div class="slot"><small>${i+1}</small></div>`).join("");ctx.stage.appendChild(slots);const r=row();ctx.stage.appendChild(r);
 ctx.setHint(()=>coachTap([...r.children].find(b=>+b.dataset.sz===order[pos])));
 shuffle(sizes).forEach(sz=>{const b=h(`<button class="opt szopt" data-sz="${sz}"><span style="font-size:calc(var(--sz) * ${sz})">${f}</span></button>`);b.onclick=()=>{if(!ctx.alive()||b.disabled)return;
  if(sz===order[pos]){b.disabled=true;b.classList.add("used");const s=slots.children[pos];s.innerHTML=`<span style="font-size:calc(var(--sz) * ${sz*.62})">${f}</span>`;s.classList.add("fill","pop");SFX.step(pos+2);pos++;if(pos===n)ctx.done(err===0?1:err===1?.5:0,null,slots)}else{err++;ctx.wrong(b)}};r.appendChild(b)})},
shapes(ctx){const n=clamp([2,3,3,4,4,5,5,6,6,6][ctx.d-1],2,ctx.A.opt+1);let keys;if(ctx.d>=8){const p=pick(SHAPE_SIM);keys=[...p,...sample(Object.keys(SHAPES).filter(x=>!p.includes(x)),n-2)]}else keys=sample(Object.keys(SHAPES),n);
 const cols=sample(PALETTE,n);ctx.prompt(["i_shapes"]);
 const top=row("slotsrow"),bot=row();top.innerHTML=shuffle(keys).map(k=>`<div class="sslot" data-k="${k}"><svg viewBox="0 0 100 100" fill="rgba(255,255,255,.55)" stroke="#fff" stroke-width="4" stroke-dasharray="8 6">${SHAPES[k]}</svg></div>`).join("");
 bot.innerHTML=shuffle(keys).map(k=>`<div class="piece" data-k="${k}"><svg viewBox="0 0 100 100" fill="${cols[keys.indexOf(k)]}">${SHAPES[k]}</svg></div>`).join("");ctx.stage.append(top,bot);
 let left=n,sel=null,err=0;const slotsEl=[...top.children];
 ctx.setHint(()=>{const p=bot.querySelector(".piece");if(p)coachDrag(p,slotsEl.find(s=>s.dataset.k===p.dataset.k&&!s.dataset.done))});
 const place=(p,s)=>{if(s.dataset.done)return;if(s.dataset.k===p.dataset.k){s.dataset.done=1;s.innerHTML=p.innerHTML;s.classList.add("ok","pop");p.remove();SFX.ok();left--;if(left===0)ctx.done(err===0?1:err<=1?.6:err<=3?.3:0,null,top)}else{err++;ctx.wrong(s)}};
 slotsEl.forEach(s=>s.onclick=()=>{if(sel){place(sel,s);sel.classList.remove("sel");sel=null}});
 const hit=(x,y)=>slotsEl.find(s=>{const r=s.getBoundingClientRect();return x>r.left&&x<r.right&&y>r.top&&y<r.bottom});
 bot.querySelectorAll(".piece").forEach(p=>{let sx,sy,mv=false,dr=false;
  p.onpointerdown=e=>{if(!ctx.alive())return;e.preventDefault();sx=e.clientX;sy=e.clientY;mv=false;dr=true;try{p.setPointerCapture(e.pointerId)}catch(_){}p.classList.add("drag")};
  p.onpointermove=e=>{if(!dr)return;const dx=e.clientX-sx,dy=e.clientY-sy;if(Math.abs(dx)+Math.abs(dy)>8)mv=true;p.style.transform=`translate(${dx}px,${dy}px) scale(1.1)`;slotsEl.forEach(s=>s.classList.toggle("hit",s===hit(e.clientX,e.clientY)))};
  p.onpointerup=e=>{if(!dr)return;dr=false;p.classList.remove("drag");p.style.transform="";slotsEl.forEach(s=>s.classList.remove("hit"));
   if(!mv){if(sel)sel.classList.remove("sel");sel=p;p.classList.add("sel");SFX.tap();return}const s=hit(e.clientX,e.clientY);if(s)place(p,s)};
  p.onpointercancel=()=>{dr=false;p.classList.remove("drag");p.style.transform=""}})},
spatial(ctx){const rels=ctx.d<=3?["on","in"]:ctx.d<=6?["on","in","under"]:["on","in","under","left","right"];const tgt=pick(rels);const k=Math.min(rels.length,nopt(ctx,rels.length));
 const items=shuffle([tgt,...sample(rels.filter(r=>r!==tgt),k-1)]);ctx.prompt(["sp_"+tgt]);const r=row();ctx.stage.appendChild(r);
 choice(ctx,{items,cls:"opt spo",parent:r,render:rel=>spatialScene(rel),isRight:x=>x===tgt})},
/* ===== HISLAR ===== */
emotion(ctx){const k=nopt(ctx,[2,2,3,3,3,4,4,4,4,4][ctx.d-1]);const pool=ctx.d<=3?EMOS.slice(0,3):EMOS;const chars=shuffle(Object.keys(FACECH));
 const tt=pick(pool);const items=shuffle([tt,...sample(pool.filter(e=>e!==tt),k-1)]).map((e,i)=>({e,c:chars[(i+1)%chars.length]}));
 ctx.prompt(["i_emotion"],`<span class="fbig">${face(chars[0],tt)}</span>`);const r=row();ctx.stage.appendChild(r);
 choice(ctx,{items,cls:"opt fopt",parent:r,render:x=>face(x.c,x.e),isRight:x=>x.e===tt,voice:x=>"e_"+x.e})},
situation(ctx){const i=rnd(SIT.length),s=SIT[i],k=nopt(ctx,ctx.d<=3?2:ctx.d<=6?3:4);const ch=pick(["bola","qiz"]);
 const items=shuffle([s.e,...sample(EMOS.filter(e=>e!==s.e),k-1)]);ctx.prompt(["st_"+i,"i_situation"],`<span class="scene">${s.p}</span>`);
 const r=row();ctx.stage.appendChild(r);choice(ctx,{items,cls:"opt fopt",parent:r,render:e=>face(ch,e)+`<small class="kt">${esc(vtext("e_"+e))}</small>`,isRight:e=>e===s.e,voice:e=>"e_"+e})},
social(ctx){const i=rnd(SOC.length),s=SOC[i];let o=s.o.map((x,j)=>[...x,j]);if(ctx.d<=4||ctx.A.opt<3)o=[o[0],pick(o.slice(1))];o=shuffle(o);
 ctx.prompt(["so_"+i,"i_social"],`<span class="scene">${s.p}</span>`,true);const r=row();ctx.stage.appendChild(r);r.classList.add("wait");
 const btns=choice(ctx,{items:o,cls:"opt actopt",parent:r,render:x=>`<span class="big">${x[0]}</span><small class="kt">${esc(x[2][klang()])}</small>`,isRight:x=>x[1]===1,voice:x=>`so_${i}_${x[3]}`});
 (async()=>{await wait(60);await speak(["so_"+i,"i_social"]);for(let j=0;j<o.length;j++){if(!ctx.alive())return;btns[j].classList.add("talk");await speak([`so_${i}_${o[j][3]}`]);btns[j].classList.remove("talk")}r.classList.remove("wait");ctx.setHint(()=>coachTap(btns[o.findIndex(x=>x[1]===1)]))})()},
tom(ctx){const contents=ctx.d>=6&&Math.random()<.5;let fin=false;
 if(!contents){const sc=h(`<div class="tom"><div class="tbl"></div><span class="t-kid">🧒</span><span class="t-box">📦</span><span class="t-bas">🧺</span><span class="t-ball">⚽</span><span class="t-cat">🐱</span></div>`);ctx.stage.appendChild(sc);
  const q=c=>sc.querySelector(c);
  (async()=>{ctx.prompt(["tom1a"],"",true);await wait(200);sc.classList.add("s1");const p=speak(["tom1a"]);await wait(1600);sc.classList.add("s2");await p;await wait(500);if(!ctx.alive())return;
   ctx.prompt(["tom1b"],"",true);sc.classList.add("s3");const p2=speak(["tom1b"]);await wait(1200);sc.classList.add("s4");await p2;await wait(900);sc.classList.add("s5");await wait(500);if(!ctx.alive())return;
   sc.classList.add("s6");ctx.prompt(["tom1q"],"",true);await speak(["tom1q"]);if(!ctx.alive())return;sc.classList.add("ask");ctx.setHint(()=>coachTap(q(".t-box")));
   const pickIt=(el,ok)=>{if(fin||!ctx.alive())return;fin=true;el.classList.add(ok?"yes":"no2");ctx.done(ok?1:0,{tom:ok?1:0},el)};
   q(".t-box").onclick=()=>pickIt(q(".t-box"),true);q(".t-bas").onclick=()=>pickIt(q(".t-bas"),false)})()}
 else{const sc=h(`<div class="tom2"><div class="cbox"><div class="lid2"></div><div class="cin">✏️✏️</div><div class="cfront">🍬</div></div><span class="t-fr">👧</span></div>`);ctx.stage.appendChild(sc);
  (async()=>{ctx.prompt(["tom2a"],"",true);await speak(["tom2a"]);if(!ctx.alive())return;sc.classList.add("open");SFX.whoosh();ctx.prompt(["tom2b"],"",true);await speak(["tom2b"]);await wait(500);sc.classList.remove("open");sc.classList.add("fr");await wait(700);if(!ctx.alive())return;
   ctx.prompt(["tom2q"],"",true);await speak(["tom2q"]);if(!ctx.alive())return;const r=row();ctx.stage.appendChild(r);
   choice(ctx,{items:shuffle(["🍬","✏️"]),cls:"opt emo",parent:r,render:x=>x,isRight:x=>x==="🍬",after:()=>{}})})();
  const od=ctx.done;ctx.done=(s,m,e)=>od(s,{tom:s>=.8?1:0},e)}},
/* ===== MOTORIKA ===== */
trace(ctx){const d=ctx.d,w=[74,66,60,54,50,46,42,38,34,30][d-1];const path=TRACE[d-1];ctx.prompt(["i_trace"],"🚗🏁");
 const ar=h(`<div class="tracebox"><svg viewBox="0 0 1000 560"><path d="${path}" class="road" stroke-width="${w}"/><path d="${path}" class="roadline"/><path d="${path}" class="donep" stroke-width="${w*.7}" stroke-dasharray="0 99999"/><polyline class="trail" points=""/><text class="flag" font-size="64">🏁</text><image class="car" width="40" height="69" href="${topUrl("car")}"/></svg></div>`);ctx.stage.appendChild(ar);
 const svg=ar.querySelector("svg"),pe=svg.querySelector(".road"),L=pe.getTotalLength(),N=Math.ceil(L/10);const pts=Array.from({length:N+1},(_,i)=>pe.getPointAtLength(i*L/N));const cov=new Array(N+1).fill(false);
 const car=svg.querySelector(".car"),flag=svg.querySelector(".flag"),trail=svg.querySelector(".trail"),doneP=svg.querySelector(".donep");
 let ca=Math.atan2(pts[Math.min(3,N)].y-pts[0].y,pts[Math.min(3,N)].x-pts[0].x)*57.3+90,cl=null;const setCar=(x,y)=>{if(cl){const dx=x-cl[0],dy=y-cl[1];if(dx*dx+dy*dy>36){let t=Math.atan2(dy,dx)*57.3+90,df=((t-ca)%360+540)%360-180;ca+=df*.5;cl=[x,y]}}else cl=[x,y];car.setAttribute("x",x-20);car.setAttribute("y",y-34);car.setAttribute("transform",`rotate(${ca.toFixed(1)} ${x} ${y})`)};setCar(pts[0].x,pts[0].y);flag.setAttribute("x",pts[N].x-20);flag.setAttribute("y",pts[N].y-10);
 let drawing=false,inside=0,total=0,tp=[],fin=false;
 ctx.setHint(()=>{const m=svg.getScreenCTM();const P=pts.filter((_,i)=>i%2===0).map(q=>{const a=svg.createSVGPoint();a.x=q.x;a.y=q.y;const b=a.matrixTransform(m);return[b.x,b.y]});coachPath(P,1)});const toSvg=e=>{const p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform(svg.getScreenCTM().inverse())};
 const progress=()=>{let i=0;while(i<=N&&cov[i])i++;return i};
 svg.onpointerdown=e=>{if(fin||!ctx.alive())return;const p=toSvg(e);const cp=progress();const ref=pts[Math.min(cp,N)];if(Math.hypot(p.x-ref.x,p.y-ref.y)>w*1.4&&cp===0){ctx.prompt(["i_trace_start"]);return}drawing=true;try{svg.setPointerCapture(e.pointerId)}catch(_){}move(e)};
 const move=e=>{if(!drawing||fin)return;const p=toSvg(e);total++;let near=false;for(let i=0;i<=N;i++){const q=pts[i];const dd=Math.hypot(p.x-q.x,p.y-q.y);if(dd<w/2+8){near=true;if(dd<w*.9)cov[i]=true}}
  if(near)inside++;tp.push(Math.round(p.x)+","+Math.round(p.y));if(tp.length>400)tp.shift();trail.setAttribute("points",tp.join(" "));setCar(p.x,p.y);const cp=progress();doneP.setAttribute("stroke-dasharray",`${cp/N*L} 99999`);const cf=cov.filter(Boolean).length/(N+1);if(cp>N-1||((cov[N]||cov[N-1])&&cf>=.7))finish()};
 svg.onpointermove=move;svg.onpointerup=svg.onpointercancel=()=>{drawing=false;if(!fin&&cov.filter(Boolean).length/(N+1)>=.85)finish()};
 const finish=()=>{if(fin)return;fin=true;drawing=false;const c=cov.filter(Boolean).length/(N+1),acc=total?inside/total:0;ar.classList.add("win");ctx.done(clamp(c*acc/0.82,0,1),{acc:+acc.toFixed(2)},ar)}},
dots(ctx){const N=[4,4,5,5,6,6,8,8,10,12][ctx.d-1],rr=[7,7,6.5,6,6,5.5,5,4.6,4.2,3.8][ctx.d-1];let pts,nm;
 const poly=(n,r0,f)=>Array.from({length:n},(_,i)=>{const a=-Math.PI/2+i*2*Math.PI/n,r=f?f(i):r0;return[50+Math.cos(a)*r,52+Math.sin(a)*r]});
 if(N===4){if(Math.random()<.5){pts=[[22,22],[78,22],[78,78],[22,78]];nm="🟧"}else{pts=poly(4,36);nm="🔷"}}else if(N===5){pts=[[22,86],[22,46],[50,16],[78,46],[78,86]];nm="🏠"}else if(N===6){pts=poly(6,38);nm="🐝"}else if(N===10){pts=poly(10,0,i=>i%2?17:40);nm="⭐"}else if(N===12){pts=poly(12,0,i=>i%2?26:40);nm="🌼"}
 else{pts=Array.from({length:N},(_,i)=>{const tt=Math.PI*2*i/N;return[50+38*Math.pow(Math.sin(tt),3)*1.05,48-(30*Math.cos(tt)-12*Math.cos(2*tt)-5*Math.cos(3*tt)-2*Math.cos(4*tt))*1.05]});nm="❤️"}
 let md=99;pts.forEach((a,i)=>pts.forEach((b,j)=>{if(i<j)md=Math.min(md,Math.hypot(a[0]-b[0],a[1]-b[1]))}));const hr=Math.max(rr,Math.min(9,md/2-.3));
 ctx.prompt(["i_dots"]);
 const box=h(`<div class="dotbox"><svg viewBox="0 0 100 100"><polygon class="fillp" points=""/><polyline class="ln" points=""/>${pts.map((p,i)=>`<g class="dt" data-i="${i}"><circle cx="${p[0]}" cy="${p[1]}" r="${hr}" fill="transparent"/><circle class="dc" cx="${p[0]}" cy="${p[1]}" r="${rr}"/><text x="${p[0]}" y="${p[1]+rr*.42}" font-size="${rr*1.15}">${i+1}</text></g>`).join("")}</svg><div class="dname"></div></div>`);
 ctx.stage.appendChild(box);let pos=0,err=0;const ln=box.querySelector(".ln"),gs=[...box.querySelectorAll(".dt")];const hintNext=()=>{gs.forEach((g,i)=>g.classList.toggle("nx",i===pos&&(ctx.d<=4||err>0)))};hintNext();ctx.setHint(()=>coachTap(gs[pos]&&gs[pos].querySelector(".dc"),1));
 gs.forEach((g,i)=>g.onclick=()=>{if(!ctx.alive()||pos>=N)return;if(i===pos){g.classList.add("on");SFX.step(Math.min(pos,14));speak(["n_"+(pos+1)]);pos++;ln.setAttribute("points",pts.slice(0,pos).map(p=>p.join(",")).join(" "));
  if(pos===N){ln.setAttribute("points",pts.concat([pts[0]]).map(p=>p.join(",")).join(" "));box.querySelector(".fillp").setAttribute("points",pts.map(p=>p.join(",")).join(" "));box.classList.add("win");box.querySelector(".dname").textContent=nm;ctx.done(err===0?1:err<=2?.5:0,null,box)}hintNext()}
  else{err++;ctx.wrong(g);hintNext()}})},
pop(ctx){const N=10,sz=[110,100,92,84,76,70,64,58,52,46][ctx.d-1],dur=[7.5,7,6.5,6,5.5,5,4.6,4.2,3.8,3.4][ctx.d-1];let popped=0,gone=0,miss=0;
 ctx.prompt(["i_pop"]);const ar=h(`<div class="arena bubbles"></div>`);ctx.stage.appendChild(ar);ctx.setHint(()=>{const b=ar.querySelector(".bub:not(.popd)");if(b)coachTap(b,1)});ar.onpointerdown=e=>{if(e.target===ar)miss++};
 (async()=>{await wait(500);for(let i=0;i<N;i++){if(!ctx.alive())return;const b=h(`<button class="bub" style="--s:${sz}px;left:${5+rnd(80)}%;--c:${pick(PALETTE)};animation-duration:${dur}s"></button>`);let dn=false;
  const check=()=>{gone++;if(gone===N&&ctx.alive())ctx.done(clamp((popped-miss*.3)/N/.85,0,1),{hit:popped/N},null)};
  b.onpointerdown=e=>{e.preventDefault();e.stopPropagation();if(dn)return;dn=true;popped++;SFX.pop();burst(b,10);b.classList.add("popd");setTimeout(()=>b.remove(),250);check()};
  b.onanimationend=()=>{if(!dn){dn=true;b.remove();check()}};ar.appendChild(b);await wait(dur*1000/3.2)}})()}
};
const ANIMALS2=["🐶","🐱","🐰","🐻","🐼","🦁","🐸","🐵","🐘","🦒","🐢","🐧","🦋","🐔","🐟","🐴","🦊","🐮","🦉","🐌","🦀","🐬","🦓","🐿️"];
function spatialScene(rel){/* aniq sahna: pol chizig'i, quti va mushuk — "ichida" (boshi chiqib turadi), "ustida", "ostida" (quti oyoqchalarda), chap/o'ng */
 const floor=`<rect x="0" y="104" width="120" height="16" fill="#c7e8a8"/><path d="M0 104h120" stroke="#7fb35b" stroke-width="3"/>`;
 const boxAt=(x,y,w,hh,open)=>`<g><rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="3" fill="#d39a5b" stroke="#8a5a2b" stroke-width="2.5"/><path d="M${x} ${y+hh*.28}h${w}" stroke="#b07a40" stroke-width="2"/>${open?`<path d="M${x} ${y} l-12 -12 h${w*.42} l10 12z M${x+w} ${y} l12 -12 h-${w*.42} l-10 12z" fill="#e8b67c" stroke="#8a5a2b" stroke-width="2"/>`:`<rect x="${x-3}" y="${y-6}" width="${w+6}" height="8" rx="3" fill="#c0874a" stroke="#8a5a2b" stroke-width="2"/>`}</g>`;
 const cat=(x,y,sz=40)=>`<text x="${x}" y="${y}" font-size="${sz}" text-anchor="middle">🐱</text>`;let body="";
 if(rel==="in")body=cat(60,66,46)+boxAt(28,60,64,44,true);
 else if(rel==="on")body=boxAt(30,62,60,42,false)+cat(60,56,40);
 else if(rel==="under")body=`<rect x="30" y="66" width="6" height="38" fill="#8a5a2b"/><rect x="84" y="66" width="6" height="38" fill="#8a5a2b"/>`+boxAt(24,30,72,38,false)+cat(60,102,36);
 else if(rel==="left")body=boxAt(58,62,52,42,false)+cat(28,102,38);
 else body=boxAt(10,62,52,42,false)+cat(92,102,38);
 return `<svg class="scn2" viewBox="0 0 120 120">${floor}${body}</svg>`}
