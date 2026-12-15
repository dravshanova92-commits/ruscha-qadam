# Bilimdan boylikgacha bir qadam

O‘zbekcha so‘zlarni rus tilida ovoz orqali aytishga mo‘ljallangan statik o‘yin.

## Lokal ishga tushirish

```powershell
python -m http.server 8000
```

Brauzerda `http://localhost:8000` manzilini oching.

## GitHub Pages

1. Ushbu papkani GitHub repozitoriyiga yuklang.
2. GitHub’da **Settings > Pages** bo‘limini oching.
3. **Source** uchun `Deploy from a branch` tanlang.
4. `main` branch va `/ (root)` papkani tanlab, saqlang.
5. Bir necha daqiqadan keyin sahifa GitHub Pages manzilida ochiladi.

GitHub terminaldan yuklash:

```powershell
git init
git add .
git commit -m "Ruscha Qadam dasturini qo‘shish"
git branch -M main
git remote add origin https://github.com/FOYDALANUVCHI/ruscha-qadam.git
git push -u origin main
```

GitHub’da **Settings > Pages** bo‘limiga o‘ting. **Build and deployment > Source** uchun `GitHub Actions`ni tanlang.

## Telefon bilan ishlatish

Telefon va kompyuter bitta Wi‑Fi tarmog‘ida bo‘lishi kerak.

```powershell
node server.js
```

Server terminalida chiqarilgan joriy `https://<kompyuter-IP-manzili>:8000` adresini telefonda oching.
`192.168.23.7` eski manzil bo‘lib, kompyuter yoki Wi‑Fi o‘zgarganda ishlamay qoladi.
Xizmatni to‘xtatib, qayta ishga tushirganda server terminalida yangi IP chiqadi.

Telefon brauzerida ovoz tanish odatda faqat **HTTPS** saytida ishlaydi.

1. Kompyuterda `rootCA.pem` faylini telefonning Saqlangan fayllariga o‘tkazing.
2. Android’da `Sozlamalar > Xavfsizlik > Sertifikatni o‘rnatish > CA sertifikati` bo‘limini oching.
3. `rootCA.pem` faylini tanlab, o‘rnating.
4. Telefon brauzerida server terminalida ko‘rsatilgan joriy HTTPS adresini oching.
5. Xavfsiz bog‘lanishni tasdiqlang va mikrofon ruxsatini bering.

Faqat statik demo uchun GitHub Pages’dan foydalanish mumkin.

GitHub Pages statik hosting bo‘lgani uchun Telegram botga sertifikat yubora olmaydi. Mukofot sertifikati ishlashi uchun ilovani `server.js` bilan Node.js hostingda joylang; sayt va `/api/certificate/send` shu domen orqali xizmat qilishi kerak.

## Render’da Node.js serverini joylash

