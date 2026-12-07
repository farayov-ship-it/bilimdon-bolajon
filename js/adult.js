/* Bilimdon Bolajon — kattalar paneli (4 til) */
const SCORED=DOMAINS.filter(d=>!d.free);
SCREENS.adult=(v,o={})=>{const tab=o.tab||"kids";
 const tabs=[["kids","👧 "+t("tKids")],["report","📊 "+t("tReport")],["group","👥 "+t("tGroup")],["obs","📝 "+t("tObs")],["set","⚙️ "+t("tSet")],["lab","🧪 "+t("tLab")],["method","🔬 "+t("tMethod")]];
 v.innerHTML=`<div class="adult"><header class="ahead"><div class="abrand">${mascot("idle")}<div><b>${t("panel")}</b><small>${t("panelSub")}</small></div></div>
 <nav class="atabs">${tabs.map(([k,n])=>`<button data-t="${k}" class="${k===tab||(tab==="form"&&k==="kids")?"on":""}">${n}</button>`).join("")}</nav>
 <select id="uiL" aria-label="${t("sUi")}">${LANGS.map((l,i)=>`<option value="${i}" ${i===UIL?"selected":""}>${l.n}</option>`).join("")}</select><button class="btn s" id="aX">✕ ${t("close")}</button></header><main class="abody" id="ab"></main></div>`;
 v.querySelectorAll(".atabs button").forEach(b=>b.onclick=()=>go("adult",{tab:b.dataset.t,id:o.id}));
 $("uiL").onchange=e=>{setUI(+e.target.value);go("adult",o)};$("aX").onclick=()=>go(DB.kids.length?"profiles":"splash");
 ({kids:aKids,form:aForm,report:aReport,group:aGroup,obs:aObs,set:aSet,method:aMethod,lab:aLab})[tab]($("ab"),o)};
const kidSel=id=>`<label class="ksel">${t("child")}: <select id="ks">${DB.kids.map(k=>`<option value="${k.id}" ${k.id===id?"selected":""}>${esc(k.name)} (${ageTxtL(ageMo(k))})</option>`).join("")}</select></label>`;
const pickKid=o=>DB.kids.find(k=>k.id===o.id)||kid()||DB.kids[0];
const noKids=ab=>{ab.innerHTML=`<div class="empty"><p>${t("noKids")}</p><button class="btn g" id="nk">＋ ${t("addKid")}</button></div>`;$("nk").onclick=()=>go("adult",{tab:"form"})};
const pct=x=>Math.round(x*100)+"%";const mean=a=>a&&a.length?a.reduce((x,y)=>x+y,0)/a.length:null;

function aKids(ab){if(!DB.kids.length)return noKids(ab);
 ab.innerHTML=`<div class="arow"><h2>${t("tKids")} (${DB.kids.length})</h2><button class="btn g" id="nk">＋ ${t("addKid")}</button></div>
 <div class="kcards">${DB.kids.map(k=>{const ds=Object.keys(k.days).sort();const mins=Math.round(Object.values(k.days).reduce((a,d)=>a+d.ms,0)/60000);
  return `<div class="kcard">${avatarHTML(k,64)}<div class="ki"><b>${esc(k.name)}</b><small>${ageTxtL(ageMo(k))} · ${esc(bandName(band(ageMo(k))))} · ${LANGS.find(l=>l.id===k.lang).n}${k.group?" · "+esc(k.group):""}</small><small>${t("lastAct")}: ${ds[ds.length-1]||"—"} · ${t("total")} ${mins} ${t("min")} · ⭐ ${k.stars}</small></div>
  <div class="kact"><button class="btn s" data-a="report" data-id="${k.id}">📊 ${t("tReport")}</button><button class="btn s" data-a="obs" data-id="${k.id}">📝 ${t("tObs")}</button><button class="btn s" data-a="form" data-id="${k.id}">✏️ ${t("edit")}</button></div></div>`}).join("")}</div>`;
 $("nk").onclick=()=>go("adult",{tab:"form"});ab.querySelectorAll("[data-a]").forEach(b=>b.onclick=()=>go("adult",{tab:b.dataset.a,id:b.dataset.id}))}

