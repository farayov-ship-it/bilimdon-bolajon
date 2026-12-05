/* Bilimdon Bolajon v10 — Ertaklar uyi, uydagi topshiriqlar, tadqiqot jurnali, ekran vaqti qo'shimchalari */
Object.assign(U,{
 tLab:["Tadqiqot","Исследование","Research","Izertlew"],
 labD:["Har bir topshiriq yoziladi: vaqt, xatolar, tashlab ketish. Bolalar qayerda qiynalayotganini ko'rish va ilovani yaxshilash uchun. Ma'lumot faqat shu qurilmada saqlanadi.","Каждое задание записывается: время, ошибки, выходы. Чтобы видеть, где детям трудно, и улучшать приложение. Данные хранятся только на этом устройстве.","Every task is logged: time, errors, quits — to see where children struggle and improve the app. Data stays on this device.","Hár bir tapsırma jazıladı: waqıt, qáteler, taslap ketiw. Maǵlıwmat tek usı qurılmada saqlanadı."],
 labProb:["Muammoli joylar","Проблемные места","Trouble spots","Mashqalalı orınlar"],labNone:["Hozircha muammo ko'rinmadi 👍","Пока проблем не видно 👍","No trouble spots yet 👍","Házirshe mashqala joq 👍"],
 labSkill:["O'yin","Игра","Game","Oyın"],labN:["Soni","Раз","Count","Sanı"],labT:["O'rtacha vaqt","Ср. время","Avg time","Ortasha waqıt"],labE:["Xato","Ошибки","Errors","Qáte"],labS:["Natija","Результат","Score","Nátiyje"],labQ:["Tashlab ketdi","Бросил","Quit","Taslap ketti"],labDemo:["Namuna","Показ","Demo","Úlgi"],
 labCsv:["CSV yuklab olish","Скачать CSV","Download CSV","CSV júklep alıw"],labClr:["Jurnalni tozalash","Очистить журнал","Clear log","Jurnaldı tazalaw"],labWhy:["Sabab","Причина","Why","Sebep"],
 labWq:["ko'p tashlab ketadi","часто бросает","often quit","kóp taslap ketedi"],labWe:["ko'p xato","много ошибок","many errors","kóp qáte"],labWt:["juda uzoq","слишком долго","too slow","júda uzaq"],labWs:["past natija","низкий результат","low score","tómen nátiyje"],
 sNight:["Uxlash vaqti","Время сна","Bedtime","Uyqı waqtı"],sNightD:["21:00 dan 07:00 gacha o'yin yopiq (JSST: yaxshi uyqu muhim)","С 21:00 до 07:00 игра закрыта","Play is closed 21:00–07:00 (WHO: sleep matters)","21:00 den 07:00 ge shekem oyın jabıq"],
 msnT:["Uydagi topshiriq","Задание дома","Home mission","Úydegi tapsırma"],msnLater:["Keyinroq","Потом","Later","Keyinirek"],msnDone:["Bajardim!","Я сделал!","I did it!","Orınladım!"]});

/* ================= TADQIQOT JURNALI ================= */
function rlog(k,o){if(!k)return;const L=k.rlog||(k.rlog=[]);L.push(Object.assign({t:Date.now()},o));if(L.length>3000)L.splice(0,L.length-3000)}
function labStats(k){const by={};(k.rlog||[]).forEach(r=>{const s=by[r.s]||(by[r.s]={n:0,ms:0,e:0,sc:0,q:0,dm:0,ns:0});if(r.demo){s.dm++;return}if(r.quit){s.q++;return}s.n++;s.ms+=r.ms||0;s.e+=r.e||0;if(r.sc!=null){s.sc+=r.sc;s.ns++}});
 return Object.entries(by).map(([id,s])=>{const att=s.n+s.q;const o={id,n:s.n,q:s.q,dm:s.dm,ms:s.n?s.ms/s.n:0,e:s.n?s.e/s.n:0,sc:s.ns?s.sc/s.ns:null,qr:att?s.q/att:0};
  o.why=[o.qr>=.2&&att>=3?t("labWq"):null,o.e>=2&&s.n>=3?t("labWe"):null,o.ms>=40000&&s.n>=3?t("labWt"):null,o.sc!=null&&o.sc<.45&&s.n>=4?t("labWs"):null].filter(Boolean);return o}).sort((a,b)=>b.why.length-a.why.length||b.q-a.q)}
