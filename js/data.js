/* Bilimdon Bolajon — tuzilma: sohalar, ko'nikmalar, yosh guruhlari, grafik kontent */
const DOMAINS=[
 {id:"son",ic:"🔢",col:"#ff8a2b",col2:"#ffc46b"},{id:"nutq",ic:"🌳",col:"#2bb34a",col2:"#8fe27c"},{id:"diqqat",ic:"💎",col:"#7b5cff",col2:"#b9a6ff"},
 {id:"mantiq",ic:"⛰️",col:"#2f8cff",col2:"#8cc3ff"},{id:"hislar",ic:"🌸",col:"#ff4f81",col2:"#ffa3c0"},{id:"motor",ic:"✋",col:"#14b8a6",col2:"#7fe3d6"},{id:"olam",ic:"🌍",col:"#0ea5e9",col2:"#7dd3fc"},{id:"soglom",ic:"🍏",col:"#ef4444",col2:"#fca5a5"},{id:"meros",ic:"🏺",col:"#b45309",col2:"#fcd34d"},{id:"maktab",ic:"🎒",col:"#4f46e5",col2:"#a5b4fc"},{id:"ertak",ic:"📖",col:"#9333ea",col2:"#e9d5ff",free:1},{id:"ijod",ic:"🎨",col:"#e9a800",col2:"#ffd95e",free:true}];
const DOM=Object.fromEntries(DOMAINS.map(d=>[d.id,d]));
/* min/max — oylarda; bu oraliqdan tashqarida ko'nikma berilmaydi */
const SKILLS=[
 {id:"subitize",dom:"son",min:36},{id:"count",dom:"son",min:36},{id:"compare",dom:"son",min:36},{id:"numeral",dom:"son",min:44},{id:"numberline",dom:"son",min:58},{id:"add",dom:"son",min:56},
 {id:"vocab",dom:"nutq",min:36},{id:"assoc",dom:"nutq",min:36},{id:"listen",dom:"nutq",min:40},{id:"story",dom:"nutq",min:42},{id:"syllables",dom:"nutq",min:52},{id:"letter",dom:"nutq",min:46},{id:"initial",dom:"nutq",min:58},{id:"soundmatch",dom:"nutq",min:62},
 {id:"pairs",dom:"diqqat",min:36},{id:"simon",dom:"diqqat",min:42},{id:"gonogo",dom:"diqqat",min:36},{id:"corsi",dom:"diqqat",min:40},{id:"audmem",dom:"diqqat",min:42},{id:"dccs",dom:"diqqat",min:48},
 {id:"shadow",dom:"mantiq",min:36},{id:"shapes",dom:"mantiq",min:36},{id:"spatial",dom:"mantiq",min:36},{id:"pattern",dom:"mantiq",min:40},{id:"seriation",dom:"mantiq",min:42},{id:"odd",dom:"mantiq",min:44},{id:"puzzle",dom:"mantiq",min:38},{id:"diff",dom:"mantiq",min:48},
 {id:"emotion",dom:"hislar",min:36},{id:"situation",dom:"hislar",min:40},{id:"social",dom:"hislar",min:44},{id:"tom",dom:"hislar",min:50},
 {id:"pop",dom:"motor",min:36},{id:"trace",dom:"motor",min:36},{id:"dots",dom:"motor",min:46},{id:"maze",dom:"motor",min:44},
 /* v9: Ajoyib olam — atrof-olam haqida tasavvurlar */
 {id:"colors",dom:"olam",min:30},{id:"sounds",dom:"olam",min:30},{id:"sorting",dom:"olam",min:38},{id:"habitat",dom:"olam",min:42},{id:"seasons",dom:"olam",min:44},{id:"jobs",dom:"olam",min:46},
 /* v10: Sog'lom va xavfsiz (Ilk qadam: jismoniy rivojlanish va sog'lom turmush) */
 {id:"body",dom:"soglom",min:30},{id:"hygiene",dom:"soglom",min:36},{id:"danger",dom:"soglom",min:36},{id:"food",dom:"soglom",min:42},{id:"traffic",dom:"soglom",min:44},
 /* v10: Milliy meros */
 {id:"milliy",dom:"meros",min:36},{id:"instr",dom:"meros",min:36},{id:"holiday",dom:"meros",min:44},{id:"atlas",dom:"meros",min:44},
 /* v10: Maktabga tayyorlov */
 {id:"coins",dom:"maktab",min:52},{id:"write",dom:"maktab",min:54},{id:"read",dom:"maktab",min:58},{id:"clock",dom:"maktab",min:60},
 /* v10: ertaklar (ertak uyida, nutq sohasiga yoziladi) */
 {id:"tale",dom:"nutq",min:30,ext:1},
 /* v11: tajriba (fan), xotira, mantiq, kun tartibi */
 {id:"float",dom:"olam",min:42},{id:"magnet",dom:"olam",min:48},{id:"daynight",dom:"olam",min:34},{id:"alive",dom:"olam",min:44},{id:"colormix",dom:"olam",min:46},
 {id:"shop",dom:"diqqat",min:40},{id:"sudoku",dom:"mantiq",min:48},{id:"routine",dom:"soglom",min:40},
 /* v5: harakatli o'yinlar */
 {id:"catcher",dom:"motor",min:36,act:1},{id:"flyer",dom:"motor",min:40,act:1},{id:"whack",dom:"diqqat",min:36,act:1},{id:"racer",dom:"son",min:42,act:1},{id:"feed",dom:"nutq",min:36,act:1},{id:"balloon",dom:"mantiq",min:36,act:1},{id:"smile",dom:"hislar",min:36,act:1}];
