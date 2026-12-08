/* Bilimdon Bolajon — yadro: yordamchilar, saqlash, adaptiv dvigatel, ovoz, effektlar, grafika */
const $=id=>document.getElementById(id);
const rnd=n=>Math.floor(Math.random()*n);
const rint=(a,b)=>a+rnd(b-a+1);
/* «Yangi» tanlash: o'yin ichida yaqinda chiqqan rasmlar/so'zlar takrorlanmasin (bola uchun xilma-xillik) */
let CURSK=null,CURK=null,CURREC=false;const fkey=v=>v&&typeof v==="object"?JSON.stringify(v).slice(0,80):String(v);
const pick0=a=>a[rnd(a.length)];
const pick=a=>{if(!CURSK||!CURK||!a||a.length<3)return pick0(a);const R=(CURK.rec||(CURK.rec={}))[CURSK]||(CURK.rec[CURSK]=[]);const W=Math.min(8,Math.floor(a.length/2));const recent=R.slice(-W);
 const fresh=a.filter(x=>!recent.includes(fkey(x)));const v=pick0(fresh.length?fresh:a);if(!CURREC){CURREC=true;R.push(fkey(v))}if(R.length>24)R.splice(0,R.length-24);return v};
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const sample=(a,k)=>{if(!CURSK||!CURK||!a)return shuffle(a).slice(0,k);const R=((CURK.rec||{})[CURSK]||[]).slice(-8);const f=shuffle(a.filter(x=>!R.includes(fkey(x)))),o=shuffle(a.filter(x=>R.includes(fkey(x))));return f.concat(o).slice(0,k)};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const h=(html)=>{const t=document.createElement("template");t.innerHTML=html.trim();return t.content.firstElementChild};
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const today=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
const dayStr=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const uid=()=>Math.random().toString(36).slice(2,9)+Date.now().toString(36).slice(-4);

/* ---------- saqlash ---------- */
const KEY="bilimdon_bolajon_v3";
let DB=null;
try{DB=JSON.parse(localStorage.getItem(KEY))}catch(e){}
if(!DB||DB.v!==3)DB={v:3,set:{snd:true,voice:true,adapt:true,limAuto:true,lim:20,brk:10,hints:true,ui:0},kids:[],cur:null};
UIL=DB.set.ui||0;if(DB.set.music===undefined)DB.set.music=true;
function save(){try{localStorage.setItem(KEY,JSON.stringify(DB));return true}catch(e){console.warn("saqlab bo'lmadi",e);
 /* joy tugasa — eng eski rasmlarni olib tashlab qayta urinamiz */
 for(let n=0;n<30;n++){const k=DB.kids.filter(x=>x.draws&&x.draws.length).sort((a,b)=>b.draws.length-a.draws.length)[0];if(!k)break;k.draws.shift();try{localStorage.setItem(KEY,JSON.stringify(DB));return true}catch(_){}}return false}}
function newKid(f){return Object.assign({id:uid(),name:"",birth:"",sex:"",group:"",lang:["uz","ru","en","kaa"][UIL]||"uz",home:"",hand:"",notes:"",av:0,created:today(),placed:false,
 stars:0,stickers:[],badges:{},sk:{},lands:{},days:{},obs:{},obsDate:"",regress:"",draws:[],moves:0,daily:{},streak:0,lastDay:"",perfect:0},f)}
const kid=()=>DB.kids.find(k=>k.id===DB.cur)||null;

/* ---------- yosh ---------- */
function ageMo(k,at=new Date()){if(!k||!k.birth)return 54;const b=new Date(k.birth+"T00:00:00");let m=(at.getFullYear()-b.getFullYear())*12+(at.getMonth()-b.getMonth());if(at.getDate()<b.getDate())m--;return m}
function ageTxt(m){const y=Math.floor(m/12),r=m%12;return y+" yosh"+(r?" "+r+" oy":"")}
function band(m){return m<48?3:m<60?4:m<72?5:6}
const bandName=b=>AGEB[b].nm[UIL];const AB=k=>AGEB[band(ageMo(k))];
function dailyLimit(k){return DB.set.limAuto?AB(k).lim:DB.set.lim}

/* ---------- adaptiv dvigatel (Elo / Math Garden uslubida) ----------
   θ — bolaning ko'nikma bo'yicha qobiliyati (logit shkala), b — vazifa qiyinligi.
   Yoshga kutilgan daraja: θ0 = (oy − 54)/12. Vazifa P(to'g'ri)≈0.73 bo'ladigan qilib tanlanadi. */
const th0=m=>(m-54)/12;
const bOf=d=>(d-5)/1.6;
const sig=x=>1/(1+Math.exp(-x));
function skillTh(k,s){return k.sk[s]?k.sk[s].th:th0(ageMo(k))}
function pickD(k,s){if(!DB.set.adapt){const L=(k.lands._manual||{})[s];if(L)return L}
 const th=skillTh(k,s),b=th-1.0,A=AB(k);return clamp(Math.round(5+1.6*b+(Math.random()*1.2-0.6)),A.dMin,A.dMax)}
