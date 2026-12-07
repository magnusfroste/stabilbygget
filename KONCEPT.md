# Stabilbygget — koncept

**Mål:** en sak. Barnet ska förstå varför en triangel gör en konstruktion stadig, och att det är
formen — inte materialet — som avgör om en ram viker sig.

**Målgrupp:** teknik åk 4–6 (10–12 år), iPad liggande och stående.

**Kärnmekanik (touch):** en ram av rutor ritas i SVG. Barnet trycker på två hörn i samma ruta →
ett snedstreck sätts. Tryck på Testa → en tung vikt släpps ner på ramen. Är varje ruta delad i två
trianglar håller den; annars viker ramen sig och rutan som saknar snedstreck pulserar. Två tryck per
snedstreck, inga drag, inga små mål (hörnen har 60 px träffyta).

**Session:** 15 byggen i tre nivåer, 3–5 minuter.
Nivå 1: en och två rutor. Nivå 2: flera rutor, några redan klara. Nivå 3: fackverksbalk (4 rutor i
rad), högt torn (2×3) och ett fullt fackverk (3×2).

**Belöning barnet kan berätta om:** "En fyrkant viker sig, men sätter man ett streck över blir det
två trianglar — och då står den still. Så ser en bro ut inuti."

**Vad barnet lär:** att fackverk, armering och skal blir stadiga av sin form; att en triangel inte
kan ändra form utan att en sida ändras; att en öppen ruta räcker för att hela ramen ska svikta.

**Lgr22 (teknik åk 4–6):**
- TK.4-6.2.5 "Hur hållfasta och stabila konstruktioner är uppbyggda, till exempel skal, armering och
  fackverk. Material som används i hållfasta och stabila konstruktioner."

**Varför iPad:** allt ritas i SVG utan bildfiler, hela spelet ryms utan scroll, hörnen är stora
träffytor och allt ljud är förinspelade mp3 (omni) — fungerar i tyst klassrum med ljudknapp.

**Testplan (mätbart):** `node verify.cjs` grön (15 rundor, alla lösbara, mp3 för varje replik, 0
speechSynthesis); 0 px scroll i 1024×768, 768×1024, 390×844, 1440×900; en hel nivå spelad med
`Input.dispatchTouchEvent` där stjärna och Testa-flöde stämmer; kortbild 1200×900 från ett spelmoment.

**Fakta:** Lgr22 teknik; Boverket och läroböcker i teknik om fackverk, armering och skal. Inga
påhittade siffror — appen anger inga hållfasthetstal.
