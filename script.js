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
        ["Nonvoy", "пекарь"], ["Farmatsevt", "фармацевт"], ["O‘qituvchi", "учитель"], ["Haydovchi", "водитель"], ["Politsiya", "полиция"],
        ["Do‘kon", "магазин"], ["Bozor", "рынок"], ["Narx", "цена"], ["Pul", "деньги"], ["Hamyon", "кошелек"],
        ["Chek", "чек"], ["Pochta", "почта"], ["Bank", "банк"], ["Ish", "работа"], ["Ofis", "офис"],
        ["Qabulxona", "приёмная"], ["Lift", "лифт"], ["Xizmat", "услуга"], ["Mijoz", "клиент"], ["Tovar", "товар"],
        ["Xodim", "сотрудник"], ["Hisobot", "отчёт"], ["Majlis", "встреча"], ["Rahbar", "руководитель"], ["Xat", "письмо"],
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
        ["Achchiq", "горький"],         ["Shirin", "сладкий"], ["Tuzli", "солёный"], ["Nordon", "кислый"], ["Qovurilgan", "жареный"],
        ["Qaynatilgan", "варёный"], ["Guruch", "рис"], ["Go‘sht", "мясо"], ["Lag‘mon", "лагман"], ["Tovuq", "курица"],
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
        ["Ustida", "на"],         ["Pastida", "под"], ["Ichkarida", "внутри"], ["Atrofida", "вокруг"], ["Yaqin", "близко"],
        ["Uzoq", "далеко"], ["Tepada", "наверху"], ["Pastda", "внизу"], ["O‘ngda", "справа"], ["Chapda", "слева"],
        ["Yo‘lak", "переулок"], ["Avtoulov", "автомобиль"], ["Poyezd", "поезд"], ["Samolyot", "самолёт"], ["Kema", "корабль"],
        ["Velosiped", "велосипед"], ["Taksi", "такси"], ["Metro", "метро"], ["Aeroport", "аэропорт"], ["Sutka", "сутки"],
        ["Hafta", "неделя"], ["Oy", "месяц"]
    ],
    [
        ["His-tuyg‘u", "чувство"], ["Hayrat", "удивление"], ["Qayg‘u", "печаль"], ["Xafa", "грустный"], ["Xursand", "счастливый"],
        ["Xavotir", "беспокойство"], ["Qo‘rquv", "страх"], ["G‘azab", "гнев"], ["Hayajon", "волнение"], ["Ishonch", "доверие"],
        ["Begona", "чужой"], ["Sadoqatli", "верный"], ["Mehribon", "добрый"], ["Yomon", "плохой"], ["Mehnatkash", "трудолюбивый"],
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
        ["Tana", "тело"], ["Muskul", "мышца"], ["Sog‘lomlashtirish", "оздоровление"], ["Davolash", "лечение"], ["Hamshira", "медсестра"],
        ["Tibbiyot", "медицина"], ["Sog‘liq", "здоровье"], ["Uyqu", "сон"], ["Qofiya", "ритм"], ["Oziq", "пища"],
        ["Vitamin", "витамин"], ["Sovun", "мыло"], ["Temir", "железо"], ["Yurish", "ходьба"], ["Dam olish", "отдых"],
        ["Nafas", "дыхание"], ["Harorat", "температура"], ["Bosim", "давление"], ["Shimol", "север"], ["Janub", "юг"],
        ["Sharq", "восток"], ["G‘arb", "запад"]
    ],
    [
        ["Texnologiya", "технология"], ["Kompyuter", "компьютер"], ["Noutbuk", "ноутбук"], ["Planshet", "планшет"], ["Smartfon", "смартфон"],
        ["Ekran", "экран"], ["Klaviatura", "клавиатура"], ["Sichqoncha", "мышь"], ["Printer", "принтер"], ["Internet", "интернет"],
        ["Sayt", "сайт"], ["Ilova", "приложение"], ["Bildirishnoma", "уведомление"], ["Dunyo", "мир"], ["Tarmoq", "сеть"],
        ["Parol", "пароль"], ["Login", "логин"], ["Fayl", "файл"], ["Papka", "папка"], ["Ma’lumot", "данные"],
        ["Kamera", "камера"], ["Video", "видео"], ["Rasm", "фотография"], ["Mikrofon", "микрофон"], ["Ovoz", "звук"],
        ["Akkaunt", "аккаунт"], ["Ariza", "заявка"], ["Yangilik", "новость"], ["Yuklash", "загрузить"], ["Saqlash", "сохранить"],
        ["O‘chirish", "удалить"], ["Tahrirlash", "редактировать"], ["Yuborish", "отправить"], ["Qidirish", "поиск"], ["Xavfsizlik", "безопасность"],
        ["Kod", "код"], ["Dastur", "программа"], ["Server", "сервер"], ["Zaxira", "резервная копия"], ["Yangilash", "обновить"],
        ["Ulash", "подключить"], ["Uzish", "отключить"], ["Quvvat", "заряд"], ["Kabel", "кабель"], ["Signal", "сигнал"]
    ],
    [
        ["Madaniyat", "культура"], ["San’at", "искусство"], ["Musiqa", "музыка"], ["Qo‘shiq", "песня"], ["Ashulachi", "певец"],
        ["Teatr", "театр"], ["Kino", "кино"], ["Aktyor", "актёр"], ["Rejissyor", "режиссёр"], ["Tasvir", "образ"],
        ["Rassom", "художник"], ["Kartina", "картина"], ["Haykal", "скульптура"], ["Muzey", "музей"], ["Ko‘rgazma", "выставка"],
        ["Klassik", "классический"], ["Zamonaviy", "современный"], ["Tilshunoslik", "языкознание"], ["She’r", "стихотворение"], ["Roman", "роман"],
        ["Qissa", "повесть"], ["Muallif", "автор"], ["Shoir", "поэт"], ["Gazeta", "газета"], ["Jurnal", "журнал"],
        ["Radio", "радио"], ["Televizor", "телевизор"], ["Tadbir", "мероприятие"], ["Hujjatli film", "документальный фильм"], ["Intervyu", "интервью"],
        ["Sahnа", "сцена"], ["Tomosha", "зрелище"], ["Yoritgich", "осветительный прибор"], ["Montaj", "монтаж"], ["Ssenariy", "сценарий"],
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
        ["Jinoyatchilik", "преступность"], ["Aholi", "население"], ["Konstitutsiya", "конституция"], ["Soliq", "налог"], ["Byudjet", "бюджет"],
        ["Soliqchi", "налоговый инспектор"], ["Iqtisodiyot", "экономика"], ["Savdo", "торговля"], ["Eksport", "экспорт"], ["Import", "импорт"],
        ["Korxona", "предприятие"], ["Fabrika", "фабрика"], ["Zavod", "завод"], ["Ulgurji savdo", "оптовая торговля"], ["Tannarx", "себестоимость"],
        ["Inflyatsiya", "инфляция"], ["Valyuta", "валюта"], ["Depozit", "депозит"], ["Kredit", "кредит"], ["Daromad", "доход"],
        ["Xarajat", "расход"], ["Jami", "итого"], ["Barqarorlik", "стабильность"], ["Sug‘urta", "страховка"], ["Soliq to‘lash", "платить налоги"],
        ["Nazorat", "контроль"], ["Hamjamiyat", "сообщество"], ["Taraqqiyot", "развитие"], ["Daxlsizlik", "неприкосновенность"], ["Hamjihatlik", "сплочённость"]
    ],
    [
        ["Ta’lim", "образование"], ["Akademiya", "академия"], ["Litsey", "лицей"], ["Universitet", "университет"], ["Institut", "институт"],
        ["Talaba", "студент"], ["Talaba xonasi", "общежитие"], ["Tarbiyachi", "воспитатель"], ["Professor", "профессор"], ["Sinf", "класс"],
        ["Dars", "урок"], ["Imtihon", "экзамен"], ["Baho", "оценка"], ["Diplom", "диплом"], ["Sertifikat", "сертификат"],
        ["Mavzu", "тема"], ["Darslik", "учебник"], ["Qog‘oz", "бумага"], ["Chizg‘ich", "линейка"], ["Qoralama", "черновик"],
        ["Tadqiqot", "исследование"], ["Fan", "наука"], ["Matematika", "математика"], ["Fizika", "физика"], ["Kimyo", "химия"],
        ["Biologiya", "биология"], ["Tarix", "история"], ["Geografiya", "география"], ["Iqtisod", "экономика"], ["Grammatika", "грамматика"],
        ["Til", "язык"], ["Tilshunoslik ilmi", "лингвистика"], ["Maqola", "статья"], ["Topshiriq", "задание"], ["Loyiha", "проект"],
        ["Ma’ruza", "доклад"], ["Ta’rif", "определение"], ["Misol", "пример"], ["Masala", "задача"], ["Hisoblash", "вычислять"],
        ["Uchirish", "вычитать"], ["Qo‘shish", "складывать"], ["Ko‘paytirish", "умножать"], ["Bo‘lish", "делить"], ["Tenglik", "равенство"],
        ["O‘nlik kasr", "десятичная дробь"], ["Son", "число"], ["Nol", "ноль"], ["Bir", "один"], ["Ming", "тысяча"]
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

stages.push(
    [
        ["Uchish darvozasi", "выход на посадку"], ["Qo‘l yuki", "ручная кладь"], ["Parvozga chiqish", "посадка на рейс"],
        ["Jo‘nash vaqti", "время отправления"], ["Qo‘nish vaqti", "время посадки"], ["Yuk topshirish joyi", "стойка регистрации багажа"],
        ["O‘rindiq raqami", "номер места"], ["Borish-kelish chiptasi", "билет туда и обратно"], ["Poyezd jadvali", "расписание поездов"],
        ["Yo‘l haqi", "стоимость проезда"], ["Kutish zali", "зал ожидания"], ["Chegaradan o‘tish", "пересечение границы"],
        ["Viza olish", "получение визы"], ["Safar sug‘urtasi", "страховка путешествия"], ["Mehmonxonaga joylashish", "заселение в гостиницу"],
        ["Bo‘sh xona bormi?", "Есть свободный номер?"], ["Qaytish sanasi", "дата возвращения"], ["Aviachiptani almashtirish", "обмен авиабилета"],
        ["Bagajni olish", "получение багажа"], ["Yo‘lovchilar oqimi", "поток пассажиров"]
    ],
    [
        ["Oylik maosh", "ежемесячная зарплата"], ["Ishga qabul qilish", "приём на работу"], ["Mehnat shartnomasi", "трудовой договор"],
        ["Sinov muddati", "испытательный срок"], ["Ish tajribasi", "опыт работы"], ["Lavozim majburiyatlari", "должностные обязанности"],
        ["Malaka oshirish", "повышение квалификации"], ["Masofaviy ish", "удалённая работа"], ["Ish yuklamasi", "рабочая нагрузка"],
        ["Muddatidan oldin", "досрочно"], ["Topshiriqni bajarish", "выполнить поручение"], ["Natijalarni baholash", "оценить результаты"],
        ["Rahbariyat bilan uchrashuv", "встреча с руководством"], ["Xizmat safari", "служебная командировка"], ["Mehnat ta’tili", "трудовой отпуск"],
        ["Ish jadvalini o‘zgartirish", "изменить рабочий график"], ["Hamkasb bilan maslahatlashmoq", "посоветоваться с коллегой"],
        ["Faoliyat samaradorligi", "эффективность деятельности"], ["Ishdan bo‘shatish", "увольнение"], ["Vazifalarni taqsimlash", "распределение обязанностей"]
    ],
    [
        ["Qon bosimini o‘lchamoq", "измерить кровяное давление"], ["Qabulga yozilmoq", "записаться на приём"], ["Tibbiy ko‘rik", "медицинский осмотр"],
        ["Allergik reaksiya", "аллергическая реакция"], ["Nojo‘ya ta’sir", "побочный эффект"], ["Retsept bo‘yicha", "по рецепту"],
        ["Kuniga ikki mahal", "два раза в день"], ["Tana harorati ko‘tarildi", "поднялась температура тела"], ["Bel og‘rig‘i", "боль в пояснице"],
        ["Tomoq og‘rig‘i", "боль в горле"], ["Ko‘rikdan o‘tmoq", "пройти обследование"], ["Tez yordam chaqirmoq", "вызвать скорую помощь"],
        ["Sog‘ayish davri", "период выздоровления"], ["Yuqumli kasallik", "инфекционное заболевание"], ["Surunkali kasallik", "хроническое заболевание"],
        ["Qon tahlili", "анализ крови"], ["Tibbiy ma’lumotnoma", "медицинская справка"], ["Shifoxonaga yotqizmoq", "госпитализировать"],
        ["Dori vositasini qabul qilmoq", "принимать лекарственное средство"], ["Nafas olish qiyinlashdi", "стало трудно дышать"]
    ],
    [
        ["Menimcha, bu to‘g‘ri", "По-моему, это верно"], ["Fikringizga qo‘shilaman", "Я согласен с вашим мнением"],
        ["Bunga ishonchim komil emas", "Я в этом не уверен"], ["Boshqa tomondan qaraganda", "С другой стороны"],
        ["Sababini tushuntirib bera olasizmi?", "Можете объяснить причину?"], ["Masalaga qaytamiz", "Вернёмся к вопросу"],
        ["Bu muhim ahamiyatga ega", "Это имеет важное значение"], ["E’tibor qaratmoq", "обратить внимание"],
        ["Xulosa qilib aytganda", "подводя итог"], ["Dalillarni ko‘rib chiqamiz", "рассмотрим доказательства"],
        ["Nuqtai nazarimni bildirmoqchiman", "Я хочу выразить свою точку зрения"], ["Rozilik bildirmoq", "выразить согласие"],
        ["Qarshi fikr bildirmoq", "возразить"], ["Men bunga shubha qilaman", "Я в этом сомневаюсь"],
        ["Bu masalani aniqlashtirish kerak", "Этот вопрос нужно уточнить"], ["Noto‘g‘ri tushunibman", "Я неправильно понял"],
        ["Tafsilotlarni yuboring", "Отправьте подробности"], ["Xabaringizni oldim", "Я получил ваше сообщение"],
        ["Javobingizni kutaman", "Буду ждать вашего ответа"], ["Siz bilan bog‘lanaman", "Я с вами свяжусь"]
    ],
    [
        ["Daromad solig‘i", "подоходный налог"], ["Bank o‘tkazmasi", "банковский перевод"], ["Hisob raqamidan yechmoq", "снять со счёта"],
        ["To‘lov muddati", "срок оплаты"], ["Qarzdorlikni qoplamoq", "погасить задолженность"], ["Mablag‘ ajratmoq", "выделить средства"],
        ["Xarajatlar smetasi", "смета расходов"], ["Yillik daromad", "годовой доход"], ["Foyda marjasi", "маржа прибыли"],
        ["Narxni kelishmoq", "договориться о цене"], ["Oldindan to‘lov", "предоплата"], ["To‘lovni tasdiqlash", "подтвердить оплату"],
        ["Hisob-fakturani yubormoq", "отправить счёт-фактуру"], ["Soliq deklaratsiyasi", "налоговая декларация"],
        ["Moliyaviy hisobot", "финансовый отчёт"], ["Valyuta kursi", "обменный курс"], ["Naqd pulsiz hisob-kitob", "безналичный расчёт"],
        ["Qaytariladigan summa", "сумма к возврату"], ["Qo‘shimcha to‘lov", "дополнительная плата"], ["Shartnoma shartlari", "условия договора"]
    ],
    [
        ["Ilmiy maqola", "научная статья"], ["Manbalarni tahlil qilish", "анализировать источники"], ["Izlanish olib bormoq", "проводить исследование"],
        ["Nazariy bilim", "теоретические знания"], ["Amaliy ko‘nikma", "практический навык"], ["O‘quv dasturi", "учебная программа"],
        ["Dars mashg‘uloti", "учебное занятие"], ["Mustaqil ish", "самостоятельная работа"], ["Yakuniy imtihon", "итоговый экзамен"],
        ["Kirish imtihoni", "вступительный экзамен"], ["Imtihon topshirmoq", "сдавать экзамен"], ["Natijalarni e’lon qilmoq", "объявить результаты"],
        ["Baholash mezoni", "критерий оценки"], ["Topshirish muddati", "срок сдачи"], ["Grant asosida o‘qimoq", "учиться на гранте"],
        ["Ilmiy rahbar", "научный руководитель"], ["Ma’lumotlarni solishtirmoq", "сравнить данные"], ["Xatolarni tahlil qilish", "анализировать ошибки"],
        ["Qo‘shimcha mashg‘ulot", "дополнительное занятие"], ["Bilim darajasi", "уровень знаний"]
    ],
    [
        ["Iqlim o‘zgarishi", "изменение климата"], ["Qayta tiklanuvchi energiya", "возобновляемая энергия"], ["Chiqindilarni saralash", "сортировка отходов"],
        ["Havoning ifloslanishi", "загрязнение воздуха"], ["Suv resurslarini tejash", "экономить водные ресурсы"], ["Tabiiy ofat", "стихийное бедствие"],
        ["Yer unumdorligi", "плодородие почвы"], ["Biologik xilma-xillik", "биологическое разнообразие"], ["Energiya samaradorligi", "энергоэффективность"],
        ["Muqobil yoqilg‘i", "альтернативное топливо"], ["Ekologik muvozanat", "экологическое равновесие"], ["Atrof-muhitni muhofaza qilish", "охрана окружающей среды"],
        ["Dengiz sathining ko‘tarilishi", "повышение уровня моря"], ["O‘rmonlarni tiklash", "восстановление лесов"], ["Issiqxona gazlari", "парниковые газы"],
        ["Qurg‘oqchilik xavfi", "риск засухи"], ["Elektr energiyasini tejash", "экономить электроэнергию"], ["Tabiiy yashash muhiti", "естественная среда обитания"],
        ["Suv toshqini", "наводнение"], ["Atrof-muhitga ta’sir", "воздействие на окружающую среду"]
    ],
    [
        ["Qonun kuchga kirmoq", "закон вступает в силу"], ["Qonun loyihasi", "законопроект"], ["Huquqiy maslahat", "юридическая консультация"],
        ["Shaxsni tasdiqlovchi hujjat", "документ, удостоверяющий личность"], ["Shartnomani bekor qilmoq", "расторгнуть договор"],
        ["Ariza topshirmoq", "подать заявление"], ["Murojaatni ko‘rib chiqmoq", "рассмотреть обращение"], ["Qaror qabul qilmoq", "принять решение"],
        ["Rasmiy ruxsatnoma", "официальное разрешение"], ["Belgilangan tartibda", "в установленном порядке"],
        ["Qonun talablariga rioya qilmoq", "соблюдать требования закона"], ["Javobgarlikka tortmoq", "привлечь к ответственности"],
        ["Guvoh sifatida", "в качестве свидетеля"], ["Da’vo arizasi", "исковое заявление"], ["Dalil keltirmoq", "представить доказательство"],
        ["Huquq va majburiyatlar", "права и обязанности"], ["Ijara shartnomasi", "договор аренды"], ["Mulk huquqi", "право собственности"],
        ["Shaxsiy ma’lumotlarni himoya qilish", "защита персональных данных"], ["Murojaat qilish tartibi", "порядок обращения"]
    ],
    [
        ["Sun’iy intellekt", "искусственный интеллект"], ["Mashinaviy o‘rganish", "машинное обучение"], ["Ma’lumotlar bazasi", "база данных"],
        ["Tarmoq xavfsizligi", "безопасность сети"], ["Shifrlash algoritmi", "алгоритм шифрования"], ["Hisoblash quvvati", "вычислительная мощность"],
        ["Bulutli saqlash", "облачное хранилище"], ["Foydalanuvchi interfeysi", "пользовательский интерфейс"], ["Dasturiy ta’minot", "программное обеспечение"],
        ["Tizim yangilanishi", "обновление системы"], ["Nosozlikni bartaraf etmoq", "устранить неисправность"],
        ["Qurilmani qayta ishga tushirmoq", "перезагрузить устройство"], ["Zaxira nusxasini tiklash", "восстановить резервную копию"],
        ["Ma’lumotlarni uzatish", "передача данных"], ["Sun’iy yo‘ldosh aloqasi", "спутниковая связь"], ["Raqamli imzo", "цифровая подпись"],
        ["Sensorli ekran", "сенсорный экран"], ["Ovozli buyruq", "голосовая команда"], ["Tahlil natijasi", "результат анализа"],
        ["Xatolik kodi", "код ошибки"]
    ],
    [
        ["Qarorimni o‘zgartirdim", "Я изменил своё решение"], ["Vaziyatga moslashmoq", "адаптироваться к ситуации"],
        ["Imkoniyatdan foydalanmoq", "воспользоваться возможностью"], ["Mas’uliyatni o‘z zimmasiga olmoq", "взять на себя ответственность"],
        ["Oldindan ogohlantirmoq", "предупредить заранее"], ["Kutilmagan holat", "непредвиденная ситуация"],
        ["Ishni kechiktirmasdan tugatmoq", "закончить работу без задержки"], ["Vaqtinchalik yechim", "временное решение"],
        ["Uzoq muddatli reja", "долгосрочный план"], ["Tajriba almashmoq", "обмениваться опытом"],
        ["Fikrni dalillar bilan asoslamoq", "обосновать мнение доказательствами"], ["Murosaga kelmoq", "прийти к компромиссу"],
        ["Kutilgan natijaga erishmoq", "достичь ожидаемого результата"], ["Sharoitni hisobga olmoq", "учесть обстоятельства"],
        ["Vazifani taqsimlamoq", "распределить задачу"], ["Xulosaga kelmoq", "прийти к выводу"],
        ["Maqsadga muvofiq", "целесообразный"], ["Bevosita ta’sir ko‘rsatmoq", "оказать непосредственное влияние"],
        ["O‘z vaqtida xabar bermoq", "сообщить своевременно"], ["Ehtimoliy xavfni oldindan baholamoq", "заранее оценить возможный риск"]
    ]
);

const defaultState = {
    silverCoins: 0,
    activeStage: 0,
    completedStages: [],
    perfectStages: [],
    learned: [],
    certificateSent: false,
    certificateName: "",
    sound: true,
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
        const saved = JSON.parse(localStorage.getItem("ruschaQadamState") || "{}");
        const loaded = { ...defaultState, ...saved };
        loaded.silverCoins = Number.isInteger(saved.silverCoins)
            ? Math.min(100, Math.max(0, saved.silverCoins))
            : 0;
        loaded.completedStages = Array.isArray(saved.completedStages) ? saved.completedStages : [];
        loaded.perfectStages = Array.isArray(saved.perfectStages) ? saved.perfectStages : [];
        loaded.learned = Array.isArray(saved.learned) ? saved.learned : [];
        loaded.certificateSent = saved.certificateSent === true;
        loaded.certificateName = typeof saved.certificateName === "string" ? saved.certificateName : "";
        loaded.activeStage = Number.isInteger(saved.activeStage)
            ? Math.min(stages.length - 1, Math.max(0, saved.activeStage))
            : 0;
        delete loaded.balance;
        delete loaded.earningRuns;
        delete loaded.paymentPaid;
        return loaded;
    } catch {
        return { ...defaultState, completedStages: [], perfectStages: [], learned: [] };
    }
}

