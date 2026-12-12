# Stabilbygget – bygg en stadig ram med trianglar

Teknik åk 4–6: sätt snedstreck i rutorna och bygg en ram som håller när det tunga kommer. Barnet lär sig varför en triangel gör en konstruktion stadig – fackverk, armering och skal. 15 byggen i tre nivåer med förinspelad röst.

![Stabilbygget – bygg en stadig ram med trianglar](public/kort.png)

**Spela:** https://stabilbygget.skolappar.org · **På Skolappar:** [skolappar.org/app/stabilbygget](https://www.skolappar.org/app/stabilbygget) · öppen källkod (MIT)

## Om appen

Stabilbygget tränar kunskapskravet att förstå hur hållfasta och stabila konstruktioner är uppbyggda – skal, armering och fackverk (TK.4-6.2.5) – genom att barnet själv bygger stadgan.

En ram av rutor står på skärmen. Barnet trycker på två hörn i samma ruta och ett snedstreck sätts; sedan trycker barnet på Testa och en tung vikt släpps ner på ramen. Är varje ruta delad i två trianglar håller konstruktionen. Saknas ett snedstreck viker ramen sig och rutan som behöver ett pulserar. En triangel kan inte ändra form utan att en sida ändras – det är hela förklaringen, och den kommer både som rörelse på skärmen och som en kort uppläst mening.

Nivå 1: en och två rutor. Nivå 2: flera rutor, några redan färdiga. Nivå 3: en fackverksbalk med fyra rutor i rad, ett högt torn och ett fullt fackverk – samma princip som i broar, takstolar och lyftkranar. 15 byggen tar 3–5 minuter. Rätt bygge ger en stjärna och en förklaring som stannar på skärmen och läses upp med förinspelad röst (röst: omni). Fel kostar ingen stjärna. Ingen inloggning, inga länkar ut, ingen reklam, inga uppgifter sparas.

Fakta: Lgr22 teknik åk 4–6 samt Boverkets och läroböckers beskrivning av fackverk, armering och skal. Appen anger inga hållfasthetstal.

## Läroplanen

Stabilbygget följer Lgr22 och tränar det här centrala innehållet:

- **Teknik, åk 4–6 – Tekniska lösningar:** Hur hållfasta och stabila konstruktioner är uppbyggda, till exempel skal, armering och fackverk. Material som används i hållfasta och stabila konstruktioner. (TK.4-6.2.5)

## Om Skolappar

Stabilbygget är en av apparna på [Skolappar](https://www.skolappar.org) – enkla pedagogiska appar som föräldrar bygger för att göra lärande tillgängligt för alla barn. Apparna följer svensk läroplan (Lgr22), är gratis att använda och är öppen källkod. Stabilbygget körs på [Shipholm](https://shipholm.com), som driftar appar på servrar i EU.

## Kör lokalt

Vanlig HTML, CSS och JavaScript utan byggsteg. Servera mappen med valfri webbserver:

```bash
cd public && python3 -m http.server 8080
```

Det finns också en `Dockerfile` för att köra appen i en container.

## Bygg en egen app

Koppla din AI-agent (Claude, ChatGPT, Cursor med flera) till `https://www.skolappar.org/mcp`. Agenten får byggguiden, färdiga startmallar, maskoten Kotten och kontrollerna, och den skickar in den färdiga appen för granskning.

Appen kan publiceras var som helst med en publik https-adress. [Shipholm](https://shipholm.com) är gjort för det: agenten publicerar i ett steg, varje push till `main` blir en ny version och appen körs i Europa.

## Licens

Koden är öppen källkod under MIT-licensen – se [LICENSE](LICENSE).
