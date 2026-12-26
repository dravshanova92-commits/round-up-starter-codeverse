# Tilga qadam

13 darsni tugatib, kamida 100 tanga to‘plagan o‘quvchi sovg‘a vaucheriga ariza yuborishi mumkin. Sovg‘a serverda tasodifiy tanlanadi: 50 000 so‘m, lavash yoki mustaqil 1-bosqich ingliz tili ilovasi. Har xil o‘quvchilarga bir xil sovg‘a tushishi mumkin.

## Mahalliy ishga tushirish

1. Node.js 18 yoki undan yangisini o‘rnating.
2. PowerShell’da `npm.cmd install` buyrug‘ini bajaring.
3. PowerShell’da `Copy-Item .env.example .env` buyrug‘i bilan sozlama nusxasini yarating.
4. BotFather’da bot yarating. `.env` ichida ommaviy username, bot tokeni va tasodifiy webhook maxfiy so‘zini belgilang. Tokenni kodga kiritmang va hech kimga yubormang.
5. Serverni internetda HTTPS va doimiy disk bilan joylang; `HOST=0.0.0.0` bo‘lishi kerak. Telegram webhook’ini `https://SIZNING-DOMENINGIZ/api/telegram/webhook` manziliga, `TELEGRAM_WEBHOOK_SECRET` qiymatiga teng secret bilan ulang.
6. Botga shaxsiy suhbatdan `/chatid` yuboring, qaytgan raqamni `.env` dagi `TELEGRAM_ADMIN_CHAT_ID` ga kiriting va serverni qayta ishga tushiring. Token va chat ID’ni bu suhbatga yubormang.
7. Mahalliy ko‘rish uchun `npm.cmd start` buyrug‘ini bajaring va `http://localhost:3000` manzilini oching. `index.html` faylini bevosita ochganda Telegram vaucher API ishlamaydi.

`TELEGRAM_BOT_TOKEN`, `TELEGRAM_BOT_USERNAME`, `TELEGRAM_ADMIN_CHAT_ID` va `TELEGRAM_WEBHOOK_SECRET` to‘liq bo‘lmaguncha vaucher so‘rovi yuborilmaydi.

## Bot buyruqlari

- O‘quvchi botga vaucher kodini yuboradi; bot ariza egasi va mukofot haqida tashkilotchiga xabar beradi.
- Tashkilotchi botda `/voucher KOD` yuborib PDF faylni oladi.
- Mukofotni berishdan avval darslar va tanga natijasini alohida tekshiring. Natijalar hozircha o‘quvchi brauzerida saqlanadi, shuning uchun server ularni mustaqil tasdiqlay olmaydi.
- `data/vouchers.json` faylida ism-familiya va vaucher holati saqlanadi. Ma’lumot kerak bo‘lmay qolgach, shu faylni server to‘xtatilgan paytda o‘chirib tashlang.

Vaucher PDF hali mukofotning o‘zi emas: u tashkilotchi tekshiruvi va tasdig‘ini kutayotgan ariza ekanini ko‘rsatadi. PIN-kod, yuz tasviri yoki bola telefon raqami Telegram’ga yuborilmaydi.