1. Avval ilovaning so‘nggi o‘zgarishlarini GitHub `main` branch’iga yuboring.
2. [Render Dashboard](https://dashboard.render.com/)ga GitHub orqali kiring. **New > Web Service** tanlab, `dravshanova92-commits/ruscha-qadam` repozitoriyasini ulang.
3. Sozlamalarda **Branch**=`main`, **Language**=`Node`, **Build Command**=`npm install`, **Start Command**=`npm start` kiriting.
4. **Environment Variables** bo‘limiga `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`, `OWNER_PHONE` (`+998889072827`) qiymatlarini qo‘shing. Tokenni kod yoki GitHub’ga yozmang.
5. **Deploy Web Service** bosing. Deploy tugagach, Render bergan `https://...onrender.com` manzili orqali ilovani oching. GitHub Pages manzili Telegram endpointini ishlatmaydi.

Render’ning bepul rejasida xizmatning ishlash/uyqu cheklovlari bo‘lishi mumkin. Doim tayyor turishi kerak bo‘lsa, reja shartlari va narxini tekshiring.

## Sertifikat yuborilishini tez sinash

100 tanga yig‘masdan Telegram sozlamalarini tekshirish uchun:

1. Render servisining **Environment** bo‘limiga `CERTIFICATE_TEST_KEY` nomli o‘zgaruvchini qo‘shing. Qiymat sifatida kamida 16 belgili maxfiy kalit tanlang va uni hech kimga yubormang.
2. Deploy `Live` bo‘lgach, Render saytingiz manzilining oxiriga `/certificate-test` qo‘shib oching.
3. Ism-familiya va Render’da saqlagan test kalitini kiriting. Sinov PDF’i Telegramga yuboriladi; o‘yin tangalari o‘zgarmaydi.
4. Sinov tugagach, **Environment** bo‘limidan `CERTIFICATE_TEST_KEY`’ni o‘chirib, saqlang. Shunda sinov sahifasi va endpoint o‘chadi.

## ngrok orqali do‘stlarga ochiq hosting

Kompyuterda server va ngrok tunnelini alohida terminalda ishga tushiring:

```powershell
node server.js
```

Ikkinchi terminal:

```powershell
ngrok http https://127.0.0.1:8000
```

Ngrok ochgan `https://...ngrok-free.dev` manzilini do‘stlarga yuborsangiz bo‘ladi. Bu URL faqat tunnel ishlayotgan va kompyuter yoqilgan vaqtda ochiq bo‘ladi.

Har safar ham boshqa ngrok URL hosil bo‘ladi. Doimiy URL uchun ngrokdagi statik domenni tunnel buyrug‘iga qo‘shish mumkin:

```powershell
ngrok http https://127.0.0.1:8000 --domain=nomingiz.ngrok.app
```

## Muhim xususiyatlar

- Google Chrome yoki Microsoft Edge brauzerida ovoz tanish yaxshiroq ishlaydi.
- Mikrofon uchun HTTPS yoki `localhost` zarur.
- 25 ta bosqich mavjud: dastlabki 15 bosqichda 20–48 ta so‘z, keyingi 10 bosqichda esa murakkabroq iboralar o‘rganiladi.
- Bir bosqichdagi barcha so‘zlarni xatosiz aytsangiz 10 ta kumush tanga beriladi. Mukofot olingan bosqich qayta o‘ynalmaydi; xato bo‘lgan urinishda tanga berilmaydi va qayta mashq qilish mumkin.
- 100 ta kumush tanga 50 000 so‘mlik vaucherga teng. Bu karta orqali avtomatik to‘lov emas: sertifikat egasi mukofotni telefon orqali tasdiqlaydi.
- Progress brauzer xotirasida saqlanadi va o‘zgartirilishi mumkin. Telegramga yuboriladigan PDF mukofot da’vosi hisoblanadi, tasdiqlangan to‘lov hujjati emas; pul berishdan oldin natijani alohida tekshiring.
- GitHub Pages HTTPS manzilidan Chrome yoki Edge orqali ochib, brauzer menyusida **Ilovani o‘rnatish** yoki **Bosh ekranga qo‘shish**ni tanlang.
- Quticha, o‘tilgan bosqichlar va ro‘yxat ma’lumotlari brauzerning `localStorage` xotirasida saqlanadi.

## Telegram sertifikatini sozlash

1. Telegram’da `@BotFather`ga yozib, `/newbot` buyrug‘i bilan bot yarating. Berilgan tokenni sir saqlang.
2. Yangi botni ochib, unga `/start` yuboring.
3. PowerShell’da tokenni o‘zgaruvchiga xavfsizroq so‘rab, chat ID’ni oling:

   ```powershell
   $env:TELEGRAM_BOT_TOKEN = Read-Host "Telegram bot tokeni"
   (Invoke-RestMethod "https://api.telegram.org/bot$env:TELEGRAM_BOT_TOKEN/getUpdates").result | ConvertTo-Json -Depth 10
   ```

   Javobdagi `message.chat.id` qiymati — `TELEGRAM_CHAT_ID`. Tokenni chatga, kodga yoki repozitoriyga qo‘shmang.
4. Hosting sozlamalarida `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` va kerak bo‘lsa `OWNER_PHONE` (`+998889072827`) environment variables’ni kiriting. `PORT` hosting tomonidan beriladi.
5. Hostingning start buyrug‘i `node server.js` bo‘lsin. Ilovani GitHub Pages emas, shu Node.js server domeni orqali oching.

Bot sozlanmaguncha sertifikat yuborish tugmasi xato ko‘rsatadi va qayta urinish mumkin. Server botga faqat PDF da’voni yuboradi; pulni avtomatik o‘tkazmaydi.