function saveState() {
    localStorage.setItem("ruschaQadamState", JSON.stringify(state));
}

function showToast(message) {
    const toast = $("#toast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function isStageUnlocked(stageIndex) {
    return stageIndex === 0 || state.completedStages.includes(stageIndex - 1);
}

function renderStages() {
    stageTabs.innerHTML = "";
    stages.forEach((_, index) => {
        const button = document.createElement("button");
        const unlocked = isStageUnlocked(index);
        const complete = state.completedStages.includes(index);
        const earned = state.perfectStages.includes(index);
        button.type = "button";
        button.className = `stage-tab${index === state.activeStage ? " active" : ""}${!unlocked || earned ? " locked" : ""}`;
        button.disabled = !unlocked || earned;
        button.innerHTML = `${earned ? "🏆 " : !unlocked ? '<span class="lock">🔒</span>' : complete ? "<span>✓ </span>" : ""}${index + 1}-bosqich`;
        button.addEventListener("click", () => {
            if (earned) {
                showToast("Bu bosqich mukammal o‘tilgan, qayta o‘ynab bo‘lmaydi");
                return;
            }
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
    if (!isStageUnlocked(index) || state.perfectStages.includes(index)) {
        showToast(state.perfectStages.includes(index)
            ? "Bu bosqich mukammal o‘tilgan, qayta o‘ynab bo‘lmaydi"
            : "Avval oldingi bosqichni to‘liq tugating");
        return;
    }
    state.activeStage = index;
    wordIndex = 0;
    stageInRunMistake = false;
    saveState();
    renderStages();
    renderWord();
}

function renderWord() {
    const [uzbek] = stages[state.activeStage][wordIndex];
    const wordTotal = stages[state.activeStage].length;
    const earned = state.perfectStages.includes(state.activeStage);
    $("#uzbekWord").textContent = uzbek;
    $("#wordCounter").textContent = wordIndex + 1;
    $("#wordTotal").textContent = wordTotal;
    $("#stageLabel").textContent = `${state.activeStage + 1}-bosqich`;
    $("#progressFill").style.width = `${((wordIndex + 1) / wordTotal) * 100}%`;
    $("#revealButton").hidden = true;
    $("#correctButton").hidden = true;
    setStatus(earned ? "Bu bosqich mukammal o‘tilgan" : "Tayyor");
    $("#micButton").classList.remove("listening");
    $("#micButton").disabled = earned;
    $("#micLabel").textContent = earned
        ? "Mukofot olingan"
        : gameStarted ? "Qayta tinglash" : "O‘yinni boshlash";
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
    const spokenWords = normalize(spoken).split(" ");
    const expectedWords = normalize(expected).split(" ");

    const matchesWord = (spokenWord, expectedWord) => {
        if (
            spokenWord === expectedWord
            || spokenWord.includes(expectedWord)
            || (spokenWord.length >= expectedWord.length - 1 && expectedWord.includes(spokenWord))
        ) return true;
        const distance = levenshtein(spokenWord, expectedWord);
        const allowed = expectedWord.length <= 5 ? 1 : Math.min(3, Math.floor(expectedWord.length * 0.3));
        return distance <= allowed;
    };

    if (expectedWords.length === 1) {
        return spokenWords.some((word) => matchesWord(word, expectedWords[0]));
    }

    let expectedIndex = 0;
    for (const word of spokenWords) {
        if (matchesWord(word, expectedWords[expectedIndex])) {
            expectedIndex += 1;
            if (expectedIndex === expectedWords.length) return true;
        }
    }
    return false;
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
    if (state.perfectStages.includes(state.activeStage)) {
        showToast("Bu bosqich mukammal o‘tilgan, qayta o‘ynab bo‘lmaydi");
        return;
    }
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
    const alreadyEarned = state.perfectStages.includes(stageIndex);
    const perfectRun = !stageInRunMistake;
    if (!state.completedStages.includes(stageIndex)) state.completedStages.push(stageIndex);

    let earnedCoins = 0;
    if (perfectRun && !alreadyEarned && state.silverCoins < 100) {
        state.perfectStages.push(stageIndex);
        earnedCoins = Math.min(10, 100 - state.silverCoins);
        state.silverCoins += earnedCoins;
    }

    saveState();
    renderAll();

    if (perfectRun && earnedCoins > 0) {
        const reachedGoal = state.silverCoins >= 100;
        const message = `${stages[stageIndex].length} ta so‘zni xatosiz aytdingiz. Qutichaga ${earnedCoins} ta kumush tanga qo‘shildi (${state.silverCoins}/100).`
            + (reachedGoal ? " 50 000 so‘mlik vaucher sertifikati tayyor!" : "");
        showResult("🏆", "Mukammal urinish!", message, true);
    } else if (perfectRun) {
        showResult("🌟", "Xatosiz yakunladingiz!", "Bu bosqich uchun tanga oldin berilgan yoki 100 tangalik mukofot chegarasiga yetgansiz.", false);
    } else {
        showResult("📘", "Bosqich yakunlandi", "Bu urinishda xato bo‘ldi, shuning uchun tanga berilmadi. Bosqichni qayta mashq qilishingiz mumkin.", false);
    }
}

function showResult(icon, title, text, earned) {
    $("#resultIcon").textContent = icon;
    $("#resultTitle").textContent = title;
    $("#resultText").textContent = text;
    const hasNextStage = state.activeStage < stages.length - 1
        && isStageUnlocked(state.activeStage + 1)
        && !state.perfectStages.includes(state.activeStage + 1);
    $("#resultButton").textContent = state.silverCoins >= 100 && !state.certificateSent
        ? "Sertifikatni rasmiylashtirish"
        : hasNextStage ? "Keyingi bosqich" : earned ? "Yakunlash" : "Qayta mashq qilish";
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
    $("#sidebarBalance").textContent = `${state.silverCoins} / 100`;
    $("#walletBalance").textContent = `${state.silverCoins} / 100`;
    $("#walletProgress").style.width = `${state.silverCoins}%`;
    $("#completedStages").textContent = state.completedStages.length;
    $("#learnedWords").textContent = state.learned.length;
    $("#perfectStages").textContent = state.perfectStages.length;
    $("#certificateButton").disabled = state.silverCoins < 100 || state.certificateSent;
    $("#certificateButton").textContent = state.certificateSent
        ? "Sertifikat tekshiruvga yuborildi"
        : state.silverCoins >= 100 ? "Sertifikatni olish" : "Sertifikat 100 tangada ochiladi";

    if (state.certificateSent) {
        $("#walletHint").textContent = "Sertifikat Telegramga yuborildi; mukofot telefon orqali tasdiqlanadi";
    } else if (state.silverCoins >= 100) {
        $("#walletHint").textContent = "50 000 so‘mlik vaucher tayyor — sertifikatni yuboring";
    } else {
        $("#walletHint").textContent = `${100 - state.silverCoins} ta tanga qoldi — 100 tangada 50 000 so‘mlik vaucher`;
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

function openCertificateModal() {
    if (state.silverCoins < 100 || state.certificateSent) return;
    $("#certificateName").value = state.certificateName;
    $("#certificateStatus").textContent = "PDF sertifikat Telegram botga tekshiruv uchun yuboriladi.";
    $("#certificateModal").showModal();
}

async function sendCertificate(event) {
    event.preventDefault();
    if (state.silverCoins < 100 || state.certificateSent) return;

    const name = $("#certificateName").value.trim();
    if (name.length < 2) {
        $("#certificateStatus").textContent = "Ism-familiyani kiriting.";
        return;
    }

    const button = $("#sendCertificateButton");
    button.disabled = true;
    $("#certificateStatus").textContent = "Sertifikat Telegramga yuborilmoqda...";
    try {
        const response = await fetch("/api/certificate/send", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, silverCoins: state.silverCoins })
        });
        let result;
        try {
            result = await response.json();
        } catch {
            throw new Error("Serverdan noto‘g‘ri javob keldi. Keyinroq qayta urinib ko‘ring.");
        }
        if (!response.ok) throw new Error(result.error || "Sertifikatni yuborib bo‘lmadi.");

        state.certificateName = name;
        state.certificateSent = true;
        saveState();
        $("#certificateModal").close();
        renderWallet();
        showToast("Sertifikat Telegramga yuborildi. Mukofot uchun telefon qiling.");
    } catch (error) {
        $("#certificateStatus").textContent = error.message || "Serverga ulanib bo‘lmadi. Keyinroq qayta urinib ko‘ring.";
    } finally {
        button.disabled = false;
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
$("#certificateButton").addEventListener("click", openCertificateModal);
$("#certificateClose").addEventListener("click", () => $("#certificateModal").close());
$("#certificateForm").addEventListener("submit", sendCertificate);
$("#soundToggle").addEventListener("click", () => {
    state.sound = !state.sound;
    $("#soundIcon").textContent = state.sound ? "🔊" : "🔇";
    saveState();
});
$("#wordStageSelect").addEventListener("change", renderWords);

$("#resultButton").addEventListener("click", () => {
    $("#resultModal").close();
    if (state.silverCoins >= 100 && !state.certificateSent) {
        openCertificateModal();
        return;
    }

    const nextStage = state.activeStage + 1;
    if (nextStage < stages.length && isStageUnlocked(nextStage) && !state.perfectStages.includes(nextStage)) {
        openStage(nextStage);
    } else if (!state.perfectStages.includes(state.activeStage)) {
        wordIndex = 0;
        stageInRunMistake = false;
        renderWord();
    } else {
        showToast("Keyingi bosqichni tanlang yoki so‘zlarni lug‘atdan takrorlang");
    }
});

$("#soundIcon").textContent = state.sound ? "🔊" : "🔇";
renderAll();
refreshMicrophoneList(false);
if (state.silverCoins >= 100 && !state.certificateSent) {
    setTimeout(openCertificateModal, 400);
}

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