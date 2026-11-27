# MathLab — Milliy sertifikat matematika platformasi

React + Vite asosidagi frontend platforma. Ma'lumotlar brauzer LocalStorage'ida saqlanadi.

## Ishga tushirish
1. Node.js 20+ o‘rnating.
2. `npm install`
3. `npm run dev`
4. Brauzerda Vite ko‘rsatgan manzilni oching.

Production build: `npm run build`

## Asosiy imkoniyatlar
- Dashboard, test sozlash, vaqt hisoblagichli imtihon, natija va yechimlar
- 150 ta dastlabki savol, ochiq/yopiq turlar, to‘rtta murakkablik darajasi
- Savol bankini admin paneldan kengaytirish, JSON import/export
- Profil, tarix, mavzular statistikasi, light/dark ko‘rinish, backup va reset
- Javoblarni oddiy normalizatsiya qilish (bo‘shliq, minus belgisi, vergul/nuqta, sonli ekvivalentlik)

## Muhim cheklovlar
Bu frontend prototip: admin autentifikatsiyasi xavfsiz emas, LocalStorage faqat shu brauzer/qurilmada ishlaydi. Savollar bankidagi generativ shablonlar boshlang‘ich kontentdir; rasmiy imtihon savollari emas va ekspert matematik tahriri bilan boyitilishi kerak. Javob tekshirgich algebraik ekvivalentlikni to‘liq isbotlamaydi; intervallar va ifodalar asosan matn bo‘yicha solishtiriladi.
