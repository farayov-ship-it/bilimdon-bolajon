/* Bilimdon Bolajon v13 — qulaylik: yirik tugmalar, yuqori kontrast, kuchsiz telefonlar uchun yengil rejim, oflayn holati */
Object.assign(U,{
 sBig:["Yirik tugmalar","Крупные кнопки","Big buttons","Iri túymeler"],
 sBigD:["Javob kartalari va rasmlar kattaroq — kichkintoylar va ko'rishi zaif bolalar uchun","Карточки и картинки крупнее — для малышей и детей со слабым зрением","Larger answer cards and pictures — for little ones and low vision","Juwap kartaları hám súwretler úlkenirek"],
 sHc:["Yuqori kontrast","Высокий контраст","High contrast","Joqarı kontrast"],
 sHcD:["Kartalar chegarasi va yozuvlar aniqroq ko'rinadi","Чёткие рамки карточек и тексты","Clear card borders and stronger text","Kartalar shegarası hám jazıwlar anıǵıraq"],
 sLite:["Yengil rejim","Лёгкий режим","Lite mode","Jeńil rejim"],
 sLiteD:["Eski yoki arzon telefonlar uchun: kamroq effekt, tezroq ishlaydi","Для старых и недорогих телефонов: меньше эффектов, быстрее","For older or low-cost phones: fewer effects, faster","Eski yamasa arzan telefonlar ushın: kemirek effekt, tezirek"],
 sOff:["Internetsiz ishlash","Работа без интернета","Offline use","Internetsiz islew"],
 sOffY:["Tayyor ✓ — o'yinlar va ovoz internetsiz ishlaydi","Готово ✓ — игры и голос работают без интернета","Ready ✓ — games and voice work offline","Tayar ✓ — oyınlar hám dawıs internetsiz isleydi"],
 sOffN:["Hali tayyor emas — ilovani bir marta internet bilan oching","Ещё не готово — откройте приложение один раз с интернетом","Not ready yet — open the app once while online","Ele tayar emes — qosımshanı bir ret internet penen ashıń"],
 sOffL:["Yuklanmoqda…","Загрузка…","Loading…","Júklenbekte…"]
});
/* kuchsiz qurilmani taxminiy aniqlash (ota-ona sozlamada o'zgartira oladi) */
const LOWDEV=(navigator.deviceMemory&&navigator.deviceMemory<=2)||(navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=2);
const isLite=()=>DB.set.lite===undefined?!!LOWDEV:!!DB.set.lite;
function applyAccess(){const b=document.body;if(!b)return;b.classList.toggle("big",!!DB.set.big);b.classList.toggle("hc",!!DB.set.hc);b.classList.toggle("lite",isLite())}
applyAccess();
/* oflayn holati: joriy til ovozlari, rasmlar va asosiy fayllar keshdami */
async function offlineStatus(lang){try{if(!("caches" in window)||!navigator.serviceWorker||!navigator.serviceWorker.controller)return false;
 const need=["index.html","js/ui.js","emoji/emoji.json","audio/"+lang+".json"];for(const f of need){if(!await caches.match(f,{ignoreSearch:true}))return false}return true}catch(e){return false}}
/* til ovozini oldindan keshlash (oflayn uchun) */
function warmLang(lang){try{if(navigator.onLine&&"caches" in window)caches.match("audio/"+lang+".json",{ignoreSearch:true}).then(h=>{if(!h)fetch("audio/"+lang+".json").catch(()=>{})})}catch(e){}}
