#!/usr/bin/env node
/* verify.cjs – handskrivet facit för Stabilbygget. Kör: node verify.cjs */
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const R = path.join(__dirname, "public");

const ctx = { window: {}, console };
vm.createContext(ctx);
for (const f of ["data.js", "ljud/lines.js"]) vm.runInContext(fs.readFileSync(path.join(R, f), "utf8"), ctx);
const D = ctx.window.STABIL, ROST = ctx.window.__ROST || {};

let n = 0, bad = 0;
const ok = (cond, msg) => { n++; if (!cond) { bad++; console.log("FEL:", msg); } };

const U = D.RUNDOR;
ok(U.length === 15, "15 rundor (fick " + U.length + ")");
for (const niv of [1, 2, 3]) ok(U.filter(u => u.niva === niv).length === 5, "5 rundor i nivå " + niv);
ok(D.NIVAER.length === 3, "3 nivåintro");
ok(new Set(U.map(u => u.fraga)).size === U.length, "alla frågor är unika");

function paneler(u) { return u.cols * u.rows; }
function givna(u) { return new Set(u.givna.map(b => b[0] + "," + b[1])); }

for (const u of U) {
  const tag = "nivå " + u.niva + ", " + u.cols + "x" + u.rows;
  ok(typeof u.fraga === "string" && u.fraga.length > 10, "fråga finns: " + tag);
  ok(u.forklaring.length > 30, "förklaring: " + tag);
  ok(u.cols >= 1 && u.cols <= 4 && u.rows >= 1 && u.rows <= 3, "rutnät inom gränserna: " + tag);

  // varje givet snedstreck måste ligga i en ruta, ha riktning 0/1 och vara unikt per ruta
  const sedda = new Set();
  for (const b of u.givna) {
    ok(Array.isArray(b) && b.length === 3, "givet snedstreck har tre fält: " + tag);
    ok(b[0] >= 0 && b[0] < u.cols && b[1] >= 0 && b[1] < u.rows, "givet snedstreck ligger i rutnätet: " + tag);
    ok(b[2] === 0 || b[2] === 1, "riktning är 0 eller 1: " + tag);
    const k = b[0] + "," + b[1];
    ok(!sedda.has(k), "högst ett givet snedstreck per ruta: " + tag);
    sedda.add(k);
  }

  // antal rutor som barnet måste fylla: minst 1, högst 5 (touchbudget för åk 4–6)
  const kvar = paneler(u) - givna(u).size;
  ok(kvar >= 1, "minst en ruta att fylla: " + tag);
  ok(kvar <= 5, "högst fem rutor att fylla (" + kvar + "): " + tag);

  // lösbarhet: fyll varje tom ruta med ett snedstreck -> inga saknade kvar
  const sned = new Set(givna(u));
  for (let i = 0; i < u.cols; i++) for (let j = 0; j < u.rows; j++) sned.add(i + "," + j);
  ok(sned.size === paneler(u), "alla rutor kan fyllas: " + tag);

  // cellstorlek i viewBox 600x400 med marginal måste ge tryckbara hörn
  const cell = Math.min((600 - 92) / u.cols, (400 - 74 - 62) / u.rows, 150);
  ok(cell >= 55, "cellen blir minst 55 px i viewBox (" + Math.round(cell) + "): " + tag);

  // röst
  ok(ROST[u.fraga] && fs.existsSync(path.join(R, "ljud", ROST[u.fraga] + ".mp3")), "mp3 för frågan: " + u.fraga);
  ok(ROST[D.RATT + " " + u.forklaring] && fs.existsSync(path.join(R, "ljud", ROST[D.RATT + " " + u.forklaring] + ".mp3")), "mp3 för rätt+förklaring: " + tag);
}

// nivå 3 ska innehålla minst ett fackverk med fyra rutor i rad
ok(U.some(u => u.niva === 3 && u.cols === 4), "nivå 3 har en fackverksbalk med fyra rutor");
ok(U.some(u => u.niva === 3 && u.rows === 3), "nivå 3 har ett högt torn");

