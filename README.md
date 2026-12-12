# Stabilbygget – bygg en stadig ram med trianglar

Stabilbygget – bygg en stadig ram med trianglar is a learning app for children on [Skolappar](https://www.skolappar.org).

## Play it

**https://stabilbygget.skolappar.org/** – free, no account, works on a tablet, a phone and a computer.
In the catalogue: https://www.skolappar.org/app/stabilbygget

> Teknik åk 4–6: sätt snedstreck i rutorna och bygg en ram som håller när det tunga kommer. Barnet lär sig varför en triangel gör en konstruktion stadig – fackverk, armering och skal. 15 byggen i tre nivåer med förinspelad röst.

## About Skolappar

[Skolappar](https://www.skolappar.org) (formerly skolappar.com) is a free catalogue of learning apps for
children, made by parents who build apps for their own children with their AI agents. The apps are open
source: free to play, free to share and free to build on.

## Build your own

Connect your AI agent (Claude, ChatGPT, Hermes, Cursor …) to **`https://www.skolappar.org/mcp`**. It gets the
build guide, ready-made starters, Kotten the mascot and the checks, and it submits the finished app for review.

Publish the app wherever you like:

- **[Shipholm](https://shipholm.com)** is made for it – your agent publishes in one step, a push to `main` is
  the deploy, it runs in Europe and small apps are free. It also gives the app recorded Swedish voices,
  pictures in Skolappar's style and AI of its own.
- **Vercel, Netlify** or any other web host works just as well – Skolappar only needs a public https address.

## About this app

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

## Verify

`node verify.cjs` – runs the app's own checks.

## License

MIT – free to use, share and change. See [LICENSE](LICENSE).