function aForm(ab,o){const ed=DB.kids.find(k=>k.id===o.id);const k=ed||newKid({});
 ab.innerHTML=`<form class="kform" id="kf" novalidate><h2>${ed?t("editProfile"):t("newProfile")}</h2>${o.first?`<p class="note">${t("firstNote")}</p>`:""}
 <div class="fgrid"><label>${t("fName")} *<input name="name" required maxlength="30" value="${esc(k.name)}" autocomplete="off"></label>
 <label>${t("fBirth")} *<input name="birth" type="date" required value="${esc(k.birth)}" max="${today()}"></label>
 <label>${t("fPlayLang")}<select name="lang">${LANGS.map(l=>`<option value="${l.id}" ${k.lang===l.id?"selected":""}>${l.n}</option>`).join("")}</select></label>
 <label>${t("fSex")}<select name="sex"><option value="">${t("sexN")}</option><option value="o" ${k.sex==="o"?"selected":""}>${t("sexB")}</option><option value="q" ${k.sex==="q"?"selected":""}>${t("sexG")}</option></select></label>
 <label>${t("fGroup")}<input name="group" maxlength="40" value="${esc(k.group)}" placeholder="${esc(t("fGroupPh"))}"></label>
 <label>${t("fHome")}<select name="home"><option value="">—</option>${HOMEL.map(h=>`<option value="${h[0]}" ${k.home===h[0]?"selected":""}>${h[1][UIL]||h[1][0]}</option>`).join("")}${k.home&&!HOMEL.some(h=>h[0]===k.home)?`<option value="${esc(k.home)}" selected>${esc(k.home)}</option>`:""}</select><small class="muted">${t("fHomeD")}</small></label>
 <label>${t("fHand")}<select name="hand"><option value="">${t("handN")}</option><option value="r" ${k.hand==="r"?"selected":""}>${t("handR")}</option><option value="l" ${k.hand==="l"?"selected":""}>${t("handL")}</option></select></label>
 <label class="wide">${t("fNotes")}<textarea name="notes" rows="2" maxlength="300" placeholder="${esc(t("fNotesPh"))}">${esc(k.notes)}</textarea></label></div>
 <p class="note" id="bandInfo"></p>
 <fieldset class="avpick"><legend>${t("fHero")}</legend>${AVATARS.map((a,i)=>`<label><input type="radio" name="av" value="${i}" ${k.av===i?"checked":""}><span class="av" style="--s:62px;background:${a[1]}">${a[0]}</span></label>`).join("")}</fieldset>
 <p class="err" id="fe"></p><div class="acts left"><button class="btn g" type="submit">💾 ${t("save")}</button>${ed?`<button class="btn s" type="button" id="del">🗑️ ${t("delProfile")}</button>`:""}</div></form>`;
 const f=$("kf");const bi=()=>{const b=f.birth.value;if(!b){$("bandInfo").textContent="";return}const m=ageMo({birth:b});if(m<24||m>108){$("bandInfo").textContent="";return}const A=AGEB[band(m)];
  $("bandInfo").innerHTML=`<b>${t("ageGroupFit")}: ${esc(A.nm[UIL])}</b> · ${ageTxtL(m)} · ${A.stages}×${A.tasks} · ${A.opt} · ${A.lim} ${t("min")}`};f.birth.oninput=bi;bi();
 f.onsubmit=e=>{e.preventDefault();const F=new FormData(f);const name=(F.get("name")||"").trim(),birth=F.get("birth");
  if(!name||!birth){$("fe").textContent=t("fErr");return}const m=ageMo({birth});if(m<24||m>108){$("fe").textContent=t("fAgeErr");return}
  Object.assign(k,{name,birth,lang:F.get("lang"),sex:F.get("sex"),group:(F.get("group")||"").trim(),home:(F.get("home")||"").trim(),hand:F.get("hand"),notes:(F.get("notes")||"").trim(),av:+(F.get("av")||0)});
  if(!ed)DB.kids.push(k);DB.cur=k.id;save();toast(ed?t("saved"):t("created"));if(o.first){touchDay(k);startPlacement()}else go("adult",{tab:"kids"})};
 if(ed){let arm=0;$("del").onclick=()=>{const b=$("del");if(Date.now()-arm<4000){DB.kids=DB.kids.filter(x=>x!==ed);if(DB.cur===ed.id)DB.cur=null;save();go("adult",{tab:"kids"})}else{arm=Date.now();b.textContent=t("delConfirm");setTimeout(()=>b.textContent="🗑️ "+t("delProfile"),4000)}}}}

