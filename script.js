const stages = [
    [
        ["Suv", "вода"], ["Non", "хлеб"], ["Uy", "дом"], ["Men", "я"], ["Sen", "ты"],
        ["Daftar", "тетрадь"], ["Qalam", "ручка"], ["Kitob", "книга"], ["Maktab", "школа"],
        ["Do‘st", "друг"], ["Mama", "мама"], ["Ota", "папа"], ["Qiz", "девочка"], ["O‘g‘il", "мальчик"],
        ["Kun", "день"], ["Tun", "ночь"], ["Yaxshi", "хорошо"], ["Rahmat", "спасибо"], ["Salom", "привет"], ["Xayr", "пока"]
    ],
    [
        ["Olma", "яблоко"], ["Sut", "молоко"], ["Choy", "чай"], ["Qahva", "кофе"], ["Tuz", "соль"],
        ["Shakar", "сахар"], ["Piyoz", "лук"], ["Kartoshka", "картошка"], ["Sabzi", "морковь"], ["Banan", "банан"],
        ["Uzum", "виноград"], ["Limon", "лимон"], ["Ko‘cha", "улица"], ["Avtobus", "автобус"], ["Mashina", "машина"],
        ["Bekat", "остановка"], ["Bilet", "билет"], ["Jamoat", "общественный"], ["Bor", "есть"], ["Yo‘q", "нет"],
        ["Torta", "торт"], ["Shokolad", "шоколад"]
    ],
    [
        ["Bugun", "сегодня"], ["Erta", "завтра"], ["Kecha", "вчера"], ["Ertalab", "утром"], ["Kunduzi", "днём"],
        ["Kechqurun", "вечером"], ["Hozir", "сейчас"], ["Vaqt", "время"], ["Soat", "час"], ["Daqiqa", "минута"],
        ["Rang", "цвет"], ["Qizil", "красный"], ["Ko‘k", "синий"], ["Yashil", "зелёный"], ["Sariq", "жёлтый"],
        ["Qora", "чёрный"], ["Oq", "белый"], ["Issiq", "теплый"], ["Sovuq", "холодный"], ["Katta", "большой"],
        ["Kichik", "маленький"], ["Uzun", "длинный"], ["Qisqa", "короткий"], ["Tez", "быстро"]
    ],
    [
        ["Qayerda", "где"], ["Nima", "что"], ["Kim", "кто"], ["Qachon", "когда"], ["Nega", "почему"],
        ["Qanday", "как"], ["Qancha", "сколько"], ["Chap", "левый"], ["O‘ng", "правый"], ["To‘g‘ri", "прямо"],
        ["Darvoz", "дверь"], ["Daryoz", "окно"], ["Stol", "стол"], ["Kursi", "стул"], ["Xona", "комната"],
        ["Bino", "здание"], ["Kiyim", "одежда"], ["Shim", "брюки"], ["Ko‘ylak", "платье"], ["Poyabzal", "обувь"],
        ["Ko‘prik", "мост"], ["Maydon", "площадь"], ["Bosh", "голова"], ["Qo‘l", "рука"], ["Oyoq", "нога"], ["Oy", "луна"]
    ],
    [
        ["Sog‘", "здоровый"], ["Sog‘ay", "выздороветь"], ["Kasallik", "болезнь"], ["Shifokor", "врач"],
        ["Dori", "лекарство"], ["Kuyish", "жечь"], ["Aql", "ум"], ["Baxt", "счастье"], ["Muhabbat", "любовь"],
        ["Oilaviy", "семейный"], ["To‘y", "свадьба"], ["Ism", "имя"], ["Familiya", "фамилия"], ["Manzil", "адрес"],
        ["Telefon", "телефон"], ["Xabar", "сообщение"], ["Qiziqarli", "интересный"], ["Oson", "легкий"],
        ["Qiyin", "трудный"], ["Umid", "надежда"], ["Yurak", "сердце"], ["Tish", "зуб"], ["Burun", "нос"], ["Ko‘z", "глаз"],
        ["Quloq", "ухо"], ["Qo‘rqish", "бояться"], ["Quvonch", "радость"], ["Tinchlik", "мир"]
    ],
    [
        ["Nonvoy", "пекарь"], ["Shifokor", "врач"], ["O‘qituvchi", "учитель"], ["Haydovchi", "водитель"], ["Politsiya", "полиция"],
        ["Do‘kon", "магазин"], ["Bozor", "рынок"], ["Narx", "цена"], ["Pul", "деньги"], ["Hamyon", "кошелек"],
        ["Chek", "чек"], ["Pochta", "почта"], ["Bank", "банк"], ["Ish", "работа"], ["Ofis", "офис"],
        ["Bino", "здание"], ["Lift", "лифт"], ["Xizmat", "услуга"], ["Mijoz", "клиент"], ["Tovar", "товар"],
        ["Xodim", "сотрудник"], ["Hisobot", "отчёт"], ["Majlis", "встреча"], ["Telefon", "телефон"], ["Xat", "письмо"],
        ["Kalendar", "календарь"], ["Reja", "план"], ["Vazifa", "задача"], ["Tadbirkor", "предприниматель"], ["Ishxonaga", "на работу"]
    ],
    [
        ["Tabiat", "природа"], ["Daraxt", "дерево"], ["Gul", "цветок"], ["O‘rmon", "лес"], ["Daryo", "река"],
        ["Ko‘l", "озеро"], ["Dengiz", "море"], ["Tog‘", "гора"], ["Osmon", "небо"], ["Bulut", "облако"],
        ["Quyosh", "солнце"], ["Yomg‘ir", "дождь"], ["Qor", "снег"], ["Shamol", "ветер"], ["Quyosh nur", "солнечный свет"],
        ["Hayvon", "животное"], ["It", "собака"], ["Mushuk", "кошка"], ["Quyon", "кролик"], ["Qo‘y", "овца"],
        ["Sigir", "корова"], ["Ot", "лошадь"], ["Qush", "птица"], ["Baliq", "рыба"], ["Arslon", "лев"],
        ["Maysazor", "лужайка"], ["Barg", "лист"], ["Ildiz", "корень"], ["Yer", "земля"], ["Havo", "воздух"], ["Tosh", "камень"],
        ["Dala", "поле"], ["Bog‘", "сад"]
    ],
    [
        ["Ovqat", "еда"], ["Nonushta", "завтрак"], ["Tushlik", "обед"], ["Kechki ovqat", "ужин"], ["Laziz", "вкусный"],
        ["Achchiq", "горький"], ["Shirin", "сладкий"], ["Tuzli", "солёный"], ["Nordir", "кислый"], ["Issiq", "горячий"],
        ["Sovuq", "холодный"], ["Guruch", "рис"], ["Go‘sht", "мясо"], ["Baliq", "рыба"], ["Tovuq", "курица"],
        ["Tuxum", "яйцо"], ["Zardob", "жёлток"], ["Pechenye", "печенье"], ["Konfet", "конфета"], ["Muzqaymoq", "мороженое"],
        ["Sous", "соус"], ["Un", "мука"], ["Bodroq", "холодец"], ["Sho‘rva", "суп"], ["Salat", "салат"],
        ["Choynak", "чайник"], ["Tarelka", "тарелка"], ["Kosа", "чашка"], ["Qo‘shiqlar", "ложка"], ["Vilka", "вилка"],
        ["Pichoq", "нож"], ["Stakan", "стакан"], ["Idish", "посуда"], ["Pishirgich", "духовка"], ["Gaz plita", "газовая плита"],
        ["Tovoq", "сковорода"], ["Sovutgich", "холодильник"]
    ],
    [
        ["Uy jihozi", "мебель"], ["Kreslo", "кресло"], ["Divan", "диван"], ["Yotoq", "кровать"], ["Shkaf", "шкаф"],
        ["Eski", "старый"], ["Yangi", "новый"], ["Zirak", "умный"], ["Ayrim", "некоторый"], ["Barcha", "все"],
        ["Tashqarida", "снаружи"], ["Ichida", "внутри"], ["Yonida", "рядом"], ["Orqasida", "сзади"], ["Oldida", "впереди"],
        ["Ustida", "на"], ["Pastida", "под"], ["Ichkarida", "внутри"], ["Atrofida", "вокруг"], ["Yaqin", "близко"],
        ["Uzoq", "далеко"], ["Tepada", "наверху"], ["Pastda", "внизу"], ["O‘ngda", "справа"], ["Chapda", "слева"],
        ["Ko‘cha", "улица"], ["Avtoulov", "автомобиль"], ["Poyezd", "поезд"], ["Samolyot", "самолёт"], ["Kema", "корабль"],
        ["Velosiped", "велосипед"], ["Taksi", "такси"], ["Metro", "метро"], ["Aeroport", "аэропорт"], ["Sutka", "сутки"],
        ["Hafta", "неделя"], ["Oy", "месяц"]
    ],
    [
        ["His-tuyg‘u", "чувство"], ["Quvonch", "радость"], ["Qayg‘u", "печаль"], ["Xafa", "грустный"], ["Xursand", "счастливый"],
        ["Xavotir", "беспокойство"], ["Qo‘rquv", "страх"], ["G‘azab", "гнев"], ["Hayajon", "волнение"], ["Ishonch", "доверие"],
        ["Begona", "чужой"], ["Yaqin", "близкий"], ["Mehribon", "добрый"], ["Yomon", "плохой"], ["Mehnatkash", "трудолюбивый"],
        ["Dangasa", "ленивый"], ["Dalja", "смелый"], ["Xayol", "мечта"], ["Orzu", "желание"], ["Umr", "жизнь"],
        ["Kelajak", "будущее"], ["O‘tmiş", "прошлое"], ["Ishonish", "верить"], ["Yodlash", "запоминать"], ["Tushunish", "понимать"],
        ["Bilish", "знать"], ["Ko‘rish", "видеть"], ["Eshitish", "слышать"], ["Aytilish", "говорить"], ["So‘rash", "спрашивать"],
        ["Javob", "ответ"], ["Savol", "вопрос"], ["Muammo", "проблема"], ["Yechim", "решение"], ["Maqsad", "цель"],
        ["Muvaffaqiyat", "успех"], ["Xato", "ошибка"], ["Takrorlash", "повторять"], ["O‘rganish", "учиться"], ["O‘qish", "читать"]
    ],
    [
        ["Sport", "спорт"], ["Yugurish", "бег"], ["Suzish", "плавание"], ["O‘yin", "игра"], ["Jamoa", "команда"],
        ["G‘alaba", "победа"], ["Mag‘lubiyat", "поражение"], ["Musobaqa", "соревнование"], ["Murabbiy", "тренер"], ["Sog‘lom", "здоровый"],
        ["Mashq", "упражнение"], ["Zal", "зал"], ["Koptok", "мяч"], ["Darvoza", "ворота"], ["Futbol", "футбол"],
        ["Basketbol", "баскетбол"], ["Tennis", "теннис"], ["Shaxmat", "шахматы"], ["Velosport", "велоспорт"], ["Cho‘zilish", "растяжка"],
        ["Tana", "тело"], ["Muskul", "мышца"], ["Kasallik", "болезнь"], ["Dori", "лекарство"], ["Shifokor", "врач"],
        ["Tibbiyot", "медицина"], ["Sog‘liq", "здоровье"], ["Uyqu", "сон"], ["Qofiya", "ритм"], ["Oziq", "пища"],
        ["Vitamin", "витамин"], ["Suv", "вода"], ["Temir", "железо"], ["Yurish", "ходьба"], ["Dam olish", "отдых"],
        ["Nafas", "дыхание"], ["Harorat", "температура"], ["Bosim", "давление"], ["Shimol", "север"], ["Janub", "юг"],
        ["Sharq", "восток"], ["G‘arb", "запад"]
    ],
    [
        ["Texnologiya", "технология"], ["Kompyuter", "компьютер"], ["Noutbuk", "ноутбук"], ["Planshet", "планшет"], ["Smartfon", "смартфон"],
        ["Ekran", "экран"], ["Klaviatura", "клавиатура"], ["Sichqoncha", "мышь"], ["Printer", "принтер"], ["Internet", "интернет"],
        ["Sayt", "сайт"], ["Ilova", "приложение"], ["Xabar", "сообщение"], ["Dunyo", "мир"], ["Tarmoq", "сеть"],
        ["Parol", "пароль"], ["Login", "логин"], ["Fayl", "файл"], ["Papka", "папка"], ["Ma’lumot", "данные"],
        ["Kamera", "камера"], ["Video", "видео"], ["Rasm", "фотография"], ["Mikrofon", "микрофон"], ["Ovoz", "звук"],
        ["Akkaunt", "аккаунт"], ["Xabar", "уведомление"], ["Yangilik", "новость"], ["Yuklash", "загрузить"], ["Saqlash", "сохранить"],
        ["O‘chirish", "удалить"], ["Tahrirlash", "редактировать"], ["Yuborish", "отправить"], ["Qidirish", "поиск"], ["Xavfsizlik", "безопасность"],
        ["Kod", "код"], ["Dastur", "программа"], ["Server", "сервер"], ["Zaxira", "резервная копия"], ["Yangilash", "обновить"],
        ["Ulash", "подключить"], ["Uzish", "отключить"], ["Quvvat", "заряд"], ["Kabel", "кабель"], ["Signal", "сигнал"]
    ],
    [
        ["Madaniyat", "культура"], ["San’at", "искусство"], ["Musiqa", "музыка"], ["Qo‘shiq", "песня"], ["Ashulachi", "певец"],
        ["Teatr", "театр"], ["Kino", "кино"], ["Aktyor", "актёр"], ["Rejissyor", "режиссёр"], ["Tasvir", "образ"],
        ["Rassom", "художник"], ["Kartina", "картина"], ["Haykal", "скульптура"], ["Muzey", "музей"], ["Ko‘rgazma", "выставка"],
        ["Klassik", "классический"], ["Zamonaviy", "современный"], ["Adabiyot", "литература"], ["She’r", "стихотворение"], ["Roman", "роман"],
        ["Qissa", "повесть"], ["Muallif", "автор"], ["Shoir", "поэт"], ["Gazeta", "газета"], ["Jurnal", "журнал"],
        ["Radio", "радио"], ["Televizor", "телевизор"], ["Dastur", "программа"], ["Yangilik", "новость"], ["Intervyu", "интервью"],
        ["Sahnа", "сцена"], ["Tomosha", "зрелище"], ["Kamera", "камера"], ["Montaj", "монтаж"], ["Ssenariy", "сценарий"],
        ["Navo", "мелодия"], ["Ritm", "ритм"], ["Qo‘rqinchli", "страшный"], ["Kulgili", "смешной"], ["Hayajonli", "увлекательный"],
        ["Tarixiy", "исторический"], ["Fantaziya", "фантазия"], ["Shevalar", "языки"], ["Madhiya", "гимн"], ["Turizm", "туризм"],
        ["Sayohat", "путешествие"], ["Safar", "поездка"], ["Pasport", "паспорт"], ["Mehmonxona", "гостиница"], ["Xarita", "карта"],
        ["Ekskursiya", "экскурсия"], ["Bagaj", "багаж"], ["Stansiya", "станция"], ["Chiptа", "билет"], ["Yo‘nalish", "маршрут"]
    ],
    [
        ["Jamiyat", "общество"], ["Davlat", "государство"], ["Qonun", "закон"], ["Huquq", "право"], ["Erkinlik", "свобода"],
        ["Qishloq", "деревня"], ["Shahar", "город"], ["Viloyat", "область"], ["Mintaqa", "регион"], ["Poytaxt", "столица"],
        ["Prezident", "президент"], ["Hukumat", "правительство"], ["Parlament", "парламент"], ["Saylov", "выборы"], ["Fuqarо", "гражданин"],
        ["Vazir", "министр"], ["Bosh vazir", "премьер-министр"], ["Sud", "суд"], ["Sudya", "судья"], ["Advokat", "адвокат"],
        ["Politsiya", "полиция"], ["Jamoat", "общественность"], ["Konstitutsiya", "конституция"], ["Soliq", "налог"], ["Byudjet", "бюджет"],
        ["Soliqchi", "налоговый инспектор"], ["Iqtisodiyot", "экономика"], ["Savdo", "торговля"], ["Eksport", "экспорт"], ["Import", "импорт"],
        ["Korxona", "предприятие"], ["Fabrika", "фабрика"], ["Zavod", "завод"], ["Bozor", "рынок"], ["Narx", "цена"],
        ["Inflyatsiya", "инфляция"], ["Valyuta", "валюта"], ["Depozit", "депозит"], ["Kredit", "кредит"], ["Daromad", "доход"],
        ["Xarajat", "расход"], ["Jami", "итого"], ["Foiz", "процент"], ["Sug‘urta", "страховка"], ["Soliq to‘lash", "платить налоги"],
        ["Nazorat", "контроль"], ["Hamjamiyat", "сообщество"], ["Taraqqiyot", "развитие"], ["Xavfsizlik", "безопасность"], ["Tinchlik", "мир"]
    ],
    [
        ["Ta’lim", "образование"], ["Maktab", "школа"], ["Litsey", "лицей"], ["Universitet", "университет"], ["Institut", "институт"],
        ["Talaba", "студент"], ["Talaba xonasi", "общежитие"], ["O‘qituvchi", "преподаватель"], ["Professor", "профессор"], ["Sinf", "класс"],
        ["Dars", "урок"], ["Imtihon", "экзамен"], ["Baho", "оценка"], ["Diplom", "диплом"], ["Sertifikat", "сертификат"],
        ["Mavzu", "тема"], ["Darslik", "учебник"], ["Daftar", "тетрадь"], ["Qalam", "ручка"], ["Qoralama", "черновик"],
        ["Tadqiqot", "исследование"], ["Fan", "наука"], ["Matematika", "математика"], ["Fizika", "физика"], ["Kimyo", "химия"],
        ["Biologiya", "биология"], ["Tarix", "история"], ["Geografiya", "география"], ["Iqtisod", "экономика"], ["Grammatika", "грамматика"],
        ["Til", "язык"], ["Adabiyot", "литература"], ["Maqola", "статья"], ["Topshiriq", "задание"], ["Loyiha", "проект"],
        ["Hisobot", "отчёт"], ["Ta’rif", "определение"], ["Misol", "пример"], ["Masala", "задача"], ["Hisoblash", "вычислять"],
        ["Uchirish", "вычитать"], ["Qo‘shish", "складывать"], ["Ko‘paytirish", "умножать"], ["Bo‘lish", "делить"], ["Tenglik", "равенство"],
        ["Foiz", "процент"], ["Son", "число"], ["Nol", "ноль"], ["Bir", "один"], ["Ming", "тысяча"]
    ],
    [
        ["Kelish", "приходить"], ["Ketish", "уходить"], ["O‘tirmoq", "сидеть"], ["Turmoq", "стоять"], ["Yotmoq", "лежать"],
        ["O‘tkazmoq", "проводить"], ["Boshlamoq", "начинать"], ["Tugatmoq", "заканчивать"], ["Ochmoq", "открывать"], ["Yopmoq", "закрывать"],
        ["To‘xtatmoq", "останавливать"], ["Davom etmoq", "продолжать"], ["Aytmoq", "говорить"], ["Olmoq", "брать"], ["Beramoq", "давать"],
        ["Keltirmoq", "приносить"], ["Olib kelmoq", "принести"], ["Uchrashmoq", "встречаться"], ["Kutmoq", "ждать"], ["Yordam bermoq", "помогать"],
        ["Qaytarmoq", "возвращать"], ["Yo‘qotmoq", "терять"], ["Topmoq", "находить"], ["Tanlamoq", "выбирать"], ["Ko‘rmoq", "смотреть"],
        ["Quyish", "наливать"], ["To‘ldirmoq", "наполнять"], ["Bo‘shatmoq", "опорожнять"], ["Kesmoq", "резать"], ["Yuvmoq", "мыть"],
        ["Tozalamoq", "чистить"], ["Pishirmoq", "готовить"], ["Yemoq", "есть"], ["Ichmoq", "пить"], ["Uxlash", "спать"],
        ["Uyg‘onmoq", "просыпаться"], ["Kiymoq", "одеваться"], ["Yechinmoq", "раздеваться"], ["Sayr qilmoq", "гулять"], ["Yugurmоq", "бежать"],
        ["Chizmoq", "рисовать"], ["Yozmoq", "писать"], ["O‘qimoq", "читать"], ["Hisoblamoq", "считать"], ["Ishlamoq", "работать"],
        ["O‘ynamoq", "играть"], ["Qo‘shiq aytmoq", "петь"], ["Raqqoslik", "танцевать"], ["Kulmoq", "смеяться"], ["Yig‘lamoq", "плакать"]
    ],
    [
        ["Assalomu alaykum", "здравствуйте"], ["Xayrli tong", "доброе утро"], ["Xayrli kech", "добрый вечер"], ["Ko‘rishguncha", "до свидания"], ["Iltimos", "пожалуйста"],
        ["Kechirasiz", "извините"], ["Uzr", "простите"], ["Tanishganimdan xursandman", "рад познакомиться"], ["Qandaysiz", "как дела"], ["Yaxshimisiz", "как поживаете"],
        ["Bunday", "так"], ["Shunday", "именно так"], ["Alohida", "отдельно"], ["Birga", "вместе"], ["Shoshiling", "поторопитесь"],
        ["To‘xta", "стой"], ["Keling", "приходите"], ["Yuring", "идите"], ["O‘ting", "проходите"], ["O‘tiring", "садитесь"],
        ["Yaxshi", "хорошо"], ["Ajoyib", "замечательно"], ["Zo‘r", "отлично"], ["Juda yaxshi", "очень хорошо"], ["Yomon emas", "неплохо"],
        ["Haqiqatan", "действительно"], ["Albatta", "конечно"], ["Ehtimol", "возможно"], ["Hech bo‘lmaganda", "по крайней мере"], ["Chunki", "потому что"],
        ["Lekin", "но"], ["Shuning uchun", "поэтому"], ["Agar", "если"], ["Garchi", "хотя"], ["Hatto", "даже"],
        ["Faqat", "только"], ["Yana", "ещё"], ["Balki", "может быть"], ["Darhol", "сразу"], ["Ohista", "тихо"],
        ["Ishonaman", "я верю"], ["Tushundim", "я понял"], ["Esladim", "я вспомнил"], ["Unutdim", "я забыл"], ["Qayta so‘rang", "спросите снова"],
        ["Bir daqiqa", "одну минуту"], ["Bu yerda", "здесь"], ["U yerda", "там"], ["Qancha turadi", "сколько стоит"], ["Hisob", "счёт"]
    ]
];

