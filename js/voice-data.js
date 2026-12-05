/* Bilimdon Bolajon — aytiladigan matnlar banki (4 til). Har bir kalit audio/<til>/<kalit>.mp3 fayliga mos.
   uz — o'zbek (lotin), ru — rus, en — ingliz, kaa — qoraqalpoq (lotin, 2016 imlosi). */
const LANGS=[{id:"uz",n:"O'zbekcha",f:"🇺🇿"},{id:"ru",n:"Русский",f:"🇷🇺"},{id:"en",n:"English",f:"🇬🇧"},{id:"kaa",n:"Qaraqalpaqsha",f:"🏳️"}];
const V={
/* --- ko'rsatmalar --- */
i_look:{uz:"Diqqat bilan qara!",ru:"Смотри внимательно!",en:"Look carefully!",kaa:"Dıqqat penen qara!"},
i_howmany_was:{uz:"Nechta edi?",ru:"Сколько было?",en:"How many were there?",kaa:"Neshe edi?"},
i_count:{uz:"Nechta? Barmog'ing bilan sanab chiq!",ru:"Сколько? Посчитай пальчиком!",en:"How many? Count them with your finger!",kaa:"Neshe? Barmaǵıń menen sanap shıq!"},
i_more:{uz:"Qaysi savatda ko'proq?",ru:"В какой корзинке больше?",en:"Which basket has more?",kaa:"Qaysı sebette kóbirek?"},
i_less:{uz:"Qaysi savatda kamroq?",ru:"В какой корзинке меньше?",en:"Which basket has fewer?",kaa:"Qaysı sebette azıraq?"},
i_numeral:{uz:"Shuncha narsa qayerda?",ru:"Где столько же предметов?",en:"Where are this many things?",kaa:"Sonsha zat qay jerde?"},
i_add:{uz:"Hammasi nechta bo'ldi?",ru:"Сколько стало всего?",en:"How many are there altogether?",kaa:"Barlıǵı neshe boldı?"},
i_sub:{uz:"Nechta qoldi?",ru:"Сколько осталось?",en:"How many are left?",kaa:"Neshe qaldı?"},
i_numline:{uz:"Bu son chiziqning qayerida turadi? Bosib ko'rsat!",ru:"Где это число на линейке? Покажи!",en:"Where does this number go on the line? Tap to show me!",kaa:"Bul san sızıqtıń qay jerinde turadı? Basıp kórset!"},
i_find_letter:{uz:"Shu harfni top:",ru:"Найди букву:",en:"Find the letter:",kaa:"Usı háripti tap:"},
i_find_lower:{uz:"Shu harfning kichigini top:",ru:"Найди такую же маленькую букву:",en:"Find the small letter for:",kaa:"Usı háriptiń kishisin tap:"},
i_initial:{uz:"Bu so'z qaysi harf bilan boshlanadi?",ru:"С какой буквы начинается это слово?",en:"Which letter does this word start with?",kaa:"Bul sóz qaysı háripten baslanadı?"},
i_show:{uz:"Ko'rsat:",ru:"Покажи:",en:"Show me:",kaa:"Kórset:"},
i_syll:{uz:"Bu so'zda nechta bo'g'in bor? Chapak chalib ko'r!",ru:"Сколько слогов в этом слове? Похлопай!",en:"How many beats are in this word? Clap it out!",kaa:"Bul sózde neshe buwın bar? Shapalaq urıp kór!"},
i_soundmatch:{uz:"Qaysi so'z ham xuddi shu tovush bilan boshlanadi?",ru:"Какое слово начинается с того же звука?",en:"Which word starts with the same sound?",kaa:"Qaysı sóz de usı dawıs penen baslanadı?"},
i_story:{uz:"Nima oldin, nima keyin? Tartib bilan bos!",ru:"Что сначала, а что потом? Нажимай по порядку!",en:"What happens first? Tap them in order!",kaa:"Ne aldın, ne keyin? Tártip penen bas!"},
i_assoc:{uz:"Bunga nima mos keladi?",ru:"Что к этому подходит?",en:"What goes with this?",kaa:"Bulǵa ne say keledi?"},
i_listen:{uz:"Diqqat bilan tingla!",ru:"Слушай внимательно!",en:"Listen carefully!",kaa:"Dıqqat penen tıńla!"},
i_corsi:{uz:"Sehrli toshlarni kuzat!",ru:"Смотри на волшебные камни!",en:"Watch the magic stones!",kaa:"Sıyqırlı taslardı baqla!"},
i_your_turn:{uz:"Endi sen! Xuddi shu tartibda bos.",ru:"Теперь ты! Нажимай в том же порядке.",en:"Your turn! Tap them in the same order.",kaa:"Endi sen! Usı tártipte bas."},
i_audmem:{uz:"So'zlarni eshit va eslab qol!",ru:"Послушай слова и запомни!",en:"Listen to the words and remember them!",kaa:"Sózlerdi esit hám eslep qal!"},
i_audmem2:{uz:"Endi rasmlarni xuddi shu tartibda bos!",ru:"Теперь нажми на картинки в том же порядке!",en:"Now tap the pictures in the same order!",kaa:"Endi súwretlerdi usı tártipte bas!"},
i_gonogo:{uz:"Kapalakni bos! Arini bosma!",ru:"Нажимай на бабочку! Пчелу не трогай!",en:"Tap the butterfly! Don't tap the bee!",kaa:"Gúbelekti bas! Hárreni baspa!"},
i_dccs_color:{uz:"Rang o'yini: rangiga qarab qutiga sol!",ru:"Игра в цвета: клади по цвету!",en:"Color game: sort them by color!",kaa:"Reń oyını: reńine qarap qutıǵa sal!"},
i_dccs_shape:{uz:"Shakl o'yini: shakliga qarab qutiga sol!",ru:"Игра в формы: клади по форме!",en:"Shape game: sort them by shape!",kaa:"Forma oyını: formasına qarap qutıǵa sal!"},
i_dccs_switch:{uz:"O'yin o'zgardi!",ru:"Игра изменилась!",en:"The game has changed!",kaa:"Oyın ózgerdi!"},
i_dccs_mix:{uz:"Oltin ramka bo'lsa, shakliga qara. Ramka bo'lmasa, rangiga qara!",ru:"Если рамка золотая, смотри на форму. Если рамки нет, смотри на цвет!",en:"With a gold frame, look at the shape. With no frame, look at the color!",kaa:"Altın ramka bolsa, formasına qara. Ramka bolmasa, reńine qara!"},
i_pairs:{uz:"Bir xil rasmlarni top!",ru:"Найди одинаковые картинки!",en:"Find the matching pictures!",kaa:"Birdey súwretlerdi tap!"},
i_pattern:{uz:"Keyingisi qaysi bo'ladi?",ru:"Что будет дальше?",en:"What comes next?",kaa:"Keyingisi qaysı boladı?"},
i_odd:{uz:"Qaysi biri ortiqcha?",ru:"Что здесь лишнее?",en:"Which one doesn't belong?",kaa:"Qaysısı artıqsha?"},
i_shadow:{uz:"Mening soyamni top!",ru:"Найди мою тень!",en:"Find my shadow!",kaa:"Meniń sayamdı tap!"},
i_ser_up:{uz:"Kichigidan kattasiga qarab bos!",ru:"Нажимай от маленького к большому!",en:"Tap from the smallest to the biggest!",kaa:"Kishkenesinen úlkenine qarap bas!"},
i_ser_down:{uz:"Kattasidan kichigiga qarab bos!",ru:"Нажимай от большого к маленькому!",en:"Tap from the biggest to the smallest!",kaa:"Úlkeninen kishkenesine qarap bas!"},
i_shapes:{uz:"Shaklni o'z joyiga sudrab qo'y!",ru:"Перетащи фигуру на её место!",en:"Drag each shape to its place!",kaa:"Formanı óz ornına súyrep qoy!"},
sp_on:{uz:"Mushuk qutining ustida turgan rasmni top!",ru:"Найди картинку, где кошка на коробке!",en:"Find the picture where the cat is on the box!",kaa:"Pıshıq qutınıń ústinde turǵan súwretti tap!"},
sp_in:{uz:"Mushuk qutining ichida turgan rasmni top!",ru:"Найди картинку, где кошка в коробке!",en:"Find the picture where the cat is in the box!",kaa:"Pıshıq qutınıń ishinde turǵan súwretti tap!"},
sp_under:{uz:"Mushuk qutining ostida turgan rasmni top!",ru:"Найди картинку, где кошка под коробкой!",en:"Find the picture where the cat is under the box!",kaa:"Pıshıq qutınıń astında turǵan súwretti tap!"},
sp_left:{uz:"Mushuk qutining chap tomonida turgan rasmni top!",ru:"Найди картинку, где кошка слева от коробки!",en:"Find the picture where the cat is to the left of the box!",kaa:"Pıshıq qutınıń shep tárepinde turǵan súwretti tap!"},
sp_right:{uz:"Mushuk qutining o'ng tomonida turgan rasmni top!",ru:"Найди картинку, где кошка справа от коробки!",en:"Find the picture where the cat is to the right of the box!",kaa:"Pıshıq qutınıń oń tárepinde turǵan súwretti tap!"},
i_emotion:{uz:"Kim ham xuddi shunday his qilyapti?",ru:"Кто чувствует то же самое?",en:"Who feels the same way?",kaa:"Kim de usınday sezimde?"},
i_situation:{uz:"U nima his qiladi?",ru:"Что он чувствует?",en:"How does he feel?",kaa:"Ol ne sezedi?"},
i_social:{uz:"Sen nima qilasan?",ru:"Что ты сделаешь?",en:"What would you do?",kaa:"Sen ne isleyseń?"},
i_trace:{uz:"Mashinani yo'l bo'ylab manzilga olib bor!",ru:"Проведи машинку по дорожке до флажка!",en:"Drive the car along the road to the flag!",kaa:"Mashinanı jol boyınsha manzilge alıp bar!"},
i_trace_start:{uz:"Mashinadan boshla!",ru:"Начни с машинки!",en:"Start at the car!",kaa:"Mashinadan basla!"},
i_dots:{uz:"Nuqtalarni birdan boshlab tartib bilan bos!",ru:"Нажимай на точки по порядку, начиная с единицы!",en:"Tap the dots in order, starting with one!",kaa:"Noqatlardı birden baslap tártip penen bas!"},
i_pop:{uz:"Pufakchalarni yorib chiq!",ru:"Лопай пузырики!",en:"Pop the bubbles!",kaa:"Kóbiklerdi jarıp shıq!"},
/* aql nazariyasi (yolg'on e'tiqod) */
tom1a:{uz:"Bu Ali. U to'pini qutiga qo'ydi va o'ynagani chiqib ketdi.",ru:"Это Али. Он положил мяч в коробку и ушёл гулять.",en:"This is Ali. He puts his ball in the box and goes out to play.",kaa:"Bul Áli. Ol topın qutıǵa salıp, oynawǵa shıǵıp ketti."},
tom1b:{uz:"Mushuk to'pni savatga olib qo'ydi.",ru:"Кошка переложила мяч в корзину.",en:"The cat moves the ball into the basket.",kaa:"Pıshıq toptı sebetke alıp qoydı."},
tom1q:{uz:"Ali qaytib keldi. U to'pini avval qayerdan qidiradi?",ru:"Али вернулся. Где он сначала будет искать мяч?",en:"Ali comes back. Where will he look for his ball first?",kaa:"Áli qaytıp keldi. Ol topın aldın qay jerden izleydi?"},
tom2a:{uz:"Mana konfet qutisi. Keling, ochib ko'ramiz.",ru:"Вот коробка конфет. Давай откроем её.",en:"Here is a candy box. Let's open it.",kaa:"Mine konfet qutısı. Kel, ashıp kóreyik."},
tom2b:{uz:"Voy! Ichida qalamlar ekan!",ru:"Ой! Внутри карандаши!",en:"Oh! There are pencils inside!",kaa:"Way! İshinde qálemler eken!"},
tom2q:{uz:"Do'sting yopiq qutini ko'rsa, ichida nima bor deb o'ylaydi?",ru:"Твой друг увидит закрытую коробку. Что, по его мнению, внутри?",en:"Your friend sees the closed box. What will your friend think is inside?",kaa:"Doslıń jabıq qutını kórse, ishinde ne bar dep oylaydı?"},
/* eshitib tushunish */
ls1:{uz:"Mushuk daraxtga chiqdi. It esa pastda qoldi.",ru:"Кошка залезла на дерево. А собака осталась внизу.",en:"The cat climbed up the tree. The dog stayed down below.",kaa:"Pıshıq terekke shıqtı. İyt bolsa tómende qaldı."},
ls1q:{uz:"Daraxtga kim chiqdi?",ru:"Кто залез на дерево?",en:"Who climbed up the tree?",kaa:"Terekke kim shıqtı?"},
ls2:{uz:"Zarina bozordan olma va non oldi.",ru:"Зарина купила на рынке яблоки и хлеб.",en:"Zarina bought apples and bread at the market.",kaa:"Zarina bazardan alma hám nan aldı."},
ls2q:{uz:"Zarina qanday meva oldi?",ru:"Какой фрукт купила Зарина?",en:"Which fruit did Zarina buy?",kaa:"Zarina qanday miywe aldı?"},
ls3:{uz:"Yomg'ir yog'di. Dilshod soyabonini oldi.",ru:"Пошёл дождь. Дильшод взял зонтик.",en:"It started to rain. Dilshod took his umbrella.",kaa:"Jawın jawdı. Dilshod qolshatırın aldı."},
ls3q:{uz:"Dilshod nimani oldi?",ru:"Что взял Дильшод?",en:"What did Dilshod take?",kaa:"Dilshod neni aldı?"},
ls4:{uz:"Quyoncha sabzi yedi, keyin uxlab qoldi.",ru:"Зайчик съел морковку и уснул.",en:"The little rabbit ate a carrot and then fell asleep.",kaa:"Qoyanshaq sabiz jedi, keyin uyıqlap qaldı."},
ls4q:{uz:"Quyoncha nima yedi?",ru:"Что съел зайчик?",en:"What did the little rabbit eat?",kaa:"Qoyanshaq ne jedi?"},
ls5:{uz:"Bolalar qor odam yasashdi va unga sabzidan burun qo'yishdi.",ru:"Дети слепили снеговика и сделали ему нос из морковки.",en:"The children built a snowman and gave it a carrot nose.",kaa:"Balalar qar adam soǵıp, oǵan sabizden murın qoydı."},
ls5q:{uz:"Bolalar nima yasashdi?",ru:"Что слепили дети?",en:"What did the children build?",kaa:"Balalar ne soqtı?"},
/* fikr-mulohaza */
f_0:{uz:"Barakalla!",ru:"Молодец!",en:"Well done!",kaa:"Barakella!"},
f_1:{uz:"Ajoyib!",ru:"Отлично!",en:"Amazing!",kaa:"Ájayıp!"},
f_2:{uz:"Qoyil!",ru:"Здорово!",en:"Great job!",kaa:"Qoyıl!"},
f_3:{uz:"Juda yaxshi!",ru:"Очень хорошо!",en:"Very good!",kaa:"Júda jaqsı!"},
f_4:{uz:"Sen buni uddalading!",ru:"У тебя получилось!",en:"You did it!",kaa:"Sen buǵan eristiń!"},
f_try:{uz:"Yana bir urinib ko'r!",ru:"Попробуй ещё раз!",en:"Try again!",kaa:"Jáne bir urınıp kór!"},
f_think:{uz:"Shoshilmasdan o'ylab ko'r!",ru:"Не спеши, подумай!",en:"Take your time and think!",kaa:"Asıqpay oylap kór!"},
f_effort:{uz:"Yaxshi harakat qilding!",ru:"Ты хорошо старался!",en:"Good try!",kaa:"Jaqsı háreket ettiń!"},
f_stage3:{uz:"Ajoyib! Hammasini to'g'ri topding!",ru:"Чудесно! Всё правильно!",en:"Wonderful! You got them all right!",kaa:"Ájayıp! Barlıǵın durıs taptıń!"},
f_stage:{uz:"Bosqich tugadi! Barakalla!",ru:"Уровень пройден! Молодец!",en:"Level complete! Well done!",kaa:"Basqısh tamamlandı! Barakella!"},
f_chest:{uz:"Voy, sandiqdan yangi stiker chiqdi!",ru:"Ух ты, в сундуке новая наклейка!",en:"Wow, a new sticker came out of the chest!",kaa:"Way, sandıqtan jańa stiker shıqtı!"},
f_badge:{uz:"Sen yangi nishon olding!",ru:"Ты получил новую медаль!",en:"You earned a new badge!",kaa:"Sen jańa belgi aldıń!"},
/* v4: syujet, yangi o'yinlar, motivatsiya */
q_story:{uz:"Yovuz bulut orollardagi sehrli kristallarni yashirib qo'ydi. Keling, ularni birga topamiz!",ru:"Злая туча спрятала волшебные кристаллы на островах. Давай найдём их вместе!",en:"A grumpy cloud hid the magic crystals on the islands. Let's find them together!",kaa:"Jaman bult atawlardaǵı sıyqırlı kristallardı jasırıp qoydı. Kel, olardı birge tabayıq!"},
q_find:{uz:"Bu orolda sehrli kristall yashiringan. Bosqichlarni o'tib, uni topamiz!",ru:"На этом острове спрятан волшебный кристалл. Пройдём уровни и найдём его!",en:"A magic crystal is hidden on this island. Let's finish the levels and find it!",kaa:"Bul atawda sıyqırlı kristall jasırınǵan. Basqıshlardı ótip, onı tabamız!"},
q_crystal:{uz:"Hurra! Sen sehrli kristallni topding!",ru:"Ура! Ты нашёл волшебный кристалл!",en:"Hooray! You found the magic crystal!",kaa:"Ura! Sen sıyqırlı kristallı taptıń!"},
i_puzzle:{uz:"Rasmni yig'! Bo'laklarni o'z joyiga qo'y.",ru:"Собери картинку! Положи кусочки на свои места.",en:"Build the picture! Put each piece in its place.",kaa:"Súwretti jıy! Bóleklerdi óz ornına qoy."},
i_maze:{uz:"Quyonchani sabzigacha olib bor!",ru:"Проведи зайчика к морковке!",en:"Help the bunny get to the carrot!",kaa:"Qoyanshaqtı sabizge shekem alıp bar!"},
i_simon:{uz:"Barabanlarni tingla va xuddi shunday chal!",ru:"Послушай барабаны и сыграй так же!",en:"Listen to the drums and play them the same way!",kaa:"Barabanlardı tıńla hám tap usınday shal!"},
i_diff:{uz:"Ikkinchi rasmda nima o'zgargan? Topib bos!",ru:"Что изменилось на второй картинке? Найди и нажми!",en:"What changed in the second picture? Find it and tap!",kaa:"Ekinshi súwrette ne ózgergen? Tawıp bas!"},
m_shop:{uz:"Sehrli do'konga xush kelibsan! Yulduzlarga chiroyli narsa tanla!",ru:"Добро пожаловать в волшебный магазин! Выбери что-нибудь за звёзды!",en:"Welcome to the magic shop! Pick something nice with your stars!",kaa:"Sıyqırlı dúkanǵa xosh keldiń! Juldızlarǵa shıraylı zat tańla!"},
m_bought:{uz:"Voy, juda chiroyli!",ru:"Ух ты, как красиво!",en:"Wow, that looks great!",kaa:"Way, júda shıraylı!"},
m_gift:{uz:"Kunlik sovg'a! Qutini och!",ru:"Подарок дня! Открой коробку!",en:"Your daily gift! Open the box!",kaa:"Kúndelik sawǵa! Qutını ash!"},
m_cert:{uz:"Tabriklayman! Sen bu orolni to'liq zabt etding!",ru:"Поздравляю! Ты полностью прошёл этот остров!",en:"Congratulations! You conquered the whole island!",kaa:"Qutlıqlayman! Sen bul atawdı tolıq jeńip aldıń!"},
m_week:{uz:"Haftalik vazifa bajarildi! Mana senga maxsus sovg'a!",ru:"Задание недели выполнено! Вот тебе особый подарок!",en:"Weekly mission complete! Here's a special prize!",kaa:"Háptelik tapsırma orınlandı! Mine saǵan ayrıqsha sawǵa!"},
/* v5: harakatli o'yinlar */
i_catcher:{uz:"Savatchani sur va mevalarni tut! Toshlardan qoch!",ru:"Двигай корзинку и лови фрукты! Камни не лови!",en:"Move the basket and catch the fruit! Watch out for rocks!",kaa:"Sebetti jıljıt hám miywelerdi tut! Taslardan qash!"},
i_smile:{uz:"Faqat xursand yuzchalarni tut!",ru:"Лови только весёлые личики!",en:"Catch only the happy faces!",kaa:"Tek quwanıshlı júzlerdi tut!"},
i_flyer:{uz:"Barmog'ing bilan Zukkoni boshqar! Yulduzlarni yig', qora bulutlardan qoch!",ru:"Веди Зукко пальцем! Собирай звёзды, облетай тучи!",en:"Guide Zukko with your finger! Grab the stars and dodge the storm clouds!",kaa:"Barmaǵıń menen Zukkonı basqar! Juldızlardı jıy, qara bultlardan qash!"},
i_whack:{uz:"Chuqurchadan chiqqan maymunchalarni tez bos! Quyonchani bosma!",ru:"Быстро нажимай на обезьянок! Зайчика не трогай!",en:"Quick, tap the monkeys! Don't tap the bunny!",kaa:"Shuqırdan shıqqan maymılshalardı tez bas! Qoyanshanı baspa!"},
i_racer:{uz:"Mashinani kerakli sonli darvozaga hayda!",ru:"Веди машину в ворота с нужным числом!",en:"Drive the car through the gate with the right number!",kaa:"Mashinanı kerekli sanlı dárwazaǵa ayda!"},
i_feed_food:{uz:"Ochko'z maxluqcha och qoldi! Unga faqat yeguliklarni ber!",ru:"Голодный монстрик хочет есть! Давай ему только еду!",en:"The hungry monster wants a snack! Feed it only food!",kaa:"Ashkóz maqluqsha ash qaldı! Oǵan tek jeytuǵın zatlardı ber!"},
i_feed_meva:{uz:"Maxluqcha endi faqat meva yeydi! Mevalarni bos!",ru:"Монстрик ест только фрукты! Нажимай на фрукты!",en:"Now the monster eats only fruit! Tap the fruit!",kaa:"Maqluqsha endi tek miywe jeydi! Miywelerdi bas!"},
i_balloon:{uz:"Bayroqchadagi shakli bor sharlarni yorib yubor!",ru:"Лопай шарики с такой же фигурой, как на флажке!",en:"Pop the balloons with the same shape as the flag!",kaa:"Bayraqshadaǵı formalı sharlardı jarıp jiber!"},
m_arcade:{uz:"O'yin parkiga xush kelibsan! Qaysi o'yinni o'ynaymiz?",ru:"Добро пожаловать в парк игр! Во что сыграем?",en:"Welcome to the game park! What shall we play?",kaa:"Oyın parkine xosh keldiń! Qaysı oyındı oynaymız?"},
a_go:{uz:"Tayyormisan? Ketdik!",ru:"Готов? Поехали!",en:"Ready? Let's go!",kaa:"Tayarsań ba? Kettik!"},
a_combo:{uz:"Zo'r seriya!",ru:"Супер серия!",en:"Super streak!",kaa:"Keremet seriya!"},
a_time:{uz:"Vaqt tugadi! Barakalla!",ru:"Время вышло! Молодец!",en:"Time's up! Well done!",kaa:"Waqıt tamam! Barakalla!"},
/* v6: o'rgatish */
a_watch:{uz:"Qara, men ko'rsataman!",ru:"Смотри, я покажу!",en:"Watch, I'll show you!",kaa:"Qara, men kórsetemen!"},
a_now:{uz:"Endi o'zing qilib ko'r!",ru:"Теперь попробуй сам!",en:"Now you try!",kaa:"Endi óziń islep kór!"},
a_tap:{uz:"Boshlash uchun ekranga bos!",ru:"Нажми на экран, чтобы начать!",en:"Tap the screen to start!",kaa:"Baslaw ushın ekranǵa bas!"},
/* v7: jonli olam, do'stcha, sovg'a, stiker sahnalari, bo'yash */
z_tick1:{uz:"Hi-hi-hi! Qitiq bo'lyapti!",ru:"Хи-хи-хи! Щекотно!",en:"Hee-hee-hee! That tickles!",kaa:"Hi-hi-hi! Qıtıq bolıp atır!"},
z_tick2:{uz:"Voy, kulgim qistadi!",ru:"Ой, мне так смешно!",en:"Oh, you make me laugh!",kaa:"Way, kúlkim keldi!"},
z_tick3:{uz:"Yana! Yana bos!",ru:"Ещё! Нажми ещё!",en:"Again! Tap again!",kaa:"Jáne! Jáne bas!"},
p_egg:{uz:"Bu sehrli tuxum! Yulduz yig'sang, ichidan do'stcha chiqadi!",ru:"Это волшебное яйцо! Собирай звёзды, и из него вылупится друг!",en:"This is a magic egg! Collect stars and a friend will hatch!",kaa:"Bul sıyqırlı máyek! Juldız jıynasań, ishinen dos shıǵadı!"},
p_hatch:{uz:"Voy! Tuxum yorildi! Bu sening yangi do'sting!",ru:"Ура! Яйцо треснуло! Это твой новый друг!",en:"Wow! The egg hatched! This is your new friend!",kaa:"Way! Máyek jarıldı! Bul seniń jańa dosıń!"},
p_grow:{uz:"Do'sting o'sdi! Uni bosib o'yna!",ru:"Твой друг подрос! Нажми на него и поиграй!",en:"Your friend has grown! Tap it to play!",kaa:"Dosıń ósti! Onı basıp oyna!"},
b_got:{uz:"Ajoyib! Sovg'a seniki!",ru:"Отлично! Подарок твой!",en:"Great! The gift is yours!",kaa:"Ájayıp! Sawǵa seniki!"},
s_scene:{uz:"Stikerlarni barmog'ing bilan surib, o'z dunyongni yarat!",ru:"Перетаскивай наклейки пальцем и создай свой мир!",en:"Drag the stickers with your finger and build your own world!",kaa:"Stikerlerdi barmaǵıń menen jıljıtıp, óz dúnyańdı jarat!"},
c_book:{uz:"Rangni tanla, keyin rasmning bir qismiga bos!",ru:"Выбери цвет и нажми на часть картинки!",en:"Pick a color, then tap a part of the picture!",kaa:"Reńdi tańla, soń súwrettiń bir bólegine bas!"},
/* oqim */
m_welcome:{uz:"Salom! Men Zukkoman. Keling, birga sayohat qilamiz!",ru:"Привет! Я Зукко. Давай отправимся в путешествие вместе!",en:"Hello! I'm Zukko. Let's go on an adventure together!",kaa:"Sálem! Men Zukkoman. Kel, birge sayaxat etemiz!"},
m_who:{uz:"Kim o'ynaydi? O'z rasmingni bos!",ru:"Кто будет играть? Нажми на свою картинку!",en:"Who is playing? Tap your picture!",kaa:"Kim oynaydı? Óz súwretińdi bas!"},
m_map:{uz:"Qaysi orolga boramiz?",ru:"На какой остров поплывём?",en:"Which island shall we visit?",kaa:"Qaysı atawǵa baramız?"},
m_daily:{uz:"Kunlik sayohat! Ketdik!",ru:"Ежедневное путешествие! Поехали!",en:"Daily adventure! Let's go!",kaa:"Kúndelik sayaxat! Kettik!"},
m_place:{uz:"Keling, tanishamiz! Bir nechta qiziq o'yin o'ynaymiz.",ru:"Давай познакомимся! Сыграем в несколько интересных игр.",en:"Let's get to know each other! We'll play a few fun games.",kaa:"Kel, tanısayıq! Bir neshe qızıqlı oyın oynaymız."},
m_place_done:{uz:"Rahmat! Endi seni yaxshi bilaman. Sayohatni boshlaymiz!",ru:"Спасибо! Теперь я знаю тебя лучше. Начинаем путешествие!",en:"Thank you! Now I know you better. Let's start the adventure!",kaa:"Raxmet! Endi seni jaqsı bilemen. Sayaxattı baslaymız!"},
m_break:{uz:"Harakat daqiqasi! Keling, biroz harakat qilamiz!",ru:"Минутка движения! Давай немного подвигаемся!",en:"Movement time! Let's move our bodies!",kaa:"Háreket minutı! Kel, azıraq háreket eteyik!"},
m_rest:{uz:"Bugun yetarli o'ynadik. Ko'zlarimiz dam olsin. Xayr!",ru:"На сегодня хватит. Пусть глазки отдохнут. Пока!",en:"That's enough play for today. Let's rest our eyes. Bye-bye!",kaa:"Búgin jeterli oynadıq. Kózlerimiz dem alsın. Xosh!"},
m_studio:{uz:"Rang qasriga xush kelibsan! Xohlagan rasmingni chiz!",ru:"Добро пожаловать в Замок красок! Рисуй что хочешь!",en:"Welcome to the Color Castle! Draw anything you like!",kaa:"Reń qorǵanına xosh keldiń! Qálegen súwretińdi sız!"},
m_saved:{uz:"Rasming saqlandi! Juda chiroyli!",ru:"Рисунок сохранён! Очень красиво!",en:"Your picture is saved! It's beautiful!",kaa:"Súwretiń saqlandı! Júda shıraylı!"},
m_locked:{uz:"Bu bosqich hali yopiq. Avval oldingisini o'yna!",ru:"Этот уровень пока закрыт. Сначала пройди предыдущий!",en:"This level is still locked. Play the one before it first!",kaa:"Bul basqısh ele jabıq. Aldın aldıńǵısın oyna!"},
m_done_btn:{uz:"Bajardim!",ru:"Готово!",en:"I did it!",kaa:"Orınladım!"},
/* orollar */
l_son:{uz:"Sonlar vodiysi",ru:"Долина чисел",en:"Number Valley",kaa:"Sanlar oypatı"},
l_nutq:{uz:"Harflar o'rmoni",ru:"Лес букв",en:"Letter Forest",kaa:"Háripler toǵayı"},
l_diqqat:{uz:"Sehrli g'or",ru:"Волшебная пещера",en:"Magic Cave",kaa:"Sıyqırlı úngir"},
l_mantiq:{uz:"Jumboq tog'lari",ru:"Горы загадок",en:"Puzzle Mountains",kaa:"Jumbaq tawları"},
l_hislar:{uz:"Do'stlik bog'i",ru:"Сад дружбы",en:"Friendship Garden",kaa:"Doslıq baǵı"},
l_motor:{uz:"Chaqqonlar ko'li",ru:"Озеро ловкости",en:"Quick Hands Lake",kaa:"Shaqqanlar kóli"},
l_ijod:{uz:"Rang qasri",ru:"Замок красок",en:"Color Castle",kaa:"Reń qorǵanı"},
/* his-tuyg'ular */
e_xursand:{uz:"Xursand",ru:"Радость",en:"Happy",kaa:"Quwanıshlı"},
e_xafa:{uz:"Xafa",ru:"Грусть",en:"Sad",kaa:"Renjigen"},
e_jahl:{uz:"Jahli chiqqan",ru:"Злость",en:"Angry",kaa:"Ashıwlanǵan"},
e_qorquv:{uz:"Qo'rqqan",ru:"Страх",en:"Scared",kaa:"Qorıqqan"},
e_hayron:{uz:"Hayron",ru:"Удивление",en:"Surprised",kaa:"Tańlanǵan"}
};
/* vaziyatlar (his-tuyg'u) */
const SIT=[
 {p:"🎁",e:"xursand",t:{uz:"U sovg'a oldi.",ru:"Ему подарили подарок.",en:"He got a present.",kaa:"Oǵan sawǵa berdi."}},
 {p:"🧸💔",e:"xafa",t:{uz:"Uning o'yinchog'i sinib qoldi.",ru:"Его игрушка сломалась.",en:"His toy broke.",kaa:"Onıń oyınshıǵı sınıp qaldı."}},
 {p:"🍦⬇️",e:"xafa",t:{uz:"Muzqaymog'i yerga tushib ketdi.",ru:"Его мороженое упало на землю.",en:"His ice cream fell on the ground.",kaa:"Muzqaymaǵı jerge túsip ketti."}},
 {p:"🐕💢",e:"qorquv",t:{uz:"Katta it qattiq vovulladi.",ru:"Большая собака громко залаяла.",en:"A big dog barked loudly.",kaa:"Úlken iyt qattı úrdi."}},
 {p:"🎂🎉",e:"xursand",t:{uz:"Bugun uning tug'ilgan kuni.",ru:"Сегодня у него день рождения.",en:"Today is his birthday.",kaa:"Búgin onıń tuwılǵan kúni."}},
 {p:"🏰👟",e:"jahl",t:{uz:"Kimdir uning qurgan qasrini buzib ketdi.",ru:"Кто-то сломал его замок из кубиков.",en:"Someone knocked down the castle he built.",kaa:"Birew onıń qurǵan qorǵanın buzıp ketti."}},
 {p:"🎈🌬️",e:"xafa",t:{uz:"Shari uchib ketdi.",ru:"Его шарик улетел.",en:"His balloon flew away.",kaa:"Sharı ushıp ketti."}},
 {p:"⛈️",e:"qorquv",t:{uz:"Qattiq momaqaldiroq gumburladi.",ru:"Громко загремел гром.",en:"There was a loud clap of thunder.",kaa:"Qattı gúldirmama gúrkiredi."}},
 {p:"🎩🐇",e:"hayron",t:{uz:"Sehrgar shlyapadan quyon chiqardi.",ru:"Фокусник достал из шляпы кролика.",en:"A magician pulled a rabbit out of a hat.",kaa:"Sıyqırshı shlyapadan qoyan shıǵardı."}},
 {p:"👫⚽",e:"xursand",t:{uz:"U do'sti bilan to'p o'ynayapti.",ru:"Он играет в мяч с другом.",en:"He is playing ball with his friend.",kaa:"Ol dosı menen top oynap atır."}},
 {p:"🚂✋",e:"jahl",t:{uz:"Uning o'yinchog'ini tortib olishdi.",ru:"У него отобрали игрушку.",en:"Someone grabbed his toy away.",kaa:"Onıń oyınshıǵın tartıp aldı."}},
 {p:"🎁🦋",e:"hayron",t:{uz:"Qutini ochsa, ichidan kapalak uchib chiqdi.",ru:"Он открыл коробку, а оттуда вылетела бабочка.",en:"He opened a box and a butterfly flew out.",kaa:"Qutını ashsa, ishinen gúbelek ushıp shıqtı."}},
 {p:"🌑",e:"qorquv",t:{uz:"U qorong'i xonada yolg'iz qoldi.",ru:"Он остался один в тёмной комнате.",en:"He is alone in a dark room.",kaa:"Ol qarańǵı bólmede jalǵız qaldı."}},
 {p:"🐶❤️",e:"xursand",t:{uz:"Kuchukcha unga yugurib keldi.",ru:"К нему подбежал щенок.",en:"A puppy ran up to him.",kaa:"Kúshik oǵan juwırıp keldi."}}
];
/* ijtimoiy vaziyatlar: [emoji, matn, to'g'ri(1)/noto'g'ri(0)] */
const SOC=[
 {p:"🧒🤕",t:{uz:"Do'sting yiqilib tushdi.",ru:"Твой друг упал.",en:"Your friend fell down.",kaa:"Doslıń jıǵılıp tústi."},o:[["🤝",1,{uz:"Yordam beraman",ru:"Помогу ему",en:"I'll help",kaa:"Járdem beremen"}],["😂",0,{uz:"Kulaman",ru:"Посмеюсь",en:"I'll laugh",kaa:"Kúlemen"}],["🙈",0,{uz:"E'tibor bermayman",ru:"Не обращу внимания",en:"I'll ignore it",kaa:"Itibar bermeymen"}]]},
 {p:"🍎👧👦",t:{uz:"Bitta olma bor, ikkalangiz ham xohlaysiz.",ru:"Яблоко одно, а хотите вы оба.",en:"There is one apple and you both want it.",kaa:"Bir alma bar, ekewińiz de qáleysiz."},o:[["🔪",1,{uz:"Bo'lishaman",ru:"Поделюсь",en:"I'll share it",kaa:"Bólisemen"}],["😠",0,{uz:"Tortib olaman",ru:"Отниму",en:"I'll grab it",kaa:"Tartıp alaman"}],["😭",0,{uz:"Yig'layman",ru:"Заплачу",en:"I'll cry",kaa:"Jılayman"}]]},
 {p:"🆕🧒",t:{uz:"Guruhga yangi bola keldi.",ru:"В группу пришёл новый ребёнок.",en:"A new child joined the group.",kaa:"Toparǵa jańa bala keldi."},o:[["👋",1,{uz:"O'ynashga chaqiraman",ru:"Позову играть",en:"I'll invite them to play",kaa:"Oynawǵa shaqıraman"}],["🙅",0,{uz:"U bilan o'ynamayman",ru:"Не буду с ним играть",en:"I won't play with them",kaa:"Onıń menen oynamayman"}],["😝",0,{uz:"Masxara qilaman",ru:"Буду дразнить",en:"I'll tease them",kaa:"Masqaralayman"}]]},
 {p:"🖼️✨",t:{uz:"Do'stingning rasmi chiroyli chiqdi.",ru:"Твой друг красиво нарисовал.",en:"Your friend drew a lovely picture.",kaa:"Doslıńnıń súwreti shıraylı shıqtı."},o:[["👏",1,{uz:"Maqtayman",ru:"Похвалю",en:"I'll praise it",kaa:"Maqtayman"}],["😒",0,{uz:"Yomon deyman",ru:"Скажу, что плохо",en:"I'll say it's bad",kaa:"Jaman deymen"}],["🖍️",0,{uz:"Ustidan chizaman",ru:"Порисую поверх",en:"I'll scribble on it",kaa:"Ústinen sızaman"}]]},
 {p:"🧸🧸🧸",t:{uz:"O'yinchoqlarni sochib tashlading.",ru:"Ты разбросал игрушки.",en:"You left your toys all over the floor.",kaa:"Oyınshıqlardı shashıp tasladıń."},o:[["🧺",1,{uz:"Yig'ishtiraman",ru:"Уберу их",en:"I'll tidy up",kaa:"Jıynastıraman"}],["🏃",0,{uz:"Qochib ketaman",ru:"Убегу",en:"I'll run away",kaa:"Qashıp ketemen"}],["🙈",0,{uz:"Yashirinaman",ru:"Спрячусь",en:"I'll hide",kaa:"Jasırınaman"}]]},
 {p:"😢👦",t:{uz:"Bilmasdan do'stingni xafa qilib qo'yding.",ru:"Ты случайно обидел друга.",en:"You accidentally upset your friend.",kaa:"Bilmesten doslıńdı renjitip qoydıń."},o:[["🙏",1,{uz:"Kechirim so'rayman",ru:"Извинюсь",en:"I'll say sorry",kaa:"Keshirim soraymán"}],["😏",0,{uz:"Kulib qo'yaman",ru:"Посмеюсь",en:"I'll laugh",kaa:"Kúlip qoyaman"}],["🤷",0,{uz:"Indamayman",ru:"Промолчу",en:"I'll say nothing",kaa:"Ún qatpayman"}]]},
 {p:"🛝👧👦",t:{uz:"Tepalikka navbat bor.",ru:"На горку очередь.",en:"There is a line for the slide.",kaa:"Tóbeshikke gezek bar."},o:[["⏳",1,{uz:"Navbatimni kutaman",ru:"Подожду своей очереди",en:"I'll wait my turn",kaa:"Gezegimdi kútemen"}],["💪",0,{uz:"Itarib o'taman",ru:"Растолкаю всех",en:"I'll push past",kaa:"Iytere ótemen"}],["📢",0,{uz:"Baqiraman",ru:"Буду кричать",en:"I'll shout",kaa:"Baqıraman"}]]},
 {p:"👩😩",t:{uz:"Onang charchab qoldi.",ru:"Мама устала.",en:"Your mom is tired.",kaa:"Anań sharshap qaldı."},o:[["🧹",1,{uz:"Yordam beraman",ru:"Помогу ей",en:"I'll help her",kaa:"Járdem beremen"}],["📢",0,{uz:"Shovqin qilaman",ru:"Буду шуметь",en:"I'll be noisy",kaa:"Shawqım shıǵaraman"}],["🙄",0,{uz:"Parvo qilmayman",ru:"Мне всё равно",en:"I won't care",kaa:"Pariqım joq"}]]},
 {p:"😡",t:{uz:"Jahling chiqib ketdi.",ru:"Ты очень разозлился.",en:"You feel very angry.",kaa:"Ashıwıń keldi."},o:[["🌬️",1,{uz:"Chuqur nafas olaman",ru:"Глубоко подышу",en:"I'll take deep breaths",kaa:"Tereń dem alaman"}],["👊",0,{uz:"Uraman",ru:"Ударю",en:"I'll hit",kaa:"Uraman"}],["🧱",0,{uz:"Narsalarni otaman",ru:"Буду кидать вещи",en:"I'll throw things",kaa:"Zatlardı ılaqtıraman"}]]}
];
const MOVES=[
 ["🐸",{uz:"Qurbaqadek joyingda besh marta sakra!",ru:"Попрыгай пять раз, как лягушка!",en:"Jump five times like a frog!",kaa:"Baqaday ornıńda bes ret sekir!"}],
 ["🦩",{uz:"Laylakdek bir oyoqda tur!",ru:"Постой на одной ноге, как аист!",en:"Stand on one leg like a stork!",kaa:"Láylektey bir ayaqta tur!"}],
 ["☀️",{uz:"Qo'llaringni yuqoriga cho'z, quyoshga yet!",ru:"Потянись вверх, достань до солнышка!",en:"Stretch up high and reach for the sun!",kaa:"Qollarıńdı joqarı sozıp, quyashqa jet!"}],
 ["🐻",{uz:"Ayiqdek to'rt oyoqlab yur!",ru:"Походи на четвереньках, как медведь!",en:"Walk on all fours like a bear!",kaa:"Ayıwday tórt ayaqlap júr!"}],
 ["🦋",{uz:"Kapalakdek qo'llaringni qoq!",ru:"Помаши руками, как бабочка!",en:"Flap your arms like a butterfly!",kaa:"Gúbelektey qollarıńdı qaq!"}],
 ["🌸",{uz:"Gulni hidla, shamni puflab o'chir. Uch marta!",ru:"Понюхай цветок, задуй свечку. Три раза!",en:"Smell the flower, blow out the candle. Three times!",kaa:"Gúldi iyisle, shamdı úrlep óshir. Úsh ret!"}],
 ["🌳",{uz:"Daraxtdek tik tur va shamolda chayqal!",ru:"Встань, как дерево, и качайся на ветру!",en:"Stand tall like a tree and sway in the wind!",kaa:"Terektey tik tur hám samalda terbel!"}],
 ["🐈",{uz:"Mushukdek kerishib cho'zil!",ru:"Потянись, как кошка!",en:"Stretch like a cat!",kaa:"Pıshıqtay kerilip sozıl!"}],
 ["🏃",{uz:"Joyingda tez-tez yugur!",ru:"Побегай на месте!",en:"Run on the spot!",kaa:"Ornıńda tez-tez juwır!"}],
 ["👏",{uz:"Qarsak chal: bir, ikki, uch!",ru:"Похлопай: раз, два, три!",en:"Clap your hands: one, two, three!",kaa:"Shapalaq ur: bir, eki, úsh!"}],
 ["🐢",{uz:"Toshbaqadek sekin-sekin yur!",ru:"Иди медленно, как черепаха!",en:"Walk slowly like a turtle!",kaa:"Tasbaqaday aqırın júr!"}],
 ["🤸",{uz:"Qo'llaringni yonga yoy va aylan!",ru:"Разведи руки в стороны и покружись!",en:"Spread your arms and spin around!",kaa:"Qollarıńdı jayıp aylan!"}]
];
/* lug'at: id, emoji, kategoriya, [uz, ru, en, kaa], ingliz bo'g'inlari */
const LEX=[
 ["apple","🍎","meva",["olma","яблоко","apple","alma"],2],["banana","🍌","meva",["banan","банан","banana","banan"],3],["grapes","🍇","meva",["uzum","виноград","grapes","júzim"],1],["pear","🍐","meva",["nok","груша","pear","almurt"],1],["melon","🍉","meva",["tarvuz","арбуз","watermelon","qarbız"],4],["lemon","🍋","meva",["limon","лимон","lemon","limon"],2],
 ["carrot","🥕","sabzavot",["sabzi","морковь","carrot","sabiz"],2],["tomato","🍅","sabzavot",["pomidor","помидор","tomato","pomidor"],3],
 ["bread","🍞","ovqat",["non","хлеб","bread","nan"],1],["milk","🥛","ovqat",["sut","молоко","milk","sút"],1],["egg","🥚","ovqat",["tuxum","яйцо","egg","máyek"],1],["honey","🍯","ovqat",["asal","мёд","honey","bal"],2],["cake","🎂","ovqat",["tort","торт","cake","tort"],1],["icecream","🍦","ovqat",["muzqaymoq","мороженое","ice cream","muzqaymaq"],3],
 ["cat","🐱","uy",["mushuk","кошка","cat","pıshıq"],1],["dog","🐶","uy",["it","собака","dog","iyt"],1],["cow","🐮","uy",["sigir","корова","cow","sıyır"],1],["horse","🐴","uy",["ot","лошадь","horse","at"],1],["sheep","🐑","uy",["qo'y","овца","sheep","qoy"],1],["hen","🐔","uy",["tovuq","курица","hen","tawıq"],1],["goat","🐐","uy",["echki","коза","goat","eshki"],1],["duck","🦆","uy",["o'rdak","утка","duck","úyrek"],1],["rooster","🐓","uy",["xo'roz","петух","rooster","qoraz"],2],
 ["fish","🐟","dengiz",["baliq","рыба","fish","balıq"],1],["bird","🐦","qush",["qush","птица","bird","qus"],1],["owl","🦉","qush",["boyqush","сова","owl","úki"],1],
 ["elephant","🐘","yovvoyi",["fil","слон","elephant","pil"],3],["lion","🦁","yovvoyi",["sher","лев","lion","arıslan"],2],["bear","🐻","yovvoyi",["ayiq","медведь","bear","ayıw"],1],["rabbit","🐰","yovvoyi",["quyon","заяц","rabbit","qoyan"],2],["fox","🦊","yovvoyi",["tulki","лиса","fox","túlki"],1],["monkey","🐵","yovvoyi",["maymun","обезьяна","monkey","meymun"],2],["zebra","🦓","yovvoyi",["zebra","зебра","zebra","zebra"],2],["giraffe","🦒","yovvoyi",["jirafa","жираф","giraffe","jiraf"],2],
 ["bee","🐝","hasharot",["asalari","пчела","bee","hárre"],1],["butterfly","🦋","hasharot",["kapalak","бабочка","butterfly","gúbelek"],3],["turtle","🐢","yovvoyi",["toshbaqa","черепаха","turtle","tasbaqa"],2],
 ["car","🚗","transport",["mashina","машина","car","mashina"],1],["bus","🚌","transport",["avtobus","автобус","bus","avtobus"],1],["plane","✈️","transport",["samolyot","самолёт","airplane","samolyot"],2],["train","🚂","transport",["poyezd","поезд","train","poezd"],1],["bike","🚲","transport",["velosiped","велосипед","bicycle","velosiped"],3],
 ["house","🏠","joy",["uy","дом","house","úy"],1],["tree","🌳","tabiat",["daraxt","дерево","tree","terek"],1],["flower","🌸","tabiat",["gul","цветок","flower","gúl"],2],["sun","☀️","tabiat",["quyosh","солнце","sun","quyash"],1],["moon","🌙","tabiat",["oy","луна","moon","ay"],1],["star","⭐","tabiat",["yulduz","звезда","star","juldız"],1],["cloud","☁️","tabiat",["bulut","облако","cloud","bult"],1],["rain","🌧️","tabiat",["yomg'ir","дождь","rain","jawın"],1],["snow","❄️","tabiat",["qor","снег","snow","qar"],1],["water","💧","tabiat",["suv","вода","water","suw"],2],["fire","🔥","tabiat",["olov","огонь","fire","ot"],1],
 ["ball","⚽","buyum",["to'p","мяч","ball","top"],1],["book","📖","buyum",["kitob","книга","book","kitap"],1],["pencil","✏️","buyum",["qalam","карандаш","pencil","qálem"],2],["spoon","🥄","buyum",["qoshiq","ложка","spoon","qasıq"],1],["teapot","🫖","buyum",["choynak","чайник","teapot","shaynek"],2],["umbrella","☂️","buyum",["soyabon","зонт","umbrella","qolshatır"],3],["key","🔑","buyum",["kalit","ключ","key","gilt"],1],["balloon","🎈","buyum",["shar","шарик","balloon","shar"],2],["drum","🥁","buyum",["baraban","барабан","drum","baraban"],1],["gift","🎁","buyum",["sovg'a","подарок","present","sawǵa"],2],["hat","🧢","kiyim",["shapka","шапка","hat","bórik"],1],["dress","👗","kiyim",["ko'ylak","платье","dress","kóylek"],1],["shoe","👟","kiyim",["oyoq kiyim","ботинок","shoe","ayaq kiyim"],1],
 ["hand","✋","tana",["qo'l","рука","hand","qol"],1],["eye","👁️","tana",["ko'z","глаз","eye","kóz"],1],["ear","👂","tana",["quloq","ухо","ear","qulaq"],1],["tooth","🦷","tana",["tish","зуб","tooth","tis"],1],
 ["snowman","⛄","tabiat",["qor odam","снеговик","snowman","qar adam"],2],["basket","🧺","buyum",["savat","корзина","basket","sebet"],2],["box","📦","buyum",["quti","коробка","box","qutı"],1],["candy","🍬","ovqat",["konfet","конфета","candy","konfet"],2]
];
/* alifbo: [harf (ko'rinishi), kichik harf, aytilishi] */
const ALPH={
 uz:[["A","a","a harfi"],["B","b","be harfi"],["D","d","de harfi"],["E","e","e harfi"],["F","f","fe harfi"],["G","g","ge harfi"],["H","h","he harfi"],["I","i","i harfi"],["J","j","je harfi"],["K","k","ke harfi"],["L","l","le harfi"],["M","m","me harfi"],["N","n","ne harfi"],["O","o","o harfi"],["P","p","pe harfi"],["Q","q","qe harfi"],["R","r","re harfi"],["S","s","se harfi"],["T","t","te harfi"],["U","u","u harfi"],["V","v","ve harfi"],["X","x","xe harfi"],["Y","y","ye harfi"],["Z","z","ze harfi"],["O'","o'","o' harfi"],["G'","g'","g'e harfi"],["Sh","sh","she harfi"],["Ch","ch","che harfi"]],
 ru:[["А","а","а"],["Б","б","бэ"],["В","в","вэ"],["Г","г","гэ"],["Д","д","дэ"],["Е","е","е"],["Ж","ж","жэ"],["З","з","зэ"],["И","и","и"],["К","к","ка"],["Л","л","эль"],["М","м","эм"],["Н","н","эн"],["О","о","о"],["П","п","пэ"],["Р","р","эр"],["С","с","эс"],["Т","т","тэ"],["У","у","у"],["Ф","ф","эф"],["Х","х","ха"],["Ц","ц","цэ"],["Ч","ч","че"],["Ш","ш","ша"],["Ы","ы","ы"],["Э","э","э"],["Ю","ю","ю"],["Я","я","я"]],
 en:[["A","a","ay"],["B","b","bee"],["C","c","see"],["D","d","dee"],["E","e","ee"],["F","f","eff"],["G","g","gee"],["H","h","aitch"],["I","i","eye"],["J","j","jay"],["K","k","kay"],["L","l","el"],["M","m","em"],["N","n","en"],["O","o","oh"],["P","p","pee"],["R","r","ar"],["S","s","ess"],["T","t","tee"],["U","u","you"],["V","v","vee"],["W","w","double you"],["Z","z","zee"]],
 kaa:[["A","a","a"],["Á","á","á"],["B","b","be"],["D","d","de"],["E","e","e"],["G","g","ge"],["Ǵ","ǵ","ǵe"],["J","j","je"],["K","k","ke"],["Q","q","qa"],["L","l","le"],["M","m","me"],["N","n","ne"],["O","o","o"],["Ó","ó","ó"],["P","p","pe"],["R","r","re"],["S","s","se"],["T","t","te"],["U","u","u"],["Ú","ú","ú"],["Í","ı","ı"],["I","i","i"],["Sh","sh","she"],["Y","y","ye"],["Z","z","ze"],["X","x","xa"],["H","h","ha"]]
};
const NUMW={uz:["nol","bir","ikki","uch","to'rt","besh","olti","yetti","sakkiz","to'qqiz","o'n","o'n bir","o'n ikki","o'n uch","o'n to'rt","o'n besh","o'n olti","o'n yetti","o'n sakkiz","o'n to'qqiz","yigirma"],
 ru:["ноль","один","два","три","четыре","пять","шесть","семь","восемь","девять","десять","одиннадцать","двенадцать","тринадцать","четырнадцать","пятнадцать","шестнадцать","семнадцать","восемнадцать","девятнадцать","двадцать"],
 en:["zero","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve","thirteen","fourteen","fifteen","sixteen","seventeen","eighteen","nineteen","twenty"],
 kaa:["nol","bir","eki","úsh","tórt","bes","altı","jeti","segiz","toǵız","on","on bir","on eki","on úsh","on tórt","on bes","on altı","on jeti","on segiz","on toǵız","jigirma"]};
/* Barcha audio kalitlari va matnlari (generator va pleyer uchun) */
function voiceItems(lang){const it=[];const L=["uz","ru","en","kaa"].indexOf(lang);
 for(const[k,v]of Object.entries(V))it.push([k,v[lang]]);
 SIT.forEach((s,i)=>it.push(["st_"+i,s.t[lang]]));
 SOC.forEach((s,i)=>{it.push(["so_"+i,s.t[lang]]);s.o.forEach((o,j)=>it.push([`so_${i}_${j}`,o[2][lang]]))});
 MOVES.forEach((m,i)=>it.push(["mv_"+i,m[1][lang]]));
 LEX.forEach(w=>it.push(["w_"+w[0],w[3][L]]));
 ALPH[lang].forEach(a=>it.push(["ab_"+a[0],a[2]]));
 NUMW[lang].forEach((n,i)=>it.push(["n_"+i,n]));
 return it}
if(typeof module!=="undefined")module.exports={V,SIT,SOC,MOVES,LEX,ALPH,NUMW,LANGS,voiceItems};