function radar(vals,S=360){const c=S/2,R=S*.34,n=vals.length;const pt=(i,v)=>{const a=-Math.PI/2+i*2*Math.PI/n;return[c+Math.cos(a)*R*v/100,c+Math.sin(a)*R*v/100]};const ring=v=>vals.map((_,i)=>pt(i,v).join(",")).join(" ");
 let s=`<svg viewBox="0 0 ${S} ${S}" class="radar">`;[25,75,100].forEach(v=>s+=`<polygon points="${ring(v)}" class="rg"/>`);vals.forEach((_,i)=>{const p=pt(i,100);s+=`<line x1="${c}" y1="${c}" x2="${p[0]}" y2="${p[1]}" class="rg"/>`});
 s+=`<polygon points="${ring(50)}" class="rexp"/><polygon points="${vals.map((x,i)=>pt(i,Math.max(6,x.v)).join(",")).join(" ")}" class="rme"/>`;
 vals.forEach((x,i)=>{const p=pt(i,Math.max(6,x.v));s+=`<circle cx="${p[0]}" cy="${p[1]}" r="6" fill="${x.col}" stroke="#fff" stroke-width="2"/>`;const q=pt(i,128);s+=`<text x="${q[0]}" y="${q[1]-4}" class="rl">${x.ic}</text><text x="${q[0]}" y="${q[1]+16}" class="rv">${x.na?"—":x.v}</text>`});return s+"</svg>"}
function spark(arr,w=160,hh=40){if(arr.length<2)return `<span class="muted">${t("trendNeed")}</span>`;const ys=arr.map(x=>x[1]),mn=Math.min(-1,...ys),mx=Math.max(1,...ys);const p=arr.map((x,i)=>[i/(arr.length-1)*w,hh-(x[1]-mn)/(mx-mn)*hh]);const z=hh-(0-mn)/(mx-mn)*hh;
 return `<svg viewBox="-4 -4 ${w+8} ${hh+8}" class="spark"><line x1="0" x2="${w}" y1="${z}" y2="${z}" class="z"/><polyline points="${p.map(q=>q.join(",")).join(" ")}"/><circle cx="${p[p.length-1][0]}" cy="${p[p.length-1][1]}" r="3.5"/></svg>`}
function analyze(k){const m=ageMo(k);const ds=SCORED.map(D=>({D,s:domStat(k,D.id)}));const enough=ds.filter(x=>x.s.n>=6);
 const str=enough.filter(x=>x.s.diff>=.3).sort((a,b)=>b.s.diff-a.s.diff).slice(0,2),grow=enough.filter(x=>x.s.diff<-.3).sort((a,b)=>a.s.diff-b.s.diff).slice(0,2);
 const sk=SKILLS.map(s=>({s,st:skillStat(k,s.id)})).filter(x=>x.st&&x.st.n>=3);const topS=sk.slice().sort((a,b)=>b.st.diff-a.st.diff).slice(0,3),lowS=sk.slice().sort((a,b)=>a.st.diff-b.st.diff).filter(x=>x.st.diff<0).slice(0,3);
 const days=Object.values(k.days);const totMs=days.reduce((a,d)=>a+d.ms,0),tasks=days.reduce((a,d)=>a+d.t,0),ok=days.reduce((a,d)=>a+d.ok,0);
 const g=id=>(k.sk[id]&&k.sk[id].m)||{};const mx=a=>a&&a.length?Math.max(...a):null;
 const b=band(m);const obs=OBS[b].map((it,i)=>({it,v:k.obs[b+"-"+i]}));
 return{m,ds,str,grow,topS,lowS,totMs,tasks,ok,days:days.length,span:mx(g("corsi").span),aud:mx(g("audmem").span),comm:mean((g("gonogo").comm||[]).slice(-5)),sw:mean((g("dccs").sw||[]).slice(-5)),tom:mean((g("tom").tom||[]).slice(-6)),pae:mean((g("numberline").pae||[]).slice(-6)),tacc:mean((g("trace").acc||[]).slice(-5)),
  b,obs,obsAns:obs.filter(x=>x.v!=null),obsNo:obs.filter(x=>x.v===0),obsSome:obs.filter(x=>x.v===1)}}
const joinA=a=>a.map(x=>"«"+x+"»").join(" "+t("and")+" ");
function summaryText(k,A){if(A.tasks<12)return t("sumFew",{n:k.name,t:A.tasks});let s=t("sumA",{n:k.name,a:ageTxtL(A.m),t:A.tasks,p:pct(A.ok/Math.max(1,A.tasks))});
 s+=A.str.length?t("sumStr",{d:joinA(A.str.map(x=>dn(x.D.id))),m:A.str.map(x=>Math.round(x.s.diff*12)+" "+t("months")).join(" / ")}):t("sumEven");
 if(A.grow.length)s+=t("sumGrow",{d:joinA(A.grow.map(x=>dn(x.D.id)))});const nd=SCORED.filter(D=>domStat(k,D.id).n<6);if(nd.length)s+=t("sumNd",{d:nd.map(D=>"«"+dn(D.id)+"»").join(", ")});return s}