const SK=Object.fromEntries(SKILLS.map(s=>[s.id,s]));
/* Yosh guruhlari («Ilk qadam» guruhlari bo'yicha) */
const AGEB={
 3:{nm:["Kichik guruh","Младшая группа","Younger group (3–4)","Kishi topar"],stages:6,tasks:3,opt:3,dMin:1,dMax:4,lim:15,brk:8},
 4:{nm:["O'rta guruh","Средняя группа","Middle group (4–5)","Orta topar"],stages:8,tasks:4,opt:4,dMin:1,dMax:6,lim:20,brk:10},
 5:{nm:["Katta guruh","Старшая группа","Senior group (5–6)","Úlken topar"],stages:10,tasks:5,opt:4,dMin:2,dMax:8,lim:25,brk:10},
 6:{nm:["Tayyorlov guruhi","Подготовительная группа","Pre-school group (6–7)","Tayarlıq toparı"],stages:10,tasks:5,opt:5,dMin:3,dMax:10,lim:25,brk:12}};
const AVATARS=[["🦁","#ffb703"],["🐼","#8ecae6"],["🐰","#ffafcc"],["🦊","#fb8500"],["🐻","#b08968"],["🐸","#90be6d"],["🐯","#f9c74f"],["🐨","#a8dadc"],["🦄","#cdb4db"],["🐵","#e9c46a"],["🐧","#89c2d9"],["🐶","#f4a261"]];
const STICKERS=["🦄","🐲","🦖","🐳","🦋","🐙","🦜","🦩","🐢","🦔","🐞","🦀","🌈","🚀","🛸","🎡","🏰","⛵","🎈","🎪","🌻","🍄","🌵","🍉","🍩","🧁","🍭","⚽","🎸","🥁","🧸","🪁","👑","💎","⭐","🌙"];
const LX=Object.fromEntries(LEX.map(w=>[w[0],{id:w[0],e:w[1],c:w[2],w:w[3],syl:w[4]}]));
const byCat=c=>LEX.filter(w=>w[2]===c).map(w=>w[0]);
const NEAR=[["meva","sabzavot"],["uy","yovvoyi"],["transport","buyum"],["tabiat","buyum"],["ovqat","meva"],["kiyim","buyum"],["qush","hasharot"],["sabzavot","meva"]];
const ASSOC=[["cow","milk"],["bee","honey"],["hen","egg"],["fish","water"],["rabbit","carrot"],["monkey","banana"],["rain","umbrella"],["tooth","—🪥"],["key","—🔒"],["cake","gift"],["snow","snowman"],["dog","—🦴"],["pencil","book"],["teapot","—🍵"],["sun","—🕶️"],["fire","—🚒"],["foot","shoe"],["snow","glove"],["bee","flower"],["teapot","tea"],["eye","glasses"],["mouse","cheese"],["squirrel","nuts"],["panda","—🎋"],["cat","milk"],["ship","sea"],["plane","cloud"],["tractor","—🌾"],["guitar","—🎵"],["bed","moon"],["penguin","snow"],["camel","—🏜️"],["crown","—👸"],["brush","—🎨"],["phone","—👂"],["rain","rainbow"],["kite","—🌬️"],["scissors","—📄"]];
const STORIES=[["🥚","🐣","🐥","🐓"],["🌱","🌿","🌷"],["🌱","🌳","🍎"],["☁️","🌧️","🌈"],["🛌","🪥","🥣","🎒"],["🥚","🐛","🦋"],["🌅","☀️","🌇","🌙"],["🧱","🏗️","🏠"],["🌾","🍞","🥪"],["❄️","☃️","☀️","💧"],["👶","🧒","🧑","👴"],["🧊","💧","☁️"],["🌑","🌓","🌕"],["🫘","🌱","🌻"],["🥚","🍳","😋"],["✏️","📝","📬"],["🌧️","☔","🌈"],["🍂","❄️","🌸","☀️"],["🔥","🍲","🥣"],["🛒","🧺","🏠"],["🎨","🖼️","🏆"],["🐣","🐥","🐔"],["🌰","🌱","🌳"]];
const LISTEN=[{k:"ls1",q:"ls1q",a:"cat",o:["cat","dog","rabbit"]},{k:"ls2",q:"ls2q",a:"apple",o:["apple","banana","carrot"]},{k:"ls3",q:"ls3q",a:"umbrella",o:["umbrella","ball","book"]},{k:"ls4",q:"ls4q",a:"carrot",o:["carrot","apple","bread"]},{k:"ls5",q:"ls5q",a:"snowman",o:["snowman","house","tree"]}];
const EMOS=["xursand","xafa","jahl","qorquv","hayron"];
const SHAPES={circle:'<circle cx="50" cy="50" r="44"/>',square:'<rect x="8" y="8" width="84" height="84" rx="6"/>',triangle:'<path d="M50 6 94 90H6z"/>',star:'<path d="M50 4l13 30 32 3-24 21 7 32-28-17-28 17 7-32L5 37l32-3z"/>',heart:'<path d="M50 90S6 62 6 32C6 16 18 8 30 8c9 0 16 5 20 12 4-7 11-12 20-12 12 0 24 8 24 24 0 30-44 58-44 58z"/>',rect:'<rect x="4" y="24" width="92" height="52" rx="6"/>',oval:'<ellipse cx="50" cy="50" rx="46" ry="30"/>',hex:'<path d="M27 8h46l23 42-23 42H27L4 50z"/>',diamond:'<path d="M50 4 94 50 50 96 6 50z"/>',moon:'<path d="M62 6a44 44 0 1 0 30 70A36 36 0 0 1 62 6z"/>',cross:'<path d="M36 6h28v30h30v28H64v30H36V64H6V36h30z"/>'};
const SHAPE_SIM=[["circle","oval"],["square","rect"],["square","diamond"],["hex","circle"],["star","cross"]];
const PALETTE=["#e63946","#ff8c1a","#ffd60a","#2bb34a","#1e6bff","#8e44dd","#ff7eb6","#14b8a6","#8b5a2b","#2b2f77"];
const PATPOOL=["🍎","🍌","⭐","🌙","🔵","🔺","🟩","❤️","🐱","🐶","🌸","⚽","🟨","🍇","🐸","🦋","🍓","🚗","🎈","🐟","🌻","🍉","🐝","🟣","🔶","💎","🍄","🐧","🚀","🍪"];
const TRACE=["M100 280 L900 280","M100 400 Q500 120 900 400","M80 280 C230 100 330 100 480 280 S730 460 900 280","M80 380 L260 180 L440 380 L620 180 L800 380 L920 220","M200 110 L200 360 Q200 480 500 480 Q800 480 800 360 L800 110","M530 72 A210 210 0 1 1 470 72","M700 100 C380 50 300 210 450 270 S700 360 620 450 S330 520 290 460","M330 170 C330 50 680 50 680 200 C680 320 330 400 300 480 L720 480","M320 110 L660 110 L470 270 C720 260 730 480 500 480 C400 480 330 450 300 410","M90 300 L170 170 L250 400 L330 170 L410 400 L490 170 L570 400 L650 170 L730 400 L810 170 L910 300"];
const SOURCES=[
 ["«Ilk qadam» maktabgacha ta'lim muassasasining Davlat o'quv dasturi (2018)","https://www.unicef.org/uzbekistan/media/3771/file/"],
 ["Ilk va maktabgacha yoshdagi bolalar rivojlanishiga qo'yiladigan Davlat talablari (2018)","https://www.unicef.org/uzbekistan/media/3761/file/"],
 ["Venger L.A. va b. «Sensor tarbiya» (rang etalonlari, 3–4 yosh)","https://ru.wikipedia.org/wiki/Венгер,_Леонид_Абрамович"],
 ["Rosch E. Principles of categorization (1978) — bolalarda tasniflash","https://doi.org/10.4324/9781032633275-4"],
 ["WHO (2019). Guidelines on physical activity, sedentary behaviour and sleep for children under 5 years of age","https://www.who.int/publications/i/item/9789241550536"],
 ["Whitehurst G.J., Lonigan C.J. (1998). Child development and emergent literacy — dialogic reading","https://doi.org/10.1111/j.1467-8624.1998.tb06247.x"],
 ["IDELA — International Development and Early Learning Assessment (Save the Children)","https://idela-network.org/about/"],
 ["Klinkenberg, Straatemeier & van der Maas (2011). Computer adaptive practice of Maths ability (Math Garden)","https://dare.uva.nl/id/de65bb65-d198-4dbc-ac7b-bc25ca23e627"],
 ["Hirsh-Pasek et al. (2015). Putting Education in “Educational” Apps","https://www.psychologicalscience.org/publications/educational-apps.html"],
 ["Doebel & Zelazo (2015). Meta-analysis of the Dimensional Change Card Sort","https://pmc.ncbi.nlm.nih.gov/articles/PMC4778090"],
 ["Executive function tasks for children: scoping review (2025)","https://arxiv.org/html/2504.13867v1"],
 ["Clements & Sarama — subitizing developmental progression (IES/REL)","https://ies.ed.gov/ncee/rel/math-young-children/pdf/TMYC_Mod1_Subitizing_Developmental_Progression.pdf"],
 ["CDC «Learn the Signs. Act Early» milestones (2022)","https://www.cdc.gov/ncbddd/actearly/milestones/"],
 ["WHO (2019) Guidelines on physical activity, sedentary behaviour and sleep for children under 5","https://www.ncbi.nlm.nih.gov/books/NBK541173/"],
 ["Yeshpanov, Mussakhojayeva & Khassanov (2023). Multilingual TTS for Turkic languages using transliteration","https://arxiv.org/abs/2305.15749"],
 ["Uzbek TTS ONNX (Chatterbox-Uzbek)","https://github.com/muhammadjonsaidov/uzbek-tts-onnx"],
 ["sherpa-onnx — offline TTS/ASR (Piper, Whisper)","https://k2-fsa.github.io/sherpa/onnx/tts/pretrained_models/vits.html"],
 ["Wood, Bruner & Ross (1976). The role of tutoring in problem solving (scaffolding)","https://doi.org/10.1111/j.1469-7610.1976.tb00381.x"],
 ["Pearson & Gallagher (1983). The instruction of reading comprehension (Gradual Release of Responsibility)","https://doi.org/10.1016/0361-476X(83)90019-X"]];

