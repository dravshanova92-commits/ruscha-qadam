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

Doimiy ochiq hosting uchun GitHub Pages’dan foydalanish tavsiya qilinadi.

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
- 15 ta o‘quv bosqichi mavjud. Har bir keyingi bosqichda so‘zlar soni ortib boradi: 20 dan 48 tagacha.
- Xatosiz yakunlangan har bir bosqich uchun 10 000 so‘m qo‘shiladi.
- GitHub Pages HTTPS manzilidan Chrome yoki Edge orqali ochib, brauzer menyusida **Ilovani o‘rnatish** yoki **Bosh ekranga qo‘shish**ni tanlang.
- Quticha, o‘tilgan bosqichlar va ro‘yxat ma’lumotlari brauzerning `localStorage` xotirasida saqlanadi.
- Bu demo versiya. Real karta to‘lovi, pul o‘tkazish yoki 100 000 so‘m ro‘yxat to‘lovi real bajarilmaydi.
