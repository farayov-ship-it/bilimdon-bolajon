# Bilimdon Bolajon 🦉 (v5)

3–7 yoshli bolalar uchun «Ilk qadam» davlat o'quv dasturiga mos, ilmiy asoslangan rivojlantiruvchi o'yinlar va ota-onalar/tarbiyachilar uchun hisobot tizimi.

- **Veb / PWA** — `www/` papkasi (bitta statik sayt, server kerak emas)
- **Android (APK)** — `android/` (Capacitor loyihasi)
- **iOS** — `ios/` (Capacitor loyihasi, Mac + Xcode kerak)

## Ichida nima bor
| Qism | Tarkibi |
|---|---|
| Tillar | O'zbek · Русский · English · Qaraqalpaqsha — interfeys, kontent, alifbo va **diktor ovozi** |
| Ovoz | 1 127 ta oldindan yozilgan neyron audio (har tilda ~280), Whisper bilan tekshirilgan; zaxira — qurilma TTS |
| Yoshga moslashuv | 4 guruh («Ilk qadam»): bosqichlar soni, vazifa uzunligi, tanlovlar, qiyinlik oralig'i, kunlik vaqt; birinchi kirishda tanishuv o'yini |
| Vazifalar | 32 ko'nikma × 10 qiyinlik: subitizatsiya, sanash, son chizig'i, so'z boyligi, bo'g'in, tovush, eshitib tushunish, Corsi, eshitish xotirasi, Go/No-Go, DCCS, fazoviy tushunchalar, aql nazariyasi va b. |
| Kvest | 7 orol, sandiqlar, 36 stiker, 19 nishon, kunlik sayohat, harakat daqiqalari |
| Hisobot | Radar-profil, indeks, «≈ yosh darajasi», trend, ijro funksiyalari, tavsiyalar (4 tilda), guruh jadvali, CDC kuzatuv varaqasi |
| Maxfiylik | Ma'lumotlar faqat qurilmada |

Ilmiy asos: ilovada *Kattalar paneli → Metodika*. Ovozni yaxshilash: `tools/voice/README.md`.