function record(k,s,d,score,rt,meta,boost=1){
 const st=k.sk[s]||(k.sk[s]={th:th0(ageMo(k)),n:0,ok:0,rt:0,h:[],m:{}});
 const P=sig(st.th-bOf(d)),K=Math.max(0.22,0.9/(1+st.n/6))*boost;
 st.th=clamp(st.th+K*(score-P),-4,4);st.n++;if(score>=0.8)st.ok++;st.rt+=Math.min(rt,60000);
 const t=today();const diff=+(st.th-th0(ageMo(k))).toFixed(3);
 if(st.h.length&&st.h[st.h.length-1][0]===t)st.h[st.h.length-1][1]=diff;else st.h.push([t,diff]);if(st.h.length>90)st.h.shift();
 if(meta)for(const[key,v]of Object.entries(meta)){const a=st.m[key]||(st.m[key]=[]);a.push(v);if(a.length>30)a.shift()}
 const day=dayRec(k);day.t++;if(score>=0.8)day.ok++;const dm=day.dom[SK[s].dom]||(day.dom[SK[s].dom]=[0,0]);dm[0]++;if(score>=0.8)dm[1]++;
 save();
}
function dayRec(k){const t=today();return k.days[t]||(k.days[t]={ms:0,t:0,ok:0,dom:{},brk:0})}
function domStat(k,dom){
 let w=0,sum=0,n=0,ok=0;const m=ageMo(k),e=th0(m);
 for(const s of SKILLS.filter(x=>x.dom===dom)){const st=k.sk[s.id];if(!st||!st.n)continue;const ww=Math.min(st.n,15);w+=ww;sum+=ww*(st.th-e);n+=st.n;ok+=st.ok}
 const diff=w?sum/w:0;
 let cls;if(n<6)cls="na";else if(diff>=0.5)cls="hi";else if(diff>=-0.5)cls="ok";else if(diff>=-1)cls="lo";else cls="vlo";const lv=t("lv_"+cls);
 return{diff,n,ok,acc:n?ok/n:0,idx:clamp(Math.round(50+25*diff),0,100),eqMo:clamp(Math.round(m+diff*12),30,96),lv,cls}
}
function skillStat(k,s){const st=k.sk[s];if(!st||!st.n)return null;const e=th0(ageMo(k));return{n:st.n,acc:st.ok/st.n,diff:st.th-e,idx:clamp(Math.round(50+25*(st.th-e)),0,100),rt:st.rt/st.n,m:st.m,h:st.h}}
function domTrend(k,dom){ // sanalar bo'yicha o'rtacha farq
 const map={};for(const s of SKILLS.filter(x=>x.dom===dom)){const st=k.sk[s.id];if(!st)continue;for(const[d,v]of st.h){(map[d]=map[d]||[]).push(v)}}
 return Object.keys(map).sort().map(d=>[d,map[d].reduce((a,b)=>a+b,0)/map[d].length])
}
function skillsFor(k,dom){const m=ageMo(k);let l=SKILLS.filter(s=>s.dom===dom&&!s.act&&!s.ext&&s.min<=m+2);if(!l.length)l=SKILLS.filter(s=>s.dom===dom&&!s.act&&!s.ext).slice(0,2);return l}
/* bola yoshiga mos o'yini bor sohalar (masalan, «Maktab ostonasi» kichkintoylarga ko'rinmaydi) */
function domOK(k,dom){const m=ageMo(k);return SKILLS.some(s=>s.dom===dom&&!s.act&&!s.ext&&s.min<=m+2)}
const kidDoms=k=>DOMAINS.filter(d=>!d.free&&domOK(k,d.id));
function actFor(k,dom){const m=ageMo(k);return SKILLS.filter(s=>s.act&&(!dom||s.dom===dom)&&s.min<=m+2)}

/* ---------- ovoz ---------- */
let AC=null;
/* v13: yumshoq, bolalarbop tovush dvigateli — umumiy shina (kompressor + iliq reverb),
   marimba/qo'ng'iroqcha/pufak/qarsak ovozlari sintez qilinadi (fayl va mualliflik huquqisiz) */
let SBUS=null,NBUF=null;
function sbus(){AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==="suspended")AC.resume().catch(()=>{});if(SBUS)return SBUS;
 const c=AC,inp=c.createGain(),lp=c.createBiquadFilter(),comp=c.createDynamicsCompressor(),dry=c.createGain(),wet=c.createGain(),cv=c.createConvolver();
 lp.type="lowpass";lp.frequency.value=7500;comp.threshold.value=-16;comp.knee.value=12;comp.ratio.value=4;comp.attack.value=.004;comp.release.value=.2;
 const n=Math.floor(c.sampleRate*1.1),ir=c.createBuffer(2,n,c.sampleRate);for(let ch=0;ch<2;ch++){const d=ir.getChannelData(ch);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,3.4)*(i<c.sampleRate*.012?i/(c.sampleRate*.012):1)}
 cv.buffer=ir;dry.gain.value=.9;wet.gain.value=.2;inp.connect(lp);lp.connect(dry);lp.connect(cv);cv.connect(wet);dry.connect(comp);wet.connect(comp);comp.connect(c.destination);return SBUS=inp}
