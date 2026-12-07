/* Bilimdon Bolajon — bola ekranlari va o'yin oqimi */
const ICON={
 lock:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>`,
 back:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>`,
 x:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>`,
 snd:`<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 8a5 5 0 0 1 0 8M18.5 5.5a8.5 8.5 0 0 1 0 13" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>`,
 full:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>`
};
let SCR=null,CLEAN=[],RUN=null,SINCE=0,TICK=0;
const onLeave=f=>CLEAN.push(f);
function go(name,arg){if(name!=="play"){CURSK=null}if(window.__upd&&(m0=>m0==="map"||m0==="profiles")(name)){window.__upd=0;location.reload();return}try{stopCoach();HINT.fn=null}catch(e){}if(SCR&&name!==SCR&&!REDUCE&&["map","land","play","album","studio","shop"].includes(name)){const w=h(`<div class="wipe"><i></i><i></i><i></i></div>`);document.body.appendChild(w);setTimeout(()=>w.remove(),900)}hush();CLEAN.forEach(f=>{try{f()}catch(e){}});CLEAN=[];SCR=name;const v=$("view");v.className="";v.innerHTML="";SCREENS[name](v,arg);requestAnimationFrame(()=>v.className="in");window.scrollTo(0,0)}
const hills=()=>`<div class="clouds"><i></i><i></i><i></i></div><svg class="hills" viewBox="0 0 1000 200" preserveAspectRatio="none"><path d="M0 110 Q160 30 360 100 T740 80 T1000 95 V200 H0Z" fill="#7fd65f"/><path d="M0 150 Q260 80 520 140 T1000 130 V200 H0Z" fill="#4fba45"/></svg>`;
const starPill=k=>`<div class="pill star" id="starPill">⭐ <b>${bal(k)}</b></div>`;
const landName=id=>vtext("l_"+id,klang());
function minutesLeft(k){const ext=(k.ext&&k.ext[today()])||0;return Math.max(0,Math.ceil(((dailyLimit(k)+ext)*60000-dayRec(k).ms)/60000))}
const overLimit=k=>minutesLeft(k)<=0;
function touchDay(k){const tt=today();if(k.lastDay===tt)return;const y=new Date();y.setDate(y.getDate()-1);k.streak=k.lastDay===dayStr(y)?k.streak+1:1;k.lastDay=tt;dayRec(k);save()}
function setUI(i){UIL=i;DB.set.ui=i;save()}
function fullscreen(){try{const d=document.documentElement;if(document.fullscreenElement)document.exitFullscreen();else{const p=(d.requestFullscreen||d.webkitRequestFullscreen).call(d);p&&p.catch&&p.catch(()=>{})}}catch(e){}}

/* ---------- kattalar darvozasi ---------- */
function gate(ok){const a=rint(3,9),b=rint(3,9);let val="",tries=0;
 const ov=h(`<div class="ov"><div class="panel gate"><h3>${t("grownups")}</h3><p>${t("gateQ")}</p><div class="gq">${a} × ${b} = <b id="gv">?</b></div><div class="pad">${[1,2,3,4,5,6,7,8,9,"⌫",0,"✔"].map(x=>`<button class="pk" data-k="${x}">${x}</button>`).join("")}</div><button class="btn s" id="gC">${t("cancel")}</button></div></div>`);
 document.body.appendChild(ov);const gv=ov.querySelector("#gv");
 ov.querySelector(".pad").onclick=e=>{const k=e.target.closest("[data-k]");if(!k)return;const x=k.dataset.k;SFX.tap();
  if(x==="⌫")val=val.slice(0,-1);else if(x==="✔"){if(+val===a*b){ov.remove();ok()}else{tries++;val="";gv.parentElement.classList.add("shake");setTimeout(()=>gv.parentElement.classList.remove("shake"),450);if(tries>=3)ov.remove()}}else if(val.length<3)val+=x;gv.textContent=val||"?"};
 ov.querySelector("#gC").onclick=()=>ov.remove()}

const SCREENS={};
const kt=x=>`<span class="kt">${x}</span>`;
/* --- boshlang'ich ekran: til tanlash --- */
SCREENS.splash=v=>{
 v.innerHTML=`<div class="sky splash">${hills()}<div class="sp-in"><div class="sp-m">${mascot("wave")}</div>
 <h1 class="logo">${[..."Bilimdon"].map((c,i)=>`<span style="--i:${i}">${c}</span>`).join("")}<br>${[..."Bolajon"].map((c,i)=>`<span style="--i:${i+8}">${c}</span>`).join("")}</h1>
 <p class="tag kt">${t("tag")}</p><div class="langs">${LANGS.map((l,i)=>`<button class="lng ${i===UIL?"on":""}" data-i="${i}"><b>${l.n}</b></button>`).join("")}</div>
 <button class="btn big g" id="spGo">▶ ${kt(t("start"))}</button><p class="age kt">${t("ages")}</p></div></div>`;
 v.querySelectorAll(".lng").forEach(b=>b.onclick=()=>{setUI(+b.dataset.i);unlockAudio();go("splash");speak(["m_welcome"],LANGS[UIL].id)});
 $("spGo").onclick=()=>{unlockAudio();SFX.chest();if(!DB.kids.length)go("adult",{tab:"form",first:true});else go("profiles")}};
SCREENS.profiles=v=>{
 v.innerHTML=`<div class="sky prof">${hills()}<header class="hud"><div class="ttl"> ${kt(t("who"))}</div><button class="ibtn" id="fsB" aria-label="Fullscreen">${ICON.full}</button><button class="ibtn" id="adB" aria-label="${t("grownups")}">${ICON.lock}</button></header>
 <div class="kids">${DB.kids.map(k=>`<button class="kidb" data-id="${k.id}">${avatarHTML(k,110)}<b>${esc(k.name)}</b><small>⭐ ${bal(k)}</small></button>`).join("")}
 <button class="kidb add" id="addK"><span class="av plus" style="--s:110px">＋</span><b class="kt">${t("newkid")}</b><small>🔒</small></button></div></div>`;
 v.querySelectorAll("[data-id]").forEach(b=>b.onclick=()=>{unlockAudio();SFX.tap();DB.cur=b.dataset.id;save();const k=kid();pack(k.lang);touchDay(k);if(!k.placed)startPlacement();else go("map")});
 screenHint(()=>v.querySelector(".kidb[data-id]"),7000);$("addK").onclick=()=>gate(()=>go("adult",{tab:"form"}));$("adB").onclick=()=>gate(()=>go("adult",{tab:"kids"}));$("fsB").onclick=fullscreen;
 speak(["m_who"],LANGS[UIL].id)};
function ageTxtL(m){const y=Math.floor(m/12),r=m%12;return UIL===0||UIL===3?`${y} ${t("yearsOld")}${r?" "+r+" "+t("months"):""}`:UIL===1?`${y} ${y%10===1&&y!==11?"год":y%10>=2&&y%10<=4&&(y<12||y>14)?"года":"лет"}${r?" "+r+" мес.":""}`:`${y} yrs${r?" "+r+" mo":""}`}

/* --- xarita --- */
function blob(r,seed){let d="";const n=14,P=[];for(let i=0;i<n;i++){const a=i/n*Math.PI*2;const rr=r*(1+.1*Math.sin(3*a+seed)+.07*Math.cos(5*a+seed*2));P.push([Math.cos(a)*rr,Math.sin(a)*rr*.72])}
 for(let i=0;i<n;i++){const p=P[i],q=P[(i+1)%n];const m=[(p[0]+q[0])/2,(p[1]+q[1])/2];d+=(i?"":`M${((P[n-1][0]+p[0])/2).toFixed(1)} ${((P[n-1][1]+p[1])/2).toFixed(1)}`)+`Q${p[0].toFixed(1)} ${p[1].toFixed(1)} ${m[0].toFixed(1)} ${m[1].toFixed(1)}`}return d+"Z"}
function landProg(k,d){const L=k.lands[d];if(!L)return[0,0];const st=L.st||[];return[st.filter(x=>x!=null).length,st.reduce((a,b)=>a+(b||0),0)]}
const ISL0=["son","olam","soglom","nutq","diqqat","mantiq","hislar","motor","meros","maktab"];
const islList=k=>ISL0.filter(id=>DB.set.unlockAll||domOK(k,id));let ISL=ISL0;
const islNeed=k=>band(ageMo(k))<=4?2:3;
function islandOpen(k,id){if(DB.set.unlockAll||id==="ijod"||id==="ertak")return true;const I=islList(k),i=I.indexOf(id);if(i<0)return false;return i<=0||landProg(k,id)[0]>0||landProg(k,I[i-1])[0]>=islNeed(k)}
function guideIsland(k){const open=islList(k).filter(id=>islandOpen(k,id));const last=open[open.length-1];if(landProg(k,last)[0]<islNeed(k)&&landProg(k,last)[0]<AB(k).stages)return last;
 const sc=open.map(id=>{const s=domStat(k,id);return[id,landProg(k,id)[0]>=AB(k).stages?99:s.n<6?-10+s.n:s.diff]});sc.sort((a,b)=>a[1]-b[1]);return sc[0][0]}
const totalStages=k=>islList(k).reduce((a,id)=>a+landProg(k,id)[0],0);
function suggestDom(k){const sc=kidDoms(k).map(d=>{const s=domStat(k,d.id);return[d.id,s.n<6?-10+s.n:s.diff]});sc.sort((a,b)=>a[1]-b[1]);return sc[0][0]}
SCREENS.map=v=>{const k=kid();if(!k)return go("profiles");if(isNight()&&!(DB.nightOk&&Date.now()-DB.nightOk<600000))return go("night");touchDay(k);pack(k.lang);const wide=innerWidth>=innerHeight*0.95;const A=AB(k);
 const order=["son","olam","soglom","nutq","diqqat","mantiq","hislar","motor","meros","maktab","ertak","ijod"].filter(id=>id==="ertak"||id==="ijod"||islList(k).includes(id));
 const POS={r:wide?88:84,p:{}};const NC=wide&&innerHeight<560?6:4;order.forEach((id,i)=>{if(wide){const r=Math.floor(i/NC),c=r%2?NC-1-i%NC:i%NC;POS.p[id]=[130+c*240,170+r*(NC>4?260:290)+[20,-35,25,-20][(i+r)%4]]}else{POS.p[id]=[i%2?440:160,170+i*125]}});
 const sug=guideIsland(k),R=POS.r;
 const route=order.map(id=>POS.p[id]).map((p,i)=>(i?"L":"M")+p[0]+" "+p[1]).join(" ");
 const isl=DOMAINS.filter(D=>POS.p[D.id]).map((D,i)=>{const[x,y]=POS.p[D.id];const[done,st]=landProg(k,D.id);const nm=landName(D.id);const w=150;const open=islandOpen(k,D.id);
  return `<g class="isl ${D.id===sug?"sug":""} ${open?"":"locked"}" data-d="${D.id}" transform="translate(${x} ${y})" style="--dl:${i*.08}s"><ellipse class="foam" rx="${R*1.25}" ry="${R*.62}" cy="${R*.18}"/>
  <path d="${blob(R*1.06,i*1.7)}" fill="#f2d48c" transform="translate(0 ${R*.12})"/><path d="${blob(R*.92,i*1.7+.4)}" fill="${D.col}"/><path d="${blob(R*.7,i*2.3)}" fill="${D.col2}" opacity=".55" transform="translate(${-R*.12} ${-R*.1})"/>
  <circle cx="${-R*.55}" cy="${-R*.05}" r="${R*.13}" fill="#2e8b3a"/><circle cx="${R*.6}" cy="${R*.12}" r="${R*.11}" fill="#2e8b3a"/><text class="lic" y="${R*.18}" font-size="${R*.85}">${D.ic}</text>${k.crystals&&k.crystals[D.id]?`<text class="cry" x="${R*.62}" y="${-R*.45}" font-size="${R*.5}">💎</text>`:""}<text class="spark" x="${-R*.9}" y="${-R*.6}" font-size="${R*.28}">✨</text>
  ${open?(D.free?"":`<g transform="translate(0 ${R*.92})"><rect x="${-w/2}" y="-22" width="${w}" height="40" rx="20" fill="#fff"/><text class="lprog big" y="6">⭐ ${Math.min(done,A.stages)}/${A.stages}</text></g>`):`<text class="llock" y="${R*.3}" font-size="${R*.9}">🔒</text>`}
  ${D.id===sug?`<text class="sugtag" y="${-R*.95}" font-size="58">👇</text>`:""}</g>`}).join("");
 const dailyDone=k.daily[today()];
 v.innerHTML=`<div class="mapscr"><div class="ocean"></div><svg class="world" viewBox="0 0 1000 640" preserveAspectRatio="xMidYMid meet">
  <defs><pattern id="wv" width="80" height="40" patternUnits="userSpaceOnUse"><path d="M5 22 q10-10 20 0 t20 0" stroke="#ffffff55" stroke-width="3" fill="none"/></pattern></defs>
  <rect x="-1500" y="-1500" width="4000" height="4000" fill="url(#wv)" class="waves"/><path d="${route}" class="route"/>${liveDecor(wide)}
  <text class="whale tapx" data-fx="whale" x="${wide?560:330}" y="${wide?320:640}" font-size="54">🐳</text><text class="boat tapx" data-fx="boat" x="${POS.p[sug][0]+R*.9}" y="${POS.p[sug][1]+R*.5}" font-size="50">⛵</text>${isl}</svg>
  <header class="hud top"><button class="me" id="meB">${avatarHTML(k,54)}<span><b>${esc(k.name)}</b><small>🔥 ${k.streak} · ⏳ ${minutesLeft(k)}</small></span></button>
   <div class="sp"></div><div class="pill cpill" title="${t("crystals")}">💎 <b>${Object.keys(k.crystals||{}).length}/${islList(k).length}</b></div><div class="pill wpill" title="${t("weekly")}">🗓️ <b>${Math.min(4,weekDays(k))}/4</b></div>${starPill(k)}${musBtn()}<button class="ibtn y" id="shopB" aria-label="${t("shop")}">🛍️</button><button class="ibtn y" id="albB" aria-label="${t("treasure")}">📒</button><button class="ibtn" id="adB" aria-label="${t("grownups")}">${ICON.lock}</button></header>
  <button class="arcb ${totalStages(k)>=2||DB.set.unlockAll?"":"lockd"}" id="arcB"><span class="dic">🎮</span><span class="kt"><b>${t("arcade")}</b><small>${t("arcSub")}</small></span></button>
  <button class="daily ${dailyDone?"done":""} ${totalStages(k)>=1||DB.set.unlockAll?"":"lockd"}" id="dayB"><span class="dic">${dailyDone?"✅":"🗺️"}</span><span class="kt"><b>${t("daily")}</b><small>${dailyDone?t("dailyDone"):t("dailySub")}</small></span></button>
  ${missionHTML(k)}<div class="mzk" id="mzk">${mascot("idle")}<div class="mbub kt">${esc(vtext("m_map"))}</div></div>${petHTML(k)}</div>`;
 {const xs=Object.values(POS.p).map(p=>p[0]),ys=Object.values(POS.p).map(p=>p[1]);const bb={x:Math.min(...xs)-R*1.3,y:Math.min(...ys)-R*1.05};bb.w=Math.max(...xs)+R*1.3-bb.x;bb.h=Math.max(...ys)+R*1.6-bb.y;
  const sv=v.querySelector(".world"),r=sv.getBoundingClientRect();const short=innerHeight<560,top=short?62:80,bot=wide?(short?64:90):150,sc=Math.min(r.width/bb.w,(r.height-top-bot)/bb.h);const vw=r.width/sc,vh=r.height/sc;
  sv.setAttribute("viewBox",`${bb.x+bb.w/2-vw/2} ${bb.y-top/sc-((r.height-top-bot)/sc-bb.h)/2} ${vw} ${vh}`)}
 const guideEl=()=>document.querySelector(".ov")?null:v.querySelector(`.isl[data-d="${sug}"] .lic`);
 const nope=el=>{SFX.bad();el.classList.add("shake");setTimeout(()=>el.classList.remove("shake"),450);speak(["m_locked"]);setTimeout(()=>{const g=guideEl();g&&coachTap(g,1)},500)};
 v.querySelectorAll(".isl").forEach(g=>g.onclick=()=>{if(g.classList.contains("locked"))return nope(g);SFX.whoosh();go("land",g.dataset.d)});
 v.querySelectorAll(".tapx").forEach(el=>el.addEventListener("pointerdown",e=>{e.stopPropagation();liveTap(el)}));$("mzk").onclick=()=>tickle($("mzk"));$("petB").onclick=()=>petTap($("petB"),k);screenHint(guideEl,7000);
 $("meB").onclick=()=>go("profiles");if($("msnB"))$("msnB").onclick=()=>{SFX.tap();missionOv(k,false)};$("albB").onclick=()=>go("album");$("shopB").onclick=()=>go("shop");$("adB").onclick=()=>gate(()=>go("adult",{tab:"report",id:k.id}));$("dayB").onclick=e=>{if(e.currentTarget.classList.contains("lockd"))return nope(e.currentTarget);SFX.chest();startDaily()};$("arcB").onclick=e=>{if(e.currentTarget.classList.contains("lockd"))return nope(e.currentTarget);SFX.tap();go("arcade")};
 if(!k.story){k.story=1;save();storyIntro()}else if(petCheck(k)){}else if(missionCheck(k)){}else if(k.gift!==today())dailyGift(k);else if(minutesLeft(k)<=2)speak(["m_soon"]);else if(weekDays(k)>=4&&!(k.weekDone||{})[weekKey()])weeklyReward(k);else speak(["m_map"]);const rs=()=>{if(SCR==="map"&&(innerWidth>=innerHeight*.95)!==wide)go("map")};addEventListener("resize",rs);onLeave(()=>removeEventListener("resize",rs))};

/* --- orol: bosqichlar yo'li --- */
const DECOR={son:["🔢","➕","🧮","🎲","🔺"],nutq:["🌳","🌲","🍄","🌿","🦉"],diqqat:["💎","🔮","✨","🕯️","🦇"],mantiq:["⛰️","🧩","🏔️","🦅","🪨"],hislar:["🌸","🌷","💐","🦋","💗"],motor:["🫧","🐟","🌊","🦆","🪷"],olam:["🌍","🦒","🍓","🌈","🐞"],soglom:["🍏","🧼","🥕","🚦","💪"],meros:["🏺","🫖","🌷","🥁","🧶"],maktab:["🎒","✏️","📚","🕐","🪙"]};
SCREENS.land=(v,dom)=>{if(dom==="ijod")return go("ijod");if(dom==="ertak")return go("ertak");const k=kid(),D=DOM[dom],A=AB(k),NS=A.stages;const L=k.lands[dom]||(k.lands[dom]={st:[]});const nxt=Math.min(L.st.filter(x=>x!=null).length,NS-1);
 const H=NS*128+300;const pos=i=>({x:50+28*Math.sin(i*1.15),y:H-190-i*128});const pathD=Array.from({length:NS},(_,i)=>pos(i)).map((p,i)=>(i?"L":"M")+p.x+" "+p.y).join(" ");
 const deco=Array.from({length:12},(_,i)=>`<span class="dec" style="left:${(i*37)%92+2}%;top:${(i*157)%(H-60)}px;font-size:${28+(i*13)%30}px">${pick(DECOR[dom])}</span>`).join("");
 const chestAt=i=>i===Math.floor(NS/2)-1||i===NS-1;
 const nodes=Array.from({length:NS},(_,i)=>{const p=pos(i),s=L.st[i],ch=chestAt(i);const st=s!=null?"done":i===nxt?"cur":"lock";
  return `<button class="node ${st} ${ch?"chestn":""}" data-i="${i}" style="left:${p.x}%;top:${p.y}px">${ch?(s!=null?"🎁":"🧰"):st==="lock"?"🔒":i+1}${s!=null?`<span class="nst">${"★".repeat(s)}<i>${"★".repeat(3-s)}</i></span>`:""}${st==="cur"?`<span class="me">${AVATARS[k.av][0]}</span>`:""}</button>`}).join("");
 const[done,stc]=landProg(k,dom);
 v.innerHTML=`<div class="landscr" style="--c:${D.col};--c2:${D.col2}"><header class="hud"><button class="ibtn" id="bk">${ICON.back}</button><div class="ttl">${D.ic} ${kt(esc(landName(dom)))}</div>${musBtn()}<div class="pill">⭐ ${stc}/${NS*3}</div></header>
 <div class="lscroll" id="ls"><div class="lpath" style="height:${H}px">${deco}<svg class="lroute" viewBox="0 0 100 ${H}" preserveAspectRatio="none"><path d="${pathD}"/></svg>${nodes}</div></div>
 <button class="btn big g lplay" id="lp">▶ ${done>=NS?"🔁":(nxt+1)}</button></div>`;
 $("bk").onclick=()=>go("map");const ls=$("ls");requestAnimationFrame(()=>{ls.scrollTop=pos(nxt).y-ls.clientHeight*.55});
 const play=i=>{const sk=skillsFor(k,dom);const list=mixStage(k,dom,Array.from({length:A.tasks},(_,j)=>sk[(i*2+j)%sk.length].id));const ac=actFor(k,dom);if(ac.length)list[1%list.length]=ac[i%ac.length].id;startRun({dom,idx:i,skills:list,chest:chestAt(i),ns:NS})};
 v.querySelectorAll(".node").forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(i>nxt){SFX.bad();b.classList.add("shake");setTimeout(()=>b.classList.remove("shake"),450);speak(["m_locked"]);return}SFX.tap();play(i)});
 $("lp").onclick=()=>play(done>=NS?rnd(NS):nxt);screenHint(()=>document.querySelector(".ov")?null:$("lp"),6000);k.intro=k.intro||{};if(!k.intro[dom]){k.intro[dom]=1;save();landIntro(D)}else speak(["l_"+dom])};

/* --- o'yin dvigateli --- */
function startRun(o){const k=kid();if(overLimit(k))return go("rest");RUN=Object.assign({i:0,sc:[],tok:Math.random()},o);go("play")}
function startDaily(){const k=kid();const dl=kidDoms(k).sort((a,b)=>domStat(k,a.id).n-domStat(k,b.id).n).slice(0,6);const list=dl.map(d=>{const sk=skillsFor(k,d.id);sk.sort((a,b)=>((k.sk[a.id]||{}).n||0)-((k.sk[b.id]||{}).n||0));return sk[rnd(Math.min(2,sk.length))].id});
 const L2=shuffle(list);const ac=actFor(k);if(ac.length)L2[2%L2.length]=pick(ac).id;startRun({daily:true,dom:null,skills:L2,brkAt:3,intro:["m_daily"]})}
function startPlacement(){const k=kid();const per=band(ageMo(k))<=4?1:2;const list=[];DOMAINS.filter(d=>["son","nutq","diqqat","mantiq","hislar","motor"].includes(d.id)).forEach(d=>{sample(skillsFor(k,d.id),per).forEach(s=>list.push(s.id))});
 startRun({place:true,dom:null,skills:list,intro:["m_welcome","m_place"]})}
SCREENS.play=v=>{const k=kid(),D=RUN.dom?DOM[RUN.dom]:{col:RUN.place?"#7b5cff":"#ffb703",col2:RUN.place?"#c9b8ff":"#ffe08a"};
 v.innerHTML=`<div class="play b${band(ageMo(k))}" style="--c:${D.col};--c2:${D.col2}"><header class="pbar"><button class="ibtn" id="pX" aria-label="${t("close")}">${ICON.x}</button>
 <div class="track"><div class="tfill" id="tf"></div><span class="runner" id="rn">${AVATARS[k.av][0]}</span><span class="goal">${RUN.daily||RUN.chest?"🧰":RUN.place?"🎉":"🏁"}</span></div>${powHTML()}${musBtn()}${starPill(k)}</header>
 <div class="guide"><div class="gm" id="gm">${mascot("idle")}</div><div class="bubble" id="bub"></div><button class="spk" id="spk" aria-label="${t("voiceCheck")}">${ICON.snd}</button></div>${petLv(k)>=2?`<div class="ppet" id="ppet">${PET[petLv(k)].e}</div>`:""}
 <div class="stage" id="stage"></div><div class="praise" id="praise"></div></div>`;
 const backTo=RUN.dom;$("pX").onclick=()=>{if(RUN&&RUN.cur&&!RUN.cur.fin){const c=RUN.cur;rlog(k,{s:c.s,d:c.d,ms:Date.now()-c.t0,e:c.err(),quit:1,...(c.demo?{demo:1}:{})});save()}RUN=null;backTo?go("land",backTo):go(kid().placed?"map":"profiles")};
 $("spk").onclick=()=>speak(LASTKEYS);
 if(RUN.intro){const intro=RUN.intro;RUN.intro=null;$("bub").innerHTML=`<span class="bvis">${RUN.place?"🎯":RUN.daily?"🗺️":"✨"}</span><span class="btxt">${esc(intro.map(x=>vtext(x)).join(" "))}</span>`;react("happy");speak(intro).then(()=>{if(RUN&&SCR==="play")nextTask()})}else nextTask()};
let LASTKEYS=[];
function setProg(){const p=RUN.i/RUN.skills.length*100;$("tf").style.width=p+"%";$("rn").style.left=`calc(${p}% - 22px)`}
function react(c){const pp=$("ppet");if(pp){pp.classList.remove("pjump","pwig");void pp.offsetWidth;pp.classList.add(c==="happy"?"pjump":"pwig")}const g=$("gm");if(!g)return;const s=g.querySelector(".zk");if(!s)return;clearTimeout(react.t);s.classList.remove("happy","oops","think","help","dance");void s.offsetWidth;s.classList.add(c);if(c==="happy"&&typeof burst==="function")burst(g,8);if(c!=="think")react.t=setTimeout(()=>s.classList.remove(c),c==="dance"?2600:1500)}
function nextTask(){const k=kid();if(!RUN)return;setProg();
 if(RUN.i>=RUN.skills.length)return finishRun();
 if(RUN.daily&&RUN.i===RUN.brkAt&&!RUN.bdone){RUN.bdone=true;return moveBreak(nextTask)}
 if(!RUN.place&&SINCE>=(DB.set.limAuto?AB(k).brk:DB.set.brk)*60000)return moveBreak(nextTask);
 const s=RUN.skills[RUN.i],tok=RUN.tok,stage=$("stage");const seen=k.seen||(k.seen={});const demo=!seen[s]&&!SK[s].act;
 let d=RUN.place?clamp(Math.round(5+1.6*(th0(ageMo(k))-1)),AB(k).dMin,AB(k).dMax):pickD(k,s);
 if(demo)d=AB(k).dMin;else if(!RUN.place)d=Math.min(d,diffCap(k,s));
 CURSK=s;CURK=k;CURREC=false;RUN.pc=RUN.pc||{};RUN.pc[s]=(RUN.pc[s]||0)+1;const shortP=!demo&&RUN.pc[s]>=3;stage.innerHTML="";stage.className="stage t-"+s+(demo?" demo":"");const t0=Date.now();let fin=false,firstPrompt=true,nErr=0;RUN.cur={s,d,t0,demo,fin:false,err:()=>nErr};stopCoach();HINT.fn=null;
 const ctx={d,A:AB(k),stage,k,demo,alive:()=>!!RUN&&RUN.tok===tok&&SCR==="play"&&!fin,
  prompt:(keys,vis="",silent)=>{const b=$("bub");if(!b)return;b.innerHTML=(vis?`<span class="bvis">${vis}</span>`:"")+`<span class="btxt">${keys.filter(x=>!(vis&&keys.length>1&&/^n_/.test(x))).map(x=>esc(vtext(x))).join(" ")}</span>`;b.classList.toggle("novis",!vis);b.classList.remove("pop");void b.offsetWidth;b.classList.add("pop");LASTKEYS=keys;
   const sk2=shortP&&keys.length>1&&keys.some(x=>!/^i_/.test(x))?keys.filter(x=>!/^i_/.test(x)):keys;
   if(!silent){speak(demo&&firstPrompt?["a_watch",...keys]:sk2)}else if(demo&&firstPrompt)speak(["a_watch"]);firstPrompt=false},
  setHint:fn=>{HINT.fn=fn;HINT.ctx=ctx;HINT.lastShow=Date.now();if(demo)SPEAKING.then(()=>wait(350)).then(()=>{if(ctx.alive()&&HINT.fn===fn){HINT.lastShow=Date.now();fn()}})},
  wrong:el=>{nErr++;SFX.bad();if(el){el.classList.remove("shake");void el.offsetWidth;el.classList.add("shake")}react("oops");if(demo){if(HINT.fn)setTimeout(()=>{if(ctx.alive()&&HINT.fn){HINT.lastShow=Date.now();HINT.fn()}},700)}else if(Math.random()<.35)speak([pick(["f_try","f_think"])],{queue:true})},
  done:(score,meta,el)=>{if(fin)return;fin=true;if(RUN&&RUN.cur)RUN.cur.fin=true;rlog(k,{s,d,ms:Date.now()-t0,e:nErr,...(demo?{demo:1}:{sc:+score.toFixed(2)})});stopCoach();HINT.fn=null;
   if(demo){seen[s]=1;save();SFX.ok();react("happy");praise("👍");if(el)burst(el,24);speak(["a_now"]);SPEAKING.then(()=>wait(500)).then(()=>{if(RUN&&RUN.tok===tok&&SCR==="play")nextTask()});return}
   record(k,s,d,score,Date.now()-t0,meta,RUN.place?1.6:1);RUN.sc.push(score);RUN.i++;
   if(!RUN.place){RUN.pow=score>=.8?(RUN.pow||0)+1:0;powUpdate(RUN.pow);if(RUN.pow===2)setTimeout(()=>react("dance"),500);if(RUN.pow>=3){RUN.pow=0;setTimeout(()=>{superCombo(k);powUpdate(0)},700)}
    if(!RUN.bonus&&RUN.i>=1&&RUN.i<RUN.skills.length&&Math.random()<.25){RUN.bonus=1;setTimeout(()=>{if(SCR==="play")giftBalloon(k)},2200)}}
   if(score>=.8){SFX.ok();react("happy");k.stars++;flyStar(el||stage,$("starPill"));setTimeout(()=>{const p=$("starPill");if(p)p.querySelector("b").textContent=bal(k)},700);const f="f_"+rnd(5);praise(pick(["🌟","👏","🎉","😍","💯"]));speak([f],{queue:true});if(el)burst(el,30)}
   else if(score>=.4){react("happy");praise("👍");speak(["f_effort"],{queue:true})}else praise("💪","soft");
   save();const t1=Date.now();SPEAKING.then(()=>wait(Math.max(400,1300-(Date.now()-t1)))).then(()=>{if(RUN&&RUN.tok===tok&&SCR==="play")nextTask()})}};
 preload(["f_0","f_1","f_2","f_3","f_4","f_effort","f_try"]);
 try{TASKS[s](ctx)}catch(e){console.error(s,e);ctx.done(.5)}}
/* qiyinlik pog'onasi: bosqich raqamiga qarab yuqori chegara — yengildan sekin-asta qiyinga */
function diffCap(k,s){const A=AB(k);let c;if(RUN&&RUN.dom&&RUN.idx!=null&&!RUN.arcade)c=A.dMin+1+RUN.idx;else{const n=(k.sk[s]||{}).n||0;c=A.dMin+1+Math.floor(n/2)}return clamp(c,A.dMin,A.dMax)}
function praise(tx,cls=""){const p=$("praise");if(!p)return;p.textContent=tx;p.className="praise show "+cls;setTimeout(()=>{if(p)p.className="praise"},1200)}
function finishRun(){const k=kid();if(RUN.dom&&!RUN.daily&&!RUN.arcade&&!RUN.place)assignMission(k,RUN.dom);const avg=RUN.sc.reduce((a,b)=>a+b,0)/RUN.sc.length;const stars=avg>=.85?3:avg>=.6?2:1;let chest=false;const was=RUN;
 if(RUN.place){k.placed=true;k.stars+=3;save();RUN=null;showReward(3,null,checkBadges(k),was);return}
 if(RUN.arcade){k.stars+=stars;const nb=checkBadges(k);save();RUN=null;showReward(stars,null,nb,was);return}
 if(RUN.daily){if(!k.daily[today()]){k.daily[today()]=true;chest=true}}
 else{const L=k.lands[RUN.dom]||(k.lands[RUN.dom]={st:[]});const first=L.st[RUN.idx]==null;L.st[RUN.idx]=Math.max(L.st[RUN.idx]||0,stars);if(first&&RUN.chest)chest=true;if(stars===3&&first)k.perfect=(k.perfect||0)+1}
 k.stars+=stars;let sticker=null;if(chest){const left=STICKERS.filter(s=>!k.stickers.includes(s));if(left.length){sticker=pick(left);k.stickers.push(sticker)}}
 let cry=false;if(!was.daily&&was.dom){const L=k.lands[was.dom];if(L.st.filter(x=>x!=null).length>=AB(k).stages&&!(k.crystals||{})[was.dom]){k.crystals=k.crystals||{};k.crystals[was.dom]=today();k.stars+=10;cry=true}}
 const nb=checkBadges(k);save();RUN=null;showReward(stars,sticker,nb,was,cry)}
function checkBadges(k){const got=[];const give=id=>{if(!k.badges[id]){k.badges[id]=today();got.push(BADGES.find(b=>b.id===id))}};const ns=AB(k).stages;
 const ls=DOMAINS.filter(d=>!d.free);if(ls.some(d=>landProg(k,d.id)[0]>0)||Object.keys(k.daily).length)give("first");
 if(ls.every(d=>landProg(k,d.id)[0]>0))give("explorer");if(k.stars>=50)give("stars50");if(k.stars>=200)give("stars200");if(k.stars>=500)give("stars500");
 if(k.streak>=3)give("streak3");if(k.streak>=7)give("streak7");if((k.perfect||0)>=10)give("perfect10");if(Object.keys(k.daily).length>=5)give("daily5");
 if(k.moves>=10)give("mover");if(k.draws.length>=5)give("artist");if(k.stickers.length>=12)give("collector");
 const lis=["listen","vocab","audmem"].reduce((a,s)=>a+((k.sk[s]||{}).ok||0),0);if(lis>=20)give("listener");
 ls.forEach(d=>{if(landProg(k,d.id)[0]>=ns)give("land_"+d.id)});return got}
function showReward(stars,sticker,badges,was,cry){const k=kid();
 const ov=h(`<div class="ov reward"><div class="panel rw"><div class="rwm">${mascot("dance")}</div><h2 class="kt">${esc(vtext(was.place?"m_place_done":stars===3?"f_stage3":"f_stage"))}</h2>
 <div class="rstars">${[0,1,2].map(i=>`<span class="${i<stars?"on":""}" style="--i:${i}">★</span>`).join("")}</div>
 ${sticker?`<div class="chestbox">${chestSVG(false)}<div class="stk">${sticker}</div><div class="rays"></div></div><p class="stkt kt">${t("newSticker")}</p>`:""}
 ${badges.length?`<div class="newb">${badges.map(b=>`<div class="badge on"><span>${b.ic}</span><b class="kt">${esc(b.n[UIL])}</b></div>`).join("")}</div>`:""}
 <div class="acts">${was.daily||was.place?"":`<button class="btn g big" id="rN">${was.arcade?"🔁":"▶"} ${kt(t(was.arcade?"again2":"next"))}</button>`}<button class="btn big" id="rM">${was.arcade?"🎮 "+kt(t("arcade")):"🗺️ "+kt(t("map"))}</button></div></div></div>`);
 document.body.appendChild(ov);SFX.win();confetti(innerWidth/2,innerHeight/3,160,1.1,true);
 const seq=[was.place?"m_place_done":stars===3?"f_stage3":"f_stage"];if(sticker)seq.push("f_chest");if(badges.length)seq.push("f_badge");speak(seq);
 ov.querySelectorAll(".rstars span").forEach((s,i)=>setTimeout(()=>{if(s.classList.contains("on"))SFX.star()},400+i*350));
 if(sticker)setTimeout(()=>{const c=ov.querySelector(".chestbox");if(!c)return;c.classList.add("opened");c.querySelector(".chest").classList.add("open");SFX.chest();burst(c,60)},1500);
 const close=()=>ov.remove();onLeave(close);
 const rn=ov.querySelector("#rN");if(rn&&was.arcade)rn.onclick=()=>{close();startRun({arcade:true,dom:was.dom,skills:was.skills.slice()})};else if(rn)rn.onclick=()=>{close();go("land",was.dom);setTimeout(()=>{const L=k.lands[was.dom];const n=Math.min(L.st.filter(x=>x!=null).length,AB(k).stages-1);const b=document.querySelector(`.node[data-i="${n}"]`);b&&b.click()},350)};
 ov.querySelector("#rM").onclick=()=>{close();go(was.arcade?"arcade":"map")};ovHint(ov,"#rN")||0;if(!rn)ovHint(ov,"#rM");if(cry)setTimeout(()=>{close();certificate(k,was.dom)},4200)}

/* --- harakat daqiqasi --- */
function moveBreak(cb){const k=kid(),mi=rnd(MOVES.length),m=MOVES[mi],T=20;let tt=T;SINCE=0;
 const ov=h(`<div class="ov brk"><div class="panel bk"><div class="bkm">${mascot("jump")}</div><h2 class="kt">${t("move")}</h2><div class="bke">${m[0]}</div><p class="bkt kt">${esc(m[1][klang()])}</p>
 <div class="ring"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" class="rbg"/><circle cx="50" cy="50" r="44" class="rfg" id="rfg"/></svg><b id="rt">${T}</b></div><button class="btn g big" id="bkD" disabled>💪 ✔ ${kt(esc(vtext("m_done_btn")))}</button></div></div>`);
 document.body.appendChild(ov);speak(["m_break","mv_"+mi]);SFX.chest();ovHint(ov,"#bkD",4000);
 const iv=setInterval(()=>{tt--;const e=$("rt");if(e)e.textContent=Math.max(tt,0);const r=$("rfg");if(r)r.style.strokeDashoffset=276*(1-tt/T);if(T-tt>=6){const b=$("bkD");if(b)b.disabled=false}if(tt<=0){clearInterval(iv);SFX.ok()}},1000);
 const end=()=>{clearInterval(iv);ov.remove()};onLeave(end);
 $("bkD").onclick=()=>{end();k.moves++;k.stars++;dayRec(k).brk++;save();SFX.ok();speak([pick(["f_0","f_2"])]);cb()}}