function aReport(ab,o){if(!DB.kids.length)return noKids(ab);const k=pickKid(o);const A=analyze(k);
 const vals=A.ds.map(x=>({ic:x.D.ic,col:x.D.col,v:x.s.n?x.s.idx:50,na:!x.s.n}));
 const cal=[...Array(28)].map((_,i)=>{const d=new Date();d.setDate(d.getDate()-27+i);const r=k.days[dayStr(d)];const mm=r?Math.round(r.ms/60000):0;return `<i title="${dayStr(d)}: ${mm}" style="--o:${Math.min(1,mm/20)}" class="${mm?"a":""}"></i>`}).join("");
 const ef=[[A.span,"efSpan",v=>v],[A.aud,"efAud",v=>v],[A.comm,"efComm",pct],[A.sw,"efSw",pct],[A.tom,"efTom",pct],[A.pae,"efNl",pct],[A.tacc,"efTrace",pct]].filter(x=>x[0]!=null).map(x=>`<li>${t(x[1])}: <b>${x[2](x[0])}</b></li>`).join("");
 const domCards=A.ds.map(({D,s})=>{const sks=SKILLS.filter(x=>x.dom===D.id).map(x=>({x,st:skillStat(k,x.id)}));const tr=domTrend(k,D.id);const rk=s.cls==="hi"?"high":s.cls==="ok"||s.cls==="na"?"mid":"low";
  return `<section class="dcardr" style="--c:${D.col}"><div class="dh"><span class="dic">${D.ic}</span><div><h3>${dn(D.id)}</h3><small>«Ilk qadam»: ${DOMTXT[D.id].ilk[UIL]}</small></div><span class="chip ${s.cls}">${s.lv}</span></div>
  <div class="meter"><div class="mbar"><i style="width:${s.n?s.idx:0}%"></i><b class="mid"></b></div><div class="mlab"><span>${t("index")}: <b>${s.n?s.idx:"—"}</b>/100</span><span>${s.n>=6?`≈ ${ageTxtL(s.eqMo)}`:`${s.n} ${t("kTasks")}`}</span><span>${t("trend")}: ${spark(tr)}</span></div></div>
  <table class="skt"><thead><tr><th>${t("skill")}</th><th>${t("tasksN")}</th><th>${t("accuracy")}</th><th>${t("level")}</th></tr></thead><tbody>${sks.filter(({x,st})=>st||x.min<=A.m+2).map(({x,st})=>`<tr><td>${sn(x.id)}</td><td>${st?st.n:0}</td><td>${st?pct(st.acc):"—"}</td><td>${st?`<span class="lvbar"><i style="width:${st.idx}%"></i></span>`:"—"}</td></tr>`).join("")}</tbody></table>
  <details ${s.cls==="lo"||s.cls==="vlo"?"open":""}><summary>💡 ${t("tips")} (${t(rk==="high"?"tipsHi":rk==="low"?"tipsLo":"tipsMid")})</summary><ul>${RECS[D.id][rk].map(r=>`<li>${esc(r[UIL])}</li>`).join("")}</ul></details></section>`}).join("");
 const ij=Math.round(Object.values(k.days).reduce((a,d)=>a+(d.ij||0),0)/60000);
 ab.innerHTML=`<div class="arow">${kidSel(k.id)}<div class="sp"></div><button class="btn s" id="cp">📋 ${t("copyTxt")}</button><button class="btn s" id="pr">🖨️ ${t("print")}</button></div>
 <article class="report"><header class="rhead">${avatarHTML(k,84)}<div><h2>${esc(k.name)}</h2><p>${ageTxtL(A.m)} · ${esc(bandName(A.b))}${k.group?" · "+esc(k.group):""}</p><p class="muted">${t("repDate")}: ${today()} · ${t("playLang")}: ${LANGS.find(l=>l.id===k.lang).n}${k.home?" · "+t("fHome")+": "+esc(homeName(k.home)):""}${k.notes?" · "+esc(k.notes):""}</p></div></header>
 ${homeWarn(k)}<div class="kpis"><div><b>${Math.round(A.totMs/60000)}</b><span>${t("kMin")}</span></div><div><b>${A.days}</b><span>${t("kDays")}</span></div><div><b>${A.tasks}</b><span>${t("kTasks")}</span></div><div><b>${A.tasks?pct(A.ok/A.tasks):"—"}</b><span>${t("kFirst")}</span></div><div><b>${k.streak}</b><span>${t("kStreak")}</span></div><div><b>${k.moves}</b><span>${t("kMoves")}</span></div></div>
 <div class="rgrid"><div class="rcol"><h3>${t("profile")}</h3>${radar(vals)}<p class="legend"><i class="le"></i> ${t("expected")} &nbsp; <i class="lm"></i> ${esc(k.name)}</p></div>
 <div class="rcol"><h3>${t("summary")}</h3><p class="sum">${esc(summaryText(k,A))}</p><div class="sw2"><div><h4>💪 ${t("strengths")}</h4><ul>${A.topS.length?A.topS.map(x=>`<li>${sn(x.s.id)} <small>(${dn(x.s.dom)})</small></li>`).join(""):`<li class="muted">${t("collecting")}</li>`}</ul></div>
 <div><h4>🌱 ${t("growth")}</h4><ul>${A.lowS.length?A.lowS.map(x=>`<li>${sn(x.s.id)} <small>(${dn(x.s.dom)})</small></li>`).join(""):`<li class="muted">${t("notFound")}</li>`}</ul></div></div><h4>📅 ${t("last28")}</h4><div class="cal">${cal}</div></div></div>
 ${ef?`<section class="efbox"><h3>🧠 ${t("efTitle")}</h3><ul>${ef}</ul></section>`:""}<h3 class="sect">${t("byDomain")}</h3><div class="dgrid">${domCards}</div>
 <section class="dcardr" style="--c:${DOM.ijod.col}"><div class="dh"><span class="dic">🎨</span><div><h3>${dn("ijod")}</h3><small>«Ilk qadam»: ${DOMTXT.ijod.ilk[UIL]} · ${t("notScored")}</small></div><span class="chip ok">${ij} ${t("min")}</span></div>
 <div class="gal sm">${k.draws.slice(-8).reverse().map(d=>`<figure><img src="${d.img}" alt=""><figcaption>${d.d}</figcaption></figure>`).join("")||`<p class="muted">${t("noDraws")}</p>`}</div></section>
 <section class="obsr"><h3>📝 ${t("obsTitle")} (${esc(bandName(A.b))})</h3>${A.obsAns.length?`<p>${A.obsAns.length}/${A.obs.length}${k.obsDate?" ("+k.obsDate+")":""}: <b>${A.obsAns.filter(x=>x.v===2).length}</b> ${t("yes")}, <b>${A.obsSome.length}</b> ${t("some")}, <b>${A.obsNo.length}</b> ${t("notYet")}.</p>
  ${A.obsNo.length?`<div class="warn"><b>${t("attention")}</b> ${t("notYetList")}<ul>${A.obsNo.map(x=>`<li>${esc(x.it[1][UIL])}</li>`).join("")}</ul>${t("cdcAdvice")}</div>`:""}`:`<p class="muted">${t("obsNone")} <button class="btn s" id="goObs">${t("fill")}</button></p>`}
  ${k.regress==="ha"?`<div class="warn red">${t("regressWarn")}</div>`:""}</section><p class="disc">${t("disclaimer")}</p></article>`;
 $("ks").onchange=e=>go("adult",{tab:"report",id:e.target.value});const g2=$("goObs");if(g2)g2.onclick=()=>go("adult",{tab:"obs",id:k.id});
 $("cp").onclick=()=>{const txt=reportText(k,A);try{navigator.clipboard.writeText(txt).then(()=>toast(t("copied")),()=>fallbackCopy(txt))}catch(e){fallbackCopy(txt)}};
 $("pr").onclick=()=>{try{window.print()}catch(e){}setTimeout(()=>toast(t("printHint"),3500),600)}}
