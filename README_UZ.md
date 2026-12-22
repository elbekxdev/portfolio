# Elbek Saparbayev — portfolio

React + Vite + Tailwind CSS. O'zbek, rus va ingliz tillarida. Dizayn `example-1` namunasi asosida (lime, binafsha va qora ranglar).

## Ishga tushirish

Node.js 20.19+ yoki 22.12+ kerak.

```bash
npm install
npm run dev       # ishlab chiqish rejimi (manzil terminalda chiqadi)
npm run build     # tayyor sayt dist/ papkasiga yig'iladi
npm run preview   # yig'ilgan saytni tekshirish
```

`dist/` papkasini GitHub Pages'ga joylash mumkin (`vite.config.js` da `base: './'`).

## Matnni qayerdan o'zgartirish kerak

| Nima | Fayl |
|---|---|
| O'zbekcha matnlar | `src/data/uz.js` |
| Ruscha matnlar | `src/data/ru.js` |
| Inglizcha matnlar | `src/data/en.js` |
| Email, GitHub, loyiha havolalari, texnologiyalar | `src/data/site.js` |
| Rasm va loyiha muqovalari | `src/assets/` |
| Bosh sahifadagi surat (fonsiz PNG ga almashtirish) | `src/data/site.js` dagi `import photo ...` qatori |
| Ranglar va shrift | `src/index.css` (`@theme` qismi) |

Uchala til faylida bir xil kalitlar bo'lishi kerak. Yangi loyiha qo'shsangiz: `site.js` ga yozuv, uchala til fayliga shu `id` bilan matn qo'shing. Statistika (loyiha va texnologiya soni) o'zi hisoblanadi.

## Aloqa formasi

Forma serverga hech narsa yubormaydi: tugma bosilganda tashrif buyuruvchining pochta dasturida tayyor xat ochiladi (`mailto:`).