/* --- dam olish --- */
SCREENS.rest=v=>{const k=kid();const weak=kidDoms(k).map(d=>[d,domStat(k,d.id)]).sort((a,b)=>a[1].diff-b[1].diff)[0][0];
 v.innerHTML=`<div class="sky rest">${hills()}<div class="panel rs"><div class="rsm">${mascot("sleep")}</div><h2 class="kt">${t("restT")}</h2><p class="kt">${t("restP")}</p>
 <div class="tip"><b>${t("idea")}</b> ${esc(RECS[weak.id].low[0][UIL])}</div><div class="acts"><button class="btn big" id="rP">👋 ${kt(t("bye"))}</button><button class="btn s" id="rX">${t("plus10")}</button></div></div></div>`;
 speak(["m_rest"]);$("rP").onclick=()=>go("profiles");$("rX").onclick=()=>gate(()=>{k.ext=k.ext||{};k.ext[today()]=(k.ext[today()]||0)+10;save();go("map")})};

/* --- albom --- */
SCREENS.album=(v,tab="stk")=>{const k=kid();
 const body=tab==="stk"?`<p class="cnt">${k.stickers.length} / ${STICKERS.length}</p><div class="album">${STICKERS.map(s=>`<div class="sticker ${k.stickers.includes(s)?"got":""}"><span>${s}</span></div>`).join("")}</div><p class="hint2 kt">${t("stkHint")}</p>`
 :tab==="bdg"?`<div class="badges">${BADGES.map(b=>`<div class="badge ${k.badges[b.id]?"on":""}"><span>${b.ic}</span><b class="kt">${esc(b.n[UIL])}</b></div>`).join("")}</div>`
 :`<div class="gal">${k.draws.length?k.draws.map((d,i)=>[d,i]).reverse().map(([d,i])=>`<figure data-i="${i}"><img src="${d.img}" alt=""><figcaption>${d.d}</figcaption></figure>`).join(""):`<p class="hint2">🎨 → 💾 → 🖼️</p>`}</div><button class="btn g big drawgo" id="toSt">🎨</button>`;
 v.innerHTML=`<div class="albscr"><header class="hud"><button class="ibtn" id="bk">${ICON.back}</button><div class="ttl">📒 ${kt(t("treasure"))}</div>${starPill(k)}</header>
 <div class="tabs"><button data-t="stk" class="${tab==="stk"?"on":""}">🦄 ${kt(t("stickers"))}</button><button data-t="bdg" class="${tab==="bdg"?"on":""}">🏅 ${kt(t("badges"))}</button><button data-t="gal" class="${tab==="gal"?"on":""}">🖼️ ${kt(t("drawings"))}</button><button data-t="scn">🏞️</button></div><div class="albbody">${body}</div></div>`;
 $("bk").onclick=()=>go("map");v.querySelectorAll(".tabs button").forEach(b=>b.onclick=()=>{SFX.tap();if(b.dataset.t==="scn")return go("scene");go("album",b.dataset.t)});
 const st=$("toSt");if(st)st.onclick=()=>go("studio");
 v.querySelectorAll(".gal figure").forEach(f=>f.onclick=()=>{const d=k.draws[+f.dataset.i];SFX.tap();const ov=overlay(`<img class="bigdraw" src="${d.img}"><div class="acts"><a class="btn" href="${d.img}" download="rasm-${esc(k.name)}-${d.d}.jpg">📥</a><button class="btn g" id="dok">✔</button></div>`,"drawov");ov.querySelector("#dok").onclick=()=>ov.remove()})};