function noiseBuf(){if(NBUF)return NBUF;const c=AC,n=c.sampleRate;NBUF=c.createBuffer(1,n,n);const d=NBUF.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;return NBUF}
const sOK=()=>DB.set.snd&&!(typeof document!=="undefined"&&document.hidden);
function tone(f,d,t=0,type="sine",v=.18){
 if(!sOK())return;
 try{const out=sbus(),c=AC,o=c.createOscillator(),g=c.createGain(),s=c.currentTime+t;let last=o;o.type=type;o.frequency.setValueAtTime(f,s);
  if(type==="square"||type==="sawtooth"){const lp=c.createBiquadFilter();lp.type="lowpass";lp.frequency.value=Math.min(2400,f*4);o.connect(lp);last=lp;v*=.6}
  g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(v,s+.012);g.gain.exponentialRampToValueAtTime(.001,s+d);
  last.connect(g);g.connect(out);o.start(s);o.stop(s+d+.05)}catch(e){}
}
function slide(f1,f2,d,t=0,type="sine",v=.15){if(!sOK())return;try{const out=sbus(),c=AC,o=c.createOscillator(),g=c.createGain(),s=c.currentTime+t;o.type=type;o.frequency.setValueAtTime(f1,s);o.frequency.exponentialRampToValueAtTime(f2,s+d);g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(v,s+.01);g.gain.exponentialRampToValueAtTime(.001,s+d);o.connect(g);g.connect(out);o.start(s);o.stop(s+d+.05)}catch(e){}}
/* marimba: asosiy ton + tez so'nuvchi 4x obertondan iborat yog'och zarb */
function mar(f,t=0,v=.2,d=.55){if(!sOK())return;try{const out=sbus(),c=AC,s=c.currentTime+t;[[1,v,d],[3.98,v*.35,d*.16],[9.8,v*.08,d*.06]].forEach(([m,a,dd])=>{const o=c.createOscillator(),g=c.createGain();o.frequency.value=f*m;g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(a,s+.004);g.gain.exponentialRampToValueAtTime(.0008,s+dd);o.connect(g);g.connect(out);o.start(s);o.stop(s+dd+.05)})}catch(e){}}
/* qo'ng'iroqcha (glokenshpil): noharmonik obertonlar */
function bell(f,t=0,v=.12,d=1.1){if(!sOK())return;try{const out=sbus(),c=AC,s=c.currentTime+t;[[1,v,d],[2.76,v*.4,d*.5],[5.4,v*.18,d*.25],[8.93,v*.08,d*.15]].forEach(([m,a,dd])=>{const o=c.createOscillator(),g=c.createGain();o.frequency.value=f*m;g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(a,s+.003);g.gain.exponentialRampToValueAtTime(.0008,s+dd);o.connect(g);g.connect(out);o.start(s);o.stop(s+dd+.05)})}catch(e){}}
function nz(t,d,v,type,f1,f2=f1,q=1){if(!sOK())return;try{const out=sbus(),c=AC,s=c.currentTime+t,src=c.createBufferSource(),bq=c.createBiquadFilter(),g=c.createGain();src.buffer=noiseBuf();src.loop=true;bq.type=type;bq.Q.value=q;bq.frequency.setValueAtTime(f1,s);bq.frequency.exponentialRampToValueAtTime(f2,s+d);
 g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(v,s+Math.min(.01,d/4));g.gain.exponentialRampToValueAtTime(.001,s+d);src.connect(bq);bq.connect(g);g.connect(out);src.start(s,Math.random()*.5);src.stop(s+d+.05)}catch(e){}}
function claps(dur=1.3,dens=34,v=.22){for(let i=0;i<dur*dens;i++){const t=Math.random()*dur,fade=1-t/dur*.7;nz(t,.035,v*fade*(.6+Math.random()*.4),"bandpass",1100+Math.random()*1300,900,1.4)}}
const NOTE=m=>440*Math.pow(2,(m-69)/12);
const SFX={
 ok(){mar(NOTE(72),0,.2);mar(NOTE(76),.08,.2);mar(NOTE(79),.16,.22);bell(NOTE(91),.26,.07);bell(NOTE(96),.34,.05)},
 bad(){slide(392,300,.16,0,"sine",.1);slide(330,247,.22,.15,"sine",.09);mar(NOTE(55),0,.07,.25)},
 tap(){mar(NOTE(84),0,.17,.18)},
 pop(){slide(380,1300,.07,0,"sine",.32);nz(0,.03,.1,"highpass",3000)},
 star(){bell(NOTE(88),0,.1);bell(NOTE(93),.09,.09);bell(NOTE(100),.18,.05,.7)},
 whoosh(){nz(0,.32,.45,"bandpass",350,2600,.9)},
 chest(){[67,72,76,79,84,88].forEach((m,i)=>mar(NOTE(m),i*.08,.18));bell(NOTE(96),.5,.09,1.4);bell(NOTE(100),.6,.07,1.4);nz(.45,.6,.05,"highpass",5000,9000)},
 win(){[72,76,79,84].forEach((m,i)=>mar(NOTE(m),i*.11,.2));[60,64,67].forEach(m=>mar(NOTE(m),.44,.13,1.2));bell(NOTE(96),.46,.1,1.6);bell(NOTE(91),.56,.06,1.6);claps(1.6,30,.5)},
 step(i){const P=[0,2,4,7,9,12,14,16,19,21];mar(NOTE(67+P[((i%10)+10)%10]),0,.2,.7)},
 buzz(){slide(170,95,.22,0,"sine",.22);nz(0,.06,.08,"lowpass",400)},
 clap(){claps(1.1,32,.5)}
};
/* ---------- diktor ovozi: oldindan yozilgan audio + zaxira TTS ---------- */
const AUD={buf:new Map(),tok:0,src:null,gain:null};
function actx(){AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state!=="running"&&AC.state!=="closed")AC.resume().catch(()=>{});if(!AUD.gain){AUD.gain=AC.createGain();AUD.gain.gain.value=1;AUD.gain.connect(AC.destination)}return AC}
/* Mobil (iOS/Android) uchun ovozni ochish: har bir teginishda AudioContext'ni uyg'otamiz,
   iOS'da "ovozsiz" rejim tugmasi WebAudio'ni o'chirmasligi uchun audio sessiyani "playback" qilamiz */