/* v4: sehrli do'kon (avatar aksessuarlari) — slot: hat | face | pet | bg */
const SHOP=[
 {id:"cap",ic:"🧢",slot:"hat",p:10},{id:"bow",ic:"🎀",slot:"hat",p:10},{id:"flower",ic:"🌼",slot:"hat",p:12},{id:"party",ic:"🎉",slot:"hat",p:15},{id:"tophat",ic:"🎩",slot:"hat",p:25},{id:"crown",ic:"👑",slot:"hat",p:40},
 {id:"glasses",ic:"👓",slot:"face",p:12},{id:"sun",ic:"🕶️",slot:"face",p:18},{id:"mask",ic:"🥸",slot:"face",p:30},
 {id:"chick",ic:"🐥",slot:"pet",p:20},{id:"bfly",ic:"🦋",slot:"pet",p:20},{id:"puppy",ic:"🐶",slot:"pet",p:30},{id:"dragon",ic:"🐉",slot:"pet",p:60},
 {id:"bg_sky",ic:"🌤️",slot:"bg",p:15,bg:"linear-gradient(135deg,#7dd3fc,#c4b5fd)"},{id:"bg_sun",ic:"🌅",slot:"bg",p:25,bg:"linear-gradient(135deg,#fde047,#fb7185)"},{id:"bg_rain",ic:"🌈",slot:"bg",p:40,bg:"conic-gradient(#f87171,#fbbf24,#a3e635,#38bdf8,#a78bfa,#f87171)"},{id:"bg_space",ic:"🌌",slot:"bg",p:50,bg:"radial-gradient(circle at 30% 30%,#a78bfa,#1e1b4b)"}];
const SHOPBY=Object.fromEntries(SHOP.map(x=>[x.id,x]));
const WEEK_STICKERS=["🏆","🎖️","🥇","🌠","🦚","🐬","🍀","🎠"];
const PUZ_SCENES=[["☀️","🏠","🌳","🌷"],["☁️","🐘","🌴","🦒"],["🌙","🚀","⭐","🪐"],["🌊","🐟","🐙","🐠"],["🌈","🦄","🌸","🦋"],["❄️","⛄","🌲","🐧"],["🌋","🦖","🌴","🌿"],["🏰","👑","🐉","⭐"],["🚜","🐄","🌾","🏡"],["🎪","🤹","🎈","🍿"],["🏝️","🐢","🦀","🐚"],["🌻","🐝","🌼","🦋"],["🚂","🌉","⛰️","☁️"],["🍰","🎂","🎁","🎉"]];