function fallbackCopy(tx){const ov=h(`<div class="ov"><div class="panel"><h3>${t("copyThis")}</h3><textarea class="cpta" rows="12"></textarea><div class="acts"><button class="btn" id="cc">${t("close")}</button></div></div></div>`);ov.querySelector("textarea").value=tx;document.body.appendChild(ov);ov.querySelector("textarea").select();ov.querySelector("#cc").onclick=()=>ov.remove()}
function reportText(k,A){let s=`BILIMDON BOLAJON — ${t("tReport").toUpperCase()}\n${k.name}, ${ageTxtL(A.m)} (${bandName(A.b)})${k.group?", "+k.group:""}\n${t("repDate")}: ${today()}\n\n${t("summary").toUpperCase()}\n${summaryText(k,A)}\n\n`;
 A.ds.forEach(({D,s:st})=>{s+=`• ${dn(D.id)}: ${st.lv}${st.n?`, ${t("index")} ${st.idx}/100`:""}${st.n>=6?`, ≈ ${ageTxtL(st.eqMo)}`:""} (${st.n})\n`});
 s+=`\n${t("strengths")}: ${A.topS.map(x=>sn(x.s.id)).join(", ")||"—"}\n${t("growth")}: ${A.lowS.map(x=>sn(x.s.id)).join(", ")||"—"}\n\n${t("tips").toUpperCase()}\n`;
 (A.grow.length?A.grow:A.ds.slice(0,2)).forEach(({D,s:st})=>{RECS[D.id][st.cls==="lo"||st.cls==="vlo"?"low":"mid"].forEach(r=>s+=`- ${r[UIL]}\n`)});
 if(A.obsNo.length)s+=`\n${t("obsTitle")}: ${A.obsNo.map(x=>x.it[1][UIL]).join("; ")}\n`;return s+`\n${t("disclaimer")}`}