function aLab(ab,o){if(!DB.kids.length)return noKids(ab);const k=pickKid(o);const st=labStats(k);const prob=st.filter(x=>x.why.length);const sec=ms=>Math.round(ms/1000)+"s";
 ab.innerHTML=`${kidSel(k.id)}<h2>🧪 ${t("tLab")}</h2><p class="note">${t("labD")}</p>
 <h3>⚠️ ${t("labProb")}</h3>${prob.length?`<div class="labprob">${prob.map(x=>`<div class="lp"><b>${esc(skName(x.id))}</b><span>${x.why.join(" · ")}</span></div>`).join("")}</div>`:`<p class="note">${t("labNone")}</p>`}
 <div class="tblw"><table class="lab"><thead><tr><th>${t("labSkill")}</th><th>${t("labN")}</th><th>${t("labT")}</th><th>${t("labE")}</th><th>${t("labS")}</th><th>${t("labQ")}</th><th>${t("labDemo")}</th></tr></thead><tbody>
 ${st.map(x=>`<tr class="${x.why.length?"bad":""}"><td>${esc(skName(x.id))}</td><td>${x.n}</td><td>${sec(x.ms)}</td><td>${x.e.toFixed(1)}</td><td>${x.sc==null?"—":pct(x.sc)}</td><td>${x.q}</td><td>${x.dm}</td></tr>`).join("")}</tbody></table></div>
 <div class="acts left"><button class="btn s" id="lcsv">⬇️ ${t("labCsv")}</button><button class="btn s" id="lclr">🗑️ ${t("labClr")}</button></div>`;
 $("ks").onchange=e=>go("adult",{tab:"lab",id:e.target.value});
 $("lcsv").onclick=()=>{const rows=[["time","child","age_months","skill","domain","difficulty","ms","errors","score","demo","quit"]].concat((k.rlog||[]).map(r=>[new Date(r.t).toISOString(),k.name,ageMo(k,new Date(r.t)),r.s,(SK[r.s]||{}).dom||"",r.d??"",r.ms??"",r.e??"",r.sc??"",r.demo?1:0,r.quit?1:0]));
  const csv=rows.map(r=>r.map(c=>/[",\n]/.test(String(c))?`"${String(c).replace(/"/g,'""')}"`:c).join(",")).join("\n");const a=document.createElement("a");a.href=URL.createObjectURL(new Blob(["﻿"+csv],{type:"text/csv"}));a.download=`bilimdon-${k.name||"bola"}-${today()}.csv`;a.click()};
 $("lclr").onclick=()=>{if(confirm(t("labClr")+"?")){k.rlog=[];save();go("adult",{tab:"lab",id:k.id})}}}
const skName=id=>(SKTXT[id]||[id])[UIL]||id;

/* ================= EKRAN VAQTI: uxlash vaqti ================= */
const isNight=()=>{if(!DB.set.night)return false;const h=new Date().getHours();return h>=21||h<7};
SCREENS.night=v=>{v.innerHTML=`<div class="sky rest night">${hills()}<div class="panel rs"><div class="rsm">${mascot("sleep")}</div><h2>🌙</h2><div class="stars3">✨ ⭐ ✨</div><div class="acts"><button class="btn big" id="nP">👋</button><button class="btn s" id="nX">${t("plus10")}</button></div></div></div>`;
 speak(["m_night"]);$("nP").onclick=()=>go("profiles");$("nX").onclick=()=>gate(()=>{DB.nightOk=Date.now();go("map")})};

/* ================= UYDAGI TOPSHIRIQLAR ================= */
const MISSIONS=[["🪑","son"],["🥄","son"],["🔴","olam"],["🍎","olam"],["🧼","soglom"],["🪥","soglom"],["🗣️","nutq"],["📖","nutq"],["👂","diqqat"],["🧦","mantiq"],["🧸","mantiq"],["🤗","hislar"],["🤝","hislar"],["🦘","motor"],["🦩","motor"],["🍞","meros"],["✏️","maktab"],["🕐","maktab"]];
function assignMission(k,dom){if(k.mission||Math.random()>.6)return;const m=ageMo(k);let c=MISSIONS.map((x,i)=>[x,i]).filter(([x])=>x[1]===dom&&(x[1]!=="maktab"||m>=54));if(!c.length)c=MISSIONS.map((x,i)=>[x,i]).filter(([x])=>x[1]!=="maktab");
 const recent=k.msnHist||[];const fresh=c.filter(([,i])=>!recent.includes(i));const[,i]=pick(fresh.length?fresh:c);k.mission={i,date:today(),shown:0};save()}
function missionHTML(k){return k.mission?`<button class="msnb" id="msnB" aria-label="${esc(t("msnT"))}"><span>🏠</span><b>${MISSIONS[k.mission.i][0]}</b></button>`:""}
function missionOv(k,first){const m=k.mission;if(!m)return;const[e]=MISSIONS[m.i];m.shown=1;save();
 const ov=overlay(`<div class="msnov"><div class="msnhead">🏠</div><div class="msne">${e}</div><p class="kt">${esc(vtext("msn_"+m.i))}</p><div class="acts"><button class="btn s" id="mL">⏳ ${kt(t("msnLater"))}</button><button class="btn g big" id="mD">✅ ${kt(t("msnDone"))}</button></div></div>`);
 speak(first?["msn_new","msn_"+m.i]:["msn_"+m.i]);ov.querySelector("#mL").onclick=()=>{ov.remove();hush()};
 ov.querySelector("#mD").onclick=()=>gate(()=>{ov.remove();k.stars+=3;k.msnDone=(k.msnDone||0)+1;k.msnHist=(k.msnHist||[]).concat(m.i).slice(-8);k.mission=null;
  const left=STICKERS.filter(s=>!k.stickers.includes(s));let got=null;if(left.length){got=pick(left);k.stickers.push(got)}save();SFX.chest();speak(["msn_ok"]);
  const o2=overlay(`<div class="msnov ok"><div class="msne big">${got||"⭐"}</div><div class="msnstars">⭐ ⭐ ⭐</div><button class="btn g big" id="mOk">👍</button></div>`);burst(o2.querySelector(".msne"),40);o2.querySelector("#mOk").onclick=()=>{o2.remove();go("map")}})}
function missionCheck(k){if(k.mission&&!k.mission.shown){setTimeout(()=>missionOv(k,true),600);return true}return false}

/* ================= ERTAKLAR UYI ================= */
ART.turnip=svgw(`<path d="M50 30 Q30 4 22 10 Q30 22 44 32 Z M50 30 Q52 0 62 4 Q58 20 54 32 Z M50 30 Q74 6 80 14 Q70 26 56 34 Z" fill="#22c55e"/><path d="M50 30 Q86 36 82 66 Q78 92 50 96 Q22 92 18 66 Q14 36 50 30 Z" fill="#f5f3ff"/><path d="M50 30 Q86 36 82 60 Q50 56 18 60 Q14 36 50 30 Z" fill="#a855f7"/><path d="M50 96 L50 100" stroke="#a16207" stroke-width="3"/>`);
ART.bun=svgw(`<circle cx="50" cy="54" r="40" fill="#f59e0b"/><circle cx="50" cy="54" r="40" fill="url(#bg)"/><defs><radialGradient id="bg" cx=".35" cy=".3"><stop offset="0" stop-color="#fde68a"/><stop offset="1" stop-color="#d97706" stop-opacity="0"/></radialGradient></defs><circle cx="38" cy="48" r="5" fill="#1f2937"/><circle cx="62" cy="48" r="5" fill="#1f2937"/><circle cx="39.5" cy="46.5" r="1.6" fill="#fff"/><circle cx="63.5" cy="46.5" r="1.6" fill="#fff"/><path d="M36 64 Q50 78 64 64" stroke="#7c2d12" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="28" cy="60" r="5" fill="#fb7185" opacity=".5"/><circle cx="72" cy="60" r="5" fill="#fb7185" opacity=".5"/>`);
const TALES=[
 {id:"sholgom",cover:"@turnip",col:"#a855f7",pg:[["ts_1",["👴","🌱"]],["ts_2",["@turnip"]],["ts_3",["👴","@turnip"]],["ts_4",["👵","👴","@turnip"]],["ts_5",["👧","👵","👴","@turnip"]],["ts_6",["🐕","👧","👵","👴","@turnip"]],["ts_7",["🐈","🐕","👧","👵","👴","@turnip"]],["ts_8",["🐭","🐈","🐕","👧","👵","👴","@turnip"],"pull"],["ts_9",["🎉","@turnip","🎉"]]],
  q:[["tsq_1",["👴","👵","🐭"],"👴"],["tsq_2",["🐭","🐕","🐈"],"🐭"],["tsq_3",["🐈","🐭","👧"],"🐈"]]},
 {id:"bogirsoq",cover:"@bun",col:"#f59e0b",pg:[["tb_1",["👵","@bun"]],["tb_2",["🪟","@bun"],"roll"],["tb_3",["@bun","🐰"]],["tb_4",["@bun","🐺"]],["tb_5",["@bun","🐻"]],["tb_6",["@bun","🦊"]],["tb_7",["🦊","😋"]],["tb_8",["🏡","👵","👴"]]],
  q:[["tbq_1",["👵","🐻","🦊"],"👵"],["tbq_2",["🐰","🐺","🐻"],"🐰"],["tbq_3",["🦊","🐰","🐺"],"🦊"]]},
 {id:"zumrad",cover:"👧",col:"#16a34a",pg:[["tz_1",["👧","👸"]],["tz_2",["🌲","👧","🌲"]],["tz_3",["👵","🧹","👧"]],["tz_4",["👵","🎁","👧"]],["tz_5",["🎁","💎","✨"]],["tz_6",["👸","👵"]],["tz_7",["👸","📦"]],["tz_8",["📦","🐸","🕷️"]],["tz_9",["💖","🤝","👧"]]],
  q:[["tzq_1",["👧","👸","🦊"],"👧"],["tzq_2",["💎","🐸","🍎"],"💎"],["tzq_3",["🐸","💎","🎈"],"🐸"]]}];
const scn=e=>e[0]==="@"?`<span class="sart">${ART[e.slice(1)]}</span>`:`<span>${e}</span>`;
SCREENS.ertak=v=>{const k=kid();const done=k.tales||{};
 v.innerHTML=`<div class="ertakscr"><header class="hud"><button class="ibtn" id="bk">${ICON.back}</button><div class="ttl">📖 <span class="kt">${esc(landName("ertak"))}</span></div>${musBtn()}${starPill(k)}</header>
 <div class="shelf">${TALES.map(T=>`<button class="book" data-t="${T.id}" style="--c:${T.col}"><div class="bcov">${scn(T.cover)}</div><b class="kt">${esc(vtext("tt_"+T.id))}</b>${done[T.id]?`<i class="bdone">⭐</i>`:""}</button>`).join("")}</div></div>`;
 $("bk").onclick=()=>go("map");v.querySelectorAll(".book").forEach(b=>b.onclick=()=>{SFX.whoosh();go("tale",b.dataset.t)});speak(["l_ertak","tale_pick"]);screenHint(()=>v.querySelector(".book"),8000)};
SCREENS.tale=(v,id)=>{const k=kid();const T=TALES.find(x=>x.id===id)||TALES[0];let p=-1,qi=-1,qerr=0,good=0;const tok={};
 v.innerHTML=`<div class="talescr" style="--c:${T.col}"><header class="hud"><button class="ibtn" id="bk">${ICON.back}</button><div class="ttl kt">${esc(vtext("tt_"+T.id))}</div><div class="tdots">${T.pg.map(()=>"<i></i>").join("")}</div><button class="ibtn" id="tR">${ICON.snd}</button></header>
 <div class="tscene" id="ts"></div><p class="ttext kt" id="tt"></p><div class="tnav"><button class="tbtn" id="tP">◀</button><button class="tbtn nx" id="tN">▶</button></div><div class="tq" id="tq"></div></div>`;
 const alive=()=>SCR==="tale"&&v.isConnected;$("bk").onclick=()=>{hush();go("ertak")};
 const show=()=>{const[key,sc,anim]=T.pg[p];const s=$("ts");s.className="tscene in "+(anim||"");s.innerHTML=sc.map(scn).join("");$("tt").textContent=vtext(key);
  v.querySelectorAll(".tdots i").forEach((d,i)=>d.classList.toggle("on",i<=p));$("tP").disabled=p<=0;const nb=$("tN");nb.classList.remove("pulse");
  speak([key]).then(()=>{if(alive()&&T.pg[p]&&T.pg[p][0]===key){nb.classList.add("pulse");setTimeout(()=>{if(alive()&&nb.classList.contains("pulse")&&T.pg[p][0]===key)coachTap(nb,1)},4000)}})};
 const next=()=>{stopCoach();if(p<T.pg.length-1){p++;SFX.whoosh();show()}else quiz()};
 $("tN").onclick=next;$("tP").onclick=()=>{if(p>0){stopCoach();p--;show()}};$("tR").onclick=()=>{if(qi<0&&p>=0)speak([T.pg[p][0]]);else if(qi>=0&&T.q[qi])speak([T.q[qi][0]])};
 const quiz=()=>{qi=0;v.querySelector(".tnav").remove();$("tt").textContent="";$("ts").className="tscene small";speak(["tale_q"]).then(()=>{if(alive())ask()})};
 const ask=()=>{if(qi>=T.q.length)return fin();const[key,opts,ans]=T.q[qi];qerr=0;const box=$("tq");box.innerHTML=`<div class="row">${shuffle(opts).map(o=>`<button class="opt emo" data-o="${o}">${o}</button>`).join("")}</div>`;$("tt").textContent=vtext(key);speak([key]);const t0=Date.now();
  const ok=box.querySelector(`[data-o="${ans}"]`);setTimeout(()=>{if(alive()&&box.contains(ok)&&!ok.disabled)coachTap(ok,1)},12000);
  box.querySelectorAll("button").forEach(b=>b.onclick=()=>{if(b.dataset.o===ans){stopCoach();box.querySelectorAll("button").forEach(x=>x.disabled=true);b.classList.add("yes");SFX.ok();burst(b,20);const sc=qerr?(qerr===1?.4:0):1;if(sc>=.8){good++;k.stars++}
    record(k,"tale",3+(TALES.indexOf(T)),sc,Date.now()-t0);rlog(k,{s:"tale",d:3,ms:Date.now()-t0,sc,e:qerr});save();speak(["f_"+rnd(5)]).then(()=>{if(alive()){qi++;ask()}})}
   else{qerr++;SFX.bad();b.classList.add("no","shake");if(qerr>=2)ok.classList.add("hint")}})};
 const fin=()=>{k.tales=k.tales||{};k.tales[T.id]=(k.tales[T.id]||0)+1;save();$("tq").innerHTML=`<div class="tfin">${"⭐".repeat(Math.max(1,good))}</div><button class="btn g big" id="tB">📚</button>`;SFX.chest();burst($("tq"),40);speak(["f_0"]);
  $("tB").onclick=()=>go("ertak")};
 next()};