/* --- ijod markazi: chizish, bo'yash, stiker sahnalari --- */
SCREENS.ijod=v=>{const k=kid();v.innerHTML=`<div class="ijodscr"><header class="hud"><button class="ibtn" id="bk">${ICON.back}</button><div class="ttl">🎨</div>${musBtn()}${starPill(k)}</header>
 <div class="ihub"><button class="hubb" data-g="studio" style="--c:#ff7eb6"><span>🎨</span><i>✏️</i></button><button class="hubb" data-g="color" style="--c:#38bdf8"><span>🖍️</span><i>🦁</i></button><button class="hubb" data-g="scene" style="--c:#7ed957"><span>🏞️</span><i>🦄</i></button><button class="hubb" data-g="album" data-a="gal" style="--c:#ffd23f"><span>🖼️</span><i>${k.draws.length}</i></button></div></div>`;
 $("bk").onclick=()=>go("map");v.querySelectorAll(".hubb").forEach(b=>b.onclick=()=>{SFX.whoosh();go(b.dataset.g,b.dataset.a)});speak(["l_ijod"]);screenHint(()=>v.querySelector(".hubb"),7000)};
/* --- ijod studiyasi --- */
SCREENS.studio=v=>{const k=kid();const COL=["#e63946","#ff8c1a","#ffd60a","#2bb34a","#1e6bff","#8e44dd","#ff7eb6","#8b5a2b","#222222","#14b8a6","#9fe0ff","#ffffff"];
 const ST=["⭐","❤️","🌸","🐱","🐶","🌈","☀️","🦋","🚗","🏠","🌳","🎈"];const TP={none:"⬜",sun:"☀️",house:"🏠",fish:"🐟",flower:"🌼"};
 let col=COL[0],sz=16,mode="pen",stamp=ST[0],tpl="none",hist=[],drawing=false,last=null;
 v.innerHTML=`<div class="studio"><header class="hud"><button class="ibtn" id="bk">${ICON.back}</button><div class="ttl">🎨 ${kt(esc(landName("ijod")))}</div><button class="ibtn y" id="colB" aria-label="coloring">🖍️</button><button class="ibtn y" id="galB" aria-label="gallery">🖼️</button>${musBtn()}${starPill(k)}</header>
 <div class="draw"><div class="board" id="board"><canvas id="cv"></canvas><canvas id="ol" class="ol"></canvas></div>
 <div class="tools"><div class="pal">${COL.map(c=>`<button data-c="${c}" style="--c:${c}" aria-label="color"></button>`).join("")}</div>
 <div class="sizes">${[6,16,32].map(s=>`<button class="tb" data-s="${s}"><i style="width:${s/2+5}px;height:${s/2+5}px"></i></button>`).join("")}</div>
 <div class="stamps">${ST.map(s=>`<button class="tb" data-st="${s}">${s}</button>`).join("")}</div>
 <div class="tb2"><button class="tb" id="er" aria-label="${t("eraser")}">🧽</button><button class="tb" id="un">↩️</button><button class="tb" id="cl">🗑️</button></div>
 <div class="tmpl">${Object.entries(TP).map(([a,b])=>`<button class="tb" data-tp="${a}">${b}</button>`).join("")}</div><button class="tb done" id="sv">💾 ${kt(t("save"))}</button></div></div></div>`;
 const cv=$("cv"),cx=cv.getContext("2d"),ol=$("ol"),ox=ol.getContext("2d"),board=$("board");
 const ui=()=>{v.querySelectorAll("[data-c]").forEach(b=>b.classList.toggle("on",mode==="pen"&&b.dataset.c===col));v.querySelectorAll("[data-s]").forEach(b=>b.classList.toggle("on",+b.dataset.s===sz));v.querySelectorAll("[data-st]").forEach(b=>b.classList.toggle("on",mode==="stamp"&&b.dataset.st===stamp));$("er").classList.toggle("on",mode==="erase");v.querySelectorAll("[data-tp]").forEach(b=>b.classList.toggle("on",b.dataset.tp===tpl))};
 const size=()=>{const r=board.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2);const o=document.createElement("canvas");o.width=cv.width;o.height=cv.height;if(cv.width)o.getContext("2d").drawImage(cv,0,0);
  for(const c of[cv,ol]){c.width=Math.max(1,r.width*dpr);c.height=Math.max(1,r.height*dpr)}cx.setTransform(dpr,0,0,dpr,0,0);ox.setTransform(dpr,0,0,dpr,0,0);if(o.width>1)cx.drawImage(o,0,0,o.width,o.height,0,0,r.width,r.height);drawT()};
 const drawT=()=>{const r=board.getBoundingClientRect(),W=r.width,H=r.height,m=Math.min(W,H),X=W/2,Y=H/2;ox.clearRect(0,0,W,H);ox.strokeStyle="#1d2246";ox.lineWidth=Math.max(4,m*.012);ox.lineJoin=ox.lineCap="round";ox.beginPath();
  if(tpl==="sun"){ox.arc(X,Y,m*.2,0,7);for(let i=0;i<12;i++){const a=i*Math.PI/6;ox.moveTo(X+Math.cos(a)*m*.27,Y+Math.sin(a)*m*.27);ox.lineTo(X+Math.cos(a)*m*.4,Y+Math.sin(a)*m*.4)}}
  if(tpl==="house"){const s=m*.34;ox.rect(X-s,Y-s*.2,s*2,s*1.15);ox.moveTo(X-s*1.2,Y-s*.2);ox.lineTo(X,Y-s*1.05);ox.lineTo(X+s*1.2,Y-s*.2);ox.rect(X-s*.22,Y+s*.4,s*.44,s*.55);ox.rect(X-s*.8,Y+s*.05,s*.4,s*.35);ox.rect(X+s*.4,Y+s*.05,s*.4,s*.35)}
  if(tpl==="fish"){const s=m*.3;ox.ellipse(X-s*.2,Y,s*1.1,s*.7,0,0,7);ox.moveTo(X+s*.85,Y);ox.lineTo(X+s*1.5,Y-s*.55);ox.lineTo(X+s*1.5,Y+s*.55);ox.closePath();ox.moveTo(X-s*.8+8,Y-s*.15);ox.arc(X-s*.8,Y-s*.15,8,0,7)}
  if(tpl==="flower"){const s=m*.12;for(let i=0;i<6;i++){const a=i*Math.PI/3,x=X+Math.cos(a)*s*1.7,y=Y-s+Math.sin(a)*s*1.7;ox.moveTo(x+s,y);ox.arc(x,y,s,0,7)}ox.moveTo(X+s,Y-s);ox.arc(X,Y-s,s,0,7);ox.moveTo(X,Y+s*1.7);ox.lineTo(X,H*.95)}ox.stroke()};
 const snap=()=>{try{hist.push(cx.getImageData(0,0,cv.width,cv.height));if(hist.length>15)hist.shift()}catch(e){}};
 const P=e=>{const r=cv.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}};
 const line=p=>{cx.globalCompositeOperation=mode==="erase"?"destination-out":"source-over";cx.strokeStyle=col;cx.lineWidth=mode==="erase"?sz*2.2:sz;cx.lineCap=cx.lineJoin="round";cx.beginPath();cx.moveTo(last.x,last.y);cx.lineTo(p.x+.01,p.y);cx.stroke()};
 cv.onpointerdown=e=>{e.preventDefault();snap();const p=P(e);if(mode==="stamp"){cx.globalCompositeOperation="source-over";{const S=sz*3+30,im=typeof emCanvasImg==="function"&&emCanvasImg(stamp);if(im)cx.drawImage(im,p.x-S*.55,p.y-S*.55,S*1.1,S*1.1);else{cx.font=`${S}px serif`;cx.textAlign="center";cx.textBaseline="middle";cx.fillText(stamp,p.x,p.y)}}SFX.pop();return}try{cv.setPointerCapture(e.pointerId)}catch(_){}drawing=true;last=p;line(p)};
 cv.onpointermove=e=>{if(!drawing)return;const p=P(e);line(p);last=p};cv.onpointerup=cv.onpointercancel=()=>drawing=false;
 v.querySelector(".pal").onclick=e=>{const b=e.target.closest("[data-c]");if(b){col=b.dataset.c;mode="pen";SFX.tap();ui()}};
 v.querySelector(".sizes").onclick=e=>{const b=e.target.closest("[data-s]");if(b){sz=+b.dataset.s;SFX.tap();ui()}};
 v.querySelector(".stamps").onclick=e=>{const b=e.target.closest("[data-st]");if(b){stamp=b.dataset.st;mode="stamp";SFX.tap();ui()}};
 v.querySelector(".tmpl").onclick=e=>{const b=e.target.closest("[data-tp]");if(b){tpl=b.dataset.tp;snap();const r=board.getBoundingClientRect();cx.clearRect(0,0,r.width,r.height);drawT();SFX.tap();ui()}};
 $("er").onclick=()=>{mode=mode==="erase"?"pen":"erase";SFX.tap();ui()};$("un").onclick=()=>{const d=hist.pop();if(d)cx.putImageData(d,0,0);SFX.tap()};$("cl").onclick=()=>{snap();const r=board.getBoundingClientRect();cx.clearRect(0,0,r.width,r.height);SFX.tap()};
 $("sv").onclick=()=>{try{const tc=document.createElement("canvas"),W=360,H=Math.round(360*cv.height/cv.width);tc.width=W;tc.height=H;const c=tc.getContext("2d");c.fillStyle="#fff";c.fillRect(0,0,W,H);c.drawImage(cv,0,0,W,H);c.drawImage(ol,0,0,W,H);
  const img=tc.toDataURL("image/jpeg",.72);k.draws.push({d:today(),img});if(k.draws.length>20)k.draws.shift();k.stars+=3;checkBadges(k);save();SFX.win();confetti(innerWidth/2,innerHeight/3,140,1,true);speak(["m_saved"]);const p=$("starPill");if(p)p.querySelector("b").textContent=bal(k);
  /* rasm kichrayib 🖼️ tugmasiga uchadi — qayerga saqlanganini bola ko'radi */
  const fl=h(`<img class="flyimg" src="${img}">`),br=board.getBoundingClientRect(),gb=$("galB").getBoundingClientRect();fl.style.cssText=`left:${br.left}px;top:${br.top}px;width:${br.width}px;height:${br.height}px`;document.body.appendChild(fl);
  requestAnimationFrame(()=>requestAnimationFrame(()=>{fl.style.cssText=`left:${gb.left}px;top:${gb.top}px;width:${gb.width}px;height:${gb.height}px;opacity:.3`}));setTimeout(()=>{fl.remove();$("galB")&&$("galB").classList.add("pop");const r=board.getBoundingClientRect();cx.clearRect(0,0,r.width,r.height);drawT()},900)}catch(e){console.error(e)}};
 $("galB").onclick=()=>{SFX.tap();go("album","gal")};$("colB").onclick=()=>{SFX.tap();go("color")};
 $("bk").onclick=()=>go("map");ui();const ro=new ResizeObserver(size);ro.observe(board);onLeave(()=>ro.disconnect());speak(["m_studio"])};