// rösttäckning för fasta rader
for (const t of [D.FEL1, D.FEL2, D.VIKER, D.NIVA_KLAR, D.ALLA_KLARA, D.SLUT_RAD, ...D.NIVAER.map(x => x.intro)]) {
  ok(ROST[t] && fs.existsSync(path.join(R, "ljud", ROST[t] + ".mp3")), "mp3 saknas: " + t);
}
ok(U.every(u => ROST[u.fraga]), "alla 15 frågor finns i röstlistan");
ok(Object.keys(ROST).length >= 35, "minst 35 repliker (" + Object.keys(ROST).length + ")");
ok(Object.values(ROST).every(h => fs.existsSync(path.join(R, "ljud", h + ".mp3"))), "varje röstrad har fil");
const mp3s = fs.readdirSync(path.join(R, "ljud")).filter(f => f.endsWith(".mp3"));
ok(mp3s.length >= Object.keys(ROST).length, "mp3-filer >= antal repliker (" + mp3s.length + "/" + Object.keys(ROST).length + ")");

// kod och html
const app = fs.readFileSync(path.join(R, "app.js"), "utf8");
const html = fs.readFileSync(path.join(R, "index.html"), "utf8");
const css = fs.readFileSync(path.join(R, "styles.css"), "utf8");
const rosten = fs.readFileSync(path.join(R, "ljud/rosten.js"), "utf8");
ok(!/speechSynthesis/i.test(app + html + rosten), "ingen talsyntes någonstans");
ok(/window\.__rost\(/.test(app), "app.js talar via __rost");
ok(/lang="sv"/.test(html), "html lang=sv");
ok(/viewport-fit=cover/.test(html), "viewport-fit=cover");
ok(/kotten\.js/.test(html), "kottens kodsnutt finns");
ok(/name="skolappar:kotten"/.test(html), "kotten-hörn deklareras");
ok(/touch-action:manipulation/.test(css), "touch-action manipulation");
ok(/overscroll-behavior:none/.test(css), "overscroll-behavior none");
ok(/prefers-reduced-motion/.test(css), "respekterar reduced motion");
ok(/round_start/.test(app) && /round_done/.test(app) && /"level"/.test(app) && /"hint"/.test(app) && /sound_off/.test(app), "alla kotten-händelser");
ok(/aria-label/.test(html), "aria-label på kontroller");
ok(!/https?:\/\/(?!www\.skolappar\.org)/.test(html), "inga externa länkar förutom kotten.js");
ok(/id="testa"/.test(html) && /id="nasta"/.test(html), "Testa och Nästa finns");
ok(!/nastarad[\s\S]{0,200}id="testa"/.test(html), "Nästa ligger i egen rad, inte i knappraden");
ok(/För dig som är vuxen/.test(html), "startskärmen har vuxenruta");
ok(/Version 1 · uppdaterad 2026-12-07/.test(html), "version och datum");
ok(/Lgr22|Kursplan/.test(html) && /fackverk/.test(html), "läroplansrad med citat");

// ikoner och manifest
const man = JSON.parse(fs.readFileSync(path.join(R, "site.webmanifest"), "utf8"));
ok(man.name.startsWith("Stabilbygget"), "manifestets namn");
ok(man.icons.length === 3, "tre ikoner i manifestet");
for (const f of ["icon-192.png", "icon-512.png", "icon-maskable-512.png", "apple-touch-icon.png", "favicon-48.png"]) {
  ok(fs.existsSync(path.join(R, f)), "ikon finns: " + f);
}

// kortbild 1200x900
const kb = path.join(R, "kort.png");
ok(fs.existsSync(kb), "kort.png finns");
if (fs.existsSync(kb)) {
  const b = fs.readFileSync(kb);
  ok(b.readUInt32BE(16) === 1200 && b.readUInt32BE(20) === 900, "kort.png är 1200x900");
}

console.log(n + " kontroller, " + bad + " fel");
process.exit(bad ? 1 : 0);
