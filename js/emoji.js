/* Bilimdon Bolajon — bir xil, sifatli rasmlar.
   Har xil qurilmada emoji har xil (ba'zida xira yoki umuman yo'q) ko'rinadi. Shuning uchun ilovadagi barcha
   emoji-rasmlar Microsoft Fluent Emoji 3D (MIT litsenziya) to'plamidan olingan bir xil rasmlarga almashtiriladi.
   Rasmlar emoji/emoji.json ichida (webp, base64) — bitta fayl, oflayn keshlanadi. */
const EMJ={},EMJIMG={};let EMJREADY=false;
const EMRE=/\p{Extended_Pictographic}(?:️|‍\p{Extended_Pictographic}️?|[\u{1F3FB}-\u{1F3FF}])*/gu;
const emk=s=>s.replace(/️/g,"");
const EMSKIP=new Set(["SCRIPT","STYLE","TEXTAREA","INPUT","OPTION","SELECT","TITLE","NOSCRIPT"]);
function emImg(e){const src=EMJ[emk(e)];if(!src)return null;const im=document.createElement("img");im.className="emj";im.alt=e;im.src=src;im.draggable=false;return im}
function emText(tn){const s=tn.nodeValue;if(!s||!EMRE.test(s)){EMRE.lastIndex=0;return}EMRE.lastIndex=0;
 const p=tn.parentNode;if(!p||EMSKIP.has(p.nodeName)||p.closest&&p.closest("[data-noemj]"))return;
 if(p.namespaceURI==="http://www.w3.org/2000/svg"){if(p.nodeName==="text")emSvgText(p);return}
 const fr=document.createDocumentFragment();let last=0,hit=false;s.replace(EMRE,(m,off)=>{const im=emImg(m);if(!im)return m;hit=true;if(off>last)fr.appendChild(document.createTextNode(s.slice(last,off)));fr.appendChild(im);last=off+m.length;return m});
 if(!hit)return;if(last<s.length)fr.appendChild(document.createTextNode(s.slice(last)));p.replaceChild(fr,tn)}
/* SVG <text> ichidagi yakka emoji → <image> */
function emSvgText(t){const s=(t.textContent||"").trim();const m=s.match(EMRE);EMRE.lastIndex=0;if(!m||m[0]!==s)return;const src=EMJ[emk(s)];if(!src)return;
 const cs=getComputedStyle(t);const fs=parseFloat(t.getAttribute("font-size"))||parseFloat(cs.fontSize)||40;const sz=fs*1.1;
 const anc=t.getAttribute("text-anchor")||cs.textAnchor||"start";const x=parseFloat(t.getAttribute("x")||0),y=parseFloat(t.getAttribute("y")||0);
 const im=document.createElementNS("http://www.w3.org/2000/svg","image");im.setAttribute("href",src);im.setAttribute("width",sz);im.setAttribute("height",sz);
 im.setAttribute("x",anc==="middle"?x-sz/2:anc==="end"?x-sz:x);im.setAttribute("y",y-sz*.82);
 for(const a of t.attributes)if(!["x","y","font-size","text-anchor","dominant-baseline"].includes(a.name))im.setAttribute(a.name,a.value);
 im.classList.add("emjs");t.replaceWith(im)}
function emParse(root){if(!EMJREADY||!root)return;if(root.nodeType===3){emText(root);return}if(root.nodeType!==1||EMSKIP.has(root.nodeName))return;
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const L=[];let n;while(n=w.nextNode())L.push(n);L.forEach(emText)}
function emLoad(){return fetch("emoji/emoji.json").then(r=>{if(!r.ok)throw 0;return r.json()}).catch(()=>new Promise(res=>{if(window.EMOJIPACK)return res(window.EMOJIPACK);const s=document.createElement("script");s.src="emoji/emoji.js";s.onload=()=>res(window.EMOJIPACK||{});s.onerror=()=>res({});document.head.appendChild(s)}))}
(location.protocol==="file:"?Promise.reject(0):Promise.resolve()).then(emLoad,emLoad).then(m=>{Object.assign(EMJ,m||{});EMJREADY=Object.keys(EMJ).length>0;
 if(!EMJREADY)return;document.documentElement.classList.add("emjon");emParse(document.body);
 new MutationObserver(ms=>{for(const m of ms){if(m.type==="characterData")emText(m.target);else m.addedNodes.forEach(emParse)}}).observe(document.body,{childList:true,subtree:true,characterData:true})});
/* canvas uchun: emoji rasmi (tayyor bo'lsa) */
/* rasmlar kerak bo'lganda yaratiladi (barchasini birdan xotiraga ochmaslik — kuchsiz telefonlar uchun) */
const emCanvasImg=e=>{const k=emk(e);let im=EMJIMG[k];if(!im){if(!EMJ[k])return null;im=EMJIMG[k]=new Image();im.decoding="async";im.src=EMJ[k]}return im.complete&&im.naturalWidth?im:null};
const emHas=e=>!!EMJ[emk(e)];