stages.splice(15);
const stageWordCounts = [20, 22, 24, 26, 28, 30, 32, 34, 36, 38, 40, 42, 44, 46, 48];
stages.forEach((stage, index) => {
    if (stage.length > stageWordCounts[index]) {
        stage.splice(stageWordCounts[index]);
    }
});

const STAGE_REWARD = 5000;
const PAYMENT_AMOUNT = 100000;

const defaultState = {
    balance: 0,
    activeStage: 0,
    completedStages: [],
    learned: [],
    earningRuns: 0,
    sound: true,
    paymentPaid: false
};

let state = loadState();
let wordIndex = 0;
let stageInRunMistake = false;
let recognition = null;
let recognizing = false;
let gameStarted = false;
let micTestStream = null;
let selectedMicId = localStorage.getItem("ruschaQadamMicId") || "";

const $ = (selector) => document.querySelector(selector);
const stageTabs = $("#stageTabs");
const wordStageSelect = $("#wordStageSelect");
const homeContactVideo = $(".home-contact-video");
const homeContactAudio = $("#homeContactAudio");

homeContactVideo.volume = 0.25;
homeContactAudio.addEventListener("click", () => {
    homeContactVideo.muted = !homeContactVideo.muted;
    homeContactAudio.textContent = homeContactVideo.muted ? "🔇" : "🔊";
    homeContactAudio.setAttribute("aria-label", homeContactVideo.muted ? "Video ovozini yoqish" : "Video ovozini o‘chirish");
    homeContactAudio.setAttribute("aria-pressed", String(!homeContactVideo.muted));
});