/* --- vaqt hisobi --- */
setInterval(()=>{const k=kid();if(!k||!["map","land","play","studio","album"].includes(SCR)||document.visibilityState!=="visible"||document.querySelector(".ov.brk"))return;
 const d=dayRec(k);d.ms+=1000;if(SCR==="studio")d.ij=(d.ij||0)+1000;SINCE+=1000;TICK++;if(TICK%15===0)save();if(SCR!=="play"&&overLimit(k))go("rest")},1000);

/* ---------- v4: syujet, sovg'alar, sertifikat, do'kon ---------- */
function weekKey(d=new Date()){const x=new Date(d);const day=(x.getDay()+6)%7;x.setDate(x.getDate()-day);return dayStr(x)}
function weekDays(k){const s=new Date(weekKey()+"T00:00:00");let n=0;for(let i=0;i<7;i++){const d=new Date(s);d.setDate(s.getDate()+i);const r=k.days[dayStr(d)];if(r&&r.t>0)n++}return n}
function overlay(html,cls=""){const ov=h(`<div class="ov ${cls}"><div class="panel">${html}</div></div>`);document.body.appendChild(ov);onLeave(()=>ov.remove());return ov}
function storyIntro(){const ov=overlay(`<div class="story"><div class="cloudbad">☁️<span>😠</span></div><div class="crys">${DOMAINS.filter(d=>!d.free).map((d,i)=>`<span style="--i:${i};--c:${d.col}">💎</span>`).join("")}</div><div class="stz">${mascot("wave")}</div></div><h2 class="kt">${t("storyT")}</h2><p class="stxt kt">${esc(vtext("q_story"))}</p><div class="acts"><button class="btn g big" id="sgo">▶ ${kt(t("go"))}</button></div>`,"storyov");
 speak(["q_story"]);ovHint(ov,"#sgo",3000);ov.querySelector("#sgo").onclick=()=>{hush();SFX.chest();ov.remove();speak(["m_map"])}}