const SIL="data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYwLjE2LjEwMAAAAAAAAAAAAAAA//OEwAAAAAAAAAAAAEluZm8AAAAPAAAADQAAAzAAS0tLS0tLS1paWlpaWlpaaWlpaWlpaWl4eHh4eHh4h4eHh4eHh4eWlpaWlpaWlqWlpaWlpaW0tLS0tLS0tMPDw8PDw8PD0tLS0tLS0uHh4eHh4eHh8PDw8PDw8PD/////////AAAAAExhdmM2MC4zMQAAAAAAAAAAAAAAACQDkAAAAAAAAAMwsRXWvAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//MkxAAAAANIAAAAAExBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBV//MkxCMAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBV//MkxEYAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBV//MkxGkAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBV//MkxIwAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBV//MkxK8AAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBV//MkxNIAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//MkxNwAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//MkxNwAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//MkxNwAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//MkxNwAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//MkxNwAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//MkxNwAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV";
const AEL=new Audio();AEL.preload="auto";AEL.setAttribute("playsinline","");AEL.setAttribute("webkit-playsinline","");
let UNLOCKED=false;
const IOS=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
/* iOS: WebAudio "ovozsiz" tugmasida jim qoladi, <audio> esa yo'q — diktor ovozi iOS'da <audio> orqali */
function unlockAudio(){try{if(navigator.audioSession&&navigator.audioSession.type!=="playback")navigator.audioSession.type="playback"}catch(e){}
 try{const c=actx();if(c.state!=="running")c.resume().catch(()=>{});const b=c.createBuffer(1,1,22050),s=c.createBufferSource();s.buffer=b;s.connect(c.destination);s.start(0)}catch(e){}
 silentLoop(true);
 if(!UNLOCKED){UNLOCKED=true;try{if(!AEL.src||AEL.paused){AEL.src=SIL;const p=AEL.play();if(p&&p.catch)p.catch(()=>{UNLOCKED=false})}}catch(e){UNLOCKED=false}}}
/* Eski iOS (16 va undan oldingi, navigator.audioSession yo'q): "ovozsiz" tugmasi yoqilganda WebAudio jim qoladi.
   Yechim: juda kichik jim <audio> halqasi o'ynab turadi — bu iOS audio sessiyasini "playback"ga o'tkazadi
   va tovush effektlari ham eshitiladi (keng qo'llanadigan "unmute" usuli). Sahifa yashirilganda to'xtaydi. */
const IOSLEG=IOS&&!navigator.audioSession;let SLOOP=null;
function silWav(){const sr=8000,n=sr/2,b=new ArrayBuffer(44+n),v=new DataView(b),w=(o,t)=>{for(let i=0;i<t.length;i++)v.setUint8(o+i,t.charCodeAt(i))};
 w(0,"RIFF");v.setUint32(4,36+n,true);w(8,"WAVE");w(12,"fmt ");v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,sr,true);v.setUint32(28,sr,true);v.setUint16(32,1,true);v.setUint16(34,8,true);w(36,"data");v.setUint32(40,n,true);for(let i=0;i<n;i++)v.setUint8(44+i,128);
 return URL.createObjectURL(new Blob([b],{type:"audio/wav"}))}
function silentLoop(on){if(!IOSLEG)return;try{if(on&&!(DB.set&&DB.set.snd))on=false;
 if(!SLOOP){if(!on)return;SLOOP=new Audio();SLOOP.loop=true;SLOOP.preload="auto";SLOOP.setAttribute("playsinline","");SLOOP.setAttribute("x-webkit-airplay","deny");SLOOP.disableRemotePlayback=true;SLOOP.src=silWav()}
 if(on){if(SLOOP.paused){const p=SLOOP.play();if(p&&p.catch)p.catch(()=>{})}}else if(!SLOOP.paused)SLOOP.pause()}catch(e){}}
document.addEventListener("visibilitychange",()=>silentLoop(!document.hidden));
AEL.addEventListener("ended",()=>silentLoop(!document.hidden));
["pointerdown","touchstart","touchend","click","keydown"].forEach(ev=>document.addEventListener(ev,unlockAudio,{capture:true,passive:true}));
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&AC&&AC.state!=="running")AC.resume().catch(()=>{})});
/* WebAudio ishlamasa — oddiy <audio> orqali ijro */
function playEl(b64){return new Promise(res=>{try{AEL.onended=AEL.onerror=()=>res();AEL.src="data:audio/mpeg;base64,"+b64;const p=AEL.play();if(p&&p.catch)p.catch(()=>res());setTimeout(res,15000)}catch(e){res()}})}
const klang=()=>(kid()&&kid().lang)||["uz","ru","en","kaa"][UIL];
const LIX=l=>({uz:0,ru:1,en:2,kaa:3}[l]);
function vtext(key,lang=klang(),display=true){const L=LIX(lang);let m;
 if(V[key])return V[key][lang];
 if(m=key.match(/^st_(\d+)$/))return SIT[+m[1]].t[lang];
 if(m=key.match(/^so_(\d+)_(\d+)$/))return SOC[+m[1]].o[+m[2]][2][lang];
 if(m=key.match(/^so_(\d+)$/))return SOC[+m[1]].t[lang];
 if(m=key.match(/^mv_(\d+)$/))return MOVES[+m[1]][1][lang];
 if(m=key.match(/^w_(.+)$/))return LX[m[1]]?LX[m[1]].w[L]:"";
 if(m=key.match(/^ab_(.+)$/)){const a=ALPH[lang].find(x=>x[0]===m[1]);return display?m[1]:(a?a[2]:m[1])}
 if(m=key.match(/^n_(\d+)$/))return display?m[1]:NUMW[lang][+m[1]];
 return ""}