function loadState() {
    try {
        return { ...defaultState, ...JSON.parse(localStorage.getItem("ruschaQadamState") || "{}") };
    } catch {
        return { ...defaultState };
    }
}

function saveState() {
    localStorage.setItem("ruschaQadamState", JSON.stringify(state));
}

function formatMoney(amount) {
    return `${amount.toLocaleString("uz-UZ")} so‘m`;
}

function showToast(message) {
    const toast = $("#toast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function isStageUnlocked(stageIndex) {
    if (stageIndex <= 2) return stageIndex === 0 || state.completedStages.includes(stageIndex - 1);
    return state.completedStages.includes(stageIndex - 1) && state.paymentPaid;
}

function renderStages() {
    stageTabs.innerHTML = "";
    stages.forEach((_, index) => {
        const button = document.createElement("button");
        const unlocked = isStageUnlocked(index);
        const complete = state.completedStages.includes(index);
        button.type = "button";
        button.className = `stage-tab${index === state.activeStage ? " active" : ""}${!unlocked ? " locked" : ""}`;
        button.innerHTML = `${!unlocked ? '<span class="lock">🔒</span>' : complete ? '<span>✓ </span>' : ""}${index + 1}-bosqich`;
        button.addEventListener("click", () => {
            if (!unlocked) {
                showToast("Avval oldingi bosqichni to‘liq tugating");
                return;
            }
            openStage(index);
        });
        stageTabs.appendChild(button);
    });

    wordStageSelect.innerHTML = "";
    stages.forEach((_, index) => {
        const option = document.createElement("option");
        const unlocked = isStageUnlocked(index);
        option.value = index;
        option.textContent = `${index + 1}-bosqich${unlocked ? "" : " — qulflangan"}`;
        option.disabled = !unlocked;
        wordStageSelect.appendChild(option);
    });
    wordStageSelect.value = state.activeStage;
}

function openStage(index) {
    state.activeStage = index;
    wordIndex = 0;
    stageInRunMistake = false;
    saveState();
    renderStages();
    renderWord();

    if (index >= 3 && !state.paymentPaid) {
        setTimeout(() => $("#paymentModal").showModal(), 300);
    }
}

function renderWord() {
    const [uzbek] = stages[state.activeStage][wordIndex];
    const wordTotal = stages[state.activeStage].length;
    $("#uzbekWord").textContent = uzbek;
    $("#wordCounter").textContent = wordIndex + 1;
    $("#wordTotal").textContent = wordTotal;
    $("#stageLabel").textContent = `${state.activeStage + 1}-bosqich`;
    $("#progressFill").style.width = `${((wordIndex + 1) / wordTotal) * 100}%`;
    $("#revealButton").hidden = true;
    $("#correctButton").hidden = true;
    setStatus("Tayyor");
    $("#micButton").classList.remove("listening");
    $("#micLabel").textContent = gameStarted ? "Qayta tinglash" : "O‘yinni boshlash";
}

function setStatus(text, type = "") {
    const status = $("#attemptStatus");
    status.textContent = text;
    status.className = `attempt-status${type ? ` ${type}` : ""}`;
}

function showRecoveryButtons() {
    $("#revealButton").hidden = false;
    $("#correctButton").hidden = false;
}

function normalize(text) {
    return text.toLowerCase()
        .replace(/ё/g, "е")
        .replace(/[.,!?;:"'`()\[\]{}]/g, " ")
        .replace(/\s+/g, " ")
        .trim();
}

function levenshtein(a, b) {
    const rows = Array.from({ length: b.length + 1 }, (_, index) => [index]);
    for (let i = 0; i <= a.length; i++) rows[0][i] = i;
    for (let i = 1; i <= b.length; i++) {
        for (let j = 1; j <= a.length; j++) {
            rows[i][j] = Math.min(
                rows[i - 1][j] + 1,
                rows[i][j - 1] + 1,
                rows[i - 1][j - 1] + (a[j - 1] === b[i - 1] ? 0 : 1)
            );
        }
    }
    return rows[b.length][a.length];
}

function isSpokenMatch(spoken, expected) {
    if (!spoken || !expected) return false;
    const words = spoken.split(" ");
    return words.some((word) => {
        if (
            word === expected
            || word.includes(expected)
            || (word.length >= expected.length - 1 && expected.includes(word))
        ) return true;
        const distance = levenshtein(word, expected);
        const allowed = expected.length <= 5 ? 1 : Math.min(3, Math.floor(expected.length * 0.3));
        return distance <= allowed;
    });
}

function speakRussian() {
    speakRussianText(stages[state.activeStage][wordIndex][1]);
}

function getRussianVoice() {
    if (!window.speechSynthesis) return null;
    const voices = window.speechSynthesis.getVoices();
    return voices.find((voice) => /^ru([-_]|$)/i.test(voice.lang))
        || voices.find((voice) => /russian/i.test(voice.name));
}

function speakRussianText(text) {
    if (!state.sound) {
        showToast("Ovoz o‘chirilgan. Yuqoridagi 🔇 belgini bosing.");
        return;
    }
    if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) {
        showToast("Bu brauzer ruscha ovoz chiqarishni qo‘llamaydi.");
        setStatus("Chrome yoki Edge brauzerini ishlating.", "error");
        return;
    }

    window.speechSynthesis.resume();
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "ru-RU";
    utterance.rate = 0.82;
    utterance.pitch = 1;
    utterance.volume = 1;

    const voice = getRussianVoice();
    if (voice) utterance.voice = voice;

    utterance.onerror = (event) => {
        const reason = event.error || "unknown";
        if (reason === "synthesis-unavailable" || reason === "voice-unavailable") {
            showToast("Telefonda ruscha TTS ovozi o‘rnatilmagan.");
            setStatus("Ruscha ovozni tinglash uchun telefoningizga ruscha ovoz qo‘shing.", "error");
        } else if (reason !== "canceled" && reason !== "interrupted") {
            showToast("Ruscha ovoz chiqarilmadi.");
        }
    };

    window.speechSynthesis.speak(utterance);
}

function setupRecognition() {
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Recognition) return null;
    const instance = new Recognition();
    instance.lang = "ru-RU";
    instance.interimResults = true;
    instance.maxAlternatives = 5;
    instance.continuous = false;
    return instance;
}

function getSelectedMicConstraints() {
    if (!selectedMicId) return { audio: true };
    return {
        audio: {
            deviceId: { exact: selectedMicId }
        }
    };
}

async function refreshMicrophoneList(preferPermission = false) {
    if (!navigator.mediaDevices?.enumerateDevices) return;

    try {
        let permissionStream = null;
        if (preferPermission) {
            permissionStream = await navigator.mediaDevices.getUserMedia(getSelectedMicConstraints());
        }

        const devices = await navigator.mediaDevices.enumerateDevices();
        const inputs = devices.filter((device) => device.kind === "audioinput");
        const select = $("#micSelect");

        select.innerHTML = '<option value="">Avtomatik (brauzer tanlaydi)</option>';
        inputs.forEach((device, index) => {
            const option = document.createElement("option");
            option.value = device.deviceId;
            option.textContent = device.label || `Mikrofon ${index + 1}`;
            select.appendChild(option);
        });
        select.value = selectedMicId && inputs.some((device) => device.deviceId === selectedMicId)
            ? selectedMicId
            : "";

        if (permissionStream) {
            permissionStream.getTracks().forEach((track) => track.stop());
        }
    } catch (error) {
        const messages = {
            NotAllowedError: "Mikrofon ruxsati berilmadi.",
            NotFoundError: "Mikrofon topilmadi.",
            OverconstrainedError: "Tanlangan mikrofon mavjud emas. Avtomatik variantni tanlang.",
            NotReadableError: "Mikrofon boshqa dastur tomonidan band."
        };
        setStatus(messages[error.name] || `Mikrofon ro‘yxatini olishda xato: ${error.name}`, "error");
    }
}

async function startListening() {
    if (recognizing) return;
    if (!window.isSecureContext) {
        setStatus("Telefon uchun HTTPS sayt kerak. GitHub Pages yoki HTTPS hostingdan oching.", "error");
        stageInRunMistake = true;
        showRecoveryButtons();
        showToast("Bu LAN adresida mikrofon ishlamasligi mumkin");
        return;
    }
    if (navigator.mediaDevices?.getUserMedia) {
        try {
            if (micTestStream) {
                micTestStream.getTracks().forEach((track) => track.stop());
            }
            micTestStream = await navigator.mediaDevices.getUserMedia(getSelectedMicConstraints());
            micTestStream.getTracks().forEach((track) => track.stop());
            micTestStream = null;
            await new Promise((resolve) => setTimeout(resolve, 150));
        } catch (error) {
            const messages = {
                NotAllowedError: "Mikrofon ruxsati berilmagan. Xabarni tasdiqlab, yana bosing.",
                NotFoundError: "Mikrofon topilmadi.",
                NotReadableError: "Mikrofon boshqa dastur yoki qo‘ng‘iroq tomonidan band.",
                SecurityError: "Ovoz olish uchun HTTPS manzil kerak."
            };
            setStatus(messages[error.name] || `Mikrofon xatosi: ${error.name}`, "error");
            stageInRunMistake = true;
            showRecoveryButtons();
            return;
        }
    }
    if (!recognition) {
        recognition = setupRecognition();
    }
    if (!recognition) {
        setStatus("Brauzer ovozni tanimaydi. Google Chrome ishlating.", "error");
        showToast("Ovoz tanish uchun Chrome yoki Edge kerak");
        showRecoveryButtons();
        return;
    }

    let resultReceived = false;
    let wordResolved = false;
    let recognitionErrorReceived = false;
    let listeningTimer = null;

    recognition.onstart = () => {
        recognizing = true;
        $("#micButton").classList.add("listening");
        $("#micLabel").textContent = "Tinglayapman...";
        setStatus("Ruscha talaffuz qiling", "listening");
        listeningTimer = setTimeout(() => {
            if (!resultReceived) {
                setStatus("Eshitilmadi. Mikrofon ruxsatini tekshirib, qayta ayting", "error");
                stageInRunMistake = true;
                showRecoveryButtons();
                recognition.stop();
            }
        }, 8000);
    };

    recognition.onresult = (event) => {
        const lastResult = event.results[event.results.length - 1];
        const lastTranscript = normalize(lastResult[0].transcript);
        if (!lastResult.isFinal) {
            setStatus(`Eshitilyapti: ${lastTranscript}...`, "listening");
            return;
        }
        resultReceived = true;
        clearTimeout(listeningTimer);
        const spokenOptions = [];
        for (let resultIndex = event.resultIndex; resultIndex < event.results.length; resultIndex++) {
            const result = event.results[resultIndex];
            if (!result.isFinal) continue;
            for (let alternativeIndex = 0; alternativeIndex < result.length; alternativeIndex++) {
                spokenOptions.push(normalize(result[alternativeIndex].transcript));
            }
        }
        const [, russian] = stages[state.activeStage][wordIndex];
        const expected = normalize(russian);
        if (spokenOptions.some((spoken) => isSpokenMatch(spoken, expected))) {
            if (wordResolved) return;
            wordResolved = true;
            handleCorrect();
        } else {
            setStatus(`Eshitildi: “${lastTranscript}”. Qayta ayting`, "error");
            stageInRunMistake = true;
            showRecoveryButtons();
        }
    };

    recognition.onerror = (event) => {
        clearTimeout(listeningTimer);
        recognitionErrorReceived = true;
        const messages = {
            "not-allowed": "Mikrofon ruxsati berilmagan",
            "service-not-allowed": "Brauzer ovoz xizmatini bloklagan",
            "no-speech": "Ovoz eshitilmadi",
            "audio-capture": "Mikrofon band yoki topilmadi. Qo‘ng‘iroq, ovoz yozish va boshqa mikrofon dasturlarini yopib, qayta urinib ko‘ring.",
            "network": "Ovoz tanish uchun internet kerak. Wi-Fi yoki mobil internetni tekshiring.",
            "language-not-supported": "Rus tili ovoz tanishda qo‘llab-quvvatlanmadi",
            "aborted": "Ovoz tinglash bekor qilindi. Qayta bosing."
        };
        setStatus(`${messages[event.error] || "Eshitilmadi"} (xato: ${event.error})`, "error");
        stageInRunMistake = true;
        showRecoveryButtons();
    };

    recognition.onnomatch = () => {
        clearTimeout(listeningTimer);
        resultReceived = true;
        recognitionErrorReceived = true;
        stageInRunMistake = true;
        setStatus("So‘z tushunilmadi. Qayta ayting yoki to‘g‘ri variantni tinglang", "error");
        showRecoveryButtons();
    };

    recognition.onend = () => {
        clearTimeout(listeningTimer);
        recognizing = false;
        recognition = null;
        $("#micButton").classList.remove("listening");
        $("#micLabel").textContent = gameStarted ? "Qayta tinglash" : "O‘yinni boshlash";
        if (!resultReceived && !recognitionErrorReceived) {
            setStatus("Ovoz eshitilmadi. Mikrofonni tekshirib, so‘zni yaqqolroq ayting", "error");
            stageInRunMistake = true;
            showRecoveryButtons();
        }
    };

    try {
        recognition.start();
    } catch {
        setStatus("Ovoz mikrofoni ishlamadi", "error");
    }
}

function handleCorrect() {
    setStatus("Juda yaxshi! ✓", "success");
    $("#revealButton").hidden = true;
    $("#correctButton").hidden = true;
    const wordKey = `${state.activeStage}-${wordIndex}`;
    if (!state.learned.includes(wordKey)) state.learned.push(wordKey);
    saveState();

    setTimeout(() => {
        if (wordIndex < stages[state.activeStage].length - 1) {
            wordIndex++;
            renderWord();
            setStatus("Keyingi so‘zni aytish uchun mikrofonga bosing", "success");
            $("#micLabel").textContent = "Keyingi so‘zni aytish";
        } else {
            finishStage();
        }
    }, 300);
}

function handleWrong() {
    stageInRunMistake = true;
    setStatus("To‘g‘ri chiqmadimi? Quyidagi tugmalardan foydalaning.", "error");
    showRecoveryButtons();
}

function revealAnswer() {
    const [, russian] = stages[state.activeStage][wordIndex];
    stageInRunMistake = true;
    setStatus(`To‘g‘ri variant: ${russian}`, "error");
    showRecoveryButtons();
    speakRussian();
}

async function testMicrophone() {
    if (!window.isSecureContext) {
        setStatus("Telefon uchun HTTPS kerak. GitHub Pages orqali oching.", "error");
        $("#correctButton").hidden = false;
        return;
    }
    if (!navigator.mediaDevices?.getUserMedia) {
        setStatus("Bu brauzer mikrofon testini qo‘llamaydi. Chrome yoki Edge ishlating.", "error");
        return;
    }

    if (micTestStream) {
        micTestStream.getTracks().forEach((track) => track.stop());
        micTestStream = null;
    }

    try {
        micTestStream = await navigator.mediaDevices.getUserMedia(getSelectedMicConstraints());
        const devices = await navigator.mediaDevices.enumerateDevices();
        const audioInputs = devices.filter((device) => device.kind === "audioinput");
        await refreshMicrophoneList(false);
        setStatus(`Mikrofon ulandi: ${audioInputs.length} ta kirish qurilmasi`, "success");
        showToast("Endi mikrofoningizga bir necha soniya gapiring");

        const audioContext = new AudioContext();
        const source = audioContext.createMediaStreamSource(micTestStream);
        const analyser = audioContext.createAnalyser();
        analyser.fftSize = 256;
        source.connect(analyser);
        const data = new Uint8Array(analyser.frequencyBinCount);
        let detectedLevel = 0;

        const sample = () => {
            analyser.getByteFrequencyData(data);
            detectedLevel = Math.max(detectedLevel, ...data);
            if (detectedLevel > 8) {
                setStatus("Mikrofon ovozni qabul qilyapti ✓", "success");
            }
        };
        const interval = setInterval(sample, 200);

        setTimeout(() => {
            clearInterval(interval);
            if (detectedLevel <= 8) {
                setStatus("Mikrofon ovozni qabul qilmadi. Windows va brauzer qurilmasini tekshiring", "error");
                stageInRunMistake = true;
                showRecoveryButtons();
            }
            micTestStream.getTracks().forEach((track) => track.stop());
            micTestStream = null;
            audioContext.close();
        }, 5000);
    } catch (error) {
        const messages = {
            NotAllowedError: "Mikrofon ruxsati berilmagan. Brauzer sozlamalarida Mikrofonni yoqing.",
            NotFoundError: "Mikrofon topilmadi. Telefon mikrofonini tekshiring.",
            OverconstrainedError: "Tanlangan mikrofon mavjud emas. «Avtomatik» variantini tanlab qayta urinib ko‘ring.",
            NotReadableError: "Mikrofon band. Qo‘ng‘iroq, ovoz yozish, diktafon va boshqa mikrofon ishlatadigan dasturlarni yopib, qayta urinib ko‘ring.",
            SecurityError: "HTTPS yoki localhost orqali oching."
        };
        setStatus(messages[error.name] || `Mikrofon xatosi: ${error.name}`, "error");
        showRecoveryButtons();
    }
}

function goToNextWord() {
    if (wordIndex < stages[state.activeStage].length - 1) {
        wordIndex++;
        renderWord();
    } else {
        finishStage();
    }
}

function finishStage() {
    const stageIndex = state.activeStage;
    const alreadyCompleted = state.completedStages.includes(stageIndex);
    if (!stageInRunMistake && !alreadyCompleted) {
        state.balance += STAGE_REWARD;
        state.earningRuns += 1;
        if (!state.completedStages.includes(stageIndex)) state.completedStages.push(stageIndex);
        saveState();
        renderAll();
        showResult(
            "🎉",
            "Mukammal urinish!",
            `${stages[stageIndex].length} ta so‘zni bitta urinishda aytdingiz. Qutichaga ${formatMoney(STAGE_REWARD)} qo‘shildi.`,
            true
        );
    } else {
        if (!state.completedStages.includes(stageIndex)) state.completedStages.push(stageIndex);
        saveState();
        renderAll();
        const message = alreadyCompleted
            ? "Bu bosqich oldin o‘tilgan. Mashqda pul berilmaydi."
            : "Mashq qilindingiz, ammo xato bo‘lgan urinish uchun pul berilmadi.";
        showResult("📘", "Bosqich yakunlandi", message, false);
    }
}

function showResult(icon, title, text, earned) {
    $("#resultIcon").textContent = icon;
    $("#resultTitle").textContent = title;
    $("#resultText").textContent = text;
    $("#resultButton").textContent = earned ? "Keyingi bosqich" : "Xarita bo‘yicha mashq";
    $("#resultModal").showModal();
}

function renderWords() {
    const stageIndex = Number(wordStageSelect.value);
    const list = $("#wordList");
    list.innerHTML = "";
    stages[stageIndex].forEach(([uzbek, russian], index) => {
        const row = document.createElement("article");
        row.className = "word-row";
        row.innerHTML = `
            <span class="word-number">${index + 1}</span>
            <div><strong>${uzbek}</strong><span>${russian}</span></div>
            <button class="mini-sound" type="button" aria-label="${russian} ni tinglash">🔊</button>
        `;
        row.querySelector("button").addEventListener("click", () => {
            speakRussianText(russian);
        });
        list.appendChild(row);
    });
}

function renderWallet() {
    $("#sidebarBalance").textContent = formatMoney(state.balance);
    $("#walletBalance").textContent = formatMoney(state.balance);
    $("#walletProgress").style.width = `${Math.min((state.balance / 50000) * 100, 100)}%`;
    $("#completedStages").textContent = state.completedStages.length;
    $("#learnedWords").textContent = state.learned.length;
    $("#earningRuns").textContent = state.earningRuns;
    $("#withdrawButton").disabled = state.balance < 50000;

    if (state.balance >= 50000) {
        $("#walletHint").textContent = "Kartaga o‘tkazishga tayyor";
    } else {
        $("#walletHint").textContent = `${formatMoney(50000 - state.balance)} qoldi — 50 000 so‘mgacha`;
    }
}

function switchView(viewName) {
    document.querySelectorAll(".nav-item").forEach((item) => {
        item.classList.toggle("active", item.dataset.view === viewName);
    });
    document.querySelectorAll(".view").forEach((view) => view.classList.remove("active"));
    $(`#${viewName}View`).classList.add("active");
    const titles = { game: "So‘zlarni ayting", words: "So‘zlar lug‘ati", wallet: "Mening quticham" };
    $("#pageTitle").textContent = titles[viewName];
    if (viewName === "words") renderWords();
    if (viewName === "wallet") renderWallet();
}

function renderAll() {
    renderStages();
    renderWord();
    renderWallet();
}

async function requestWithdrawal() {
    if (state.balance < 50000) {
        showToast("Kartaga o‘tkazish uchun kamida 50 000 so‘m kerak");
        return;
    }

    try {
        const response = await fetch("/api/payout/request", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ amount: state.balance })
        });
        const result = await response.json();
        if (response.ok) {
            showToast(result.message || "To‘lov so‘rovi yuborildi");
            return;
        }
        showToast(result.error || "To‘lovni boshlash mumkin emas");
    } catch {
        showToast("Real to‘lov serveri ulanmagan");
    }
}