## 1. Veb sifatida ishga tushirish
`www/` papkasini istalgan statik hostingga (Netlify, GitHub Pages, Vercel, o'z serveringiz) yuklang. HTTPS orqali ochilganda planshetda **«Bosh ekranga qo'shish»** — ilova to'liq ekranda va internetsiz ishlaydi (service worker).

Mahalliy sinov: `npm run serve` → http://localhost:8080

## 2. Android APK
**A. Avtomatik (eng oson):** loyihani GitHub'ga yuklang → *Actions* → «Android APK» → tugagach *Artifacts* bo'limidan `app-debug.apk` ni yuklab oling.

**B. Android Studio orqali:**
```bash
npm install
npx cap sync android
npx cap open android     # Android Studio ochiladi → Build → Build APK(s)
```
Play Market uchun: *Build → Generate Signed Bundle (AAB)*.

## 3. iOS
Mac kompyuterda:
```bash
npm install
npx cap sync ios
npx cap open ios         # Xcode → Signing → Run / Archive
```

## Kodni o'zgartirish
| Fayl | Nima uchun |
|---|---|
| `www/js/data.js` | Sohalar, ko'nikmalar, so'zlar/rasmlar, tavsiyalar, kuzatuv mezonlari, manbalar |
| `www/js/tasks.js` | 24 ta vazifa generatori |
| `www/js/core.js` | Saqlash, adaptiv dvigatel, ovoz, maskot grafikasi |
| `www/js/ui.js` | Bola ekranlari: xarita, orol, o'yin, mukofot, albom, studiya |
| `www/js/adult.js` | Kattalar paneli: profil, hisobot, guruh, kuzatuv, sozlamalar, metodika |
`www/` dagi o'zgarishdan keyin: `npx cap sync`.

## Keyingi tavsiya etilgan qadamlar
1. **O'zbekcha ovoz yozuvlari** (diktor) — o'qiy olmaydigan bolalar mustaqil o'ynashi uchun.
2. **Pilot va kalibrlash** — 2–3 bog'chada 4–6 hafta sinov, vazifa qiyinliklari va yosh mo'ljallarini real ma'lumot bilan moslash.
3. **Bulutli sinxronizatsiya** (ixtiyoriy) — bir nechta planshet va ota-ona telefoni uchun; shaxsiy ma'lumotlar qonunchiligiga rioya qilgan holda.
4. Rus va qoraqalpoq tillari.

Ilmiy-metodik asos va manbalar ilovaning o'zida: *Kattalar paneli → 🔬 Metodika*.


## v4 yangiliklari
- **Syujet**: "Sehrli kristallar sarguzashti" — yovuz bulut 6 ta kristallni orollarga yashirgan; har orol to'liq o'tilganda kristall + sertifikat.
- **4 ta yangi o'yin** (36 ko'nikma): Pazl (vizual-fazoviy idrok), Farqini top (ko'rish xotirasi/diqqat), Baraban ketma-ketligi (Simon — ishchi xotira, Corsi tipidagi span), Labirint (rejalashtirish, grafomotorika).
- **Motivatsiya**: Sehrli do'kon (bosh kiyim, ko'zoynak, do'stcha, fon — yulduzlarga), kunlik sovg'a sandig'i, haftalik vazifa (4 kun o'ynash), orol sertifikati.
- **Animatsiya**: Zukko gapirganda tumshug'i qimirlaydi, mukofotda raqs, ekranlar orasida bulutli o'tish, orollarda uchqunlar.
- Yangi satrlar 4 tilda ovozlashtirilgan (uz 295, ru 295, en 290, kaa 295 klip).

