/* data.js – Stabilbygget. Hållfasta och stabila konstruktioner, teknik åk 4–6
   (Lgr22 TK.4-6.2.5). Fakta: Lgr22 teknik, Boverket och läroböcker i teknik
   (fackverk = trianglar; armering tar upp drag; skal blir styva av sin form).
   Allt ritas i app.js, inga bildfiler.

   Varje runda är en ram av rutor. En ruta utan snedstreck viker sig; ett
   snedstreck delar rutan i två trianglar och då står den still. Barnet sätter
   snedstreck genom att trycka på två hörn i samma ruta och sedan på Testa.

   cols/rows = antal rutor i sid- och höjdled.
   givna = snedstreck som redan sitter: [kolumn, rad, riktning] där
   riktning 0 = övre vänster → nedre höger, 1 = övre höger → nedre vänster. */
window.STABIL = {
  RATT: "Rätt!",
  FEL1: "Nästan. Tryck på två hörn i samma ruta.",
  FEL2: "Titta noga. Rätt ruta pulserar nu.",
  VIKER: "Rutan utan snedstreck viker sig. Sätt ett snedstreck där.",
  NIVA_KLAR: "Snyggt! Nu går vi vidare till nästa nivå.",
  ALLA_KLARA: "Alla nivåer är klara!",
  SLUT_RAD: "Du vet varför en triangel står stadigt.",
  LGR22: "Hur hållfasta och stabila konstruktioner är uppbyggda, till exempel skal, armering och fackverk. Material som används i hållfasta och stabila konstruktioner.",
  NIVAER: [
    { intro: "Nivå ett. En ruta viker sig. Sätt ett snedstreck så att det blir två trianglar, och tryck sedan på Testa." },
    { intro: "Nivå två. Fler rutor. Varje ruta behöver sitt eget snedstreck." },
    { intro: "Nivå tre. Nu bygger vi ett riktigt fackverk. Alla rutor ska ha ett snedstreck." }
  ],
  RUNDOR: [
    /* ---------- nivå 1 ---------- */
    { niva: 1, cols: 1, rows: 1, givna: [],
      fraga: "Sätt ett snedstreck i rutan och tryck på Testa.",
      forklaring: "En fyrkant med lösa hörn viker sig. Snedstrecket delar den i två trianglar, och en triangel kan inte ändra form." },
    { niva: 1, cols: 2, rows: 1, givna: [],
      fraga: "Två rutor. Sätt ett snedstreck i varje.",
      forklaring: "Varje ruta behöver sitt eget snedstreck. Två rutor ger två trianglar på varje håll." },
    { niva: 1, cols: 1, rows: 2, givna: [],
      fraga: "En ruta ovanpå en annan. Sätt snedstreck i båda.",
      forklaring: "En hög ram viker sig mest. Med snedstreck i båda rutorna blir tornet stadigt." },
    { niva: 1, cols: 2, rows: 1, givna: [[0, 0, 0]],
      fraga: "Vänstra rutan har redan ett snedstreck. Gör klart den högra.",
      forklaring: "Snedstrecket i den vänstra rutan gör att den står still. Den högra behöver ett eget." },
    { niva: 1, cols: 3, rows: 1, givna: [[1, 0, 1]],
      fraga: "Mellersta rutan är klar. Sätt snedstreck i de andra två.",
      forklaring: "Tre rutor, tre snedstreck. Då är hela raden av trianglar stadig, som i en fackverksbrygga." },

    /* ---------- nivå 2 ---------- */
    { niva: 2, cols: 2, rows: 2, givna: [],
      fraga: "Fyra rutor. Sätt ett snedstreck i varje.",
      forklaring: "Fyra rutor blir åtta trianglar. Nu kan ramen inte vika sig åt något håll." },
    { niva: 2, cols: 3, rows: 1, givna: [],
      fraga: "En lång balk. Varje ruta behöver ett snedstreck.",
      forklaring: "En lång balk utan snedstreck böjer sig på mitten. Trianglarna gör den styv." },
    { niva: 2, cols: 2, rows: 2, givna: [[0, 0, 0], [1, 1, 1]],
      fraga: "Två rutor är klara. Gör klart de andra två.",
      forklaring: "Snedstrecken får sitta åt vilket håll som helst, bara varje ruta får ett. Det är triangeln som gör jobbet." },
    { niva: 2, cols: 3, rows: 2, givna: [[0, 0, 0], [1, 1, 0], [2, 0, 1], [0, 1, 1]],
      fraga: "Ett torn med sex rutor. Två rutor saknar snedstreck.",
      forklaring: "Två öppna rutor räcker för att tornet ska vika sig. Alla sex måste vara triangulerade." },
    { niva: 2, cols: 2, rows: 2, givna: [[0, 0, 1], [0, 1, 0], [1, 0, 0]],
      fraga: "Bara en ruta är öppen. Hitta den.",
      forklaring: "Tre rutor är klara. Den fjärde, nere till höger, behöver sitt snedstreck." },

    /* ---------- nivå 3 ---------- */
    { niva: 3, cols: 4, rows: 1, givna: [],
      fraga: "En lång fackverksbalk. Fyra rutor, fyra snedstreck.",
      forklaring: "Så här ser en fackverksbrygga ut: över- och underram med trianglar emellan. Den bär mycket på lite material." },
    { niva: 3, cols: 2, rows: 3, givna: [[0, 1, 0], [1, 0, 1]],
      fraga: "Ett högt torn. Fyra rutor saknar snedstreck.",
      forklaring: "Ett högt torn viker sig lättare än ett lågt. Varje våning måste vara triangulerad." },
    { niva: 3, cols: 3, rows: 2, givna: [[0, 0, 0], [2, 0, 0]],
      fraga: "Sex rutor, två är klara. Sätt snedstreck i resten.",
      forklaring: "När alla rutor är triangulerade kan ramen bara brista om en del går av – den kan inte vika sig." },
    { niva: 3, cols: 2, rows: 2, givna: [[0, 0, 0], [1, 0, 1], [0, 1, 1]],
      fraga: "En ruta kvar. Var ska snedstrecket sitta?",
      forklaring: "Nere till höger. Utan det viker ramen sig just där lasten trycker som mest." },
    { niva: 3, cols: 3, rows: 2, givna: [[1, 0, 0], [0, 1, 0], [2, 1, 1]],
      fraga: "Sista bygget. Tre rutor saknar snedstreck.",
      forklaring: "Fackverk, armering och skal bygger på samma sak: formen ska leda kraften vidare i trianglar i stället för att böjas." }
  ]
};