const PACK={};
/* Ovoz paketi: avval fetch (sayt/PWA/APK), bo'lmasa <script> orqali audio/<til>.js (index.html'ni kompyuterda ikki marta bosib ochganda — file:// da fetch ishlamaydi) */
window.VOICEPACK=window.VOICEPACK||{};
function packScript(lang){return new Promise(res=>{if(window.VOICEPACK[lang]){res(window.VOICEPACK[lang]);return}const s=document.createElement("script");s.src="audio/"+lang+".js";s.onload=()=>res(window.VOICEPACK[lang]||{});s.onerror=()=>res({});document.head.appendChild(s)})}
function pack(lang){if(!PACK[lang])PACK[lang]=(location.protocol==="file:"?Promise.reject(0):fetch("audio/"+lang+".json").then(r=>{if(!r.ok)throw 0;return r.json()})).catch(()=>packScript(lang));return PACK[lang]}
function loadClip(lang,key){const id=lang+"/"+key;if(AUD.buf.has(id))return AUD.buf.get(id);
 const p=pack(lang).then(pk=>{const b=pk[key];if(!b)throw 0;const bin=atob(b),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);return new Promise((res,rej)=>actx().decodeAudioData(u.buffer,res,rej))}).catch(()=>null);AUD.buf.set(id,p);return p}
function preload(keys,lang=klang()){keys.forEach(k=>loadClip(lang,k))}
const TTSL={uz:"uz",ru:"ru",en:"en",kaa:"kk"};
function ttsSay(text,lang){return new Promise(res=>{try{const vs=speechSynthesis.getVoices();const v=vs.find(x=>x.lang.toLowerCase().startsWith(TTSL[lang]))||(lang==="kaa"&&vs.find(x=>/^uz/i.test(x.lang)));if(!v){res();return}const u=new SpeechSynthesisUtterance(text);u.voice=v;u.lang=v.lang;u.rate=.9;u.onend=u.onerror=()=>res();speechSynthesis.speak(u);setTimeout(res,8000)}catch(e){res()}})}
function kaa2kk(s){const m={a:"а",á:"ә",b:"б",d:"д",e:"е",f:"ф",g:"г",ǵ:"ғ",h:"һ",x:"х",ı:"ы",i:"и",j:"ж",k:"к",q:"қ",l:"л",m:"м",n:"н",ń:"ң",o:"о",ó:"ө",p:"п",r:"р",s:"с",t:"т",u:"у",ú:"ү",v:"в",w:"у",y:"й",z:"з",c:"ц"};
 s=s.replace(/[ʻʼ’‘`]/g,"'").replace(/Sh/g,"Ш").replace(/sh/g,"ш").replace(/Ch/g,"Ч").replace(/ch/g,"ч");return [...s].map(c=>{const r=m[c.toLowerCase()];return r?(c===c.toLowerCase()?r:r.toUpperCase()):c}).join("")}
/* Bulutli ovoz (Azure Speech) — kalit kiritilsa, oldindan yozilgan audio o'rniga ishlatiladi */
const AZV={uz:"uz-UZ-MadinaNeural",ru:"ru-RU-SvetlanaNeural",en:"en-US-AnaNeural",kaa:"kk-KZ-AigulNeural"};const AZL={uz:"uz-UZ",ru:"ru-RU",en:"en-US",kaa:"kk-KZ"};
function cloudClip(lang,key){const c=DB.set.az;if(!c||!c.key)return Promise.resolve(null);const id="az/"+lang+"/"+key;if(AUD.buf.has(id))return AUD.buf.get(id);
 let tx=vtext(key,lang,false);if(lang==="kaa"&&typeof kaa2kk==="function")tx=kaa2kk(tx);
 const ssml=`<speak version="1.0" xml:lang="${AZL[lang]}"><voice name="${AZV[lang]}"><prosody rate="-5%">${esc(tx)}</prosody></voice></speak>`;
 const p=fetch(`https://${c.region}.tts.speech.microsoft.com/cognitiveservices/v1`,{method:"POST",headers:{"Ocp-Apim-Subscription-Key":c.key,"Content-Type":"application/ssml+xml","X-Microsoft-OutputFormat":"audio-24khz-48kbitrate-mono-mp3"},body:ssml})
  .then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>new Promise((res,rej)=>actx().decodeAudioData(b,res,rej))).catch(()=>null);AUD.buf.set(id,p);return p}
async function clip(lang,k){return (await cloudClip(lang,k))||(await loadClip(lang,k))}
/* speak: yangi ko'rsatma oldingisini to'xtatadi; {queue:true} — oldingisi tugashini kutadi (maqtov va h.k.) */
let SPEAKING=Promise.resolve();
async function speak(keys,lang=klang(),opt={}){if(typeof lang==="object"){opt=lang;lang=klang()}
 if(opt.queue){const prev=SPEAKING;await prev}else hush();
 if(!DB.set.voice||!DB.set.snd||!keys||!keys.length)return;const my=AUD.tok;
 const run=(async()=>{const bufs=keys.map(k=>clip(lang,k));
  for(let i=0;i<keys.length;i++){if(my!==AUD.tok)return;const b=await bufs[i];if(my!==AUD.tok)return;
   const raw=(b&&!IOS)?null:((await pack(lang))[keys[i]]||null);
   if(IOS&&raw){document.body.classList.add("talking");await playEl(raw);document.body.classList.remove("talking");if(i<keys.length-1)await wait(60);continue}
   if(b&&actx().state!=="running"){try{await Promise.race([AC.resume(),wait(300)])}catch(e){}}
   if(b&&AC.state==="running"){document.body.classList.add("talking");await new Promise(res=>{try{const s=actx().createBufferSource();s.buffer=b;s.connect(AUD.gain);s.onended=res;AUD.src=s;s.start(0);setTimeout(res,b.duration*1000+400)}catch(e){res()}});document.body.classList.remove("talking")}
   else if(b||raw){const r=raw||(await pack(lang))[keys[i]];if(r){document.body.classList.add("talking");await playEl(r);document.body.classList.remove("talking")}}
   else await ttsSay(vtext(keys[i],lang,false),lang);
   if(i<keys.length-1)await wait(60)}})();
 SPEAKING=run;return run}
function hush(){AUD.tok++;document.body.classList.remove("talking");try{if(AUD.src)AUD.src.stop()}catch(e){}AUD.src=null;try{if(AEL.src&&AEL.src!==SIL){AEL.pause()}}catch(e){}try{speechSynthesis.cancel()}catch(e){}}
const say=k=>speak(Array.isArray(k)?k:[k]);

/* ---------- effektlar ---------- */
const REDUCE=matchMedia("(prefers-reduced-motion: reduce)").matches;
let FX,FC,PARTS=[],FXON=false;
function fxInit(){FX=$("fx");FC=FX.getContext("2d")}
function confetti(x,y,n=120,sp=1,shapes){if(document.body&&document.body.classList.contains("lite"))n=Math.ceil(n/3);
 if(REDUCE||!FX)return;FX.width=innerWidth;FX.height=innerHeight;
 for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,s=(3+Math.random()*9)*sp;PARTS.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-5*sp,c:pick(PALETTE),r:5+Math.random()*7,l:70+rnd(70),rot:Math.random()*6,st:shapes&&Math.random()<.5})}
 if(!FXON){FXON=true;requestAnimationFrame(fxTick)}
}
function fxTick(){FC.clearRect(0,0,FX.width,FX.height);PARTS=PARTS.filter(p=>p.l-->0);
 for(const p of PARTS){p.vy+=.3;p.vx*=.985;p.x+=p.vx;p.y+=p.vy;p.rot+=.15;FC.save();FC.globalAlpha=Math.min(1,p.l/30);FC.translate(p.x,p.y);FC.rotate(p.rot);FC.fillStyle=p.c;
  if(p.st){FC.beginPath();for(let i=0;i<10;i++){const r=i%2?p.r*.45:p.r,a=i*Math.PI/5;FC.lineTo(Math.cos(a)*r,Math.sin(a)*r)}FC.fill()}else FC.fillRect(-p.r/2,-p.r/4,p.r,p.r/2);FC.restore()}
 if(PARTS.length)requestAnimationFrame(fxTick);else{FXON=false;FC.clearRect(0,0,FX.width,FX.height)}}