## v5 yangiliklari — harakatli o'yinlar
- **O'yin parki** (xaritada pushti tugma): 7 ta harakatli o'yin, canvas animatsiya, zarrachalar, seriya (combo), yuraklar, 3-2-1 sanoq.
- Savatcha (qo'l-ko'z koordinatsiyasi), Zukko uchadi (vizual-motor boshqaruv), Maymunchalar (Go/No-Go — tormozlanish),
  Poyga (son va miqdorni tez tanish), Ochko'z maxluqcha (tasniflash, lug'at), Sharlar (shaklni tez tanish), Quvnoq yuzlar (his-tuyg'uni tanish).
- Har bir orol bosqichida 1 ta harakatli o'yin, kunlik sayohatda ham 1 ta. Natijalar adaptiv dvigatelga va hisobotga yoziladi.
- Boshlang'ich (placement) testida harakatli o'yinlar ishlatilmaydi — o'lchov aniqligi uchun.

## v5.1 — tuzatishlar
- Telefon (tik va yotiq) ekranlari: tugmalar, barabanlar, kartalar, pazl, labirint, nuqtalar, kattalar paneli tablari endi ekranga sig'adi.
- Harakatli o'yinlar yotiq telefonda kattaroq maydonda (ko'rsatma pufagi yashiriladi, ovoz tugmasi orqali tinglanadi).
- Labirint: barmoq tez surilsa ham quyoncha ergashadi (devorlardan o'tmaydi).
- Chiziq bo'ylab yurish: kichik bo'shliq qolsa ham marraga yetganda yakunlanadi.
- Nuqtalarni tutashtirish: ustma-ust tushgan nuqtalar (yurak shakli) tuzatildi.
- Pazl bo'laklari cho'zilib ko'rinmaydi; naqsh vazifasida javob doim birinchi turmaydi.
- Qo'shish vazifasida ortiqcha "uch..." degan ovoz olib tashlandi.

## v6 — mustaqil o'ynash uchun qayta ishlangan versiya
- **Birinchi o'yinda o'rgatish**: har bir yangi o'yin animatsiyali qo'l 👆 bilan ko'rsatiladi (bosish, surish, chizish).
  Bola bir marta yordam bilan bajaradi — bu urinish baholanmaydi — keyin mustaqil o'ynaydi. Harakatli o'yinlar birinchi marta
  ekranga bosilganda boshlanadi. Bola 9 soniya jim tursa, ovoz va qo'l qayta ko'rsatadi. Kattalar paneli → Sozlamalar → «O'rgatishni qayta ko'rsatish».
- **Matnsiz interfeys**: bolalar ekranlarida faqat rasm, belgi, harf, raqam va ovoz. (Tarbiyachi xohlasa: Sozlamalar → «Bolalar ekranida matn».)
- **Orollar ketma-ket ochiladi** 🔒: keyingi orol oldingisida 2 ta (3–4 yosh) yoki 3 ta (5–6 yosh) bosqich o'tilgach ochiladi. Xaritada 👇 qayerga borishni ko'rsatadi.
  Kunlik sayohat 1 bosqichdan, O'yin parki 2 bosqichdan keyin ochiladi. (Sozlamalar → «Barcha orollarni ochish».)
- **Qiyinlik pog'onasi**: har bosqichda yuqori chegara bittadan oshadi — yengildan sekin-asta qiyinga.
- **Fon musiqasi** 🎵 (mualliflik huquqisiz, dasturda generatsiya qilinadi), diktor gapirganda pasayadi; 🎵/🔇 tugmasi.
- **Rasmlar**: 💾 bosilganda rasm 🖼️ tugmasiga uchib boradi; galereyada kattalashtirish va 📥 yuklab olish.
- Tuzatishlar: Poygada to'g'ri javob doim bitta yo'lakda chiqishi; «ichida / ustida / ostida» rasmlari aniqroq.

## Saytga joylash va internetsiz o'rnatish
Ilova — oddiy statik sayt (`www/` papkasi). Istalgan HTTPS hostingga yuklash kifoya:
1. **Netlify Drop** (eng oson): https://app.netlify.com/drop sahifasiga `www` papkasini sudrab tashlang.
2. **GitHub Pages**: loyihani GitHub'ga yuklang → Settings → Pages → Source: «GitHub Actions». `.github/workflows/pages.yml` avtomatik joylaydi.
3. **O'z serveringiz** (nginx/Apache): `www/` ichidagi fayllarni sayt ildiziga nusxalang. HTTPS majburiy (service worker faqat HTTPS'da ishlaydi).

**Qurilmaga o'rnatish (offline):** saytni bir marta to'liq oching — barcha o'yinlar va 4 tildagi ovozlar qurilmaga yuklanadi (~15 MB).
- Android (Chrome): ⋮ menyu → «Ilovani o'rnatish». Yoki Kattalar paneli → Sozlamalar → «📲 O'rnatish».
- iPhone/iPad (Safari): ⬆️ «Ulashish» → «Bosh ekranga qo'shish».
Shundan keyin ilova bosh ekranda belgi bo'lib turadi va internetsiz ishlaydi. Sozlamalarda «✅ Internetsiz ishlashga tayyor» yozuvi chiqadi.

**Do'konlar uchun (APK / iOS):** `npx cap sync` → `android/` (Android Studio yoki `.github/workflows/android-apk.yml` orqali APK) va `ios/` (Xcode).