function aGroup(ab,o){if(!DB.kids.length)return noKids(ab);const groups=[...new Set(DB.kids.map(k=>k.group||"—"))];const g=o.g||"*";const list=DB.kids.filter(k=>g==="*"||(k.group||"—")===g);
 const wk=k=>{let s=0;for(let i=0;i<7;i++){const d=new Date();d.setDate(d.getDate()-i);s+=(k.days[dayStr(d)]||{ms:0}).ms}return Math.round(s/60000)};
 const avg=SCORED.map(D=>{const vv=list.map(k=>domStat(k,D.id)).filter(s=>s.n>=6);return vv.length?Math.round(mean(vv.map(s=>s.idx))):null});
 ab.innerHTML=`<div class="arow"><h2>${t("groupView")}</h2><label class="ksel">${t("tGroup")}: <select id="gs"><option value="*">${t("all")}</option>${groups.map(x=>`<option ${x===g?"selected":""}>${esc(x)}</option>`).join("")}</select></label></div>
 <p class="muted">${t("groupNote")} <span class="chip hi">${t("lv_hi")}</span> <span class="chip ok">${t("lv_ok")}</span> <span class="chip lo">${t("lv_lo")}</span> <span class="chip vlo">${t("lv_vlo")}</span> <span class="chip na">${t("lv_na")}</span></p>
 <div class="scroll"><table class="gt"><thead><tr><th>${t("child")}</th><th>${t("age")}</th><th>${t("week")}</th>${SCORED.map(D=>`<th title="${esc(dn(D.id))}">${D.ic}<small>${esc(dn(D.id).split(" ")[0])}</small></th>`).join("")}<th>${t("tObs")}</th></tr></thead><tbody>
 ${list.map(k=>{const b=band(ageMo(k));const no=OBS[b].filter((_,i)=>k.obs[b+"-"+i]===0).length;return `<tr data-id="${k.id}"><td>${avatarHTML(k,30)} ${esc(k.name)}</td><td>${ageTxtL(ageMo(k))}</td><td>${wk(k)}</td>${SCORED.map(D=>{const s=domStat(k,D.id);return `<td><span class="cell ${s.cls}">${s.n?s.idx:"·"}</span></td>`}).join("")}<td>${no?`<span class="chip vlo">⚠️ ${no}</span>`:k.obsDate?"✓":"—"}</td></tr>`}).join("")}
 <tr class="avg"><td>${t("groupAvg")}</td><td></td><td></td>${avg.map(a=>`<td>${a??"—"}</td>`).join("")}<td></td></tr></tbody></table></div>`;
 $("gs").onchange=e=>go("adult",{tab:"group",g:e.target.value});ab.querySelectorAll("tr[data-id]").forEach(r=>r.onclick=()=>go("adult",{tab:"report",id:r.dataset.id}))}
function aObs(ab,o){if(!DB.kids.length)return noKids(ab);const k=pickKid(o);const b=o.b||band(ageMo(k));
 ab.innerHTML=`<div class="arow">${kidSel(k.id)}<div class="bands">${[3,4,5,6].map(x=>`<button class="btn s ${x===b?"on":""}" data-b="${x}">${x}+</button>`).join("")}</div></div><p class="note">${b<6?t("obsNote3"):t("obsNote6")}</p>
 ${Object.entries(OBS_CATS).map(([c,n])=>`<section class="obsg"><h3>${n[UIL]}</h3>${OBS[b].map((it,i)=>it[0]!==c?"":`<div class="oi"><span>${esc(it[1][UIL])}</span><div class="seg" data-key="${b}-${i}">${[[2,"yes"],[1,"some"],[0,"notYet"]].map(([v,tx])=>`<button data-v="${v}" class="${k.obs[b+"-"+i]===v?"on v"+v:""}">${t(tx)}</button>`).join("")}</div></div>`).join("")}</section>`).join("")}
 <section class="obsg"><h3>${t("important")}</h3><div class="oi"><span>${t("regressQ")}</span><div class="seg" id="rg">${["yo'q","ha"].map(x=>`<button data-r="${x}" class="${k.regress===x?"on "+(x==="ha"?"v0":"v2"):""}">${x==="ha"?t("yes"):t("no")}</button>`).join("")}</div></div></section>`;
 $("ks").onchange=e=>go("adult",{tab:"obs",id:e.target.value});ab.querySelectorAll("[data-b]").forEach(x=>x.onclick=()=>go("adult",{tab:"obs",id:k.id,b:+x.dataset.b}));
 ab.querySelectorAll(".seg[data-key]").forEach(s=>s.onclick=e=>{const btn=e.target.closest("[data-v]");if(!btn)return;const v=+btn.dataset.v;k.obs[s.dataset.key]=v;k.obsDate=today();save();s.querySelectorAll("button").forEach(x=>x.className=x===btn?"on v"+v:"")});
 $("rg").onclick=e=>{const btn=e.target.closest("[data-r]");if(!btn)return;k.regress=btn.dataset.r;save();$("rg").querySelectorAll("button").forEach(x=>x.className=x===btn?"on "+(k.regress==="ha"?"v0":"v2"):"");if(k.regress==="ha")toast(t("regressWarn"),4000)}}