function landIntro(D){const ov=overlay(`<div class="lintro" style="--c:${D.col};--c2:${D.col2}"><div class="lbig">${D.ic}</div><div class="lcry">💎</div></div><h2 class="kt">${esc(landName(D.id))}</h2><p class="stxt kt">${esc(vtext("q_find"))}</p><div class="acts"><button class="btn g big" id="lgo">▶ ${kt(t("go"))}</button></div>`,"introov");
 speak(["l_"+D.id,"q_find"]);ovHint(ov,"#lgo",3000);ov.querySelector("#lgo").onclick=()=>{hush();SFX.tap();ov.remove()}}
function dailyGift(k){const ov=overlay(`<h2>🎁 ${kt(t("gift"))}</h2><div class="gbox" id="gb">${chestSVG(false)}<div class="gin" id="gin"></div><div class="rays"></div></div><div class="acts"><button class="btn g big" id="gopen">👆 ${kt(t("open"))}</button></div>`,"giftov");
 speak(["m_gift"]);ovHint(ov,"#gopen",3000);ov.querySelector("#gopen").onclick=()=>{const b=ov.querySelector("#gopen");if(b.dataset.done){ov.remove();return}b.dataset.done=1;k.gift=today();const n=rint(3,6);let txt=`+${n} ⭐`;k.stars+=n;
  if(Math.random()<.35){const left=STICKERS.filter(s=>!k.stickers.includes(s));if(left.length){const s=pick(left);k.stickers.push(s);txt+=` · ${s}`}}save();
  const gb=ov.querySelector("#gb");gb.classList.add("opened");gb.querySelector(".chest").classList.add("open");ov.querySelector("#gin").textContent=txt;SFX.chest();burst(gb,60);speak(["f_1"]);b.textContent="✔";const p=$("starPill");if(p)p.querySelector("b").textContent=bal(k)}}
