/* v5: harakatli (action) o'yinlar — yengil canvas dvigateli.
   Har bir o'yin rivojlanish ko'nikmasiga bog'langan va natijasi adaptiv dvigatelga (Elo) yoziladi. */
const EMC={};
function emoSpr(e,px){px=Math.max(8,Math.round(px));const k=e+"|"+px;if(EMC[k])return EMC[k];const c=document.createElement("canvas");const p=Math.ceil(px*1.3);c.width=c.height=p;const x=c.getContext("2d");
 const im=typeof emCanvasImg==="function"&&emCanvasImg(e);if(im){x.drawImage(im,(p-px*1.12)/2,(p-px*1.12)/2,px*1.12,px*1.12);return EMC[k]=c}
 if(typeof emHas==="function"&&emHas(e)){x.font=`${px}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`;x.textAlign="center";x.textBaseline="middle";x.fillText(e,p/2,p/2+px*.08);return c}
 x.font=`${px}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`;x.textAlign="center";x.textBaseline="middle";x.fillText(e,p/2,p/2+px*.08);if(typeof EMJREADY!=="undefined"&&!EMJREADY)return c;return EMC[k]=c}
const SHIMG={};
function shapeImg(s,fill="#fff"){const k=s+fill;if(SHIMG[k])return SHIMG[k];const im=new Image();im.src="data:image/svg+xml,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="${fill}" stroke="rgba(0,0,0,.25)" stroke-width="4">${SHAPES[s]}</svg>`);return SHIMG[k]=im}
/* Tepadan ko'rinish (top-down) rasmlari: poyga yo'li va yo'l chizish o'yini uchun */
const TOPSVG={
 car:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 110"><defs><linearGradient id="b" x1="0" x2="1"><stop offset="0" stop-color="#b91c1c"/><stop offset=".35" stop-color="#ff4d4d"/><stop offset=".65" stop-color="#ff4d4d"/><stop offset="1" stop-color="#b91c1c"/></linearGradient><linearGradient id="w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe3ff"/><stop offset="1" stop-color="#2b5c8a"/></linearGradient><linearGradient id="r" x1="0" x2="1"><stop offset="0" stop-color="#dc2626"/><stop offset=".5" stop-color="#ff7373"/><stop offset="1" stop-color="#dc2626"/></linearGradient></defs><rect x="9" y="10" width="50" height="96" rx="20" fill="#0003"/><rect x="2" y="16" width="10" height="22" rx="4" fill="#1f2937"/><rect x="52" y="16" width="10" height="22" rx="4" fill="#1f2937"/><rect x="2" y="72" width="10" height="22" rx="4" fill="#1f2937"/><rect x="52" y="72" width="10" height="22" rx="4" fill="#1f2937"/><path d="M32 3 C50 3 56 12 56 26 V88 C56 100 48 106 32 106 C16 106 8 100 8 88 V26 C8 12 14 3 32 3Z" fill="url(#b)" stroke="#7f1d1d" stroke-width="1.5"/><rect x="28" y="4" width="8" height="101" fill="#fff" opacity=".85"/><path d="M13 36 Q32 28 51 36 L47 50 Q32 46 17 50Z" fill="url(#w)" stroke="#1e293b" stroke-width="1.2"/><rect x="17" y="50" width="30" height="28" rx="6" fill="url(#r)"/><rect x="28" y="50" width="8" height="28" fill="#fff" opacity=".85"/><path d="M17 80 Q32 84 47 80 L49 90 Q32 94 15 90Z" fill="url(#w)" stroke="#1e293b" stroke-width="1.2"/><ellipse cx="17" cy="9" rx="5" ry="3" fill="#fff7b0" stroke="#a16207" stroke-width="1"/><ellipse cx="47" cy="9" rx="5" ry="3" fill="#fff7b0" stroke="#a16207" stroke-width="1"/><rect x="12" y="101" width="9" height="3" rx="1.5" fill="#fde047"/><rect x="43" y="101" width="9" height="3" rx="1.5" fill="#fde047"/><path d="M8 44 l-5 -2 v6z M56 44 l5 -2 v6z" fill="#991b1b"/><path d="M14 18 Q20 10 30 9" stroke="#fff" stroke-width="2.5" fill="none" opacity=".55" stroke-linecap="round"/></svg>`,
 tree:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><radialGradient id="t" cx=".38" cy=".34" r=".7"><stop offset="0" stop-color="#8be36f"/><stop offset=".6" stop-color="#3fa34d"/><stop offset="1" stop-color="#1f6b33"/></radialGradient></defs><circle cx="56" cy="58" r="38" fill="#0002"/><circle cx="50" cy="50" r="38" fill="url(#t)"/><circle cx="34" cy="38" r="15" fill="#a3ec8a" opacity=".45"/><circle cx="62" cy="62" r="13" fill="#1f6b33" opacity=".35"/><circle cx="66" cy="34" r="9" fill="#a3ec8a" opacity=".3"/></svg>`,
 pine:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><radialGradient id="p" cx=".42" cy=".4" r=".62"><stop offset="0" stop-color="#5fd17a"/><stop offset=".55" stop-color="#1f8a44"/><stop offset="1" stop-color="#0f4d27"/></radialGradient></defs><circle cx="55" cy="57" r="36" fill="#0002"/><circle cx="50" cy="50" r="36" fill="url(#p)"/><circle cx="50" cy="50" r="25" fill="none" stroke="#0f4d27" stroke-width="3" opacity=".35" stroke-dasharray="6 5"/><circle cx="50" cy="50" r="13" fill="none" stroke="#0f4d27" stroke-width="3" opacity=".3" stroke-dasharray="5 4"/><circle cx="50" cy="50" r="4" fill="#6b3f1d"/></svg>`,
 bush:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><g fill="#0002" transform="translate(4 5)"><circle cx="35" cy="55" r="22"/><circle cx="62" cy="50" r="24"/><circle cx="50" cy="35" r="20"/></g><g fill="#4caf50"><circle cx="35" cy="55" r="22"/><circle cx="62" cy="50" r="24"/><circle cx="50" cy="35" r="20"/></g><circle cx="44" cy="30" r="8" fill="#a5e88d" opacity=".6"/><circle cx="30" cy="50" r="5" fill="#ff7aa8"/><circle cx="64" cy="42" r="5" fill="#ffd23f"/></svg>`};
const TOPIMG={};
const topUrl=k=>"data:image/svg+xml,"+encodeURIComponent(TOPSVG[k]);
function topImg(k){if(TOPIMG[k])return TOPIMG[k];const im=new Image();im.src=topUrl(k);return TOPIMG[k]=im}
let ZKF=null;function zkFlyImg(){if(ZKF)return ZKF;let m=mascot("").replace('<svg class="zk "','<svg xmlns="http://www.w3.org/2000/svg"').replace(/<ellipse cx="60" cy="130"[^>]*>/,"").replace(/<path class="zk-w[lr]"[^>]*>/g,"").replace(/<g class="zk-lid">.*?<\/g>/s,"").replace(/<g class="zk-(joy|th)"[\s\S]*?<\/g>\n?/g,"").replace(/<path class="zk-sw"[^>]*>/,"");ZKF=new Image();ZKF.src="data:image/svg+xml,"+encodeURIComponent(m);return ZKF}
const catE=c=>LEX.filter(w=>w[2]===c).map(w=>w[1]);
function aRR(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}

function arcade(ctx,o){
 const wrap=h(`<div class="arc"><canvas></canvas></div>`);ctx.stage.appendChild(wrap);ctx.stage.classList.add("arcstage");
 const cv=wrap.firstChild,g=cv.getContext("2d"),DPR=Math.min(typeof isLite==="function"&&isLite()?1.25:2,window.devicePixelRatio||1);
 const seen=ctx.k.seen||(ctx.k.seen={});const G={first:!seen[o.sid],W:0,H:0,g,t:0,el:0,dur:o.dur,score:0,good:0,bad:0,miss:0,lives:o.lives||0,maxL:o.lives||0,combo:0,best:0,parts:[],texts:[],shk:0,state:"wait",d:ctx.d,flash:0};
 const fit=()=>{const r=wrap.getBoundingClientRect();if(r.width<10)return;G.W=r.width;G.H=r.height;cv.width=Math.round(r.width*DPR);cv.height=Math.round(r.height*DPR);o.resize&&o.resize(G)};
 G.spr=(e,x,y,s,rot=0,a=1,sx=1,sy=1)=>{const c=emoSpr(e,s*DPR);const w=c.width/DPR;g.save();g.globalAlpha=a;g.translate(x,y);if(rot)g.rotate(rot);if(sx!==1||sy!==1)g.scale(sx,sy);g.drawImage(c,-w/2,-w/2,w,w);g.restore()};
 G.top=(k,x,y,w,hh,rot=0)=>{const im=topImg(k);if(!im.complete||!im.naturalWidth)return;g.save();g.translate(x,y);if(rot)g.rotate(rot);g.drawImage(im,-w/2,-hh/2,w,hh);g.restore()};
 G.boom=(x,y,col,n=16,sp=1)=>{for(let i=0;i<n;i++){const a=Math.random()*6.283,v=(90+Math.random()*240)*sp;G.parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-80,l:.5+Math.random()*.5,t:0,c:col||pick(PALETTE),r:3+Math.random()*5,st:Math.random()<.35})}};
 G.txt=(s,x,y,c="#fff",sz=34)=>G.texts.push({s,x,y,c,sz,t:0});
 G.hit=(x,y,pts=1)=>{G.good++;G.score+=pts;G.combo++;G.best=Math.max(G.best,G.combo);tone(520+Math.min(G.combo,14)*55,.1,0,"triangle",.14);SFX.pop();G.boom(x,y,null,18);G.txt("+"+pts,x,y-24,"#fff",38);
  if(G.combo===5||G.combo===10||G.combo===20){G.txt("🔥 x"+G.combo,G.W/2,G.H*.38,"#ffd23f",58);tone(784,.12,0,"square",.1);tone(1046,.2,.12,"square",.1);speak(["a_combo"])}};
 G.err=(x,y)=>{G.bad++;G.combo=0;SFX.bad();G.shk=.35;G.flash=.25;G.txt("✖",x,y,"#ff4d6d",50);if(G.maxL){G.lives--;react&&react("oops")}};
 G.lose=()=>{G.miss++;G.combo=0};
 G.finish=()=>{if(G.state==="run")end()};
 let raf=0,last=0;const ro=new ResizeObserver(fit);ro.observe(wrap);
 const pos=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
 cv.onpointerdown=e=>{e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}G.down=true;const[x,y]=pos(e);G.px=x;G.py=y;if(G.state==="wait"&&G.first){begin();return}if(G.state==="run"&&o.down)o.down(G,x,y);if(o.move)o.move(G,x,y)};
 cv.onpointermove=e=>{const[x,y]=pos(e);G.px=x;G.py=y;if(G.state!=="end"&&o.move&&(G.down||e.pointerType==="mouse"))o.move(G,x,y)};
 cv.onpointerup=cv.onpointercancel=()=>{G.down=false};
 const cleanup=()=>{cancelAnimationFrame(raf);ro.disconnect()};
 const begin=()=>{if(G.state!=="wait"||!ctx.alive())return;if(o.start)o.start(G);G.state="count";G.cd=3};
 const end=()=>{seen[o.sid]=1;save();G.state="end";G.endT=0;SFX.win();G.boom(G.W/2,G.H/2,null,60,1.4);speak(["a_time"]);
  const sc=clamp(o.score(G),0,1);setTimeout(()=>{cleanup();if(ctx.alive())ctx.done(sc,{hit:G.good,err:G.bad,miss:G.miss,best:G.best},null)},2300)};
 const hud=()=>{const W=G.W;
  if(G.state==="run"||G.state==="end"){const p=o.prog?o.prog(G):Math.min(1,G.el/G.dur);const bw=Math.min(W*.42,360),bx=W/2-bw/2;g.fillStyle="rgba(255,255,255,.55)";aRR(g,bx,12,bw,16,8);g.fill();g.fillStyle=p>.8?"#ff7a59":"#3ddc84";aRR(g,bx,12,Math.max(16,bw*(1-p)),16,8);g.fill()}
  g.font="800 28px Nunito,system-ui,sans-serif";g.textAlign="right";g.textBaseline="middle";const st="⭐ "+G.score;const tw=g.measureText(st).width;g.fillStyle="rgba(255,255,255,.85)";aRR(g,W-tw-34,8,tw+24,42,21);g.fill();g.fillStyle="#2b2f77";g.fillText(st,W-22,30);
  if(G.maxL){for(let i=0;i<G.maxL;i++)G.spr(i<G.lives?"❤️":"🤍",30+i*38,30,30)}};
 const loop=ts=>{if(!ctx.alive()){cleanup();return}raf=requestAnimationFrame(loop);if(!G.W){fit();if(!G.W)return;o.init(G)}
  const dt=Math.min(.05,(ts-(last||ts))/1000);last=ts;G.t+=dt;
  if(G.state==="run"){G.el+=dt;o.update(G,dt);if((!o.prog&&G.el>=G.dur)||(G.maxL&&G.lives<=0))end()}
  else if(G.state==="count"){G.cd-=dt;const c=Math.ceil(G.cd);if(G.cd<=0){G.state="run";tone(880,.3,0,"square",.12)}else if(c!==G.cdl){G.cdl=c;tone(520,.15,0,"square",.1)}}
  else if(G.state==="end")G.endT+=dt;
  if(G.state==="wait"&&G.first&&o.demo)G.dh=o.demo(G,G.t);
  for(const p of G.parts){p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=520*dt;p.vx*=.98}G.parts=G.parts.filter(p=>p.t<p.l);
  for(const t of G.texts)t.t+=dt;G.texts=G.texts.filter(t=>t.t<1);
  g.setTransform(DPR,0,0,DPR,0,0);g.clearRect(0,0,G.W,G.H);g.save();
  if(G.shk>0){G.shk-=dt;const m=G.shk*22;g.translate((Math.random()-.5)*m,(Math.random()-.5)*m)}
  o.draw(G,dt);
  for(const p of G.parts){g.globalAlpha=1-p.t/p.l;g.fillStyle=p.c;if(p.st){G.spr("✨",p.x,p.y,p.r*4,0,1-p.t/p.l)}else{g.beginPath();g.arc(p.x,p.y,p.r,0,6.283);g.fill()}}g.globalAlpha=1;
  for(const t of G.texts){const a=1-t.t;g.globalAlpha=Math.min(1,a*1.6);g.font=`900 ${t.sz*(1+.25*Math.sin(Math.min(1,t.t*4)*3.14))}px Nunito,system-ui,sans-serif`;g.textAlign="center";g.textBaseline="middle";g.lineWidth=6;g.strokeStyle="rgba(0,0,0,.35)";g.strokeText(t.s,t.x,t.y-t.t*50);g.fillStyle=t.c;g.fillText(t.s,t.x,t.y-t.t*50)}g.globalAlpha=1;
  g.restore();
  if(G.flash>0){G.flash-=dt;g.fillStyle=`rgba(255,60,90,${G.flash})`;g.fillRect(0,0,G.W,G.H)}
  hud();
  if(G.state==="wait"&&G.first&&G.dh){const[hx,hy,pr]=G.dh;if(pr){g.fillStyle="rgba(255,255,255,.55)";g.beginPath();g.arc(hx,hy,26+8*Math.sin(G.t*12),0,6.283);g.fill()}G.spr("👆",hx+6,hy+34,pr?58:66)}
  else if(G.state==="wait"||G.state==="count"){g.fillStyle="rgba(20,20,60,.28)";g.fillRect(0,0,G.W,G.H);if(G.state==="count"){const c=Math.ceil(G.cd),f=G.cd-Math.floor(G.cd);g.font=`900 ${110+80*f}px Nunito,system-ui,sans-serif`;g.textAlign="center";g.textBaseline="middle";g.lineWidth=10;g.strokeStyle="#2b2f77";g.strokeText(c,G.W/2,G.H/2);g.fillStyle="#ffd23f";g.fillText(c,G.W/2,G.H/2)}
   else G.spr("👆",G.W/2,G.H/2+Math.sin(G.t*5)*10,90)}
  if(G.state==="end"){const a=Math.min(1,G.endT*3);g.fillStyle=`rgba(255,255,255,${.55*a})`;g.fillRect(0,0,G.W,G.H);g.font=`900 ${70*a+10}px Nunito,system-ui,sans-serif`;g.textAlign="center";g.textBaseline="middle";g.lineWidth=10;g.strokeStyle="#2b2f77";g.strokeText("⭐ "+G.score,G.W/2,G.H/2);g.fillStyle="#ffd23f";g.fillText("⭐ "+G.score,G.W/2,G.H/2)}};
 ctx.prompt(G.first?["a_watch",...o.keys,"a_tap"]:o.keys,o.vis||"",G.first);if(G.first)speak(["a_watch",...o.keys,"a_tap"]);raf=requestAnimationFrame(loop);
 const go=()=>{if(!G.first)begin()};
 SPEAKING.then(()=>wait(250)).then(go);setTimeout(go,9000);setTimeout(()=>{if(G.first)begin()},26000);
 return G}

/* --- fon yordamchilari --- */
function aSky(G,a,b){const g=G.g,gr=g.createLinearGradient(0,0,0,G.H);gr.addColorStop(0,a);gr.addColorStop(1,b);g.fillStyle=gr;g.fillRect(-30,-30,G.W+60,G.H+60)}
function aHills(G,col,y,off=0,amp=.06){const g=G.g;g.fillStyle=col;g.beginPath();g.moveTo(-30,G.H+30);for(let x=-30;x<=G.W+30;x+=20)g.lineTo(x,G.H*y+Math.sin((x+off)/120)*G.H*amp+Math.sin((x+off)/53)*G.H*amp*.3);g.lineTo(G.W+30,G.H+30);g.fill()}
function aCloud(g,x,y,s,col="rgba(255,255,255,.9)"){g.fillStyle=col;g.beginPath();g.arc(x,y,s*.5,0,6.283);g.arc(x+s*.45,y+s*.1,s*.38,0,6.283);g.arc(x-s*.45,y+s*.12,s*.34,0,6.283);g.arc(x+s*.1,y-s*.25,s*.36,0,6.283);g.fill()}
function aClouds(G,off,n=4,y0=.1,y1=.45,s=.12){for(let i=0;i<n;i++){const span=G.W+300;const x=((i*span/n-off)%span+span)%span-150;aCloud(G.g,x,G.H*(y0+(y1-y0)*((i*37)%10)/10),G.W*s*(.7+((i*13)%5)/10))}}

/* --- 1. Savatcha / Quvnoq yuzlar --- */
function catchGame(ctx,smile){const d=ctx.d;
 const GOOD=smile?["😀","😄","😊","😁","🥰","😆"]:["🍎","🍌","🍇","🍐","🍉","🍓","🍒","🍊"],BAD=smile?["😠","😢","😨","😡","😭"]:["🪨","💣"];
 arcade(ctx,{sid:smile?"smile":"catcher",
  demo(G,t){const bs=clamp(Math.min(G.W*.15,G.H*.24),56,130);const x=G.W/2+Math.sin(t*1.5)*G.W*.3;G.bx=G.tx=x;if(!G.items.length||G.items[0].y>G.H)G.items=[{e:GOOD[0],x:G.W/2,y:-30,v:0,r:0,rot:0}];const it=G.items[0];it.y+=(G.H*.35)/60;it.x=x;return[x,G.H-bs*.55,true]},start(G){G.items=[]},
  keys:[smile?"i_smile":"i_catcher"],vis:smile?"😀":"🧺",dur:[24,26,28,30,30,32,32,34,34,36][d-1],lives:3,
  init(G){G.bx=G.tx=G.W/2;G.items=[];G.sp=.3;G.ng=0;G.sq=0},
  update(G,dt){const bs=clamp(Math.min(G.W*.15,G.H*.24),56,130);G.bx+=(G.tx-G.bx)*Math.min(1,dt*14);G.sq=Math.max(0,G.sq-dt);G.sp-=dt;
   if(G.sp<=0){G.sp=[1.25,1.15,1.05,.95,.88,.8,.74,.68,.62,.56][d-1]*(.8+Math.random()*.4);const bad=Math.random()<(smile?.4:.16+d*.025),star=!bad&&!smile&&Math.random()<.1;
    G.items.push({e:star?"⭐":pick(bad?BAD:GOOD),bad,star,x:bs*.6+Math.random()*(G.W-bs*1.2),y:-40,v:G.H*(.2+.035*d)*(.85+Math.random()*.3),r:(Math.random()-.5)*2.4,rot:0});if(!bad)G.ng++}
   const by=G.H-bs*.55;for(const it of G.items){it.y+=it.v*dt;it.rot+=it.r*dt;
    if(!it.gone&&it.y>by-bs*.5&&it.y<by+bs*.15&&Math.abs(it.x-G.bx)<bs*.6){it.gone=true;G.sq=.25;if(it.bad)G.err(it.x,it.y-20);else G.hit(it.x,it.y-20,it.star?3:1)}
    else if(!it.gone&&it.y>G.H+50){it.gone=true;if(!it.bad)G.lose()}}G.items=G.items.filter(i=>!i.gone)},
  draw(G){aSky(G,smile?"#ffd6e8":"#8fd3ff",smile?"#fff3c4":"#e3f8ff");aClouds(G,G.t*12,4,.08,.4,.1);aHills(G,smile?"#ffb3d1":"#8fdc8f",.86,0,.03);aHills(G,smile?"#ff8fbf":"#5cc46b",.93,200,.02);
   const bs=clamp(Math.min(G.W*.15,G.H*.24),56,130);for(const it of G.items)G.spr(it.e,it.x,it.y,bs*.52,it.rot);const s=1+G.sq*1.2;G.spr("🧺",G.bx,G.H-bs*.55,bs,0,1,s,2-s)},
  move(G,x){G.tx=clamp(x,30,G.W-30)},
  score:G=>G.good/(Math.max(1,G.ng)*.8)-G.bad*.12})}

Object.assign(TASKS,{
catcher(ctx){catchGame(ctx,false)},
smile(ctx){catchGame(ctx,true)},

/* --- 2. Zukko uchadi --- */
flyer(ctx){const d=ctx.d;
 arcade(ctx,{sid:"flyer",demo(G,t){const y=G.H/2+Math.sin(t*1.3)*G.H*.3;G.oy=G.ty=y;return[G.W*.2,y,true]},keys:["i_flyer"],vis:"⭐",dur:[26,28,30,30,32,32,34,34,36,36][d-1],lives:3,
  init(G){G.oy=G.ty=G.H/2;G.obj=[];G.sp=.5;G.ng=0;G.inv=0;G.off=0},
  update(G,dt){const os=clamp(G.H*.14,56,110),sp=G.W*(.2+.03*d);G.oy+=(G.ty-G.oy)*Math.min(1,dt*7);G.off+=sp*dt;G.inv=Math.max(0,G.inv-dt);G.sp-=dt;
   if(G.sp<=0){G.sp=[1.1,1,.95,.9,.85,.8,.75,.7,.66,.62][d-1];const bad=Math.random()<.2+d*.035;G.obj.push({e:bad?"⛈️":pick(["⭐","⭐","⭐","🌟","🍎"]),bad,x:G.W+60,y:G.H*(.14+Math.random()*.74),ph:Math.random()*6,a:bad&&d>=6?G.H*.07:G.H*.02});if(!bad)G.ng++}
   if(Math.random()<dt*20)G.parts.push({x:G.W*.2-os*.3,y:G.oy+os*.1,vx:-120,vy:20,l:.5,t:0,c:"#fff8b0",r:3+Math.random()*3});
   const ox=G.W*.2;for(const o of G.obj){o.x-=sp*dt*(o.bad?1.15:1);o.ph+=dt*2.5;o.cy=o.y+Math.sin(o.ph)*o.a;const r=os*(o.bad?.52:.5);
    if(!o.gone&&Math.hypot(o.x-ox,o.cy-G.oy)<r){if(o.bad){if(G.inv<=0){G.err(ox,G.oy-30);G.inv=1.3}}else{o.gone=true;G.hit(o.x,o.cy,o.e==="🌟"?3:1)}}
    if(o.x<-70){if(!o.gone&&!o.bad)G.lose();o.gone=true}}G.obj=G.obj.filter(o=>!o.gone)},
  draw(G){const os=clamp(G.H*.14,56,110);aSky(G,"#6ec6ff","#ffe6f7");aClouds(G,G.off*.25,5,.08,.6,.13);aHills(G,"#a3e4a6",.88,G.off*.5,.04);aHills(G,"#5cc46b",.95,G.off,.025);
   for(const o of G.obj)G.spr(o.e,o.x,o.cy,os*(o.bad?1.05:.72),o.bad?0:Math.sin(o.ph)*.3);
   const fl=G.inv>0&&Math.floor(G.t*12)%2,im=zkFlyImg(),rot=clamp((G.ty-G.oy)/G.H*1.6,-.5,.5)+.12;
   if(im.complete&&im.naturalWidth){const g=G.g,sc=os*1.15/136,fa=Math.sin(G.t*16)*.75;g.save();g.globalAlpha=fl?.35:1;g.translate(G.W*.2,G.oy);g.rotate(rot);g.scale(sc,sc);g.translate(-60,-68);
    for(const sd of[-1,1]){const px=sd<0?24:96;g.save();g.translate(px,70);g.rotate(sd*(-.5-fa));g.fillStyle="#1f7a99";g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(sd*34,-6,sd*44,26);g.quadraticCurveTo(sd*22,22,sd*4,40);g.closePath();g.fill();g.fillStyle="#2f97bb";g.beginPath();g.moveTo(0,4);g.quadraticCurveTo(sd*22,4,sd*30,22);g.quadraticCurveTo(sd*14,20,sd*4,30);g.closePath();g.fill();g.restore()}
    g.drawImage(im,0,0,120,136);g.restore()}else G.spr("🦉",G.W*.2,G.oy,os,rot,fl?.35:1)},
  move(G,x,y){G.ty=clamp(y,40,G.H-40)},
  score:G=>G.good/(Math.max(1,G.ng)*.75)-G.bad*.1})},

/* --- 3. Maymunchalar (Go/No-Go, tormozlanish) --- */
whack(ctx){const d=ctx.d,n=d<=2?3:d<=5?6:9,rows=n/3;
 const lay=G=>{const cw=G.W/3,top=G.H*.2,rh=(G.H-top)/rows;G.hs=Math.min(cw*.62,rh*.62);G.holes.forEach(H=>{H.x=cw*(H.c+.5);H.y=top+rh*(H.r+.72)})};
 arcade(ctx,{sid:"whack",demo(G,t){const a=G.holes[0],b=G.holes[1]||G.holes[2];Object.assign(a,{up:1,e:"🐵",bad:false,hit:Math.floor(t*1.2)%2===1,bonk:0});if(b&&b!==a)Object.assign(b,{up:1,e:"🐰",bad:true,hit:false});const pr=(t*1.2)%1>.5;return[a.x,a.y-G.hs*.6,pr]},start(G){G.holes.forEach(H=>Object.assign(H,{st:0,up:0,hit:false}))},keys:["i_whack"],vis:"🐵",dur:[24,26,28,28,30,30,32,32,34,34][d-1],
  init(G){G.holes=Array.from({length:n},(_,i)=>({c:i%3,r:Math.floor(i/3),st:0,t:0,up:0}));G.sp=.5;G.nt=0;lay(G)},resize(G){if(G.holes)lay(G)},
  update(G,dt){const upT=[1.75,1.6,1.45,1.3,1.2,1.1,1,.92,.84,.76][d-1];G.sp-=dt;
   if(G.sp<=0){G.sp=upT*(n>=6?.45:.6)*(.7+Math.random()*.5);const fr=G.holes.filter(H=>H.st===0);if(fr.length){const H=pick(fr),bad=Math.random()<.28;Object.assign(H,{st:1,t:0,bad,e:bad?"🐰":"🐵",hit:false,life:upT,bonk:0});if(!bad)G.nt++}}
   for(const H of G.holes){H.bonk=Math.max(0,(H.bonk||0)-dt);if(H.st===1){H.t+=dt;H.up=Math.min(1,H.up+dt*7);if(H.t>H.life)H.st=2}else if(H.st===2){H.up-=dt*(H.hit?3:5);if(H.up<=0){H.up=0;H.st=0;if(!H.hit&&!H.bad)G.lose()}}}},
  down(G,x,y){for(const H of G.holes)if(H.st===1&&!H.hit&&Math.abs(x-H.x)<G.hs*.7&&y<H.y+G.hs*.35&&y>H.y-G.hs*1.4){H.hit=true;H.st=2;H.bonk=.5;if(H.bad)G.err(H.x,H.y-G.hs*.8);else G.hit(H.x,H.y-G.hs*.8);return}},
  draw(G){aSky(G,"#b8f0a0","#5fbf4d");const g=G.g,hs=G.hs;for(let i=0;i<14;i++)G.spr(["🌼","🌷","🍀"][i%3],((i*137)%100)/100*G.W,G.H*.12+((i*71)%100)/100*G.H*.85,22,0,.55);
   for(const H of G.holes){g.fillStyle="#3d2a1a";g.beginPath();g.ellipse(H.x,H.y,hs*.62,hs*.22,0,0,6.283);g.fill();
    if(H.up>0){g.save();g.beginPath();g.rect(H.x-hs,H.y-hs*2.2,hs*2,hs*2.2);g.clip();const ey=H.y+hs*.35-H.up*hs*.95;const sq=H.bonk>0&&!H.bad?1-H.bonk*.4:1;G.spr(H.e,H.x,ey,hs*.95,H.bad&&H.hit?Math.sin(G.t*30)*.2:0,1,1/sq*.9+.1,sq);g.restore();
     if(H.hit)G.spr(H.bad?"❌":"💫",H.x,H.y-hs*1.15,hs*.45,G.t*3)}
    g.fillStyle="#8a5a33";g.beginPath();g.ellipse(H.x,H.y+hs*.06,hs*.66,hs*.2,0,0,3.1416);g.fill();g.fillStyle="#6b4226";g.beginPath();g.ellipse(H.x,H.y+hs*.12,hs*.66,hs*.16,0,0,3.1416);g.fill()}},
  score:G=>G.good/(Math.max(1,G.nt)*.8)-G.bad*.15})},

/* --- 4. Poyga (son va miqdor) --- */
racer(ctx){const d=ctx.d,NG=[5,6,6,7,7,8,8,8,9,9][d-1],mx=d<=2?3:d<=4?5:10,mode=d<=4?"dots":d<=7?"num":"sum";
 const rw=G=>Math.min(G.W*.86,G.H*1.15),lx=(G,i)=>G.W/2+(i-1)*rw(G)/3;
 const dots=(G,n,x,y,s,col="#2b2f77",k=.32)=>{const g=G.g,cols=n<=3?n:n<=4?2:n<=6?3:n<=8?4:5,rows=Math.ceil(n/cols),r=s/Math.max(cols,rows)*k;g.fillStyle=col;for(let i=0;i<n;i++){const cx=x+((i%cols)-(cols-1)/2)*r*2.6,cy=y+(Math.floor(i/cols)-(rows-1)/2)*r*2.6;g.beginPath();g.arc(cx,cy,r,0,6.283);g.fill()}};
 const mk=G=>{const ans=1+rnd(mx);let vs=[ans];while(vs.length<3){const v=1+rnd(mx);if(!vs.includes(v))vs.push(v)}vs=shuffle(vs);
  const disp=vs.map(v=>{if(mode!=="sum")return v;const a=rnd(v+1);return a+"+"+(v-a)});G.gates.push({y:-G.H*.12,vals:vs,disp,ans});G.made++;speak(["n_"+ans])};
 arcade(ctx,{sid:"racer",demo(G,t){const L=[1,0,1,2][Math.floor(t/1.1)%4];G.lane=L;G.cx+=(lx(G,L)-G.cx)*.12;return[lx(G,L),G.H*.8,(t%1.1)<.35]},keys:["i_racer"],vis:`<img class="topcar" src="${topUrl("car")}" alt="">`,dur:999,
  init(G){G.lane=1;G.cx=lx(G,1);G.off=0;G.gates=[];G.made=0;G.next=.6;G.ans=null},
  prog:G=>G.made/NG,
  update(G,dt){const sp=G.H*(.24+.025*d);G.off+=sp*dt;G.cx+=(lx(G,G.lane)-G.cx)*Math.min(1,dt*11);
   if(!G.gates.length){if(G.made>=NG)return G.finish();G.next-=dt;if(G.next<=0){mk(G);G.next=.5}}
   const cy=G.H*.8;for(const gt of G.gates){gt.y+=sp*dt;if(!gt.done&&gt.y>=cy-G.H*.06){gt.done=true;gt.pick=G.lane;gt.ok=gt.vals[G.lane]===gt.ans;if(gt.ok){G.hit(G.cx,cy-50);G.boom(G.cx,cy,"#ffd23f",24)}else G.err(G.cx,cy-50)}if(gt.y>G.H+G.H*.2)gt.gone=true}
   G.gates=G.gates.filter(x=>!x.gone)},
  down(G,x){let b=0,bd=1e9;for(let i=0;i<3;i++){const dd=Math.abs(x-lx(G,i));if(dd<bd){bd=dd;b=i}}if(b!==G.lane){G.lane=b;tone(300,.08,0,"sawtooth",.05)}},
  draw(G){const g=G.g,W=G.W,H=G.H,R=rw(G),x0=W/2-R/2;g.fillStyle="#6cc25a";g.fillRect(-30,-30,W+60,H+60);
   const ts=Math.min(70,x0*.85);for(let i=0;i<12;i++){const y=((i*H/6+G.off)%(H*2))-H*.3,k=["tree","pine","bush"][i%3],sx=(i%4<2?x0*.45:W-x0*.45)+((i*37)%11-5)*ts*.04;G.top(k,sx,y,ts*(k==="bush"?.75:1),ts*(k==="bush"?.75:1),i)}
   g.fillStyle="#555b6e";g.fillRect(x0,-10,R,H+20);g.fillStyle="#fff";g.fillRect(x0+6,-10,6,H+20);g.fillRect(x0+R-12,-10,6,H+20);
   g.fillStyle="#f8f9ff";for(let l=1;l<3;l++){const x=x0+R*l/3-3;for(let y=(G.off%80)-80;y<H;y+=80)g.fillRect(x,y,6,44)}
   const cs=Math.min(R/3*.62,H*.16),sw=R/3*.84,sh=Math.min(H*.17,sw*.75);
   for(const gt of G.gates){g.fillStyle="#ff4d6d";g.fillRect(x0-6,gt.y-sh/2-14,R+12,10);
    for(let i=0;i<3;i++){const x=lx(G,i),res=gt.done?(gt.vals[i]===gt.ans?"#3ddc84":i===gt.pick?"#ff4d6d":"#fff"):"#fff";g.fillStyle=res;aRR(g,x-sw/2,gt.y-sh/2,sw,sh,18);g.fill();g.lineWidth=5;g.strokeStyle="#2b2f77";g.stroke();
     if(mode==="dots")dots(G,gt.vals[i],x,gt.y,sh*.9);else{g.fillStyle="#2b2f77";g.font=`900 ${sh*(mode==="sum"?.45:.62)}px Nunito,system-ui,sans-serif`;g.textAlign="center";g.textBaseline="middle";g.fillText(gt.disp[i],x,gt.y+2)}}}
   G.top("car",G.cx,H*.8,cs*.68,cs*1.17,(lx(G,G.lane)-G.cx)/R*.8);
   const cur=G.gates.find(x=>!x.done);if(cur){const side=x0>150,bw=side?Math.min(230,x0-24):Math.min(230,W*.36),bh=side?Math.min(96,bw*.6):96,bx=side?12:W/2-bw/2,by=side?H*.42:58;g.fillStyle="rgba(255,255,255,.95)";aRR(g,bx,by,bw,bh,22);g.fill();g.lineWidth=5;g.strokeStyle="#ffd23f";g.stroke();
    G.spr("🎯",bx+28,by+bh/2,32);if(mode==="num")dots(G,cur.ans,bx+bw/2+22,by+bh/2,bh*.95,"#e63946",.36);else{g.fillStyle="#e63946";g.font="900 66px Nunito,system-ui,sans-serif";g.textAlign="center";g.textBaseline="middle";g.fillText(cur.ans,bx+bw/2+18,by+bh/2+3)}}},
  score:G=>G.good/NG})},

/* --- 5. Ochko'z maxluqcha (tasniflash) --- */
feed(ctx){const d=ctx.d,fr=d>=4;
 const GOOD=fr?catE("meva"):[...catE("meva"),...catE("ovqat"),...catE("sabzavot")],BAD=fr?[...catE("sabzavot"),...catE("ovqat"),"⚽","🚗","👟"]:[...catE("buyum").filter(e=>e!=="🎁"),...catE("transport"),...catE("kiyim")];
 arcade(ctx,{sid:"feed",demo(G,t){const c=(t%2.2)/2.2;if(!G.it.length)G.it=[{e:GOOD[0],good:true,x:G.W*.3,y:G.H*.3,vx:0,ph:0,fly:0,cx:G.W*.3,cy:G.H*.3}];const o=G.it[0];if(c<.5){o.fly=0;o.cx=G.W*.3;o.cy=G.H*.3;G.mo=.25;return[o.cx,o.cy,c>.35]}const q=(c-.5)/.5,R0=Math.min(G.W*.2,G.H*.3),mx=G.W/2,my=G.H-R0*.74;o.fly=q;o.cx=G.W*.3+(mx-G.W*.3)*q;o.cy=G.H*.3+(my-G.H*.3)*q-Math.sin(q*3.14)*G.H*.15;G.mo=1;return[G.W*.3,G.H*.3,false]},start(G){G.it=[]},keys:[fr?"i_feed_meva":"i_feed_food"],vis:fr?"🍎":"🍽️",dur:[26,28,28,30,30,32,32,34,34,36][d-1],
  init(G){G.it=[];G.sp=.2;G.ng=0;G.mo=0;G.no=0;G.ch=0},
  update(G,dt){const s=clamp(Math.min(G.W*.09,G.H*.13),40,84);G.sp-=dt;G.no=Math.max(0,G.no-dt);G.ch=Math.max(0,G.ch-dt);
   if(G.sp<=0){G.sp=[1.5,1.4,1.3,1.2,1.1,1,.92,.85,.78,.72][d-1];const good=Math.random()<.55,L=Math.random()<.5;G.it.push({e:pick(good?GOOD:BAD),good,x:L?-s:G.W+s,y:G.H*(.12+Math.random()*.4),vx:(L?1:-1)*G.W*(.1+.018*d)*(.85+Math.random()*.3),ph:Math.random()*6,fly:0});if(good)G.ng++}
   const R0=Math.min(G.W*.2,G.H*.3),mx=G.W/2,my=G.H-R0*.62-R0*.12;let near=0;
   for(const o of G.it){if(o.fly){o.fly+=dt/.35;const t=Math.min(1,o.fly);o.cx=o.fx+(mx-o.fx)*t;o.cy=o.fy+(my-o.fy)*t-Math.sin(t*3.14)*G.H*.15;near=1;if(t>=1){o.gone=true;G.ch=.35;G.hit(mx,my-R0*.5)}continue}
    o.x+=o.vx*dt;o.ph+=dt*3;o.cx=o.x;o.cy=o.y+Math.sin(o.ph)*G.H*.03;if(o.x<-s*2||o.x>G.W+s*2){o.gone=true;if(o.good&&!o.tap)G.lose()}}
   G.it=G.it.filter(o=>!o.gone);G.mo+=((near?1:.25)-G.mo)*Math.min(1,dt*10)},
  down(G,x,y){const s=clamp(Math.min(G.W*.09,G.H*.13),40,84);for(const o of G.it)if(!o.fly&&!o.tap&&Math.hypot(x-o.cx,y-o.cy)<s*.75){o.tap=true;if(o.good){o.fly=.001;o.fx=o.cx;o.fy=o.cy;tone(660,.08,0,"triangle",.1)}else{G.err(o.cx,o.cy);G.no=.6;o.vx=-o.vx*2.5}return}},
  draw(G){const g=G.g,W=G.W,H=G.H,s=clamp(Math.min(W*.09,H*.13),40,84);aSky(G,"#ffe9a8","#ffc9de");for(let i=0;i<6;i++)G.spr(["🎈","🎀","✨"][i%3],(i*.17+.06)*W,H*.08+((i*31)%10)/10*H*.2,26,0,.5);
   const R=Math.min(W*.2,H*.3),mx=W/2+Math.sin(G.no*30)*G.no*30,my=H-R*.62,bob=Math.sin(G.t*3)*4;
   g.fillStyle="#8b5cf6";g.beginPath();g.arc(mx,my+bob,R,0,6.283);g.fill();g.fillStyle="#a78bfa";g.beginPath();g.ellipse(mx,my+bob+R*.25,R*.6,R*.5,0,0,6.283);g.fill();
   g.fillStyle="#7c3aed";[-1,1].forEach(k=>{g.beginPath();g.moveTo(mx+k*R*.45,my-R*.82+bob);g.lineTo(mx+k*R*.62,my-R*1.18+bob);g.lineTo(mx+k*R*.25,my-R*.92+bob);g.fill()});
   const tgt=G.it.find(o=>!o.fly)||{cx:mx,cy:0};[-1,1].forEach(k=>{const ex=mx+k*R*.33,ey=my-R*.5+bob;g.fillStyle="#fff";g.beginPath();g.arc(ex,ey,R*.2,0,6.283);g.fill();const a=Math.atan2(tgt.cy-ey,tgt.cx-ex);g.fillStyle="#1e1b4b";g.beginPath();g.arc(ex+Math.cos(a)*R*.08,ey+Math.sin(a)*R*.08,R*.1,0,6.283);g.fill()});
   const mo=G.no>0?.1:G.ch>0?.2+Math.abs(Math.sin(G.ch*25))*.5:G.mo;g.fillStyle="#3b0764";g.beginPath();g.ellipse(mx,my-R*.12+bob,R*.34,R*.05+R*.26*mo,0,0,6.283);g.fill();
   if(mo>.3){g.fillStyle="#f472b6";g.beginPath();g.ellipse(mx,my-R*.12+bob+R*.18*mo,R*.18,R*.08*mo,0,0,6.283);g.fill()}
   if(G.no>0)G.spr("🙅",mx+R*.9,my-R*.9,40);
   for(const o of G.it)G.spr(o.e,o.cx,o.cy,o.fly?s*(1-Math.min(1,o.fly)*.5):s,o.tap&&!o.good?G.t*10:0,o.tap&&!o.good?.6:1)},
  score:G=>G.good/(Math.max(1,G.ng)*.75)-G.bad*.12})},

/* --- 6. Sharlar (shaklni tez tanish) --- */
balloon(ctx){const d=ctx.d,pool=d<=3?["circle","square","triangle","star"]:d<=6?["circle","square","triangle","star","heart","moon","diamond"]:["circle","oval","square","rect","triangle","star","heart","hex","diamond","cross"];
 const tg=pick(pool);pool.forEach(s=>shapeImg(s));const COLS=["#ff4d6d","#ff9f1c","#3ddc84","#3a86ff","#9b5de5","#f15bb5","#00bbf9"];
 arcade(ctx,{sid:"balloon",demo(G,t){if(!G.b.length){G.b=[{s:tg,t:true,x:G.W*.35,y:G.H*.55,v:0,c:"#ff4d6d",ph:0,wob:0,cx:G.W*.35},{s:pool.find(x=>x!==tg),t:false,x:G.W*.65,y:G.H*.55,v:0,c:"#3a86ff",ph:0,wob:0,cx:G.W*.65}]}const b=G.b[0];b.cx=b.x;G.b[1].cx=G.b[1].x;return[b.cx,b.y,(t*1.2)%1>.5]},start(G){G.b=[]},keys:["i_balloon"],vis:`<svg viewBox="0 0 100 100" width="44" height="44" fill="#ff4d6d">${SHAPES[tg]}</svg>`,dur:[26,28,28,30,30,32,32,34,34,36][d-1],
  init(G){G.b=[];G.sp=.2;G.ng=0},
  update(G,dt){const r=clamp(Math.min(G.W*(.075-.003*d),G.H*.1),28,62);G.sp-=dt;
   if(G.sp<=0){G.sp=[1.2,1.1,1,.95,.9,.82,.76,.7,.64,.58][d-1];const t=Math.random()<.42;let s=t?tg:pick(pool.filter(x=>x!==tg));G.b.push({s,t,x:r+Math.random()*(G.W-2*r),y:G.H+r*1.5,v:G.H*(.12+.022*d)*(.85+Math.random()*.3),c:pick(COLS),ph:Math.random()*6,wob:0});if(t)G.ng++}
   for(const b of G.b){b.y-=b.v*dt;b.ph+=dt*2;b.wob=Math.max(0,b.wob-dt);b.cx=b.x+Math.sin(b.ph)*14;if(b.y<-r*3){b.gone=true;if(b.t&&!b.pop)G.lose()}}G.b=G.b.filter(b=>!b.gone)},
  down(G,x,y){const r=clamp(Math.min(G.W*(.075-.003*d),G.H*.1),28,62);for(let i=G.b.length-1;i>=0;i--){const b=G.b[i];if(Math.hypot(x-b.cx,(y-b.y)*.85)<r*1.1){if(b.t){b.gone=true;b.pop=true;G.hit(b.cx,b.y);G.boom(b.cx,b.y,b.c,22)}else if(!b.wob){b.wob=.5;G.err(b.cx,b.y)}return}}},
  draw(G){const g=G.g,r=clamp(Math.min(G.W*(.075-.003*d),G.H*.1),28,62);aSky(G,"#7dd3fc","#e0f2fe");aClouds(G,G.t*10,4,.15,.7,.12);aHills(G,"#86efac",.92,0,.02);
   for(const b of G.b){const x=b.cx+(b.wob?Math.sin(b.wob*40)*8:0),y=b.y;g.strokeStyle="rgba(0,0,0,.35)";g.lineWidth=2;g.beginPath();g.moveTo(x,y+r*1.15);g.quadraticCurveTo(x+10,y+r*1.8,x-4,y+r*2.5);g.stroke();
    const gr=g.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r*1.2);gr.addColorStop(0,"#fff");gr.addColorStop(.25,b.c);gr.addColorStop(1,b.c);g.fillStyle=gr;g.beginPath();g.ellipse(x,y,r,r*1.15,0,0,6.283);g.fill();
    g.fillStyle=b.c;g.beginPath();g.moveTo(x,y+r*1.1);g.lineTo(x-7,y+r*1.28);g.lineTo(x+7,y+r*1.28);g.fill();const im=shapeImg(b.s);if(im.complete)g.drawImage(im,x-r*.55,y-r*.55,r*1.1,r*1.1)}
   const fx=24,fy=64;g.fillStyle="#7c4a1e";g.fillRect(fx,fy,6,96);g.fillStyle="#fff";g.beginPath();g.moveTo(fx+6,fy);g.lineTo(fx+96,fy+10);g.lineTo(fx+80,fy+38);g.lineTo(fx+96,fy+66);g.lineTo(fx+6,fy+62);g.fill();g.strokeStyle="#ffd23f";g.lineWidth=4;g.stroke();
   const ti=shapeImg(tg,"#ff4d6d");if(ti.complete)g.drawImage(ti,fx+16,fy+8,48,48)},
  score:G=>G.good/(Math.max(1,G.ng)*.75)-G.bad*.12})}
});
const ACTION=["catcher","smile","flyer","whack","racer","feed","balloon"];
const ARC_IC={catcher:"🧺",smile:"😀",flyer:"🦉",whack:"🐵",racer:"🏎️",feed:"👾",balloon:"🎈"};