function aSet(ab){const S=DB.set;const tg=(id,a,b)=>`<div class="setr"><div><b>${t(a)}</b><small>${t(b)}</small></div><button class="tgl ${S[id]?"on":""}" data-s="${id}" aria-label="${esc(t(a))}"></button></div>`;
 ab.innerHTML=`<h2>${t("tSet")}</h2><div class="setbox">${tg("voice","sVoice","sVoiceD")}<div class="setr"><div><b>${t("voiceCheck")}</b><small>${LANGS.map(l=>l.n).join(" · ")}</small></div><div class="vtest">${LANGS.map(l=>`<button class="btn s" data-vl="${l.id}">🔊 ${l.id.toUpperCase()}</button>`).join("")}</div></div>
 <div class="setr col"><div><b>${t("sCloud")}</b><small>${t("sCloudD")}</small></div><div class="azrow"><input id="azK" type="password" placeholder="${t("sKey")}" value="${esc((S.az||{}).key||"")}" autocomplete="off"><input id="azR" placeholder="${t("sRegion")}: westeurope" value="${esc((S.az||{}).region||"")}"><button class="btn s" id="azS">💾 ${t("save")}</button><button class="btn s" id="azT">🔊 ${t("sTest")}</button></div></div>
 ${tg("snd","sSnd","sSndD")}${tg("music","sMusic","sMusicD")}${tg("kidTxt","sKidTxt","sKidTxtD")}${tg("unlockAll","sUnlock","sUnlockD")}${tg("adapt","sAdapt","sAdaptD")}${tg("hints","sHints","sHintsD")}${tg("limAuto","sLim","sLimD")}${tg("night","sNight","sNightD")}<div class="setr"><div><b>${t("sReplay")}</b><small>${t("sReplayD")}</small></div><button class="btn s" id="rpl">🔁</button></div>
 <div class="setr"><div><b>${t("sLimM")}</b></div><select id="lim">${[10,15,20,25,30,40,60].map(x=>`<option ${S.lim===x?"selected":""}>${x}</option>`).join("")}</select></div>
 <div class="setr"><div><b>${t("sBrk")}</b><small>${t("sBrkD")}</small></div><select id="brk">${[5,8,10,15,20].map(x=>`<option ${S.brk===x?"selected":""}>${x}</option>`).join("")}</select></div></div>
 <h2>📲 ${t("inst")}</h2><div class="setbox"><p class="note">${t("instD")}</p><p id="offst" class="note"></p><div class="acts left"><button class="btn g instB" id="inB" ${INSTALL_EVT?"":"hidden"}>${t("instBtn")}</button></div><p class="note">${isStandalone()?t("instDone"):(isIOS()?t("instIOS"):t("instAnd"))}</p></div>
 <h2>${t("data")}</h2><div class="setbox"><p class="note">${t("privacy")}</p><div class="acts left"><button class="btn s" id="ex">⬆️ ${t("export")}</button><button class="btn s" id="im">⬇️ ${t("import")}</button><button class="btn s" id="wipe">🗑️ ${t("wipe")}</button></div></div>`;
 ab.querySelectorAll(".tgl").forEach(b=>b.onclick=()=>{S[b.dataset.s]=!S[b.dataset.s];save();b.classList.toggle("on",S[b.dataset.s]);if(b.dataset.s==="music"){if(S.music)musicStart();else musicStop()}if(b.dataset.s==="kidTxt")document.body.classList.toggle("kidtxt",!!S.kidTxt)});
 $("rpl").onclick=()=>{DB.kids.forEach(k=>k.seen={});save();toast("✔")};$("inB").onclick=async()=>{if(await doInstall())go("adult",{tab:"set"})};offlineReady().then(ok=>{const e=$("offst");if(e)e.textContent=ok?t("offOk"):t("offNo")});
 ab.querySelectorAll("[data-vl]").forEach(b=>b.onclick=()=>{unlockAudio();speak(["m_welcome"],b.dataset.vl)});
 const azSave=()=>{const key=$("azK").value.trim(),region=$("azR").value.trim().toLowerCase();S.az=key&&region?{key,region}:null;save();[...AUD.buf.keys()].filter(x=>x.startsWith("az/")).forEach(x=>AUD.buf.delete(x))};
 $("azS").onclick=()=>{azSave();toast(t("saved"))};$("azT").onclick=async()=>{azSave();unlockAudio();const b=await cloudClip(["uz","ru","en","kaa"][UIL],"m_welcome");if(b){toast(t("sCloudOk"));speak(["m_welcome"],["uz","ru","en","kaa"][UIL])}else toast(t("sCloudFail"),5000)};
 $("lim").onchange=e=>{S.lim=+e.target.value;save()};$("brk").onchange=e=>{S.brk=+e.target.value;save()};$("ex").onclick=()=>fallbackCopy(JSON.stringify(DB));
 $("im").onclick=()=>{const ov=h(`<div class="ov"><div class="panel"><h3>${t("import")}</h3><p>${t("importHelp")}</p><textarea class="cpta" rows="10"></textarea><div class="acts"><button class="btn g" id="ig">${t("import")}</button><button class="btn s" id="ic">${t("cancel")}</button></div></div></div>`);document.body.appendChild(ov);
  ov.querySelector("#ic").onclick=()=>ov.remove();ov.querySelector("#ig").onclick=()=>{try{const d=JSON.parse(ov.querySelector("textarea").value);if(d.v!==3||!Array.isArray(d.kids))throw 0;DB=d;save();ov.remove();toast(t("imported"));go("adult",{tab:"kids"})}catch(e){toast(t("badFmt"))}}};
 let arm=0;$("wipe").onclick=()=>{const b=$("wipe");if(Date.now()-arm<4000){DB={v:3,set:DB.set,kids:[],cur:null};save();go("splash")}else{arm=Date.now();b.textContent=t("wipeC");setTimeout(()=>b.textContent="🗑️ "+t("wipe"),4000)}}}