function weeklyReward(k){k.weekDone=k.weekDone||{};k.weekDone[weekKey()]=1;const left=WEEK_STICKERS.filter(s=>!k.stickers.includes(s));const s=left.length?pick(left):pick(STICKERS);if(!k.stickers.includes(s))k.stickers.push(s);k.stars+=15;save();
 const ov=overlay(`<h2>🗓️ ${kt(t("weekly"))}</h2><div class="bigstk">${s}</div><p class="stxt">+15 ⭐</p><div class="acts"><button class="btn g" id="wok">✔</button></div>`,"giftov");speak(["m_week"]);SFX.win();confetti(innerWidth/2,innerHeight/3,160,1,true);ov.querySelector("#wok").onclick=()=>ov.remove()}
function certificate(k,dom){const D=DOM[dom];const ov=overlay(`<div class="cert" style="--c:${D.col}"><div class="cseal">💎</div><small>BILIMDON BOLAJON</small><h2>🏆 ${kt(t("cert"))}</h2><div class="cav">${avatarHTML(k,110)}</div><b class="cname">${esc(k.name)}</b><p class="cisl">${D.ic} 💎</p><p class="kt">${esc(t("certText",{i:landName(dom)}))} ${t("awarded")}</p><div class="cfoot"><span>${today()}</span><span>${mascot("happy")}</span><span>Zukko 🦉</span></div></div><div class="acts"><button class="btn g" id="cok">✔</button></div>`,"certov");
 speak(["q_crystal","m_cert"]);SFX.win();ovHint(ov,"#cok",6000);confetti(innerWidth/2,innerHeight/3,220,1.2,true);ov.querySelector("#cok").onclick=()=>{ov.remove();go("map")}}
