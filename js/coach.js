/* v6: o'rgatuvchi qo'l (coach), fon musiqasi, offline o'rnatish.
   Bolalar o'qiy olmaydi — shuning uchun har bir yangi o'yin avval animatsiyali qo'l bilan ko'rsatiladi. */

/* ---------- 1. Animatsiyali qo'l ---------- */
const COACH={el:null,tok:0,on:false,last:0};
function handEl(){if(!COACH.el){COACH.el=h(`<div class="hand" aria-hidden="true"><i class="rip"></i><span>👆</span></div>`);document.body.appendChild(COACH.el)}return COACH.el}
const ctr=el=>{const r=el.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]};
function handAt(x,y,press,show=true){const e=handEl();e.style.transform=`translate(${x}px,${y}px)`;e.classList.toggle("show",show);e.classList.toggle("press",!!press)}
function stopCoach(){COACH.tok++;COACH.on=false;if(COACH.el){COACH.el.classList.remove("show","press");COACH.el.classList.add("off")}document.querySelectorAll(".coachring").forEach(x=>x.classList.remove("coachring"))}
async function coachRun(steps,loops=3){stopCoach();const my=++COACH.tok;COACH.on=true;COACH.last=Date.now();const e=handEl();e.classList.remove("off");
 const alive=()=>my===COACH.tok;
 for(let n=0;n<loops&&alive();n++){for(const st of steps){if(!alive())return;await st(alive)}await wait(500)}
 if(alive())stopCoach()}
/* qadamlar */
const cTap=el=>async alive=>{if(!el||!el.isConnected)return;const[x,y]=ctr(el);el.classList.add("coachring");handAt(x+18,y+40,false);await wait(420);if(!alive())return;handAt(x,y+10,false);await wait(380);if(!alive())return;handAt(x,y+10,true);SFX.tap&&tone(900,.05,0,"sine",.05);await wait(260);if(!alive())return;handAt(x,y+10,false);await wait(450);el.classList.remove("coachring")};
const cTapXY=(fx,fy)=>async alive=>{const[x,y]=[fx(),fy()];handAt(x+18,y+40,false);await wait(400);if(!alive())return;handAt(x,y+10,false);await wait(350);handAt(x,y+10,true);await wait(260);handAt(x,y+10,false);await wait(400)};
const cDrag=(a,b)=>async alive=>{if(!a||!b||!a.isConnected)return;const[x1,y1]=ctr(a),[x2,y2]=ctr(b);b.classList.add("coachring");handAt(x1,y1+12,false);await wait(400);if(!alive())return;handAt(x1,y1+12,true);await wait(300);
 const n=26;for(let i=1;i<=n&&alive();i++){const t=i/n,e=t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;handAt(x1+(x2-x1)*e,y1+(y2-y1)*e+12,true);await wait(28)}if(!alive())return;await wait(200);handAt(x2,y2+12,false);await wait(500);b.classList.remove("coachring")};
const cPath=pts=>async alive=>{if(!pts.length)return;handAt(pts[0][0],pts[0][1]+12,false);await wait(400);handAt(pts[0][0],pts[0][1]+12,true);await wait(250);for(const[x,y]of pts){if(!alive())return;handAt(x,y+12,true);await wait(32)}await wait(200);handAt(pts[pts.length-1][0],pts[pts.length-1][1]+12,false);await wait(500)};
const coachTap=(el,loops=3)=>coachRun([cTap(el)],loops);
const coachSeq=(els,loops=2)=>coachRun(els.map(cTap),loops);
const coachDrag=(a,b,loops=3)=>coachRun([cDrag(a,b)],loops);
const coachPath=(pts,loops=2)=>coachRun([cPath(pts)],loops);
/* bola ekranga tegsa — qo'l yashiriladi */
let LASTTOUCH=Date.now();
document.addEventListener("pointerdown",e=>{LASTTOUCH=Date.now();const zt=document.querySelector("#gm .zk.think");if(zt)zt.classList.remove("think");if(COACH.on&&Date.now()-COACH.last>350)stopCoach()},{capture:true});
/* idle-yordam: bola uzoq vaqt hech narsa qilmasa — ovoz takrorlanadi va qo'l ko'rsatadi */
const HINT={fn:null,ctx:null,lastShow:0};
setInterval(()=>{const c=HINT.ctx;if(!c||!HINT.fn||!c.alive()||document.querySelector(".ov")||document.body.classList.contains("talking")||COACH.on)return;
 const idle=Date.now()-Math.max(LASTTOUCH,HINT.lastShow),lim=c.demo?4500:(DB.set.hints===false?1e9:9000);
 if(!c.demo&&idle>5000&&idle<=lim&&typeof react==="function"){const z=document.querySelector("#gm .zk");if(z&&!z.classList.contains("think"))react("think")}
 if(idle>lim){HINT.lastShow=Date.now();typeof react==="function"&&react("help");(c.demo?Promise.resolve():speak(LASTKEYS)).then(()=>{if(c.alive()&&HINT.fn)HINT.fn()})}},700);