## v7 — interaktivlik va jalb qilish
- **Jonli olam**: xaritadagi bulut (yomg'ir + kamalak), quyosh, baliqlar, sakkizoyoq, kit, kema bosilganda jonlanadi; Zukkoni qitiqlasa kuladi va salto qiladi.
- **Sehrli tuxum → do'stcha** 🥚🐣🐥🐤🦜🦚: yulduzlar ko'paygan sari o'sadi (o'sish halqasi), o'sganda bayram oynasi; o'yinda burchakda turib olqishlaydi.
- **Sovg'ali shar** 🎈🎁: bosqich ichida kutilmaganda uchib o'tadi — tutsa stiker yoki yulduz.
- **Seriya quvvati** 🔥🔥🔥: 3 ta ketma-ket to'g'ri javob → Zukko salto, mushakbozlik, +1 ⭐.
- **Ijod markazi**: 🎨 erkin chizish, 🖍️ bo'yash kitobi (8 ta rasm — bosib bo'yash, saqlash), 🏞️ stiker sahnalari (o'tloq, dengiz, kosmos, o'rmon — stikerlarni surib joylash, ikki marta bosib kattalashtirish, pastga tashlab o'chirish), 🖼️ galereya.

## v8.1 — yuklab olingan nusxada ovoz
- `index.html`ni kompyuterda ikki marta bosib ochganda (file://) brauzer `audio/*.json`ni o'qishga ruxsat bermaydi va ilova robot ovoziga o'tib qolardi. Endi bunday holatda ovoz `audio/<til>.js` orqali yuklanadi — Navoiy ovozi saytdagidek ishlaydi.
- Telefonga o'rnatilgan (PWA) ilova kesh nomi `bilimdon-v10` ga o'zgardi: bir marta internet bilan ochilganda yangi ovozlar yuklanadi.

## v9 — «Ajoyib olam» oroli (atrof-olam)
«Ilk qadam»ning bilish sohasidagi atrof-olam tasavvurlari uchun 7-orol (🌍). Xaritada ikkinchi o'rinda (sonlardan keyin) ochiladi.
- **Ranglar** — 4 asosiy rangdan 10 tagacha; 1-darajada rang namunasi ko'rsatiladi, keyin faqat ovoz; yuqori darajada rangli narsalar (Venger sensor tarbiyasi).
- **Kim shunday deydi?** — hayvonlar ovozi (11 ta) → hayvonni topish, keyin nomi aytiladi.
- **Guruhlash** — meva/sabzavot, uy/yovvoyi hayvon, yer/suv/osmon transporti; buyumlar birma-bir chiqadi, to'g'ri qutini bosadi (Rosch: «asosiy daraja» toifalari).
- **Kim qayerda yashaydi?** — ferma, o'rmon, dengiz, issiq o'lkalar.
- **Fasllar** — nomi bo'yicha topish → narsa qaysi faslga tegishli.
- **Kasblar** — asbob → kimga kerak (shifokor, o't o'chiruvchi, oshpaz, dehqon, …).
- Lug'atga 25 ta yangi so'z (qulupnay, bodring, kartoshka, tuya, bo'ri, kit, kema, vertolyot, …).
- Ovoz: o'zbekcha va qoraqalpoqcha — Navoiy TTS (quvnoq uslub); ruscha va inglizcha — Chatterbox Multilingual (emotsiya kuchaytirilgan). Generator: `tools/v9/colab_v9.py`.

## v10 — 3 ta yangi orol, ertaklar, uydagi topshiriqlar, tadqiqot rejimi
- **🍏 Sog'lomlar bog'i** («Ilk qadam»: jismoniy rivojlanish va sog'lom turmush): tana a'zolari (rasmdagi bolaga tegib ko'rsatish), gigiyena tartibi (qo'l/tish yuvish, uxlashga tayyorgarlik — ketma-ket bosish), xavfli/xavfsiz narsalar, foydali ovqat va shirinlik, svetofor va «yo'ldan kattalar bilan o'tamiz».
- **🏺 Milliy meros**: milliy taom va buyumlar (palov, non, somsa, choynak, piyola, do'ppi, beshik, qozon — chizilgan SVG), milliy cholg'ular (doira, dutor, karnay, nay — internetsiz WebAudio sintez), bayramlar (Navro'z, Yangi yil, tug'ilgan kun, Mustaqillik), atlas naqshini davom ettirish.
- **🎒 Maktab ostonasi** (4,5 yoshdan ko'rinadi): pul sanash (1/2/5 tanga), harf va raqamni barmoq bilan yozish (yo'nalish o'qi, yashil boshlanish nuqtasi), so'z o'qish, soatni bilish (butun/yarim, analog ↔ raqamli).
- **📖 Ertaklar uyi**: Sholg'om, Bo'g'irsoq, Zumrad va Qimmat — diktor o'qiydi, animatsiyali sahnalar, oxirida 3 ta savol (dialogik o'qish). Javoblar «Ertakni tushunish» ko'nikmasiga yoziladi.
- **🏠 Uydagi topshiriqlar**: orol bosqichidan keyin real hayot vazifasi (18 ta: «3 ta qizil narsa topib kel», «paypoqlarni juftla», «10 marta sakra» …). Xaritada 🏠 tugma; bajarilgach ota-ona tasdiqlaydi → 3 yulduz + stiker.
- **🧪 Tadqiqot rejimi** (kattalar paneli): har bir topshiriq vaqti, xatolar, tashlab ketish, namuna ko'rishlar; «Muammoli joylar» avtomatik aniqlanadi; CSV eksport.
- **Ekran vaqti**: tanaffuslarga ko'z mashqlari qo'shildi; «Uxlash vaqti» (21:00–07:00) sozlamasi; limit tugashiga 2 daqiqa qolganda ogohlantirish.
- Xarita 11 ta orolga moslashtirildi (keng ekranda ilon izi, tikda zigzag); yoshga mos o'yini bo'lmagan orol ko'rinmaydi.

## v10.1 — yangi ovozlar (o'z kompyuterda, RTX 5070 Ti)
- O'zbekcha (503) va qoraqalpoqcha (503): Navoiy TTS, «warm» (iliq) uslub — «happy» uslubidagi ortiqcha kulgi olib tashlandi; Whisper'da kulgi aniqlansa urinish rad etiladi.
- Ruscha (494/503) va inglizcha (482/498): Chatterbox Multilingual, exaggeration 0.7 — jonliroq, g'amginlik yo'q. Yasalmagan bir nechta qisqa so'z eskisicha qoldi.
- Skriptlar: `mahalliy-ovoz/2_ovoz_yasash.bat` (ru/en), `4_navoiy_sokin.bat` (uz/kaa). Windows + NVIDIA, Python 3.13, torch cu128.

## v11 — ko'proq kontent va 8 ta yangi o'yin
- **Takrorlanish kamaytirildi**: har bir o'yinda yaqinda chiqqan rasm/so'z qayta tanlanmaydi (bola bo'yicha eslab qolinadi); bosqichda bir xil o'yin ketma-ket kelmaydi; o'yin turi kam orolda boshqa orollardan takrorlash topshiriqlari qo'shiladi; 3-topshiriqdan keyin diktor qisqa gapiradi.
- **Lug'at 98 → 174 so'z**: kiyimlar, qushlar, hasharotlar, dengiz jonivorlari, ovqatlar, buyumlar, sabzavot-mevalar, transport, tabiat, yovvoyi va uy hayvonlari.
- **Yangi o'yinlar**: Suzadi/cho'kadi, Magnit, Kun va tun, Tirik/jonsiz, Rang aralashtirish (Ajoyib olam); Do'kon — ro'yxatni eslab xarid qilish (Diqqat); Rasmli sudoku 3×3/4×4 (Mantiq); Kun tartibi — choy damlash, buterbrod, gul o'stirish, bog'chaga tayyorlanish (Sog'lom).
- To'plamlar kengaytirildi: bog'liqlik juftlari 16 → 39, hikoya ketma-ketligi 11 → 23, naqsh rasmlari 14 → 30, jumboq sahnalari 6 → 14, xavfli/xavfsiz, foydali ovqat, yashash joylari, transport, fasl buyumlari.