SCREENS.shop=(v,slot="hat")=>{const k=kid();k.owned=k.owned||[];k.wear=k.wear||{};const slots=[["hat","sHat","🎩"],["face","sFace","😎"],["pet","sPet","🐶"],["bg","sBg","🖼️"]];
 v.innerHTML=`<div class="shopscr"><header class="hud"><button class="ibtn" id="bk">${ICON.back}</button><div class="ttl">🛍️ ${kt(t("shop"))}</div>${starPill(k)}</header>
 <div class="shopmain"><div class="mirror">${avatarHTML(k,180)}<b>${esc(k.name)}</b></div><div class="shopside"><div class="tabs">${slots.map(([s,n,ic])=>`<button data-s="${s}" class="${s===slot?"on":""}">${ic} ${kt(t(n))}</button>`).join("")}</div>
 <div class="items">${SHOP.filter(x=>x.slot===slot).map(x=>{const own=k.owned.includes(x.id),on=k.wear[slot]===x.id;return `<button class="item ${own?"own":""} ${on?"on":""}" data-id="${x.id}"><span class="iic" ${x.bg?`style="background:${x.bg}"`:""}>${x.ic}</span><b>${on?"✔":own?"👆":"⭐ "+x.p}</b></button>`}).join("")}</div></div></div></div>`;
 $("bk").onclick=()=>go("map");v.querySelectorAll(".tabs button").forEach(b=>b.onclick=()=>{SFX.tap();go("shop",b.dataset.s)});
 v.querySelectorAll(".item").forEach(b=>b.onclick=()=>{const x=SHOPBY[b.dataset.id];
  if(k.owned.includes(x.id)){k.wear[slot]=k.wear[slot]===x.id?null:x.id;save();SFX.pop();if(k.wear[slot])speak(["m_bought"]);go("shop",slot);return}
  if(bal(k)<x.p){SFX.bad();b.classList.add("shake");setTimeout(()=>b.classList.remove("shake"),450);toast("⭐ "+bal(k)+" / "+x.p);return}
  k.spent=(k.spent||0)+x.p;k.owned.push(x.id);k.wear[slot]=x.id;save();SFX.chest();speak(["m_bought"]);go("shop",slot);setTimeout(()=>{const m=document.querySelector(".mirror");m&&burst(m,50)},120)});
 speak(["m_shop"])};