function burst(el,n=26){if(!el)return;const r=el.getBoundingClientRect();confetti(r.left+r.width/2,r.top+r.height/2,n,.55,true)}
function flyStar(fromEl,toEl){ // yulduz hisoblagichga uchadi
 if(!fromEl||!toEl||REDUCE)return;const a=fromEl.getBoundingClientRect(),b=toEl.getBoundingClientRect();
 const s=h(`<div class="flystar">⭐</div>`);document.body.appendChild(s);s.style.left=a.left+a.width/2-20+"px";s.style.top=a.top+a.height/2-20+"px";
 requestAnimationFrame(()=>{s.style.transform=`translate(${b.left-a.left-a.width/2+b.width/2}px,${b.top-a.top-a.height/2+b.height/2}px) scale(.6)`;s.style.opacity=".3"});
 setTimeout(()=>{s.remove();toEl.classList.remove("bump");void toEl.offsetWidth;toEl.classList.add("bump")},750)}
function toast(t,ms=2200){const d=h(`<div class="toast"></div>`);d.textContent=t;document.body.appendChild(d);setTimeout(()=>d.remove(),ms)}

/* ---------- grafika ---------- */
function mascot(cls=""){return `<svg class="zk ${cls}" viewBox="0 0 120 136" aria-hidden="true">
<ellipse cx="60" cy="130" rx="32" ry="5" fill="#00000026"/>
<g class="zk-b">
<path class="zk-wl" d="M22 66 Q2 96 24 118 Q34 92 28 68Z" fill="#1f7a99"/>
<path class="zk-wr" d="M98 66 Q118 96 96 118 Q86 92 92 68Z" fill="#1f7a99"/>
<path d="M30 34 L20 10 L46 26Z" fill="#1f7a99"/><path d="M90 34 L100 10 L74 26Z" fill="#1f7a99"/>
<ellipse cx="60" cy="76" rx="42" ry="50" fill="url(#zkg)"/>
<ellipse cx="60" cy="94" rx="27" ry="28" fill="#d7f6ff"/>
<path d="M48 88q4 5 8 0M56 98q4 5 8 0M64 88q4 5 8 0M48 106q4 5 8 0M64 106q4 5 8 0" stroke="#9fd7ea" stroke-width="2.4" fill="none" stroke-linecap="round"/>
<circle cx="42" cy="56" r="17" fill="#fff" stroke="#1f7a99" stroke-width="3"/><circle cx="78" cy="56" r="17" fill="#fff" stroke="#1f7a99" stroke-width="3"/>
<g class="zk-eye"><circle cx="44" cy="57" r="8" fill="#1d2246"/><circle cx="80" cy="57" r="8" fill="#1d2246"/><circle cx="47" cy="53" r="3" fill="#fff"/><circle cx="83" cy="53" r="3" fill="#fff"/></g>
<g class="zk-joy" opacity="0"><circle cx="42" cy="56" r="15.5" fill="#fff"/><circle cx="78" cy="56" r="15.5" fill="#fff"/><path d="M32 60 Q42 46 52 60M68 60 Q78 46 88 60" stroke="#1d2246" stroke-width="5" fill="none" stroke-linecap="round"/></g>
<path class="zk-sw" opacity="0" d="M20 34 q-7 12 0 17 q7 -5 0 -17Z" fill="#7cc8ff" stroke="#3b9ae1" stroke-width="1.2"/>
<g class="zk-th" opacity="0"><circle cx="16" cy="28" r="4" fill="#fff" stroke="#c7d2fe" stroke-width="1.5"/><circle cx="6" cy="14" r="6" fill="#fff" stroke="#c7d2fe" stroke-width="1.5"/><circle cx="-10" cy="-10" r="17" fill="#fff" stroke="#c7d2fe" stroke-width="2"/><text x="-10" y="-3" text-anchor="middle" font-size="22" font-weight="900" fill="#7b5cff" font-family="Nunito,system-ui,sans-serif">?</text></g>
<g class="zk-lid"><rect x="24" y="38" width="36" height="36" rx="18" fill="#2f97bb"/><rect x="60" y="38" width="36" height="36" rx="18" fill="#2f97bb"/></g>
<circle cx="30" cy="74" r="6" fill="#ff9fb8" opacity=".7"/><circle cx="90" cy="74" r="6" fill="#ff9fb8" opacity=".7"/>
<path class="zk-beak" d="M53 68 L67 68 L60 80Z" fill="#ffb703" stroke="#e08e00" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M44 124 l-6 6M44 124 l0 7M44 124 l6 6M76 124 l-6 6M76 124 l0 7M76 124 l6 6" stroke="#ff9f1c" stroke-width="4" stroke-linecap="round"/>
<path d="M30 24 L60 12 L90 24 L60 36Z" fill="#1d2246"/><rect x="50" y="26" width="20" height="10" fill="#1d2246"/><path d="M84 24 v14" stroke="#ffd23f" stroke-width="3"/><circle cx="84" cy="40" r="4" fill="#ffd23f"/>
</g><defs><linearGradient id="zkg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4cc3e6"/><stop offset="1" stop-color="#2a93bb"/></linearGradient></defs></svg>`}
const FACECH={bola:{s:"#f5c6a0",hc:"#3b2a20",t:"hair"},qiz:{s:"#e9b48c",hc:"#7a3f1f",t:"pig"},ayiq:{s:"#c08552",t:"bear"},mushuk:{s:"#cfd0dc",t:"cat"},quyon:{s:"#f3e9f0",t:"bunny"}};
function face(ch,emo){const c=FACECH[ch];let x="";
 if(c.t==="bear")x+=`<circle cx="22" cy="24" r="13" fill="${c.s}"/><circle cx="78" cy="24" r="13" fill="${c.s}"/><circle cx="22" cy="24" r="6" fill="#8a5a33"/><circle cx="78" cy="24" r="6" fill="#8a5a33"/>`;
 if(c.t==="cat")x+=`<path d="M14 40 L20 6 L42 22Z" fill="${c.s}"/><path d="M86 40 L80 6 L58 22Z" fill="${c.s}"/><path d="M20 30 L23 14 L34 22Z" fill="#ffb3c6"/><path d="M80 30 L77 14 L66 22Z" fill="#ffb3c6"/>`;
 if(c.t==="bunny")x+=`<ellipse cx="36" cy="12" rx="8" ry="20" fill="${c.s}"/><ellipse cx="64" cy="12" rx="8" ry="20" fill="${c.s}"/><ellipse cx="36" cy="12" rx="4" ry="13" fill="#ffb3c6"/><ellipse cx="64" cy="12" rx="4" ry="13" fill="#ffb3c6"/>`;
 if(c.t==="pig")x+=`<circle cx="12" cy="52" r="11" fill="${c.hc}"/><circle cx="88" cy="52" r="11" fill="${c.hc}"/>`;
 x+=`<circle cx="50" cy="54" r="40" fill="${c.s}"/>`;
 if(c.t==="hair"||c.t==="pig")x+=`<path d="M12 50 Q12 12 50 12 Q88 12 88 50 Q78 30 50 30 Q24 30 12 50Z" fill="${c.hc}"/>`;
 x+=`<defs><radialGradient id="fcSh" cx=".36" cy=".28" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".2"/></radialGradient></defs><circle cx="50" cy="54" r="40" fill="url(#fcSh)"/>`;
 if(emo==="jahl")x+=`<circle cx="50" cy="54" r="40" fill="#ff3b30" opacity=".16"/>`;
 x+=`<circle cx="28" cy="64" r="6" fill="#ff8fa3" opacity=".45"/><circle cx="72" cy="64" r="6" fill="#ff8fa3" opacity=".45"/>`;
 const E={
  xursand:`<path d="M30 50 Q37 42 44 50M56 50 Q63 42 70 50" stroke="#1d2246" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M32 64 Q50 86 68 64Z" fill="#7a1f2b"/><path d="M40 72 Q50 78 60 72" fill="#ff7a8a"/>`,
  xafa:`<path d="M28 40 L42 36M72 40 L58 36" stroke="#1d2246" stroke-width="3.5" stroke-linecap="round"/><circle cx="37" cy="50" r="4.5" fill="#1d2246"/><circle cx="63" cy="50" r="4.5" fill="#1d2246"/><circle cx="38.6" cy="48.4" r="1.5" fill="#fff"/><circle cx="64.6" cy="48.4" r="1.5" fill="#fff"/><path d="M36 76 Q50 64 64 76" stroke="#1d2246" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M34 57 q-4 8 0 11 q4-3 0-11Z" fill="#4fb3ff"/>`,
  jahl:`<path d="M27 36 L44 44M73 36 L56 44" stroke="#1d2246" stroke-width="4.5" stroke-linecap="round"/><circle cx="37" cy="51" r="4.5" fill="#1d2246"/><circle cx="63" cy="51" r="4.5" fill="#1d2246"/><circle cx="38.6" cy="49.4" r="1.5" fill="#fff"/><circle cx="64.6" cy="49.4" r="1.5" fill="#fff"/><path d="M36 74 Q50 66 64 74" stroke="#1d2246" stroke-width="4.5" fill="none" stroke-linecap="round"/>`,
  qorquv:`<path d="M28 36 Q35 30 42 36M58 36 Q65 30 72 36" stroke="#1d2246" stroke-width="3.5" fill="none" stroke-linecap="round"/><circle cx="37" cy="50" r="9" fill="#fff" stroke="#1d2246" stroke-width="2"/><circle cx="63" cy="50" r="9" fill="#fff" stroke="#1d2246" stroke-width="2"/><circle cx="37" cy="51" r="3" fill="#1d2246"/><circle cx="63" cy="51" r="3" fill="#1d2246"/><circle cx="38" cy="50" r="1" fill="#fff"/><circle cx="64" cy="50" r="1" fill="#fff"/><path d="M38 74 q4-5 8 0 q4 5 8 0 q4-5 8 0" stroke="#1d2246" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M80 34 q-4 8 0 11 q4-3 0-11Z" fill="#4fb3ff"/>`,
  hayron:`<path d="M27 32 Q35 24 43 32M57 32 Q65 24 73 32" stroke="#1d2246" stroke-width="3.5" fill="none" stroke-linecap="round"/><circle cx="37" cy="48" r="7" fill="#fff" stroke="#1d2246" stroke-width="2"/><circle cx="63" cy="48" r="7" fill="#fff" stroke="#1d2246" stroke-width="2"/><circle cx="37" cy="48" r="4" fill="#1d2246"/><circle cx="63" cy="48" r="4" fill="#1d2246"/><circle cx="38.4" cy="46.6" r="1.4" fill="#fff"/><circle cx="64.4" cy="46.6" r="1.4" fill="#fff"/><ellipse cx="50" cy="73" rx="8" ry="10" fill="#7a1f2b"/>`
 };
 return `<svg viewBox="0 0 100 100" class="face">${x}${E[emo]}</svg>`}
