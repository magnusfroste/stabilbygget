/* app.js – Stabilbygget. Bygg en stadig ram: tryck på två hörn i samma ruta
   för att sätta ett snedstreck, tryck sedan på Testa. */
(function () {
  const D = window.STABIL;
  const S = { niva: 1, idx: 0, stjarnor: 0, svarad: false, fel: 0, ljud: true, rundor: [], vald: null, sned: [], testad: false };
  const $ = (id) => document.getElementById(id);

  const elFraga = $("fragrad"), elScen = $("scen"), elForklaring = $("forklaring"),
        elNasta = $("nasta"), elTesta = $("testa"), elKnapprad = $("knapprad"),
        elHudNiva = $("hudniva"), elHudUpg = $("hudupg"),
        elHudStjarnor = $("hudstjarnor"), elLjud = $("ljudknapp");

  function handelse(namn, varde) {
    try { if (window.skolappar && window.skolappar.event) window.skolappar.event(namn, varde); } catch (e) {}
  }
  function sag(text) {
    if (!S.ljud || !text) return;
    if (window.__rost) window.__rost(text);
    else console.warn("saknar mp3:", text);
  }
  function nu() { return S.rundor[S.idx]; }

  function hud() {
    elHudNiva.textContent = "Nivå " + S.niva;
    elHudUpg.textContent = (S.idx + 1) + "/" + S.rundor.length;
    elHudStjarnor.textContent = S.stjarnor + " ★";
  }

  /* ---------------- geometri ---------------- */
  const VB = { w: 600, h: 400 };
  function layout(u) {
    const padX = 46, padTop = 74, padBot = 62;
    const cell = Math.min((VB.w - padX * 2) / u.cols, (VB.h - padTop - padBot) / u.rows, 150);
    const bw = cell * u.cols, bh = cell * u.rows;
    return { cell, ox: (VB.w - bw) / 2, oy: padTop + (VB.h - padTop - padBot - bh) / 2, bw, bh };
  }
  function hj(u, L, i, j) { return [L.ox + i * L.cell, L.oy + j * L.cell]; }

  function harSned(u, i, j) {
    const g = u.givna.some((b) => b[0] === i && b[1] === j);
    const p = S.sned.some((b) => b[0] === i && b[1] === j);
    return g || p;
  }
  function saknade(u) {
    const ut = [];
    for (let i = 0; i < u.cols; i++) for (let j = 0; j < u.rows; j++) if (!harSned(u, i, j)) ut.push([i, j]);
    return ut;
  }
  const REDUCED = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- rita spelplanen ---------------- */
  const STAL = "#3a3f45", ACC = "#b5502f", GIVEN = "#7d858c", GRON = "#3f8f4f";

  function ritaScen(u, lage) {
    const L = layout(u);
    let s = "";
    /* mark */
    s += '<line x1="24" y1="' + (L.oy + L.bh + 16) + '" x2="' + (VB.w - 24) + '" y2="' + (L.oy + L.bh + 16) + '" stroke="' + STAL + '" stroke-width="5" stroke-linecap="round" opacity="0.55"/>';

    /* ramens kanter */
    for (let i = 0; i <= u.cols; i++) {
      const a = hj(u, L, i, 0), b = hj(u, L, i, u.rows);
      s += '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" stroke="' + STAL + '" stroke-width="7" stroke-linecap="round"/>';
    }
    for (let j = 0; j <= u.rows; j++) {
      const a = hj(u, L, 0, j), b = hj(u, L, u.cols, j);
      s += '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" stroke="' + STAL + '" stroke-width="7" stroke-linecap="round"/>';
    }

    /* snedstreck */
    const alla = u.givna.map((b) => ({ b, given: true })).concat(S.sned.map((b) => ({ b, given: false })));
    alla.forEach(({ b, given }) => {
      const [i, j, dir] = b;
      const p1 = dir === 0 ? hj(u, L, i, j) : hj(u, L, i + 1, j);
      const p2 = dir === 0 ? hj(u, L, i + 1, j + 1) : hj(u, L, i, j + 1);
      s += '<line x1="' + p1[0] + '" y1="' + p1[1] + '" x2="' + p2[0] + '" y2="' + p2[1] +
           '" stroke="' + (given ? GIVEN : ACC) + '" stroke-width="' + (given ? 7 : 8) + '" stroke-linecap="round"' +
           (given ? ' stroke-dasharray="14 6"' : "") + "/>";
    });

    /* puls på en ruta som saknar snedstreck */
    if (lage === "hint") {
      const m = saknade(u)[0];
      if (m) {
        const c = hj(u, L, m[0] + 0.5, m[1] + 0.5);
        const anim = REDUCED ? "" : '<animate attributeName="opacity" values="0.15;0.6;0.15" dur="1.4s" repeatCount="indefinite"/>';
        s += '<rect x="' + (c[0] - L.cell / 2 + 4) + '" y="' + (c[1] - L.cell / 2 + 4) + '" width="' + (L.cell - 8) + '" height="' + (L.cell - 8) +
             '" fill="' + ACC + '" opacity="0.2" rx="10">' + anim + "</rect>";
      }
    }

    /* hörn */
    for (let i = 0; i <= u.cols; i++) for (let j = 0; j <= u.rows; j++) {
      const p = hj(u, L, i, j);
      const vald = S.vald && S.vald[0] === i && S.vald[1] === j;
      s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (vald ? 13 : 9) + '" fill="' + (vald ? ACC : "#fffdf7") +
           '" stroke="' + STAL + '" stroke-width="4"/>';
      s += '<circle class="horn" data-i="' + i + '" data-j="' + j + '" cx="' + p[0] + '" cy="' + p[1] +
           '" r="30" fill="transparent" style="cursor:pointer"/>';
    }

    /* vikten som testas */
    const vx = L.ox + L.bw / 2, vy = L.oy - 40;
    s += '<g id="vikten"><rect x="' + (vx - 46) + '" y="' + (vy - 26) + '" width="92" height="34" rx="8" fill="' + (lage === "klar" ? GRON : "#8a6a4a") + '"/>' +
         '<text x="' + vx + '" y="' + (vy - 2) + '" text-anchor="middle" font-size="20" font-family="sans-serif" fill="#fffdf7"> tungt </text></g>';

    elScen.className = "scen" + (lage === "viker" ? " viker" : "") + (lage === "klar" ? " haller" : "");
    elScen.innerHTML = '<svg viewBox="0 0 ' + VB.w + " " + VB.h + '" role="img" aria-label="En ram av rutor som ska få snedstreck">' + s + "</svg>";
    elScen.querySelectorAll(".horn").forEach((c) => {
      c.addEventListener("click", () => tryckHorn(+c.dataset.i, +c.dataset.j));
    });
  }

  /* ---------------- tryck ---------------- */
  function tryckHorn(i, j) {
    if (S.svarad) return;
    const u = nu();
    if (!S.vald) { S.vald = [i, j]; ritaScen(u); return; }
    if (S.vald[0] === i && S.vald[1] === j) { S.vald = null; ritaScen(u); return; }
    const dx = i - S.vald[0], dy = j - S.vald[1];
    if (Math.abs(dx) === 1 && Math.abs(dy) === 1) {
      const pi = Math.min(i, S.vald[0]), pj = Math.min(j, S.vald[1]);
      const dir = (dx === dy) ? 0 : 1;
      if (!S.sned.some((b) => b[0] === pi && b[1] === pj)) S.sned.push([pi, pj, dir]);
      S.vald = null;
      S.fel = 0;
      ritaScen(u);
      if (saknade(u).length === 0) elTesta.classList.add("redo");
      return;
    }
    S.vald = null;
    S.fel++;
    handelse("hint");
    sag(D.FEL1);
    ritaScen(u);
  }

  function testa() {
    if (S.svarad) return;
    const u = nu();
    S.vald = null;
    if (saknade(u).length === 0) {
      S.svarad = true;
      S.stjarnor++;
      elTesta.classList.remove("redo");
      elTesta.hidden = true;
      elForklaring.textContent = u.forklaring;
      elForklaring.hidden = false;
      elNasta.hidden = false;
      hud();
      ritaScen(u, "klar");
      handelse("round_done", Math.round((S.idx + 1) / S.rundor.length * 100));
      setTimeout(() => sag(D.RATT + " " + u.forklaring), 300);
    } else {
      S.fel++;
      handelse("hint");
      ritaScen(u, "viker");
      sag(D.VIKER);
      setTimeout(() => { if (!S.svarad) ritaScen(u, S.fel >= 2 ? "hint" : ""); }, 700);
      setTimeout(() => sag(S.fel >= 2 ? D.FEL2 : ""), 1400);
    }
  }

  /* ---------------- flöde ---------------- */
  function rita() {
    const u = nu();
    S.svarad = false; S.fel = 0; S.vald = null; S.sned = []; S.testad = false;
    elFraga.textContent = u.fraga;
    elForklaring.hidden = true;
    elNasta.hidden = true;
    elTesta.hidden = false;
    elTesta.classList.remove("redo");
    ritaScen(u);
    hud();
    handelse("round_start");
    setTimeout(() => sag(u.fraga), 700);
  }

  function startaNiva(n) {
    S.niva = n;
    S.rundor = D.RUNDOR.filter((u) => u.niva === n);
    S.idx = 0;
    $("startskarm").hidden = true;
    $("nivaklar").hidden = true;
    $("slutskarm").hidden = true;
    $("spela").hidden = false;
    rita();
    handelse("level", n);
    sag(D.NIVAER[n - 1].intro);
  }

  elTesta.addEventListener("click", testa);
  elNasta.addEventListener("click", () => {
    S.idx++;
    if (S.idx < S.rundor.length) { rita(); return; }
    if (S.niva < 3) {
      $("niva-titel").textContent = "Nivå " + S.niva + " är klar!";
      $("niva-stjarnor").textContent = "5 av 5 stjärnor";
      $("spela").hidden = true;
      $("nivaklar").hidden = false;
      sag(D.NIVA_KLAR);
    } else {
      $("spela").hidden = true;
      $("slutskarm").hidden = false;
      $("slut-stjarnor").textContent = "★ " + S.stjarnor + " av " + D.RUNDOR.length;
      $("slut-rad").textContent = D.SLUT_RAD;
      sag(D.ALLA_KLARA + " " + D.SLUT_RAD);
    }
  });

  $("niva-vidare").addEventListener("click", () => startaNiva(S.niva + 1));
  $("spela-igen").addEventListener("click", () => { S.stjarnor = 0; startaNiva(1); });
  document.querySelector("#startskarm .play").addEventListener("click", () => startaNiva(1));

  elLjud.addEventListener("click", () => {
    S.ljud = !S.ljud;
    elLjud.textContent = S.ljud ? "🔊" : "🔇";
    elLjud.setAttribute("aria-label", S.ljud ? "Stäng av ljud" : "Sätt på ljud");
    if (!S.ljud && window.__rostStopp) window.__rostStopp();
    if (!S.ljud) handelse("sound_off");
  });

  window.__stabil = { S, startaNiva, rita, tryckHorn, testa, saknade, D };
})();