document.querySelectorAll(".nav-item").forEach((button) => {
    button.addEventListener("click", () => switchView(button.dataset.view));
});
$("#micButton").addEventListener("click", () => {
    gameStarted = true;
    startListening();
});
$("#micTestButton").addEventListener("click", testMicrophone);
$("#micSelect").addEventListener("change", () => {
    selectedMicId = $("#micSelect").value;
    localStorage.setItem("ruschaQadamMicId", selectedMicId);
    setStatus(selectedMicId ? "Tanlangan mikrofon saqlandi" : "Avtomatik mikrofon tanlandi", "success");
});
$("#listenButton").addEventListener("click", speakRussian);
$("#revealButton").addEventListener("click", revealAnswer);
$("#correctButton").addEventListener("click", handleCorrect);
$("#withdrawButton").addEventListener("click", requestWithdrawal);
$("#soundToggle").addEventListener("click", () => {
    state.sound = !state.sound;
    $("#soundIcon").textContent = state.sound ? "🔊" : "🔇";
    saveState();
});
$("#wordStageSelect").addEventListener("change", renderWords);

$("#paymentForm").addEventListener("submit", async (event) => {
    event.preventDefault();
    try {
        const response = await fetch("/api/payment/create", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ amount: PAYMENT_AMOUNT })
        });
        if (response.ok) {
            const payment = await response.json();
            if (payment.checkoutUrl) {
                window.location.assign(payment.checkoutUrl);
                return;
            }
        }
    } catch {}

    if (location.hostname === "localhost" || location.hostname === "127.0.0.1" || location.hostname === "10.30.151.7") {
        state.paymentPaid = true;
        saveState();
        $("#paymentModal").close();
        showToast("Demo to‘lov tasdiqlandi");
        openStage(state.activeStage);
    } else {
        showToast("Real Payme backend hali ulangan emas");
    }
});

$("#resultButton").addEventListener("click", () => {
    $("#resultModal").close();
    if (state.activeStage < stages.length - 1) {
        openStage(state.activeStage + 1);
    } else {
        wordIndex = 0;
        stageInRunMistake = false;
        renderWord();
    }
});

$("#soundIcon").textContent = state.sound ? "🔊" : "🔇";
renderAll();
refreshMicrophoneList(false);

if (navigator.mediaDevices?.addEventListener) {
    navigator.mediaDevices.addEventListener("devicechange", () => refreshMicrophoneList(false));
}

let deferredInstallPrompt = null;

window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredInstallPrompt = event;
    $("#installButton").hidden = false;
});

$("#installButton").addEventListener("click", async () => {
    if (!deferredInstallPrompt) {
        showToast("Brauzer menyusidan “Bosh ekranga qo‘shish”ni tanlang");
        return;
    }
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    $("#installButton").hidden = true;
});

window.addEventListener("appinstalled", () => {
    deferredInstallPrompt = null;
    $("#installButton").hidden = true;
    showToast("Bilimdan boylikgacha bir qadam ilovasi o‘rnatildi");
});

if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("./service-worker.js").catch(() => {});
    });
}