function aMethod(ab){ab.innerHTML=`<article class="method">${METHOD[UIL]}<h3>${t("srcT")}</h3><ol class="src">${SOURCES.map(s=>`<li><a href="${s[1]}" target="_blank" rel="noopener">${esc(s[0])}</a></li>`).join("")}</ol></article>`}

/* uyda so'zlashadigan til — O'zbekistonda eng ko'p tarqalgan tillar */
const HOMEL=[["uz",["O'zbek tili","Узбекский","Uzbek","Ózbek tili"]],["ru",["Rus tili","Русский","Russian","Orıs tili"]],["kaa",["Qoraqalpoq tili","Каракалпакский","Karakalpak","Qaraqalpaq tili"]],["tg",["Tojik tili","Таджикский","Tajik","Tájik tili"]],["kk",["Qozoq tili","Казахский","Kazakh","Qazaq tili"]],["ky",["Qirg'iz tili","Киргизский","Kyrgyz","Qırǵız tili"]],["tk",["Turkman tili","Туркменский","Turkmen","Túrkmen tili"]],["en",["Ingliz tili","Английский","English","Inglis tili"]],["bi",null],["other",null]];
HOMEL.find(h=>h[0]==="bi")[1]=U.hlBi;HOMEL.find(h=>h[0]==="other")[1]=U.hlOther;
const homeName=id=>{const h=HOMEL.find(x=>x[0]===id);return h?(h[1][UIL]||h[1][0]):id};
function homeWarn(k){if(!k.home||k.home==="bi"||k.home===k.lang)return"";const near={kk:"kaa",kaa:"kk"};if(near[k.home]===k.lang)return"";
 const can=LANGS.some(l=>l.id===k.home);return `<div class="note hlwarn">🗣️ ${esc(t("hlWarn").replace("{h}",homeName(k.home)).replace("{p}",LANGS.find(l=>l.id===k.lang).n))}${can?` <button class="btn s" onclick="(()=>{const k=DB.kids.find(x=>x.id==='${k.id}');k.lang='${k.home}';save();go('adult',{tab:'report',id:k.id})})()">${t("hlSwitch")}</button>`:""}</div>`}