function chestSVG(open){return `<svg viewBox="0 0 120 110" class="chest ${open?"open":""}"><ellipse cx="60" cy="104" rx="46" ry="6" fill="#0003"/>
<rect x="14" y="50" width="92" height="52" rx="8" fill="#b5651d"/><rect x="14" y="50" width="92" height="52" rx="8" fill="url(#chg)"/>
<rect x="14" y="62" width="92" height="8" fill="#ffd23f"/><rect x="52" y="56" width="16" height="22" rx="3" fill="#ffd23f" stroke="#c99400" stroke-width="2"/><circle cx="60" cy="66" r="3" fill="#7a4a12"/>
<g class="lid"><path d="M14 52 Q14 22 60 22 Q106 22 106 52Z" fill="#c97a2b"/><path d="M14 52 Q14 22 60 22 Q106 22 106 52" fill="none" stroke="#ffd23f" stroke-width="6"/></g>
<defs><linearGradient id="chg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d98a3a"/><stop offset="1" stop-color="#8a4a12"/></linearGradient></defs></svg>`}
function avatarHTML(k,size=64){const a=AVATARS[k.av||0],w=k.wear||{};const it=x=>x&&SHOPBY[x];const bg=it(w.bg);
 return `<span class="av ${w.pet?"haspet":""}" style="--s:${size}px;background:${bg?bg.bg:a[1]}">${a[0]}${it(w.hat)?`<i class="acc hat">${it(w.hat).ic}</i>`:""}${it(w.face)?`<i class="acc face">${it(w.face).ic}</i>`:""}${it(w.pet)?`<i class="acc pet">${it(w.pet).ic}</i>`:""}</span>`}
const bal=k=>k.stars-(k.spent||0);
window.addEventListener("load",()=>{try{pack(klang())}catch(e){}});