/* ---------- 2. Fon musiqasi (generatsiya — mualliflik huquqisiz, mayin, takrorlanuvchi) ---------- */
const MUS={on:false,g:null,timer:0,step:0,next:0};
const musicOn=()=>DB.set.music!==false;
function musicStart(){if(MUS.on||!musicOn()||!DB.set.snd)return;let c;try{c=actx()}catch(e){return}if(c.state!=="running")return;
 MUS.on=true;MUS.g=c.createGain();MUS.g.gain.value=0;MUS.g.connect(sbus());MUS.g.gain.linearRampToValueAtTime(.055,c.currentTime+3);
 const lp=c.createBiquadFilter();lp.type="lowpass";lp.frequency.value=2200;lp.connect(MUS.g);MUS.lp=lp;MUS.next=c.currentTime+.2;MUS.step=0;
 MUS.timer=setInterval(musicTick,120)}
function musicStop(){if(!MUS.on)return;MUS.on=false;clearInterval(MUS.timer);try{const c=actx(),g=MUS.g;g.gain.cancelScheduledValues(c.currentTime);g.gain.setValueAtTime(g.gain.value,c.currentTime);g.gain.linearRampToValueAtTime(0,c.currentTime+.6);setTimeout(()=>g.disconnect(),800)}catch(e){}}
/* C-major pentatonika: I–vi–IV–V aylanishi, 72 BPM, sakkizliklar */
const MCH=[[60,64,67],[57,60,64],[53,57,60],[55,59,62]],MEL=[0,1,2,3,4,3,2,1,2,3,5,4,3,2,1,0],PENT=[0,2,4,7,9,12];
const mtof=m=>440*Math.pow(2,(m-69)/12);
function mnote(f,t,d,v,type="sine"){const c=actx(),o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.04);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g);g.connect(MUS.lp);o.start(t);o.stop(t+d+.05)}
function musicTick(){if(!MUS.on)return;const c=actx();if(c.state!=="running")return;const spb=60/72/2;
 const duck=document.body.classList.contains("talking")||SCR==="play"&&document.querySelector(".arc")?.3:1;MUS.g.gain.setTargetAtTime(.055*duck,c.currentTime,.25);
 while(MUS.next<c.currentTime+.4){const t=MUS.next,s=MUS.step,bar=Math.floor(s/8)%4,ch=MCH[bar];
  if(s%8===0)ch.forEach((m,i)=>mnote(mtof(m-12),t+i*.02,spb*7.5,.16,"triangle"));
  if(s%2===0&&Math.random()<.8){const m=PENT[MEL[(s/2)%16]];mnote(mtof(72+m),t,spb*1.8,.1,"sine")}
  if(s%4===2&&Math.random()<.4)mnote(mtof(ch[2]+24),t,spb*1.2,.05,"sine");
  MUS.next+=spb;MUS.step=(s+1)%64}}
function musicToggle(){DB.set.music=!musicOn();save();if(musicOn())musicStart();else musicStop();document.querySelectorAll(".musB").forEach(b=>b.innerHTML=musIcon())}
const musIcon=()=>musicOn()?"🎵":"🔇";
const musBtn=()=>`<button class="ibtn musB" aria-label="music">${musIcon()}</button>`;
document.addEventListener("click",e=>{const b=e.target.closest(".musB");if(b){e.stopPropagation();musicToggle()}},true);
document.addEventListener("pointerdown",()=>{if(!MUS.on&&musicOn())setTimeout(musicStart,60)},{passive:true});
document.addEventListener("visibilitychange",()=>{if(document.hidden)musicStop();else if(musicOn())setTimeout(musicStart,300)});

/* ---------- 3. Offline o'rnatish (PWA) ---------- */
let INSTALL_EVT=null;
addEventListener("beforeinstallprompt",e=>{e.preventDefault();INSTALL_EVT=e;document.querySelectorAll(".instB").forEach(b=>b.hidden=false)});
const isStandalone=()=>matchMedia("(display-mode: standalone)").matches||navigator.standalone===true;
const isIOS=()=>/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
async function doInstall(){if(INSTALL_EVT){INSTALL_EVT.prompt();try{await INSTALL_EVT.userChoice}catch(e){}INSTALL_EVT=null;return true}return false}
async function offlineReady(){try{if(!("caches" in window))return false;const c=await caches.keys();for(const k of c){const ca=await caches.open(k);if(await ca.match("./audio/"+((typeof klang==="function"&&kid())?klang():"uz")+".json"))return true}}catch(e){}return false}

/* ---------- 4. Ekran yordamchisi: bola jim tursa, qo'l kerakli tugmani ko'rsatadi ---------- */
function screenHint(getEl,delay=6000){const scr=SCR;let lastShow=Date.now();
 const iv=setInterval(()=>{if(SCR!==scr){clearInterval(iv);return}if(COACH.on||document.body.classList.contains("talking"))return;
  if(Date.now()-Math.max(LASTTOUCH,lastShow)>delay){const el=getEl();if(el&&el.isConnected&&el.getBoundingClientRect().width){lastShow=Date.now();coachTap(el,1)}}},800);
 if(typeof onLeave==="function")onLeave(()=>clearInterval(iv));return iv}
function ovHint(ov,sel,delay=5000){let lastShow=Date.now();const iv=setInterval(()=>{if(!ov.isConnected){clearInterval(iv);return}if(COACH.on||document.body.classList.contains("talking"))return;
 if(Date.now()-Math.max(LASTTOUCH,lastShow)>delay){const el=ov.querySelector(sel);if(el&&!el.disabled){lastShow=Date.now();coachTap(el,1)}}},800)}
if(document.body)document.body.classList.toggle("kidtxt",!!DB.set.kidTxt);