/* v5: O'yin parki — harakatli o'yinlar */
SCREENS.arcade=v=>{const k=kid();const L=actFor(k);
 v.innerHTML=`<div class="arcscr"><header class="hud"><button class="ibtn" id="bk">${ICON.back}</button><div class="ttl">🎮 ${kt(t("arcade"))}</div>${musBtn()}${starPill(k)}</header>
 <div class="agrid">${L.map((s,i)=>`<button class="acard" data-id="${s.id}" style="--i:${i};--c:${DOM[s.dom].col}"><span class="aic">${ARC_IC[s.id]}</span><b class="kt">${esc(sn(s.id).split(" (")[0])}</b><small>${DOM[s.dom].ic}</small><span class="best">${(k.sk[s.id]||{}).n?"⭐".repeat(Math.min(3,1+Math.floor(((k.sk[s.id]||{}).ok||0)/3))):""}</span></button>`).join("")}</div></div>`;
 $("bk").onclick=()=>go("map");speak(["m_arcade"]);
 v.querySelectorAll(".acard").forEach(b=>b.onclick=()=>{SFX.tap();const id=b.dataset.id;startRun({arcade:true,dom:SK[id].dom,skills:[id]})})};

/* Bosqich tarkibi: bir xil o'yin ketma-ket kelmasin; o'yini kam orolda 1–2 ta «takrorlash» topshirig'i boshqa ochilgan orollardan qo'shiladi (oraliq takrorlash) */
function mixStage(k,dom,list){let L=shuffle(list);const uniq=new Set(L).size;
 if(uniq<=2&&L.length>=5){const rev=SKILLS.filter(x=>x.dom!==dom&&!x.act&&!x.ext&&k.sk[x.id]&&k.sk[x.id].n>=3&&x.min<=ageMo(k)+2);const n=Math.min(rev.length,L.length>=8?2:1);sample(rev,n).forEach((r,i)=>{L[Math.floor((i+1)*L.length/(n+1))]=r.id})}
 const cnt={};L.forEach(x=>cnt[x]=(cnt[x]||0)+1);const out=[];
 while(out.length<L.length){const last=out[out.length-1];const c=Object.keys(cnt).filter(x=>cnt[x]>0&&x!==last).sort((a,b)=>cnt[b]-cnt[a]+Math.random()*.5);const x=c.length?c[0]:Object.keys(cnt).find(x=>cnt[x]>0);out.push(x);cnt[x]--}
 L=out;
 return L}
