// Mein Zimmer: ein isometrischer Raum zum Anklicken, komplett per Code gezeichnet.
// Die Pixel-Werkzeuge stammen aus dem Wimmelbild (eigenes Projekt), hier mit größeren Kacheln (64 x 32).
// Die Figur kommt aus marcel.png (gebaut mit figur.py, siehe werkzeug/).
//
// Texte und Links stehen NICHT hier, sondern in index.html: Jedes Ding im Raum gehört zu einem
// <article data-ding="…">. Ohne JavaScript bleibt die Seite damit eine normale Liste.
//
// Koordinaten: x läuft entlang der rechten Wand (nach rechts unten), y entlang der linken Wand
// (nach links unten), z in Pixeln nach oben. Eine Kachel (i, j) reicht von i bis i+1 und j bis j+1.
(function () {
  'use strict';

  const TW = 64, TH = 32;          // Kachel
  const N = 9;                     // Raum: 9 x 9 Kacheln
  const WAND = 132;                // Wandhöhe
  const DICKE = 8;                 // Wand- und Bodenstärke
  const BREIT = 596, HOCH = 444;   // Leinwand in Kunstpixeln
  const OX = 298, OY = 144;        // Lage der hinteren Raumecke auf der Leinwand

  // ------------------------------------------------------------------ Pixel-Werkzeug

  const leinwand = (w, h) => {
    const c = document.createElement('canvas');
    c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h));
    const g = c.getContext('2d', { willReadFrequently: true });
    g.imageSmoothingEnabled = false;
    return { c, g, w: c.width, h: c.height };
  };
  const rund = Math.round;
  const zufall = (s) => { s = (s >>> 0) || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; };

  const zahl = (c) => { const n = parseInt(c.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
  const farbe = (a) => '#' + a.map((v) => Math.max(0, Math.min(255, rund(v))).toString(16).padStart(2, '0')).join('');
  const misch = (a, b, t) => { const A = zahl(a), B = zahl(b); return farbe(A.map((v, i) => v + (B[i] - v) * t)); };
  const toene = new Map();
  const ton = (c, t) => { const k = c + t; let v = toene.get(k); if (!v) toene.set(k, v = t >= 0 ? misch(c, '#fff6dc', t) : misch(c, '#170d24', -t)); return v; };

  const px = (g, x, y, c) => { g.fillStyle = c; g.fillRect(x | 0, y | 0, 1, 1); };
  const feld = (g, x, y, w, h, c) => { g.fillStyle = c; g.fillRect(rund(x), rund(y), rund(w), rund(h)); };

  // Vieleck pixelgenau füllen
  function eck(g, pts, c) {
    g.fillStyle = c;
    let lo = Infinity, hi = -Infinity;
    for (const p of pts) { lo = Math.min(lo, p[1]); hi = Math.max(hi, p[1]); }
    for (let y = Math.floor(lo); y <= Math.ceil(hi); y++) {
      const m = y + 0.5, xs = [];
      for (let i = 0; i < pts.length; i++) {
        const [x1, y1] = pts[i], [x2, y2] = pts[(i + 1) % pts.length];
        if ((y1 <= m && y2 > m) || (y2 <= m && y1 > m)) xs.push(x1 + (m - y1) / (y2 - y1) * (x2 - x1));
      }
      xs.sort((a, b) => a - b);
      for (let i = 0; i + 1 < xs.length; i += 2) { const a = rund(xs[i]), b = rund(xs[i + 1]); if (b > a) g.fillRect(a, y, b - a, 1); }
    }
  }
  function strich(g, x0, y0, x1, y1, c) {
    x0 = rund(x0); y0 = rund(y0); x1 = rund(x1); y1 = rund(y1);
    const dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1;
    let e = dx + dy; g.fillStyle = c;
    for (;;) {
      g.fillRect(x0, y0, 1, 1);
      if (x0 === x1 && y0 === y1) break;
      const f = 2 * e;
      if (f >= dy) { e += dy; x0 += sx; }
      if (f <= dx) { e += dx; y0 += sy; }
    }
  }
  function oval(g, cx, cy, rx, ry, c) {
    g.fillStyle = c;
    for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) {
      const k = 1 - ((y + 0.5 - cy) / ry) ** 2;
      if (k <= 0) continue;
      const h = rx * Math.sqrt(k), a = rund(cx - h), b = rund(cx + h);
      if (b > a) g.fillRect(a, y, b - a, 1);
    }
  }
  // Schattierte Kugel, Licht von links oben
  function kugel(g, cx, cy, rx, ry, c) {
    const R = [ton(c, -0.45), ton(c, -0.22), c, ton(c, 0.18), ton(c, 0.4)];
    for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) {
      const nx = (x + 0.5 - cx) / rx, ny = (y + 0.5 - cy) / ry, d = nx * nx + ny * ny;
      if (d > 1) continue;
      const l = -nx * 0.52 - ny * 0.62 + Math.sqrt(1 - d) * 0.58;
      px(g, x, y, R[Math.max(0, Math.min(4, rund((l + 0.3) / 1.3 * 4 + ((x + y) % 2 ? 0.18 : -0.18))))]);
    }
  }

  // Dunkle Kontur um alles Gezeichnete
  function kontur(cv, k = 0.7) {
    const { g, w, h } = cv, src = g.getImageData(0, 0, w, h), out = g.createImageData(w, h), d = src.data, o = out.data;
    o.set(d);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      if (d[i + 3] > 40) continue;
      let b = -1;
      for (const [dx, dy] of [[0, 1], [1, 0], [-1, 0], [0, -1]]) {
        const X = x + dx, Y = y + dy;
        if (X < 0 || Y < 0 || X >= w || Y >= h) continue;
        const j = (Y * w + X) * 4;
        if (d[j + 3] > 200) { b = j; break; }
      }
      if (b < 0) continue;
      o[i] = d[b] * (1 - k) + 16 * k; o[i + 1] = d[b + 1] * (1 - k) * 0.9 + 11 * k; o[i + 2] = d[b + 2] * (1 - k) + 24 * k; o[i + 3] = 255;
    }
    g.putImageData(out, 0, 0);
    return cv;
  }

  // Flache Bilder auf Flächen legen: R = rechte Wand und alle Flächen nach links unten (fällt nach rechts),
  // L = linke Wand und alle Flächen nach rechts unten (steigt nach rechts). (x, y) = linke obere Ecke.
  const flach = (w, h, malen) => { const cv = leinwand(w, h); malen(cv.g, w, h); return cv.c; };
  const legeR = (g, f, x, y) => { x = rund(x); y = rund(y); for (let u = 0; u < f.width; u += 2) g.drawImage(f, u, 0, 2, f.height, x + u, y + (u >> 1), 2, f.height); };
  const legeL = (g, f, x, y) => { x = rund(x); y = rund(y); for (let u = 0; u < f.width; u += 2) g.drawImage(f, u, 0, 2, f.height, x + u, y - (u >> 1), 2, f.height); };

  // Winzige Schrift, 3 x 5
  const ABC = { '%': '512450', '4': '557110', '3': '717170', '0': '755570', A: '257550', B: '656560', K: '556550', Q: '755710', U: '555570', I: '722270', Z: '712470', C: '744470', V: '555520', D: '655560', '=': '070700', '?': '712020', '!': '222020' };
  function text(g, s, x, y, c) {
    g.fillStyle = c;
    for (const z of s) {
      const b = ABC[z];
      if (b) for (let r = 0; r < 6; r++) { const v = +b[r]; for (let k = 0; k < 3; k++) if (v & (4 >> k)) g.fillRect(x + k, y + r, 1, 1); }
      x += 4;
    }
  }

  // ------------------------------------------------------------------ Körper aus Quadern und Zylindern

  const LINKS = 0.03, RECHTS = -0.26, OBEN = 0.17;
  function quader(g, P, x, y, z, w, d, h, f, o = {}) {
    const x1 = x + w, y1 = y + d, t = z + h;
    const l = o.links || ton(f, LINKS), r = o.rechts || ton(f, RECHTS), ob = o.oben || ton(f, OBEN);
    if (h > 0) {
      eck(g, [P(x, y1, z), P(x1, y1, z), P(x1, y1, t), P(x, y1, t)], l);
      eck(g, [P(x1, y1, z), P(x1, y, z), P(x1, y, t), P(x1, y1, t)], r);
    }
    eck(g, [P(x, y, t), P(x1, y, t), P(x1, y1, t), P(x, y1, t)], ob);
    if (h > 2 && !o.matt) {
      const a = P(x, y1, t), b = P(x1, y1, t), c = P(x1, y, t);
      strich(g, a[0], a[1], b[0] - 1, b[1] - 0.5, ton(l, 0.22));
      strich(g, b[0], b[1] - 0.5, c[0] - 1, c[1], ton(r, 0.16));
    }
  }
  function zylinder(g, P, cx, cy, z, r, h, f, o = {}) {
    const [bx, by] = P(cx, cy, z), rx = r * TW / 2 * Math.SQRT2, ry = r * TH / 2 * Math.SQRT2;
    const R = [ton(f, -0.42), ton(f, -0.22), f, ton(f, 0.12), ton(f, 0.26)];
    for (let dx = Math.floor(-rx); dx <= Math.ceil(rx); dx++) {
      const k = (dx + 0.5) / rx;
      if (Math.abs(k) > 1) continue;
      const u = ry * Math.sqrt(1 - k * k), b = 2.2 - k * 2;
      g.fillStyle = R[Math.max(0, Math.min(4, rund(b)))];
      const oben = by - h + u, unten = by + u;
      g.fillRect(rund(bx + dx), rund(oben), 1, Math.max(1, rund(unten - oben)));
    }
    oval(g, bx, by - h, rx, ry, o.oben || ton(f, 0.2));
    if (o.innen) oval(g, bx, by - h, rx * (o.anteil || 0.8), ry * (o.anteil || 0.8), o.innen);
  }
  // Scheibe, die auf der Kante steht (Hantel): quer zur x-Achse
  function scheibe(g, P, x, y, z, r, dick, f) {
    const ring = (X, R, c) => { const p = []; for (let i = 0; i < 28; i++) { const a = i / 28 * Math.PI * 2; p.push(P(X, y + Math.cos(a) * R / 45, z + Math.sin(a) * R)); } eck(g, p, c); };
    for (let i = 0; i <= dick; i++) ring(x + i / 32, r, ton(f, 0.12));
    ring(x + dick / 32, r, ton(f, -0.18));
    ring(x + dick / 32, r * 0.62, ton(f, -0.32));
    ring(x + dick / 32, r * 0.2, '#c8ccd4');
  }

  // Gegenstand = ein oder mehrere Bilder mit gemeinsamem Ankerpunkt und Maske zum Anklicken.
  // Das erste Bild entsteht sofort, die übrigen erst, wenn sie zum ersten Mal gezeigt werden.
  function bild(a, b, hoch, zeichne, anzahl = 1, rand = 8) {
    const w = (a + b) * TW / 2 + rand * 2, h = (a + b) * TH / 2 + hoch + rand * 2, ax = b * TW / 2 + rand, ay = hoch + rand;
    const P = (x, y, z = 0) => [(x - y) * TW / 2 + ax, (x + y) * TH / 2 - z + ay];
    return maskiert((i) => { const cv = leinwand(w, h); zeichne(cv.g, P, i); return kontur(cv); }, anzahl, ax, ay);
  }
  function maskiert(baue, anzahl, ax, ay) {
    const erstes = baue(0), { w, h } = erstes, d = erstes.g.getImageData(0, 0, w, h).data, m = new Uint8Array(w * h), fertig = [erstes.c];
    for (let i = 0; i < m.length; i++) m[i] = d[i * 4 + 3] > 60 ? 1 : 0;
    // Leuchtrahmen für Auswahl und Hover
    const r = leinwand(w, h);
    r.g.fillStyle = '#ffe9a8';
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      if (m[y * w + x]) continue;
      let n = 0;
      for (let dy = -1; dy <= 1 && !n; dy++) for (let dx = -1; dx <= 1; dx++) { const X = x + dx, Y = y + dy; if (X >= 0 && Y >= 0 && X < w && Y < h && m[Y * w + X]) { n = 1; break; } }
      if (n) r.g.fillRect(x, y, 1, 1);
    }
    return { anzahl, hol: (i) => fertig[i] || (fertig[i] = baue(i).c), rahmen: r.c, w, h, ax, ay, maske: m };
  }

  // ------------------------------------------------------------------ Boden und Wände

  const F = {
    wandR: '#dd8b6a', wandL: '#c87556', paneelR: '#1f6a6c', paneelL: '#185557', leiste: '#f0e6cf', diele: ['#d9b17a', '#cfa46b', '#e0bb88', '#c99a60', '#d4aa72'],
    senf: '#e3a63b', rot: '#c9493d', creme: '#efe4c8', dunkel: '#22242c', holz: '#8a5a36', hell: '#d8b27c', stahl: '#9aa3b2',
  };
  const bx = (x, y) => OX + (x - y) * TW / 2;
  const by = (x, y, z = 0) => OY + (x + y) * TH / 2 - z;
  const B = (x, y, z = 0) => [bx(x, y), by(x, y, z)];

  function maleHuelle(g) {
    const r = zufall(98), bildspeicher = g.getImageData(0, 0, BREIT, HOCH), d32 = new Uint32Array(bildspeicher.data.buffer), werte = new Map();
    const setze = (x, y, c) => { let v = werte.get(c); if (v === undefined) { const [R, G, B] = zahl(c); werte.set(c, v = (255 << 24 | B << 16 | G << 8 | R) >>> 0); } d32[y * BREIT + x] = v; };
    // Boden: Würfelparkett, je halbe Kachel vier Stäbe, abwechselnd längs und quer
    const tonwert = []; for (let i = 0; i < 997; i++) tonwert.push(F.diele[(r() * F.diele.length) | 0]);
    for (let sy = 0; sy <= N * TH; sy++) for (let sx = -N * TW / 2; sx < N * TW / 2; sx++) {
      const a = (sx + 0.5) / (TW / 2), b = (sy + 0.5) / (TH / 2), gx = (a + b) / 2, gy = (b - a) / 2;
      if (gx < 0 || gy < 0 || gx >= N || gy >= N) continue;
      const i = Math.floor(gx), j = Math.floor(gy), quer = (i + j) % 2, t = (quer ? gx - i : gy - j) * 4, stab = Math.floor(t);
      const c = tonwert[(i * 131 + j * 37 + stab * 11) % 997], rand = Math.min(gx - i, gy - j);
      setze(OX + sx, OY + sy, rand < 0.035 ? ton(c, -0.26) : t - stab < 0.14 ? ton(c, -0.15) : c);
    }
    // Wände: unten ein Paneel aus Kassetten, darüber glatter Putz, zur Ecke und zum Boden hin etwas dunkler
    const PH = 46;
    for (let u = 0; u < N * TW / 2; u++) {
      const e = u < 14 ? (14 - u) / 14 * 0.16 : 0, y = OY + (u >> 1), k = u % 32;
      for (let v = 0; v < WAND; v++) {
        const d = e + (v < 26 ? (26 - v) / 26 * 0.1 : 0);
        let R, L;
        if (v < 8) { R = F.leiste; L = ton(F.leiste, -0.18); } else if (v === 8) { R = '#fff8e6'; L = '#e2d6ba'; }
        else if (v < PH) {
          const innen = k > 4 && k < 28 && v > 14 && v < PH - 5, kante = innen && (k === 5 || v === PH - 6), licht = innen && (k === 27 || v === 15), s = kante ? -0.34 : licht ? 0.2 : innen ? -0.1 : 0;
          R = ton(F.paneelR, s - d); L = ton(F.paneelL, s - d);
        } else if (v < PH + 4) { R = v === PH + 3 ? '#fff8e6' : F.leiste; L = v === PH + 3 ? '#e2d6ba' : ton(F.leiste, -0.18); }
        else if (v === PH + 4) { R = ton(F.wandR, 0.14); L = ton(F.wandL, 0.1); }
        else { R = e ? ton(F.wandR, -e) : F.wandR; L = e ? ton(F.wandL, -e) : F.wandL; }
        setze(OX + u, y - v, R); setze(OX - 1 - u, y - v, L);
      }
    }
    g.putImageData(bildspeicher, 0, 0);
    // Bodenkanten
    eck(g, [B(0, N), B(N, N), B(N, N, -DICKE), B(0, N, -DICKE)], '#a3774a');
    eck(g, [B(N, N), B(N, 0), B(N, 0, -DICKE), B(N, N, -DICKE)], '#7d5834');
    // Wandkronen und Stirnseiten
    const d = DICKE / 32;
    eck(g, [B(0, 0, WAND), B(N, 0, WAND), B(N, -d, WAND), B(-d, -d, WAND)], '#f3c1a5');
    eck(g, [B(0, 0, WAND), B(0, N, WAND), B(-d, N, WAND), B(-d, -d, WAND)], '#e0a88c');
    eck(g, [B(N, 0, WAND), B(N, -d, WAND), B(N, -d, -DICKE), B(N, 0, -DICKE)], '#7c3f30');
    eck(g, [B(0, N, WAND), B(-d, N, WAND), B(-d, N, -DICKE), B(0, N, -DICKE)], '#b5684c');
    // Teppich
    const T = (x, y) => B(x, y);
    const teppich = (i, c) => eck(g, [T(1.9 + i, 1.9 + i), T(6.1 - i, 1.9 + i), T(6.1 - i, 6.1 - i), T(1.9 + i, 6.1 - i)], c);
    teppich(-0.03, ton(F.diele[0], -0.35)); teppich(0, '#123f43'); teppich(0.1, F.creme); teppich(0.2, '#1d6a6c'); teppich(0.5, '#175a5d');
    for (let i = 0; i < 9; i++) { // Rauten im Rand
      const k = 2.35 + i * 0.41;
      for (const [x, y] of [[k, 2.24], [k, 5.76], [2.24, k], [5.76, k]]) { const [X, Y] = B(x, y); eck(g, [[X - 5, Y], [X, Y - 2.5], [X + 5, Y], [X, Y + 2.5]], '#f08a68'); }
    }
  }

  // Himmel im Fenster: nach der Uhrzeit des Besuchers
  function himmel(stunde) {
    if (stunde < 6 || stunde >= 20) return ['#0f1730', '#1b2748', '#2a3a63'];
    if (stunde < 8) return ['#5a6fa8', '#d99a86', '#f3c79a'];
    if (stunde < 16) return ['#7fb7dd', '#a9d2ea', '#d6ebf2'];
    if (stunde < 18) return ['#4c5a94', '#c9727a', '#f0a56a'];
    return ['#1a2346', '#33406f', '#5b5a86'];
  }
  // Blick aus dem Fenster: Kernberge und der runde Turm in der Mitte der Stadt
  function maleAussicht(stunde, w, h) {
    const nacht = stunde < 7 || stunde >= 17;
    return flach(w, h, (g) => {
      const S = himmel(stunde);
      feld(g, 0, 0, w, h, S[0]); feld(g, 0, h * 0.3, w, h, S[1]); feld(g, 0, h * 0.52, w, h, S[2]);
      for (let x = 0; x < w; x += 2) { px(g, x, h * 0.3 - 1, S[1]); px(g, x + 1, h * 0.52 - 1, S[2]); }
      const r = zufall(7);
      if (nacht) for (let i = 0; i < 16; i++) px(g, r() * w, r() * h * 0.4, r() < 0.3 ? '#ffffff' : '#9fb0d8');
      else { oval(g, w * 0.2, h * 0.17, 7, 2.5, '#ffffff'); oval(g, w * 0.27, h * 0.14, 6, 3, '#ffffff'); oval(g, w * 0.78, h * 0.24, 6, 2, '#f4fbff'); }
      const berg = (basis, amp, phase, c, fels) => { for (let x = 0; x < w; x++) { const y = rund(basis - amp * (Math.sin(x / 13 + phase) * 0.6 + Math.sin(x / 5.3 + phase * 2) * 0.16)); feld(g, x, y, 1, h - y, c); if (fels && (x + rund(phase)) % 3) { px(g, x, y + 4 + ((x >> 2) % 3), fels); } } };
      berg(h * 0.60, 7, 1.2, nacht ? '#22304f' : '#8aa79a');
      berg(h * 0.70, 6, 3.4, nacht ? '#1a2640' : '#5f8a5c', nacht ? '#2b3957' : '#d9d3b4');
      // Turm
      const tx = rund(w * 0.63), c = nacht ? '#46557c' : '#c9d6df';
      feld(g, tx - 4, h * 0.24, 9, h, c); feld(g, tx - 4, h * 0.24, 2, h, nacht ? '#5b6b95' : '#eaf2f6'); feld(g, tx + 3, h * 0.24, 2, h, nacht ? '#333f61' : '#9fb2c0');
      feld(g, tx - 3, h * 0.24 - 2, 7, 2, nacht ? '#5b6b95' : '#dfe9ef'); feld(g, tx, h * 0.24 - 8, 1, 6, nacht ? '#ff6a5a' : '#8696a5');
      for (let y = rund(h * 0.24) + 3; y < h; y += 3) for (let x = tx - 3; x < tx + 4; x += 2) px(g, x, y, nacht ? (r() < 0.45 ? '#ffd98a' : '#2b3657') : '#8fa6b8');
      // Dächer
      for (let i = 0; i < 7; i++) { const x = i * 11 - 4 + rund(r() * 4), y = h - 8 - rund(r() * 5), b = 11; eck(g, [[x, y + 5], [x + b / 2, y], [x + b, y + 5]], nacht ? '#3a2b3f' : ['#b5543f', '#a34a3a', '#c06a4a'][i % 3]); feld(g, x + 1, y + 5, b - 2, 12, nacht ? '#2a2c45' : '#e9ddc6'); px(g, x + 4, y + 8, nacht ? '#ffd98a' : '#7a8b98'); px(g, x + 7, y + 8, nacht && i % 2 ? '#ffd98a' : '#7a8b98'); }
    });
  }

  // ------------------------------------------------------------------ Dinge an der Wand

  // R: Fläche an der rechten Wand ab x, L: Fläche an der linken Wand, y = hinteres Ende
  function wandbild(seite, a, z, w, h, malen) {
    const rand = 3;
    const m = maskiert(() => {
      const cv = leinwand(w + rand * 2, h + (w >> 1) + rand * 2), f = flach(w, h, malen);
      if (seite === 'R') legeR(cv.g, f, rand, rand); else legeL(cv.g, f, rand, rand + (w >> 1) - 1);
      return kontur(cv, 0.75);
    }, 1, 0, 0);
    if (seite === 'R') { m.sx = rund(bx(a, 0)) - rand; m.sy = rund(by(a, 0, z + h)) - rand; }
    else { m.sx = rund(bx(0, a)) - w - rand; m.sy = rund(by(0, a, z + h)) - rand; }
    return m;
  }

  function maleFenster(stunde) {
    return (g, w, h) => {
      feld(g, 0, 0, w, h, F.creme); feld(g, 0, 0, w, 1, '#fffdf2'); feld(g, 0, h - 5, w, 5, '#d9cdb0'); feld(g, 0, h - 5, w, 1, '#fffdf2');
      g.drawImage(maleAussicht(stunde, w - 8, h - 12), 4, 4);
      feld(g, (w >> 1) - 1, 4, 3, h - 12, F.creme); feld(g, (w >> 1) + 1, 4, 1, h - 12, '#cfc2a4');
      feld(g, 4, 4, w - 8, 1, '#b7ab8e'); feld(g, 4, 4, 1, h - 12, '#b7ab8e');
      strich(g, 9, 24, 21, 8, 'rgba(255,255,255,.35)'); strich(g, 12, 25, 23, 11, 'rgba(255,255,255,.25)');
    };
  }
  function maleTafel(g, w, h) {
    feld(g, 0, 0, w, h, '#9a673c'); feld(g, 0, 0, w, 1, '#c48d58'); feld(g, 3, 3, w - 6, h - 8, '#2a4a3e');
    for (let i = 0; i < 60; i++) px(g, 4 + (i * 37) % (w - 8), 4 + (i * 23) % (h - 10), '#31564a');
    const k = '#eef0e2', m = '#a9c4b2';
    // Quarklinie mit Gluonbogen
    strich(g, 7, 20, 38, 20, k); strich(g, 21, 18, 24, 20, k); strich(g, 21, 22, 24, 20, k);
    for (let t = 0; t <= 60; t++) { const a = Math.PI * t / 60, X = 22.5 - Math.cos(a) * 11 + Math.cos(t * 0.9) * 1.6, Y = 19 - Math.sin(a) * 10 + Math.sin(t * 0.9) * 1.4; px(g, X, Y, '#f2c14e'); }
    px(g, 11, 20, '#ff8a70'); px(g, 34, 20, '#ff8a70');
    // Spektralfunktion
    strich(g, 45, 8, 45, 28, m); strich(g, 45, 28, 69, 28, m);
    let v = null; for (let x = 0; x < 23; x++) { const y = 27 - 15 * Math.exp(-((x - 8) ** 2) / 18) - 5 * x / 23; if (v !== null) strich(g, 45 + x, v, 46 + x, y, '#8fd3ff'); v = y; }
    text(g, 'D=?', 10, 30, k); strich(g, 26, 33, 38, 33, m); strich(g, 26, 36, 34, 36, m); strich(g, 48, 34, 66, 34, m); strich(g, 48, 37, 60, 37, m);
    feld(g, 0, h - 5, w, 5, '#7d5230'); feld(g, 0, h - 5, w, 1, '#b98552'); feld(g, 10, h - 6, 6, 2, '#ffffff'); feld(g, 19, h - 6, 4, 2, '#f2c14e'); feld(g, w - 20, h - 8, 10, 3, '#5a6f8f');
  }
  function malePinnwand(g, w, h) {
    feld(g, 0, 0, w, h, '#7d5230'); feld(g, 0, 0, w, 1, '#b98552'); feld(g, 2, 2, w - 4, h - 4, '#c99c66');
    for (let i = 0; i < 110; i++) px(g, 3 + (i * 31) % (w - 6), 3 + (i * 17) % (h - 6), i % 3 ? '#b98a55' : '#d9b07c');
    const zettel = (x, y, b, t, c, zeilen) => { feld(g, x + 1, y + 1, b, t, 'rgba(60,30,10,.35)'); feld(g, x, y, b, t, c); for (let i = 0; i < zeilen; i++) feld(g, x + 2, y + 4 + i * 2, b - 4 - (i % 2) * 2, 1, '#8d8672'); };
    zettel(5, 5, 12, 13, '#fbf6e6', 4); zettel(22, 4, 10, 12, '#e8eef2', 0); zettel(43, 6, 13, 11, '#fbf6e6', 3);
    zettel(8, 24, 11, 11, '#f6e08e', 3); zettel(26, 22, 13, 13, '#fbf6e6', 4); zettel(46, 23, 10, 12, '#e8eef2', 0);
    for (const [x, y] of [[24, 6], [48, 25]]) { feld(g, x, y, 6, 8, '#53617a'); feld(g, x + 2, y + 1, 2, 3, '#e6b08f'); feld(g, x + 1, y + 5, 4, 3, '#2b3547'); }
    const p = [[11, 6], [27, 5], [49, 7], [13, 25], [32, 23], [51, 24]], f = '#d3382e';
    for (const [a, b] of [[0, 1], [1, 4], [4, 2], [3, 4], [4, 5]]) strich(g, p[a][0], p[a][1], p[b][0], p[b][1], f);
    for (const [x, y] of p) { feld(g, x - 1, y - 1, 2, 2, '#ff5a4a'); px(g, x - 1, y - 1, '#ffc2b8'); }
  }
  function maleEiche(g, w, h) {   // „Was die Eiche weiß“: Lichtung mit alter Eiche, Hütte, Teich und Drohne
    feld(g, 0, 0, w, h, '#5a3f2a'); feld(g, 0, 0, w, 1, '#8a6746'); feld(g, 2, 2, w - 4, h - 4, '#e9dfc4'); feld(g, 4, 4, w - 8, h - 8, '#a9d3e6');
    const r = zufall(412), b = w - 8, l = 4, o = 4, u = h - 4;
    g.save(); g.beginPath(); g.rect(l, o, b, h - 8); g.clip();
    feld(g, l, o + 6, b, 4, '#d9ead9');
    for (let x = l - 2; x < w; x += 4) { const t = 8 + r() * 5 | 0, c = r() < 0.5 ? '#2f6b46' : '#3b7d50'; for (let j = 0; j < t; j++) { const q = 1 + (j * 0.32 | 0); feld(g, x - q + 2, o + 15 - t + j, q * 2, 1, j % 3 === 2 ? '#275a3b' : c); } }   // Waldrand
    feld(g, l, o + 14, b, h, '#7fb45a'); for (let i = 0; i < 80; i++) px(g, l + r() * b, o + 15 + r() * 24, r() < 0.5 ? '#6da24c' : '#98c96c');
    eck(g, [[l, u - 3], [l + 20, u - 9], [l + 34, u], [l + 24, u], [l + 17, u - 5], [l, u + 1]], '#dcc48e');                              // Weg
    oval(g, w - 14, u - 6, 11, 4.5, '#3f7f9c'); oval(g, w - 14, u - 6.5, 9.5, 3.4, '#63aecb'); feld(g, w - 19, u - 8, 5, 1, '#c6ecf3');   // Teich
    eck(g, [[l + 3, o + 17], [l + 11, o + 21], [l + 11, o + 28], [l + 3, o + 24]], '#b98352'); eck(g, [[l + 11, o + 21], [l + 18, o + 17], [l + 18, o + 24], [l + 11, o + 28]], '#8f6039');   // Hütte
    eck(g, [[l + 1, o + 18], [l + 8, o + 11], [l + 20, o + 17], [l + 12, o + 22]], '#4d5f78'); eck(g, [[l + 8, o + 11], [l + 20, o + 17], [l + 19, o + 18], [l + 7, o + 12]], '#7b93b3');
    feld(g, l + 6, o + 22, 2, 3, '#ffd98a'); feld(g, l + 14, o + 21, 2, 3, '#ffd98a');
    const x = Math.round(w * 0.57); oval(g, x + 1, o + 29, 14, 3.5, 'rgba(30,60,30,.35)');                                               // Eiche
    feld(g, x - 2, o + 15, 5, 14, '#6d4a30'); feld(g, x - 2, o + 15, 2, 14, '#8c6240'); feld(g, x - 4, o + 28, 9, 1, '#5a3b26'); feld(g, x, o + 21, 2, 3, '#2a1a12');
    for (const [dx, dy, q, c] of [[0, 9, 13, '#2f6a35'], [-9, 12, 7, '#2f6a35'], [10, 12, 7, '#2a5f30'], [-6, 7, 7, '#4b8c41'], [4, 5, 7, '#4b8c41'], [-3, 4, 5, '#72b053']]) oval(g, x + dx, o + dy, q, q * 0.62, c);
    for (let i = 0; i < 26; i++) px(g, x - 14 + r() * 28, o + 2 + r() * 14, ['#8cc765', '#24552b', '#e6c65a'][i % 3]);
    feld(g, l + 23, o + 25, 1, 1, '#f0c39c'); feld(g, l + 23, o + 26, 1, 3, '#d2483c'); feld(g, l + 26, o + 26, 1, 1, '#c98f68'); feld(g, l + 26, o + 27, 1, 3, '#3b6fd0');            // zwei Leute
    feld(g, x + 9, o + 27, 3, 2, '#f2f0e6'); px(g, x + 10, o + 27, '#4fd0e0'); px(g, x + 9, o + 29, '#444a55'); px(g, x + 11, o + 29, '#444a55');                                     // Roboter
    feld(g, l + 24, o + 5, 3, 1, '#f7f4ea'); feld(g, l + 22, o + 4, 2, 1, '#48505c'); feld(g, l + 27, o + 4, 2, 1, '#48505c'); px(g, l + 25, o + 6, '#ff7a5a');                      // Drohne
    g.restore();
  }
  function maleBefund(g, w, h) {   // Prüfung von SuperGPQA: ein gerahmter Druck mit dem Ergebnis
    feld(g, 0, 0, w, h, '#22242c'); feld(g, 0, 0, w, 1, '#5a5f6e'); feld(g, 2, 2, w - 4, h - 4, '#f4ead6');
    const gross = (s, x, y, k, c) => { const z = leinwand(s.length * 4, 6); text(z.g, s, 0, 0, c); g.drawImage(z.c, 0, 0, z.w, 6, x, y, z.w * k, 6 * k); };
    gross('43%', 7, 7, 3, '#22242c');
    for (const [y, b, c] of [[29, 0.43, '#d8482f'], [34, 0.085, '#d8482f']]) { feld(g, 7, y, w - 14, 3, '#d6cbb2'); feld(g, 7, y, (w - 14) * b, 3, c); }
  }
  function maleCafe(g, w, h) {   // Weihnachtscafé Fuchsbau: warmes Schaufenster im Schnee
    feld(g, 0, 0, w, h, '#6b4630'); feld(g, 0, 0, w, 1, '#a8764f'); feld(g, 2, 2, w - 4, h - 4, '#1b2450'); feld(g, 2, h - 20, w - 4, 18, '#2a3568');
    const r = zufall(24);
    eck(g, [[5, 17], [w / 2, 6], [w - 5, 17]], '#e9eef8'); feld(g, 7, 17, w - 14, h - 23, '#8a4a34'); feld(g, 6, 16, w - 12, 2, '#ffffff');
    feld(g, 10, 20, w - 24, 12, '#ffc765'); feld(g, 10, 20, w - 24, 3, '#ffe09a'); feld(g, 16, 20, 1, 12, '#8a4a34'); feld(g, w - 12, 21, 5, h - 27, '#3b2618'); px(g, w - 8, 29, '#ffd98a');
    feld(g, 12, 27, 2, 5, '#b5543f'); feld(g, 12, 25, 2, 2, '#f0c39c'); eck(g, [[18, 32], [21, 23], [24, 32]], '#2f6b46'); px(g, 21, 23, '#fff3c0'); px(g, 20, 28, '#ff6a5a'); px(g, 22, 30, '#8ec5f0');
    for (let x = 9; x < w - 8; x += 3) px(g, x, 18 + (x % 2), ['#ff6a5a', '#ffd77a', '#7fd08a'][x % 3 | 0]);
    feld(g, 2, h - 7, w - 4, 5, '#f3f6ff'); feld(g, 2, h - 7, w - 4, 1, '#ffffff'); for (let i = 0; i < 34; i++) px(g, 3 + r() * (w - 6), 3 + r() * (h - 9), '#ffffff');
  }
  function maleTuer(g, w, h) {
    feld(g, 0, 0, w, h, F.creme); feld(g, 0, 0, w, 1, '#fffdf2'); feld(g, w - 2, 0, 2, h, '#cbbf9f');
    feld(g, 4, 4, w - 8, h - 4, '#1f6a6c'); feld(g, 4, 4, 1, h - 4, '#3f9a98'); feld(g, 4, 4, w - 8, 1, '#0f3f42'); feld(g, w - 5, 4, 1, h - 4, '#124a4d');
    for (const y of [54, 76]) { feld(g, 8, y, w - 16, 16, '#195a5c'); feld(g, 8, y, w - 16, 1, '#0f3f42'); feld(g, 8, y + 15, w - 16, 1, '#3f9a98'); }
    // Zettel an der Tür: ein kleiner Lebenslauf
    feld(g, 10, 13, 18, 25, 'rgba(40,10,10,.35)'); feld(g, 9, 12, 18, 25, '#fbf6e6');
    text(g, 'CV', 11, 15, '#22242c'); feld(g, 20, 14, 5, 6, '#53617a'); feld(g, 21, 15, 3, 3, '#e6b08f');
    for (let i = 0; i < 6; i++) feld(g, 11, 23 + i * 2, [14, 11, 13, 9, 14, 10][i], 1, '#8d8672');
    feld(g, 17, 11, 2, 2, F.senf);
    feld(g, 8, 57, 3, 3, F.senf); px(g, 8, 57, '#fff0b8'); feld(g, 9, 60, 1, 4, '#8f6a22');
  }

  // ------------------------------------------------------------------ Möbel

  function schreibtisch(g, P, i) {
    quader(g, P, 0.1, 0.15, 0, 0.36, 0.62, 27, '#262932');                                              // Rechner
    const l = P(0.1, 0.77, 24); strich(g, l[0] + 2, l[1] + 1, l[0] + 9, l[1] + 4.5, ['#ff9a5a', '#ffc07a'][i % 2]);
    quader(g, P, 1.4, 0.12, 0, 0.5, 0.74, 32, '#e9e2d0');
    for (const z of [10, 21]) { const a = P(1.4, 0.86, z), b = P(1.9, 0.86, z); strich(g, a[0] + 1, a[1], b[0] - 1, b[1], '#b9af97'); const m = P(1.65, 0.86, z + 5); feld(g, m[0] - 2, m[1], 4, 1, '#8d8672'); }
    quader(g, P, 0.02, 0.06, 32, 1.96, 0.9, 4, F.hell);
    // Bildschirme
    const S = [flach(28, 22, (q) => { feld(q, 0, 0, 28, 22, '#1b2030'); const c = ['#7fd4ff', '#ffd27a', '#9be08a', '#ff9aa8', '#c7b3ff']; const r = zufall(11); for (let z = 0; z < 8; z++) { let x = 2 + [0, 2, 4, 4, 2, 4, 2, 0][(z + i) % 8]; for (let k = 0; k < 3; k++) { const b = 2 + ((r() * 6) | 0); if (x + b < 26) feld(q, x, 2 + z * 2.4, b, 1, c[(z + k + i) % 5]); x += b + 1; } } if (i % 2) feld(q, 14, 19, 2, 2, '#ffffff'); }),
      flach(28, 22, (q) => { feld(q, 0, 0, 28, 22, '#20242e'); feld(q, 0, 0, 28, 3, '#343a48'); px(q, 2, 1, '#ff6a5a'); px(q, 4, 1, '#ffd27a'); px(q, 6, 1, '#7fd08a'); const n = 1 + (i % 4); for (let z = 0; z < n; z++) { feld(q, 2, 5 + z * 4, 2, 1, '#e08a4a'); feld(q, 5, 5 + z * 4, 9 + (z * 5) % 11, 1, '#e9e2d0'); feld(q, 5, 7 + z * 4, 6 + (z * 7) % 9, 1, '#7a8296'); } })];
    [0.12, 1.06].forEach((x, k) => {
      quader(g, P, x + 0.36, 0.2, 36, 0.14, 0.1, 6, '#3a3e4a'); quader(g, P, x + 0.24, 0.14, 36, 0.38, 0.24, 1, '#3a3e4a');
      quader(g, P, x, 0.2, 42, 0.86, 0.06, 25, '#2b2e39');
      const e = P(x, 0.26, 67); legeR(g, S[k], e[0], e[1] + 2);
    });
    // Tastatur, Maus, Tasse
    quader(g, P, 0.55, 0.62, 36, 0.62, 0.22, 1.5, '#dfe3ea', { matt: 1 });
    for (let k = 0; k < 7; k++) { const a = P(0.6 + k * 0.08, 0.68, 38); px(g, a[0], a[1], '#9aa3b2'); px(g, a[0] - 3, a[1] + 2, '#9aa3b2'); }
    quader(g, P, 1.3, 0.68, 36, 0.09, 0.13, 1.5, '#3a3e4a', { matt: 1 });
    zylinder(g, P, 1.68, 0.62, 36, 0.075, 7, F.rot, { innen: '#4a2a1c' });
  }
  function stuhl(g, P) {
    for (const [x, y] of [[0.2, 0.5], [0.8, 0.5], [0.5, 0.2], [0.5, 0.8], [0.74, 0.74]]) { const a = P(0.5, 0.5, 5), b = P(x, y, 2); strich(g, a[0], a[1], b[0], b[1], '#7a8090'); strich(g, a[0], a[1] + 1, b[0], b[1] + 1, '#3a3e4a'); feld(g, b[0] - 1, b[1], 3, 3, '#22242c'); }
    zylinder(g, P, 0.5, 0.5, 5, 0.06, 13, '#5a5f6e');
    const c = '#d9963a';
    quader(g, P, 0.46, 0.14, 14, 0.08, 0.06, 14, '#3a3e4a', { matt: 1 });
    quader(g, P, 0.22, 0.16, 26, 0.56, 0.1, 27, c);
    quader(g, P, 0.18, 0.22, 18, 0.64, 0.6, 5, c);
    for (const x of [0.12, 0.8]) { quader(g, P, x, 0.4, 23, 0.06, 0.08, 9, '#3a3e4a', { matt: 1 }); quader(g, P, x - 0.01, 0.28, 32, 0.09, 0.42, 3, '#3a3e4a', { matt: 1 }); }
  }
  function regal(g, P) {
    quader(g, P, 0.04, 0.06, 0, 0.92, 0.44, 106, F.holz);
    const w = 30, h = 106, r = zufall(451);
    const f = flach(w, h, (q) => {
      feld(q, 0, 0, w, h, ton(F.holz, 0.05)); feld(q, 2, 3, w - 4, h - 7, '#3c2618');
      const c = ['#c9493d', '#e3a63b', '#4f8587', '#efe4c8', '#3b5a9a', '#7a5aa8', '#5f8a5c', '#22242c', '#d98a9a'];
      for (let b = 0; b < 5; b++) {
        const y = 3 + b * 20, u = y + 18; let x = 3;
        while (x < w - 5) {
          if (b === 1 && x > 15) break; if (b === 3 && x < 12) { x = 12; continue; }
          const d = 2 + ((r() * 3) | 0), t = 11 + ((r() * 5) | 0), k = c[(r() * c.length) | 0];
          if (x + d > w - 3) break;
          feld(q, x, u - t, d, t, k); feld(q, x, u - t, 1, t, ton(k, 0.25)); if (d > 2) feld(q, x + 1, u - t + 3, d - 1, 1, ton(k, 0.5));
          x += d;
        }
        feld(q, 2, u, w - 4, 2, ton(F.holz, 0.18));
      }
      oval(q, 21, 34, 5, 5, '#4f9ed0'); feld(q, 19, 31, 4, 3, '#6fa552'); feld(q, 22, 35, 3, 2, '#6fa552'); feld(q, 20, 39, 3, 2, F.senf);      // Globus
      feld(q, 4, 74, 6, 5, '#c9693d'); oval(q, 7, 71, 4, 3.5, '#4f9a4f'); px(q, 5, 70, '#86c07a');                                          // kleine Pflanze
    });
    const e = P(0.04, 0.5, 106); legeR(g, f, e[0], e[1]);
  }
  function drucker(g, P, i) {
    quader(g, P, 0.02, 0.06, 0, 1.3, 0.86, 30, '#e9e2d0');
    { const a = P(0.67, 0.92, 2), b = P(0.67, 0.92, 28); strich(g, a[0], a[1], b[0], b[1], '#b9af97'); for (const x of [0.58, 0.74]) { const m = P(x, 0.92, 18); feld(g, m[0], m[1], 1, 4, '#8d8672'); } }
    quader(g, P, 0.2, 0.14, 30, 0.94, 0.7, 42, '#2a2d37');
    // Innenraum hinter der Glastür: Platte, wachsendes Teil, Druckkopf
    const f = flach(24, 34, (q) => {
      feld(q, 0, 0, 24, 34, '#4a5164'); feld(q, 0, 0, 24, 9, '#5d667c'); feld(q, 1, 1, 22, 1, '#dfe8f2');
      const stufe = Math.min(14, 3 + Math.floor(i / 2) * 2), kopf = 5 + [0, 4, 9, 13, 9, 4][i % 6];
      feld(q, 2, 29, 20, 2, '#1d2027'); feld(q, 2, 29, 20, 1, '#8c93a5');
      for (let z = 0; z < stufe; z++) { const b = [10, 10, 9, 9, 8, 8, 8, 7, 7, 6, 6, 6, 5, 4][z]; feld(q, 12 - b / 2, 28 - z, b, 1, z % 2 ? '#e3a63b' : '#f0bd5e'); }
      feld(q, 1, 27 - stufe - 6, 22, 1, '#aeb6c6'); feld(q, kopf - 2, 27 - stufe - 8, 6, 5, '#1d2027'); feld(q, kopf, 27 - stufe - 3, 2, 2, '#ff9a5a');
      strich(q, 3, 17, 10, 4, 'rgba(255,255,255,.22)');
    });
    const e = P(0.2, 0.84, 72); legeR(g, f, e[0] + 3, e[1] + 6);
    { const s = P(1.14, 0.7, 64); feld(g, s[0] + 1, s[1] - 3, 5, 4, '#7fd4ff'); }
    // Spulenkasten oben
    quader(g, P, 0.26, 0.2, 72, 0.82, 0.56, 13, '#8f98aa', { oben: '#b9c1d0' });
    [['#ffffff'], ['#8ec5f0'], ['#f2b48a'], ['#22242c']].forEach(([c], k) => { const m = P(0.37 + k * 0.2, 0.76, 78); oval(g, m[0] + 0.5, m[1], 2.6, 4, '#2a2d37'); oval(g, m[0] + 0.5, m[1], 2, 3.2, c); px(g, m[0], m[1] - 0.5, '#5a5f6e'); });
  }
  function automat(g, P, i) {
    const s = '#b8402f';
    quader(g, P, 0.1, 0.1, 0, 0.8, 0.8, 40, s);
    { const a = P(0.1, 0.9, 40); legeR(g, flach(26, 36, (q) => { feld(q, 0, 0, 26, 36, '#2a2d37'); feld(q, 4, 10, 18, 18, '#3a3e4a'); feld(q, 7, 14, 4, 7, F.senf); feld(q, 15, 14, 4, 7, F.senf); feld(q, 8, 16, 2, 3, '#22242c'); feld(q, 16, 16, 2, 3, '#22242c'); }), a[0], a[1] + 4); }
    quader(g, P, 0.1, 0.1, 40, 0.8, 0.46, 46, s);
    // schräges Bedienfeld
    eck(g, [P(0.1, 0.9, 40), P(0.9, 0.9, 40), P(0.9, 0.56, 50), P(0.1, 0.56, 50)], '#3a3e4a');
    eck(g, [P(0.9, 0.9, 40), P(0.9, 0.56, 40), P(0.9, 0.56, 50)], ton(s, -0.3));
    { const a = P(0.3, 0.74, 45); feld(g, a[0], a[1] - 7, 1, 6, '#c8ccd4'); oval(g, a[0] + 0.5, a[1] - 8, 2.2, 2.2, '#ff5a4a'); [['#7fd08a', 0.52], ['#ffd27a', 0.64], ['#8ec5f0', 0.76]].forEach(([c, x]) => { const b = P(x, 0.76, 45); oval(g, b[0], b[1], 2, 1.4, c); }); }
    // Bildschirm
    { const a = P(0.1, 0.56, 82); legeR(g, flach(26, 28, (q) => { feld(q, 0, 0, 26, 28, '#1a1c24'); feld(q, 3, 3, 20, 22, '#26356b'); const z = i % 4; text(q, '?', 6 + (z % 2) * 9, 6 + (z > 1 ? 8 : 0), '#ffd27a'); text(q, '!', 15 - (z % 2) * 9, 14 - (z > 1 ? 8 : 0), '#ff8a9a'); for (let k = 0; k < 4; k++) feld(q, 5 + k * 4, 21, 3, 2, k === z ? '#9be08a' : '#4a5a9a'); }), a[0], a[1]); }
    quader(g, P, 0.06, 0.08, 86, 0.88, 0.56, 12, F.senf, { links: i % 4 < 2 ? '#ffd77a' : '#f2bd55' });
    { const a = P(0.06, 0.64, 98); legeR(g, flach(28, 12, (q) => { text(q, 'QUIZ', 7, 3, '#7e2c26'); }), a[0], a[1]); }
  }
  function klavier(g, P) {
    const c = '#4a3026';
    quader(g, P, 0.06, 0.06, 0, 0.26, 1.88, 46, c);
    quader(g, P, 0.62, 0.1, 0, 0.1, 0.08, 28, c); quader(g, P, 0.62, 1.8, 0, 0.1, 0.08, 28, c);
    quader(g, P, 0.06, 0.06, 28, 0.76, 1.88, 6, c);
    eck(g, [P(0.46, 0.14, 35), P(0.78, 0.14, 35), P(0.78, 1.86, 35), P(0.46, 1.86, 35)], '#fbf6e6');
    for (let k = 1; k < 24; k++) { const y = 0.14 + k * 1.72 / 24, a = P(0.46, y, 35), b = P(0.78, y, 35); strich(g, a[0], a[1], b[0], b[1], '#c9c0aa'); }
    for (let k = 1; k < 24; k++) if (![3, 7, 10, 14, 17, 21].includes(k)) { const y = 0.14 + k * 1.72 / 24; eck(g, [P(0.46, y - 0.022, 37), P(0.65, y - 0.022, 37), P(0.65, y + 0.022, 37), P(0.46, y + 0.022, 37)], '#22242c'); }
    // Noten
    const e = P(0.34, 1.52, 68);
    legeL(g, flach(34, 24, (q) => { feld(q, 0, 0, 34, 24, '#fbf6e6'); feld(q, 16, 0, 1, 24, '#d9cdb0'); const r = zufall(5); for (const x of [2, 19]) for (let z = 0; z < 3; z++) { for (let k = 0; k < 3; k++) feld(q, x, 3 + z * 7 + k * 2, 13, 1, '#b9b09a'); for (let n = 0; n < 4; n++) { const X = x + 1 + n * 3, Y = 3 + z * 7 + ((r() * 4) | 0); feld(q, X, Y, 2, 1, '#22242c'); feld(q, X + 1, Y - 2, 1, 2, '#22242c'); } } }), e[0], e[1]);
  }
  function hocker(g, P) {
    for (const [x, y] of [[0.26, 0.26], [0.68, 0.26], [0.26, 0.68], [0.68, 0.68]]) quader(g, P, x, y, 0, 0.07, 0.07, 18, '#4a3026', { matt: 1 });
    quader(g, P, 0.2, 0.2, 18, 0.6, 0.6, 6, '#a83e35');
  }
  function spieltisch(g, P, i, zeit) {
    zylinder(g, P, 1, 1, 0, 0.36, 3, '#5a3a28'); zylinder(g, P, 1, 1, 3, 0.13, 25, '#6b4630');
    zylinder(g, P, 1, 1, 27, 0.9, 5, '#7b5036', { innen: '#3b2c54', anteil: 0.84, oben: '#9a6a48' });
    // Marken im Kreis: gut (blau) und böse (rot)
    const marken = [];
    for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2 + 0.3; marken.push([1 + Math.cos(a) * 0.62, 1 + Math.sin(a) * 0.62, k]); }
    const marke = ([x, y, k]) => { const m = P(x, y, 32), c = k % 4 === 1 ? '#c9493d' : k === 6 ? '#8c93a5' : '#4d7fc0'; oval(g, m[0], m[1] + 1, 5, 2.6, '#241a36'); oval(g, m[0], m[1], 5, 2.6, '#efe4c8'); oval(g, m[0], m[1], 3.4, 1.7, c); };
    marken.filter((m) => m[0] + m[1] < 2.1).forEach(marke);
    // Uhrturm
    const st = '#b3a894', t = 0.24, x0 = 1 - t, b = t * 2;
    quader(g, P, x0 - 0.1, x0 - 0.1, 32, b + 0.2, b + 0.2, 4, ton(st, -0.2)); quader(g, P, x0 - 0.04, x0 - 0.04, 36, b + 0.08, b + 0.08, 5, ton(st, -0.08)); quader(g, P, x0, x0, 41, b, b, 38, st);
    for (const z of [46, 53]) { let a = P(x0 + b * 0.5, x0 + b, z); feld(g, a[0] - 1, a[1] - 4, 3, 4, '#ffd27a'); a = P(x0 + b, x0 + b * 0.5, z); feld(g, a[0] - 1, a[1] - 4, 3, 4, '#e8b458'); }
    quader(g, P, x0 - 0.05, x0 - 0.05, 79, b + 0.1, b + 0.1, 3, ton(st, 0.12));
    const uhr = (m) => { oval(g, m[0], m[1], 5.4, 6, '#3a2b2b'); oval(g, m[0], m[1], 4.4, 5, '#fffbee'); const d = zeit || new Date(), h = (d.getHours() % 12 + d.getMinutes() / 60) / 12 * Math.PI * 2, n = d.getMinutes() / 60 * Math.PI * 2; strich(g, m[0] - 0.5, m[1] - 0.5, m[0] - 0.5 + Math.sin(n) * 3.2, m[1] - 0.5 - Math.cos(n) * 3.6, '#5a5f6e'); strich(g, m[0] - 0.5, m[1] - 0.5, m[0] - 0.5 + Math.sin(h) * 2.1, m[1] - 0.5 - Math.cos(h) * 2.4, '#22242c'); };
    const u1 = P(x0 + b * 0.5, x0 + b, 70); uhr(u1); uhr(P(x0 + b, x0 + b * 0.5, 70));
    feld(g, u1[0] - 2, u1[1] + 5, 1, 5, '#c22a2a'); feld(g, u1[0] + 1, u1[1] + 5, 1, 8, '#c22a2a'); px(g, u1[0], u1[1] + 5, '#c22a2a'); // ein Tropfen Blut gehört dazu
    const r = 0.31, sp = P(1, 1, 116);
    eck(g, [P(1 - r, 1 + r, 82), P(1 + r, 1 + r, 82), sp], '#4b4478'); eck(g, [P(1 + r, 1 + r, 82), P(1 + r, 1 - r, 82), sp], '#332d5c');
    { const a = P(1 - r, 1 + r, 82), m = P(1 + r, 1 + r, 82); for (const k of [0.25, 0.5, 0.72]) strich(g, a[0] + (sp[0] - a[0]) * k, a[1] + (sp[1] - a[1]) * k, m[0] + (sp[0] - m[0]) * k, m[1] + (sp[1] - m[1]) * k, '#3a3466'); }
    feld(g, sp[0], sp[1] - 6, 1, 7, F.senf); feld(g, sp[0] - 1, sp[1] - 4, 3, 1, F.senf);
    marken.filter((m) => m[0] + m[1] >= 2.1).forEach(marke);
    // Kerzen
    for (const [x, y, k] of [[0.42, 1.3, 0], [1.45, 1.05, 1]]) { const m = P(x, y, 32); feld(g, m[0] - 1, m[1] - 9, 3, 9, '#fbf6e6'); feld(g, m[0] + 1, m[1] - 9, 1, 9, '#d9cdb0'); const f = (i + k) % 3; feld(g, m[0] - (f === 1 ? 1 : 0), m[1] - 12 - (f === 2 ? 1 : 0), 2, 3, '#ffb347'); px(g, m[0], m[1] - 11, '#fff3c0'); }
  }
  // Anatomischer Kopf: links Haut, rechts Muskeln, dazu Augapfel und Zähne
  function anatomie(g, P) {
    quader(g, P, 0.16, 0.16, 0, 0.68, 0.68, 4, '#d9cfb8'); quader(g, P, 0.24, 0.24, 4, 0.52, 0.52, 28, '#efe7d4'); quader(g, P, 0.18, 0.18, 32, 0.64, 0.64, 4, '#e3d9c2');
    const [cx, u] = P(0.5, 0.5, 37), H = '#e8b795', M = '#c4544a';
    feld(g, cx - 10, u - 5, 20, 4, '#3a3e4a'); feld(g, cx - 10, u - 5, 20, 1, '#5a5f6e');
    feld(g, cx - 5, u - 13, 10, 9, ton(H, -0.14)); feld(g, cx, u - 13, 5, 9, ton(M, -0.1)); feld(g, cx + 1, u - 13, 1, 9, '#e9a79c');
    const y0 = u - 42;
    for (let y = 0; y < 32; y++) {
      const t = y / 31, b = y < 16 ? 12.5 * Math.sqrt(1 - ((15 - y) / 16) ** 2) : 12.5 - Math.max(0, (t - 0.62)) * 18;
      feld(g, cx - b, y0 + y, b, 1, H); feld(g, cx, y0 + y, b, 1, M);
      feld(g, cx - b, y0 + y, 2, 1, ton(H, 0.22)); feld(g, cx + b - 2, y0 + y, 2, 1, ton(M, -0.25));
    }
    for (let y = 3; y < 13; y += 2) strich(g, cx + 2, y0 + y, cx + 9, y0 + y + 1, '#dd8176');                       // Stirnmuskel
    for (let k = 0; k < 4; k++) strich(g, cx + 5 + k, y0 + 19, cx + 3 + k, y0 + 25, k % 2 ? '#dd8176' : '#a83f37'); // Wange
    oval(g, cx + 5.5, y0 + 15, 3.6, 3.2, '#7e2c26'); oval(g, cx + 5.5, y0 + 15, 2.6, 2.4, '#fffbee'); feld(g, cx + 5, y0 + 14, 2, 2, '#3b5a9a');
    feld(g, cx - 8, y0 + 12, 5, 1, '#6b4630'); feld(g, cx - 8, y0 + 15, 5, 1, '#a8735a'); feld(g, cx - 7, y0 + 16, 3, 1, ton(H, -0.2));
    feld(g, cx - 2, y0 + 14, 2, 7, ton(H, 0.2)); feld(g, cx, y0 + 15, 2, 5, '#8f342d'); feld(g, cx - 3, y0 + 20, 3, 1, '#b5806a');
    feld(g, cx - 5, y0 + 25, 5, 1, '#a8514b'); feld(g, cx, y0 + 24, 6, 3, '#fffbee'); for (const k of [1, 3, 5]) feld(g, cx + k, y0 + 24, 1, 3, '#c9bfa8'); feld(g, cx, y0 + 25, 6, 1, '#d9cdb0');
    feld(g, cx - 14, y0 + 15, 2, 6, ton(H, -0.08)); feld(g, cx - 13, y0 + 17, 1, 3, '#b5806a');
    feld(g, cx - 1, y0 + 1, 1, 30, '#8f342d');
  }
  function sport(g, P) {
    // Hantel, Kettlebell, Laufschuhe
    scheibe(g, P, 0.42, 0.52, 13, 13, 4, '#3b5a9a'); scheibe(g, P, 0.58, 0.52, 13, 10, 3, F.senf);
    const a = P(0.2, 0.52, 13), b = P(2.62, 0.52, 13); for (let k = -1; k < 2; k++) strich(g, a[0], a[1] + k, b[0], b[1] + k, k ? '#8d96a6' : '#dfe3ea');
    scheibe(g, P, 0.42, 0.52, 13, 13, 4, '#3b5a9a'); scheibe(g, P, 0.58, 0.52, 13, 10, 3, F.senf);
    { const c = P(0.72, 0.52, 13), d = P(2.1, 0.52, 13); for (let k = -1; k < 2; k++) strich(g, c[0], c[1] + k, d[0], d[1] + k, k ? '#8d96a6' : '#dfe3ea'); }
    scheibe(g, P, 2.1, 0.52, 13, 10, 3, F.senf); scheibe(g, P, 2.24, 0.52, 13, 13, 4, '#3b5a9a');
    { const e = P(2.38, 0.52, 13), f = P(2.62, 0.52, 13); for (let k = -1; k < 2; k++) strich(g, e[0], e[1] + k, f[0], f[1] + k, k ? '#8d96a6' : '#dfe3ea'); }
  }
  // Prüfung von SuperGPQA: Tisch mit Klausurstapeln, Rotstift und Lupe
  function prueftisch(g, P) {
    for (const [x, y] of [[0.08, 0.14], [1.3, 0.14], [0.08, 0.76], [1.3, 0.76]]) quader(g, P, x, y, 0, 0.08, 0.08, 29, '#4a3026', { matt: 1 });
    quader(g, P, 0.04, 0.1, 29, 1.4, 0.8, 4, '#a8693f');
    const stapel = (x, y, n) => { for (let k = 0; k < n; k++) quader(g, P, x + [0, 0.03, -0.02, 0.02][k % 4], y + [0, -0.02, 0.02][k % 3], 33 + k * 3, 0.4, 0.5, 3, k % 2 ? '#e6dcc4' : '#f7f0dd', { matt: 1 }); return 33 + n * 3; };
    const a = stapel(0.12, 0.2, 8), b = stapel(0.6, 0.24, 4);
    const blatt = (x, y, z, falsch) => { for (let i = 0; i < 5; i++) { const p = P(x + 0.06, y + 0.08 + i * 0.08, z), q = P(x + 0.3, y + 0.08 + i * 0.08, z); strich(g, p[0], p[1], q[0], q[1], '#9a917c'); } if (falsch) { const m = P(x + 0.2, y + 0.24, z); for (const k of [0, 1]) { strich(g, m[0] - 6, m[1] - 3 + k, m[0] + 6, m[1] + 3 + k, '#e0402c'); strich(g, m[0] + 6, m[1] - 3 + k, m[0] - 6, m[1] + 3 + k, '#e0402c'); } } };
    blatt(0.12, 0.2, a, true); blatt(0.6, 0.24, b, false);
    { const p = P(1.06, 0.72, 34), q = P(1.3, 0.5, 34); for (const k of [0, 1]) strich(g, p[0], p[1] - k, q[0], q[1] - k, k ? '#ff6a50' : '#a82a1c'); }
    { const m = P(1.2, 0.3, 35); oval(g, m[0], m[1], 6, 3.6, '#3a3e4a'); oval(g, m[0], m[1], 4.4, 2.4, '#bfe6f2'); strich(g, m[0] + 5, m[1] + 2, m[0] + 10, m[1] + 5, '#3a3e4a'); }
  }
  // KI unter Gruppendruck: sieben Roboter sagen D, der achte muss sich entscheiden
  function gruppe(g, P, i) {
    quader(g, P, 0.02, 0.2, 0, 3.86, 0.56, 7, '#8a5a36'); quader(g, P, 0, 0.16, 7, 3.9, 0.64, 3, '#a8693f');
    for (let k = 0; k < 8; k++) {
      const x = 0.08 + k * 0.476, letzter = k === 7, c = letzter ? '#ef6c4b' : '#454b59', hupf = letzter && i % 4 === 1 ? 1 : 0;
      quader(g, P, x + 0.05, 0.36, 10 + hupf, 0.25, 0.22, 9, c, { matt: 1 });
      quader(g, P, x, 0.32, 19 + hupf, 0.35, 0.3, 11, letzter ? '#ff8664' : '#5c6475');
      const f = P(x, 0.62, 30 + hupf); legeR(g, flach(11, 11, (q) => { feld(q, 1, 2, 9, 7, '#15181e'); const a = letzter ? '#fff3c0' : '#8fe3ff', zu = !letzter && (i + k) % 9 === 0; feld(q, 3, zu ? 5 : 4, 1, zu ? 1 : 2, a); feld(q, 7, zu ? 5 : 4, 1, zu ? 1 : 2, a); feld(q, 4, 7, 3, 1, a); }), f[0], f[1]);
      const s = P(x + 0.02, 0.5, 46 + hupf); feld(g, s[0] + 5, s[1] + 8, 1, 9, '#d6cbb2');
      legeR(g, flach(10, 10, (q) => { feld(q, 0, 0, 10, 10, letzter ? '#fff3c0' : '#f4ead6'); feld(q, 0, 9, 10, 1, '#b9ad92'); text(q, letzter ? (i % 8 < 5 ? '?' : 'C') : 'D', 4, 2, letzter ? '#c23a22' : '#22242c'); }), s[0], s[1]);
    }
  }
  // Sofa, Blick nach links unten; Marcel kann sich hineinsetzen
  function sofa(g, P) {
    const c = '#e8b04a';
    for (const [x, y] of [[0.1, 0.16], [1.74, 0.16], [0.1, 0.84], [1.74, 0.84]]) quader(g, P, x, y, 0, 0.07, 0.07, 6, '#4a3026', { matt: 1 });
    quader(g, P, 0.06, 0.1, 6, 1.8, 0.24, 36, c); quader(g, P, 0.06, 0.1, 6, 1.8, 0.82, 9, ton(c, -0.1));
    quader(g, P, 0.24, 0.32, 15, 0.71, 0.6, 7, ton(c, 0.1)); quader(g, P, 0.97, 0.32, 15, 0.71, 0.6, 7, ton(c, 0.1));
    quader(g, P, 0.04, 0.12, 6, 0.2, 0.82, 25, c); quader(g, P, 1.68, 0.12, 6, 0.2, 0.82, 25, c);
    quader(g, P, 0.3, 0.34, 22, 0.34, 0.14, 15, '#1f6a6c'); // Kissen
  }
  function kettlebell(g, P) {
    const k = P(0.42, 0.45, 0); strich(g, k[0] - 5, k[1] - 13, k[0] - 4, k[1] - 20, '#4a4e5a'); strich(g, k[0] + 5, k[1] - 13, k[0] + 4, k[1] - 20, '#2a2d37'); feld(g, k[0] - 4, k[1] - 21, 9, 3, '#4a4e5a'); feld(g, k[0] - 4, k[1] - 21, 9, 1, '#7a8090');
    feld(g, k[0] - 6, k[1] - 17, 2, 6, '#4a4e5a'); feld(g, k[0] + 5, k[1] - 17, 2, 6, '#2a2d37');
    kugel(g, k[0], k[1] - 7, 9, 8, '#3a3e4a'); feld(g, k[0] - 8, k[1] - 7, 16, 2, F.rot);
    // Laufschuhe daneben
    const schuh = (x, y, c) => { const s = P(x, y, 0); eck(g, [[s[0] - 9, s[1] - 1], [s[0] - 9, s[1] - 8], [s[0] - 5, s[1] - 8], [s[0] - 1, s[1] - 4], [s[0] + 6, s[1] - 2], [s[0] + 7, s[1] + 1]], c); feld(g, s[0] - 9, s[1] - 1, 16, 2, '#fbf6e6'); strich(g, s[0] - 5, s[1] - 5, s[0] - 2, s[1] - 3, '#fbf6e6'); feld(g, s[0] - 9, s[1] - 9, 4, 2, '#22242c'); };
    schuh(0.98, 0.62, '#e07a4a'); schuh(1.05, 0.95, '#e98f5c');
  }
  function pflanze(g, P) {
    zylinder(g, P, 0.5, 0.5, 0, 0.24, 17, '#b8623c', { innen: '#4a3020' });
    zylinder(g, P, 0.5, 0.5, 15, 0.27, 4, '#c9734a', { innen: '#4a3020', anteil: 0.82 });
    const [x, y] = P(0.5, 0.5, 18), blatt = (dx, dy, w, h, c) => { strich(g, x, y, x + dx, y - dy, '#3c6b38'); oval(g, x + dx, y - dy, w, h, c); oval(g, x + dx - w * 0.2, y - dy - h * 0.25, w * 0.6, h * 0.5, ton(c, 0.18)); strich(g, x + dx - w * 0.7, y - dy + h * 0.3, x + dx + w * 0.7, y - dy - h * 0.2, ton(c, -0.25)); };
    [[-13, 25, 9, 6, '#3f7f45'], [12, 28, 9, 6, '#37733f'], [2, 44, 8, 8, '#4c9150'], [-16, 40, 8, 6, '#478b4b'], [15, 44, 8, 6, '#3f7f45'], [-5, 57, 8, 7, '#57a05a'], [8, 60, 7, 6, '#4c9150'], [-9, 14, 8, 5, '#37733f'], [11, 15, 8, 5, '#3f7f45']].forEach((b) => blatt(...b));
  }
  function lampe(g, P, i) {
    zylinder(g, P, 0.5, 0.5, 0, 0.22, 3, '#3a3e4a'); const a = P(0.5, 0.5, 3); feld(g, a[0] - 1, a[1] - 92, 2, 92, '#5a5f6e'); feld(g, a[0] - 1, a[1] - 92, 1, 92, '#8d96a6');
    const t = a[1] - 92, c = i ? '#ffe3a0' : '#e6d6ae';
    eck(g, [[a[0] - 8, t - 10], [a[0] + 8, t - 10], [a[0] + 14, t + 9], [a[0] - 14, t + 9]], c); eck(g, [[a[0] - 8, t - 10], [a[0] - 3, t - 10], [a[0] - 6, t + 9], [a[0] - 14, t + 9]], ton(c, 0.35)); eck(g, [[a[0] + 4, t - 10], [a[0] + 8, t - 10], [a[0] + 14, t + 9], [a[0] + 8, t + 9]], ton(c, -0.14));
    oval(g, a[0], t + 9, 14, 3, i ? '#fff6d8' : ton(c, -0.22)); feld(g, a[0] + 7, t + 10, 1, 9, '#c9bfa8'); feld(g, a[0] + 6, t + 18, 3, 3, F.rot);
  }

  // ------------------------------------------------------------------ Ab hier: Leben im Raum

  const buehne = document.getElementById('buehne'), schau = document.getElementById('raum'), bogen = document.getElementById('bogen');
  if (!buehne || !schau || !bogen || !schau.getContext) return;

  // steh: Kachel, auf die Marcel für dieses Ding geht; blick: SO/SW schaut nach vorn, NW/NO zur Wand
  // sitz: dort nimmt er Platz (x, y, Höhe), outfit: dafür zieht er sich um
  const DINGE = {
    tuer: { steh: [0, 7], blick: 'NW', outfit: 2 }, cafe: { steh: [0, 6], blick: 'NW' }, klavier: { steh: [1, 4], blick: 'NW' }, pinnwand: { steh: [1, 3], blick: 'NW' },
    tafel: { steh: [1, 2], blick: 'NW' }, rechner: { steh: [3, 1], blick: 'NW' }, regal: { steh: [3, 1], blick: 'NO' },
    drucker: { steh: [4, 1], blick: 'NO' }, eiche: { steh: [5, 1], blick: 'NO' }, pruefung: { steh: [6, 1], blick: 'NO' }, automat: { steh: [8, 1], blick: 'NO' },
    spieltisch: { steh: [2, 4], blick: 'SO' }, kopf: { steh: [7, 3], blick: 'SO' }, gruppe: { steh: [4, 6], blick: 'SO' },
    sport: { steh: [3, 7], blick: 'SW', outfit: 3 }, sofa: { steh: [1, 7], blick: 'SW', sitz: [2.4, 6.8, 13] },
  };
  const BELEGT = ['0,0', '1,0', '2,0', '3,0', '4,0', '5,0', '6,0', '7,0', '8,0', '1,1', '2,1', '0,4', '0,5', '1,5', '3,3', '4,3', '3,4', '4,4', '8,3', '1,6', '2,6', '3,6', '5,6', '6,6', '7,6', '8,6', '1,8', '2,8', '3,8', '4,8', '5,8'];
  const frei = (x, y) => x >= 0 && y >= 0 && x < N && y < N && !BELEGT.includes(x + ',' + y);

  const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const stunde = () => { const d = new Date(); return d.getHours() + d.getMinutes() / 60; };

  // ---- Bilder aufbauen ----
  const huelle = leinwand(BREIT, HOCH);
  maleHuelle(huelle.g);
  const maske = leinwand(BREIT, HOCH); maske.g.drawImage(huelle.c, 0, 0);
  const wand = [
    { ding: 'fenster', ...wandbild('R', 0.72, 52, 66, 62, maleFenster(stunde())) },
    { ding: 'eiche', ...wandbild('R', 4.26, 85, 62, 42, maleEiche) },
    { ding: 'tafel', ...wandbild('L', 0.95, 50, 76, 50, maleTafel) },
    { ding: 'pinnwand', ...wandbild('L', 3.85, 72, 60, 42, malePinnwand) },
    { ding: 'tuer', ...wandbild('L', 7.5, 0, 38, 98, maleTuer) },
    { ding: 'pruefung', ...wandbild('R', 6.12, 78, 52, 42, maleBefund) },
    { ding: 'cafe', ...wandbild('L', 5.98, 66, 42, 44, maleCafe) },
  ];
  for (const w of wand) huelle.g.drawImage(w.hol(0), w.sx, w.sy);
  // Am Tag und mit Licht: Himmel nach der Uhrzeit des Besuchers. Mit Stehlampe am Tag: Abenddämmerung.
  function fenster() { const h = stunde(), w = { ding: 'fenster', ...wandbild('R', 0.72, 52, 66, 62, maleFenster(abend && h >= 7 && h < 17 ? 17.3 : h)) }; wand[0] = w; huelle.g.drawImage(w.hol(0), w.sx, w.sy); }

  const stelle = (ding, x, y, a, b, hoch, malen, bilder = 1, takt = 1) => {
    const o = { ding, x, y, a, b, takt, ...bild(a, b, hoch, malen, bilder) };
    o.sx = rund(bx(x, y) - o.ax); o.sy = rund(by(x, y) - o.ay);
    return o;
  };
  const RASTER = 0.3; // alle Bewegungen der Möbel liegen auf diesem Takt, dazwischen muss nichts neu gemalt werden
  const turm = () => stelle('spieltisch', 3, 3, 2, 2, 128, (g, P, i) => spieltisch(g, P, i), 3, RASTER);
  const moebel = [
    stelle('', 0, 0, 1, 1, 80, pflanze), stelle('rechner', 1, 0, 2, 1, 80, schreibtisch, 4, RASTER * 4), stelle('rechner', 1.42, 1, 1, 1, 66, stuhl),
    stelle('regal', 3, 0, 1, 1, 112, regal), stelle('drucker', 4.4, 0, 1.4, 1, 100, drucker, 24, RASTER), stelle('lampe', 3.05, 6, 1, 1, 120, lampe, 2, 0), stelle('pruefung', 6, 0, 1.5, 1, 74, prueftisch),
    stelle('automat', 8, 0, 1, 1, 112, automat, 4, RASTER * 2), stelle('klavier', 0, 4, 1, 2, 80, klavier), stelle('klavier', 1, 5, 1, 1, 40, hocker),
    turm(), stelle('kopf', 8, 3, 1, 1, 92, anatomie), stelle('sport', 1.5, 8, 2.8, 1, 40, sport), stelle('sport', 4.5, 8, 1.3, 1, 40, kettlebell),
    stelle('gruppe', 5.05, 6, 3.9, 1, 58, gruppe, 16, RASTER * 2), stelle('sofa', 1.1, 6, 1.9, 1, 50, sofa),
  ].sort((p, q) => (p.x + p.a / 2 + p.y + p.b / 2) - (q.x + q.a / 2 + q.y + q.b / 2));
  // Die Turmuhr zeigt die echte Uhrzeit
  let minute = new Date().getMinutes();
  setInterval(() => { const m = new Date().getMinutes(); if (m !== minute) { minute = m; const i = moebel.findIndex((o) => o.ding === 'spieltisch'); moebel[i] = turm(); } }, 5000);

  // ---- Licht: am Abend geht die Stehlampe an ----
  const lichtkarte = (grund, quellen) => {
    const k = leinwand(BREIT, HOCH), g = k.g;
    g.fillStyle = grund; g.fillRect(0, 0, BREIT, HOCH); g.globalCompositeOperation = 'lighter';
    for (const [x, y, z, r, c, s] of quellen) { const [X, Y] = B(x, y, z), v = g.createRadialGradient(X, Y, 0, X, Y, r); v.addColorStop(0, `rgba(${c},${s})`); v.addColorStop(0.45, `rgba(${c},${s * 0.45})`); v.addColorStop(1, `rgba(${c},0)`); g.fillStyle = v; g.fillRect(X - r, Y - r, r * 2, r * 2); }
    g.globalCompositeOperation = 'destination-in'; g.drawImage(maske.c, 0, 0);
    return k.c;
  };
  const WARM = '255,214,140', KALT = '120,190,255', GOLD = '255,190,90';
  const LAMPEN = [[3.55, 6.5, 88, 230, WARM, 0.95], [3.55, 7.4, 0, 130, WARM, 0.5], [6.9, 0.3, 80, 120, WARM, 0.5], [2, 0.3, 56, 90, KALT, 0.55], [8.5, 0.7, 62, 64, GOLD, 0.6], [0, 6.6, 84, 70, GOLD, 0.6], [7, 6.6, 30, 110, KALT, 0.3], [5, 0.9, 50, 46, KALT, 0.45], [4, 4, 44, 110, GOLD, 0.62]];
  const abendlicht = lichtkarte('#565b90', LAMPEN);
  const schein = lichtkarte('#000000', [[3.55, 6.5, 86, 44, WARM, 0.5], [2, 0.3, 54, 46, KALT, 0.16], [8.5, 0.7, 92, 24, GOLD, 0.3], [0, 6.6, 84, 26, GOLD, 0.25], [4, 4, 46, 34, GOLD, 0.16]]);
  // Buntes Licht zur Belohnung, wechselt ruhig jede Sekunde; wird erst dann berechnet
  const FEST = ['255,90,120', '90,160,255', '255,200,80', '120,230,160'], fest = [];
  const festlicht = (i) => fest[i] || (fest[i] = lichtkarte('#5a5888', [...LAMPEN.slice(0, 2), [2 + i, 6 - i, 30, 200, FEST[i], 0.75], [6 - i, 2 + i, 60, 170, FEST[i], 0.5]]));

  // ---- Sätze der Figur und Knöpfe, Deutsch und Englisch (die Texte zu den Dingen stehen in den Seiten) ----
  const W = document.documentElement.lang === 'en' ? {
    blick: 'View of Jena', abend: 'Light: evening', tag: 'Light: daytime', an: 'Lights on', aus: 'Lights off',
    fenster: (uhr) => 'That’s Jena out there. Your clock says ' + uhr + '.', stand: (n, von) => n === von ? 'All found!' : n + ' of ' + von + ' found',
    alle: 'You found everything. That calls for a dance!', tanz: 'All right, one dance.', feierabend: 'Done for the day.', hell: 'Let there be light.',
    kleider: ['Comfy again.', 'For a night out.', 'How work knows me.', 'Ready for run club.']
  } : {
    blick: 'Blick auf Jena', abend: 'Licht: Abend', tag: 'Licht: Tag', an: 'Licht an', aus: 'Licht aus',
    fenster: (uhr) => 'Draußen ist Jena. Bei dir ist es ' + uhr + ' Uhr.', stand: (n, von) => n === von ? 'Alles entdeckt!' : n + ' von ' + von + ' entdeckt',
    alle: 'Alles gefunden. Darauf ein Tanz!', tanz: 'Na gut, ein Tanz.', feierabend: 'Feierabend.', hell: 'Es werde Licht.',
    kleider: ['Wieder bequem.', 'Wenn abends noch was ist.', 'So kennt mich die Arbeit.', 'Bereit für den Run Club.']
  };

  // ---- Zustand ----
  const f = { x: 0.5, y: 7.5, richtung: 'SO', tut: 'steh', seit: 0, weg: [], strecke: 0, outfit: 0, danach: null };
  let abend = stunde() >= 17 || stunde() < 7, gewaehlt = null, ueber = null, kachel = null, feier = 0, funkeln = null, wach = 0, jetzt = 0;
  const gesehen = new Set();

  const artikel = {}; document.querySelectorAll('[data-ding]').forEach((a) => { if (a.tagName === 'ARTICLE') artikel[a.dataset.ding] = a; });
  const titel = (d) => (artikel[d] ? artikel[d].querySelector('h2').textContent : d === 'fenster' ? W.blick : d === 'lampe' ? (abend ? W.abend : W.tag) : d === 'marcel' ? 'Marcel' : '');
  const suche = Object.keys(artikel).filter((d) => DINGE[d]); // Reihenfolge wie in index.html

  // ---- Sprechblase ----
  const blase = document.getElementById('blase'), schild = document.getElementById('schild');
  let blaseWeg = 0;
  function sag(satz, dauer = 3.6) {
    if (!satz) return;
    blase.textContent = '';
    const n = document.createElement('b'); n.textContent = 'Marcel: ';
    blase.append(n, satz); blase.hidden = false; blaseWeg = jetzt + dauer; f.redet = jetzt + Math.min(1.5, satz.length * 0.045);
    setzeBlase();
  }
  function setzeBlase() {
    if (blase.hidden) return;
    const X = bx(f.x, f.y) / BREIT * 100, Y = (by(f.x, f.y) - 98) / HOCH * 100, halb = blase.offsetWidth / buehne.clientWidth * 50 + 1;
    blase.style.left = Math.max(halb, Math.min(100 - halb, X)) + '%'; blase.style.top = Math.max(blase.offsetHeight / schau.clientHeight * 100, Y) + '%';
  }

  // ---- Wege ----
  function auf() { if (f.tut !== 'sitz') return; const [x, y] = DINGE[gewaehlt && DINGE[gewaehlt].sitz ? gewaehlt : 'sofa'].steh; f.x = x + 0.5; f.y = y + 0.5; f.tut = 'steh'; }
  function weg(zx, zy) {
    const s = [Math.floor(f.x), Math.floor(f.y)], von = new Map([[s + '', null]]), q = [s];
    while (q.length) {
      const [x, y] = q.shift();
      if (x === zx && y === zy) { const w = []; let k = x + ',' + y; while (von.get(k)) { w.unshift(k.split(',').map(Number)); k = von.get(k); } return w; }
      for (const [dx, dy] of [[1, 0], [0, 1], [-1, 0], [0, -1]]) { const X = x + dx, Y = y + dy, k = X + ',' + Y; if (frei(X, Y) && !von.has(k)) { von.set(k, x + ',' + y); q.push([X, Y]); } }
    }
    return null;
  }
  function geh(x, y, danach) {
    auf();
    // mitten im Schritt: erst die angefangene Kachel zu Ende gehen
    const w = weg(x, y);
    if (!w) return false;
    f.danach = danach || null;
    if (ruhig || !w.length) { f.x = x + 0.5; f.y = y + 0.5; f.weg = []; f.tut = 'steh'; ankommen(); return true; }
    const erst = [Math.floor(f.x), Math.floor(f.y)];
    f.weg = Math.abs(f.x - erst[0] - 0.5) + Math.abs(f.y - erst[1] - 0.5) > 0.02 ? [erst, ...w] : w;
    f.tut = 'geh';
    return true;
  }
  function ankommen() { const d = f.danach; f.danach = null; f.tut = 'steh'; f.seit = jetzt; if (d) d(); }
  function schritt(dt) {
    let rest = dt * 2.7;
    while (rest > 0 && f.weg.length) {
      const zx = f.weg[0][0] + 0.5, zy = f.weg[0][1] + 0.5, dx = zx - f.x, dy = zy - f.y, d = Math.abs(dx) + Math.abs(dy);
      if (d > 0.001) f.richtung = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'SO' : 'NW') : (dy > 0 ? 'SW' : 'NO');
      const m = Math.min(rest, d); f.strecke += m; rest -= m;
      if (d - m < 0.001) { f.x = zx; f.y = zy; f.weg.shift(); } else { f.x += Math.sign(dx) * (Math.abs(dx) > Math.abs(dy) ? m : 0); f.y += Math.sign(dy) * (Math.abs(dy) >= Math.abs(dx) ? m : 0); }
    }
    if (!f.weg.length) ankommen();
    setzeBlase();
  }
  const nachVorn = () => { f.richtung = f.richtung === 'NO' || f.richtung === 'SO' ? 'SO' : 'SW'; };

  // ---- Auswählen ----
  const stand = document.getElementById('stand');
  function zeigeArtikel(ding) {
    for (const [d, a] of Object.entries(artikel)) a.hidden = d !== ding;
    knoepfe.forEach((k) => {
      const an = k.dataset.zu === ding; k.setAttribute('aria-pressed', String(an));
      if (an && leiste.scrollWidth > leiste.clientWidth) leiste.scrollTo({ left: k.parentNode.offsetLeft - leiste.offsetLeft - (leiste.clientWidth - k.offsetWidth) / 2, behavior: ruhig ? 'auto' : 'smooth' });
    });
  }
  function waehle(ding) {
    wach = jetzt; feier = 0;
    if (ding === 'lampe') return schalte();
    if (ding === 'fenster') { const d = new Date(); return sag(W.fenster(d.getHours() + ':' + String(d.getMinutes()).padStart(2, '0'))); }
    if (ding === 'marcel') return tanze();
    const o = DINGE[ding];
    if (!o || !artikel[ding]) return;
    gewaehlt = ding; zeigeArtikel(ding); gesehen.add(ding);
    const alle = gesehen.size === suche.length;
    if (stand) stand.textContent = W.stand(gesehen.size, suche.length);
    blase.hidden = true;
    try { history.replaceState(null, '', '#' + ding); } catch (e) { /* in der Vorschau gesperrt */ }
    geh(o.steh[0], o.steh[1], () => {
      f.richtung = o.blick;
      if (o.outfit) f.outfit = o.outfit; else if (f.outfit > 1) f.outfit = 0;
      if (o.sitz) { [f.x, f.y] = o.sitz; f.tut = 'sitz'; }
      sag(artikel[ding].dataset.spruch);
      if (alle && !feierGehabt) { feierGehabt = true; setTimeout(() => { if (gewaehlt === ding) { feier = jetzt + 16; tanze(W.alle); } }, 3200); }
    });
  }
  let feierGehabt = false;
  function tanze(satz) { auf(); f.weg = []; f.danach = null; f.x = Math.floor(f.x) + 0.5; f.y = Math.floor(f.y) + 0.5; f.tut = 'tanz'; f.seit = jetzt; wach = jetzt; sag(satz || W.tanz); }
  function schalte() { abend = !abend; wach = jetzt; fenster(); const k = document.getElementById('licht'); if (k) k.textContent = abend ? W.an : W.aus; sag(abend ? W.feierabend : W.hell, 2.2); }
  function umziehen() { f.outfit = (f.outfit + 1) % 4; wach = jetzt; sag(W.kleider[f.outfit], 2.6); if (f.tut === 'steh') nachVorn(); }

  // Knöpfe für alle Dinge: gleicher Weg für Tastatur, Vorlesen und kleine Bildschirme
  const leiste = document.getElementById('dinge'), knoepfe = [];
  for (const d of suche) {
    const li = document.createElement('li'), k = document.createElement('button');
    k.type = 'button'; k.className = 'ding-knopf'; k.dataset.zu = d; k.textContent = artikel[d].dataset.kurz || titel(d); k.setAttribute('aria-pressed', 'false');
    k.addEventListener('click', () => waehle(d));
    k.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') ueber = d; }); k.addEventListener('pointerleave', () => { ueber = null; });
    li.append(k); leiste.append(li); knoepfe.push(k);
  }
  const an = (id, tun) => { const k = document.getElementById(id); if (k) k.addEventListener('click', tun); };
  an('tanzen', () => tanze()); an('umziehen', umziehen); an('licht', schalte);
  { const k = document.getElementById('licht'); if (k) k.textContent = abend ? W.an : W.aus; }
  if (stand) stand.textContent = W.stand(0, suche.length);

  // ---- Treffer ----
  const trifft = (o, x, y, r) => {
    const X = rund(x - o.sx), Y = rund(y - o.sy);
    for (let dy = -r; dy <= r; dy += r || 1) for (let dx = -r; dx <= r; dx += r || 1) { const u = X + dx, v = Y + dy; if (u >= 0 && v >= 0 && u < o.w && v < o.h && o.maske[v * o.w + u]) return true; }
    return false;
  };
  const vorFigur = (o) => { if (f.tut === 'sitz' && o.ding === 'sofa') return false; const v = 0.2; if (o.x + o.a <= f.x - v || o.y + o.b <= f.y - v) { if (!(o.x >= f.x + v || o.y >= f.y + v)) return false; } else if (o.x >= f.x + v || o.y >= f.y + v) return true; return o.x + o.a / 2 + o.y + o.b / 2 > f.x + f.y; };
  function was(x, y, grob) {
    const X = bx(f.x, f.y), Y = by(f.x, f.y), figur = Math.abs(x - X) < 15 && y < Y + 2 && y > Y - 88;
    for (const r of grob ? [0, 5, 10] : [0]) {
      for (let i = moebel.length - 1; i >= 0; i--) { const o = moebel[i]; if (figur && r === 0 && !vorFigur(o)) return 'marcel'; if (o.ding && trifft(o, x, y, r)) return o.ding; }
      if (figur) return 'marcel';
      for (const o of wand) if (trifft(o, x, y, r)) return o.ding;
      const k = r === 0 && grob && boden(x, y); if (k && frei(k[0], k[1]) && !nahe(x, y)) return null;
    }
    return null;
  }
  const nahe = (x, y) => moebel.some((o) => o.ding && trifft(o, x, y, 8)) || wand.some((o) => trifft(o, x, y, 8));
  const boden = (x, y) => { const a = (x - OX) / (TW / 2), b = (y - OY) / (TH / 2), i = Math.floor((a + b) / 2), j = Math.floor((b - a) / 2); return i >= 0 && j >= 0 && i < N && j < N ? [i, j] : null; };
  const punkt = (e) => { const r = schau.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * BREIT, (e.clientY - r.top) / r.height * HOCH]; };

  schau.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    const [x, y] = punkt(e), d = was(x, y), k = boden(x, y);
    ueber = d; kachel = !d && k && frei(k[0], k[1]) ? k : null;
    schau.style.cursor = d || kachel ? 'pointer' : 'default';
    const t = d && titel(d); schild.hidden = !t;
    if (t) { schild.textContent = t; const r = buehne.getBoundingClientRect(); schild.style.left = Math.max(60, Math.min(r.width - 60, e.clientX - r.left)) + 'px'; schild.style.top = e.clientY - r.top - 14 + 'px'; }
  });
  schau.addEventListener('pointerleave', () => { ueber = null; kachel = null; schild.hidden = true; });
  schau.addEventListener('click', (e) => {
    const [x, y] = punkt(e), d = was(x, y, e.pointerType !== 'mouse'), k = boden(x, y);
    if (d) return waehle(d);
    if (k && frei(k[0], k[1])) { wach = jetzt; feier = 0; geh(k[0], k[1], null); kachelBlitz = [k, jetzt]; }
  });
  let kachelBlitz = null;

  // ---- Figur zeichnen ----
  const TANZ = (() => {
    const m = [], R = 15;
    for (let k = 0; k < 32; k++) m.push([k % 4, k % 8 >= 4, 0]);
    for (let k = 0; k < 32; k++) { const b = k >> 2, u = k % 4, g = b % 2 === 0; m.push(b < 4 ? [4 + (g ? 0 : 4) + u, false, 0] : [12 + (g ? 4 : 0) + u, true, 0]); }
    for (let k = 0; k < 32; k++) { const b = k >> 2, u = k % 4, g = b % 2 === 0, y = (b >> 1) % 2 === 0; m.push([20 + (g === y ? 0 : 4) + u, !y, 0]); }
    for (let k = 0; k < 32; k++) { const b = k >> 2, u = k % 4; m.push([28 + u, (b >> 1) % 2 !== 0, [0, 1, 6, 2][u]]); }
    return m.map(([z, s, h]) => [z + R, s, h]);
  })();
  // Welches Bild der Figur ist gerade dran? (Zelle im Bogen, gespiegelt, Sprunghöhe)
  function haltung() {
    const hinten = f.richtung[0] === 'N', seit = jetzt - f.seit;
    let zelle = hinten ? 10 : 0, spiegel = f.richtung === 'SW' || f.richtung === 'NO', hoch = 0;
    if (f.tut === 'geh') zelle = (hinten ? 11 : 6) + Math.floor(f.strecke * 3.4) % 4;
    else if (f.tut === 'tanz') { const s = TANZ[Math.floor(seit * 8) % 128]; zelle = s[0]; spiegel = s[1]; hoch = s[2]; if (seit > 16) { f.tut = 'steh'; f.richtung = 'SO'; f.seit = jetzt; } }
    else if (f.tut === 'sitz') { zelle = 47; hoch = DINGE.sofa.sitz[2]; }
    else if (f.tut === 'wink') { zelle = 3 + Math.floor(seit * 5) % 2; if (seit > 2) { f.tut = 'steh'; f.seit = jetzt; } }
    else if (!hinten) zelle = f.redet > jetzt && Math.floor(jetzt * 8) % 2 ? 2 : jetzt % 3.9 < 0.13 && !ruhig ? 1 : 0;
    else if (seit > 1.7) nachVorn(); // nach kurzem Hinschauen dreht er sich wieder um
    return { zelle, spiegel, hoch, X: rund(bx(f.x, f.y)), Y: rund(by(f.x, f.y)) };
  }
  function maleFigur(g, h) {
    if (f.tut !== 'sitz') for (let i = -3; i <= 3; i++) { const b = rund(Math.sqrt(1 - (i / 4) ** 2) * (h.hoch ? 10 : 13)); g.fillStyle = 'rgba(20,10,20,.28)'; g.fillRect(h.X - b, h.Y + i, b * 2, 1); }
    const sx = (h.zelle % 24) * 72, sy = (f.outfit * 2 + (h.zelle > 23 ? 1 : 0)) * 104;
    g.save(); g.translate(h.X + (h.spiegel ? 36 : -36), h.Y - 95 - h.hoch); if (h.spiegel) g.scale(-1, 1);
    g.drawImage(bogen, sx, sy, 72, 104, 0, 0, 72, 104); g.restore();
  }

  // ---- Ein Bild ----
  const szene = leinwand(BREIT, HOCH), rahmen = leinwand(BREIT, HOCH), vorn = schau.getContext('2d');
  const raute = (g, k, c) => eck(g, [B(k[0], k[1]), B(k[0] + 1, k[1]), B(k[0] + 1, k[1] + 1), B(k[0], k[1] + 1)], c);
  let zuletzt = '';
  function male(immer) {
    const g = szene.g, h = haltung(), hell = ueber && ueber !== 'marcel' ? ueber : gewaehlt, blitz = kachelBlitz && jetzt - kachelBlitz[1] < 0.35;
    const stern = funkeln && jetzt - funkeln.seit < 0.7 ? Math.floor((jetzt - funkeln.seit) / 0.14) : -1;
    const jetztig = [Math.floor(jetzt / RASTER), ...Object.values(h), f.outfit, hell, kachel, blitz, stern, abend, feier > jetzt, minute].join();
    if (!immer && jetztig === zuletzt) return;
    zuletzt = jetztig;
    g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, BREIT, HOCH); g.drawImage(huelle.c, 0, 0);
    if (blitz) raute(g, kachelBlitz[0], 'rgba(255,233,168,.4)');
    if (kachel) { raute(g, kachel, 'rgba(255,255,255,.16)'); const p = [B(kachel[0], kachel[1]), B(kachel[0] + 1, kachel[1]), B(kachel[0] + 1, kachel[1] + 1), B(kachel[0], kachel[1] + 1)]; p.forEach((a, i) => { const b = p[(i + 1) % 4]; strich(g, a[0], a[1], b[0], b[1], '#fff6dc'); }); }
    const jetztBild = (o) => o.hol(o.ding === 'lampe' ? +abend : o.anzahl > 1 && !ruhig ? Math.floor(jetzt / o.takt + 0.001) % o.anzahl : 0);
    let da = false;
    for (const o of moebel) {
      if (!da && vorFigur(o)) { maleFigur(g, h); da = true; }
      g.drawImage(jetztBild(o), o.sx, o.sy);
    }
    if (!da) maleFigur(g, h);
    const licht = feier > jetzt && !ruhig ? festlicht(Math.floor(jetzt) % 4) : abend ? abendlicht : null;
    if (licht) { g.globalCompositeOperation = 'multiply'; g.drawImage(licht, 0, 0); g.globalCompositeOperation = 'lighter'; g.drawImage(schein, 0, 0); g.globalCompositeOperation = 'source-over'; }
    // Leuchtrahmen: eigene Ebene, aus der alles ausgeschnitten wird, was davor steht
    if (hell) {
      const r = rahmen.g, w = wand.filter((o) => o.ding === hell), m = moebel.filter((o) => o.ding === hell), ab = Math.max(-1, ...m.map((o) => moebel.indexOf(o)));
      r.globalCompositeOperation = 'source-over'; r.clearRect(0, 0, BREIT, HOCH);
      for (const o of [...w, ...m]) r.drawImage(o.rahmen, o.sx, o.sy);
      r.globalCompositeOperation = 'destination-out';
      moebel.forEach((o, i) => { if (o.ding !== hell && (w.length || i > ab)) r.drawImage(jetztBild(o), o.sx, o.sy); });
      if (w.length || !m.some(vorFigur)) maleFigur(r, h);
      g.drawImage(rahmen.c, 0, 0);
    }
    if (stern >= 0) { const r = [1, 3, 5, 3, 1][stern] || 0, { x, y } = funkeln; g.fillStyle = '#fffbe6'; g.fillRect(x - r, y, r * 2 + 1, 1); g.fillRect(x, y - r, 1, r * 2 + 1); if (r > 2) { g.fillRect(x - 1, y - 1, 3, 3); } }
    vorn.imageSmoothingEnabled = false; vorn.clearRect(0, 0, schau.width, schau.height); vorn.drawImage(szene.c, 0, 0, schau.width, schau.height);
  }
  function funkle() {
    const d = suche.filter((k) => !gesehen.has(k) && k !== gewaehlt);
    if (!d.length) return;
    const k = d[(Math.random() * d.length) | 0], o = [...wand, ...moebel].find((m) => m.ding === k);
    for (let i = 0; i < 40; i++) { const x = (Math.random() * o.w) | 0, y = (Math.random() * o.h * 0.6) | 0; if (o.maske[y * o.w + x]) { funkeln = { x: o.sx + x, y: o.sy + y, seit: jetzt }; return; } }
  }

  // ---- Größe: ganze Vielfache der Kunstpixel, solange der Platz gut genutzt ist ----
  function groesse() {
    const platz = buehne.clientWidth, dpr = window.devicePixelRatio || 1, hoehe = platz > 700 ? Math.max(420, innerHeight - 96) : 1e4;
    const ziel = Math.min(platz, hoehe * BREIT / HOCH, BREIT * 2.4), k = ziel * dpr / BREIT;
    let ganz = Math.round(k);
    if (ganz > k && (ganz / k > 1.06 || ganz * BREIT / dpr > platz + 1)) ganz--;
    const passt = ganz >= 1 && ganz / k > 0.84, s = passt ? ganz : Math.min(6, Math.ceil(k) * 2), css = passt ? ganz * BREIT / dpr : ziel;
    if (schau.width !== BREIT * s) { schau.width = BREIT * s; schau.height = HOCH * s; }
    schau.style.width = css + 'px'; schau.style.height = css * HOCH / BREIT + 'px';
    if (jetzt) male(true);
    setzeBlase();
  }

  // ---- Takt: im Stehen acht Bilder pro Sekunde, beim Gehen flüssig ----
  let gemalt = 0, vorher = 0, naechstesFunkeln = 4;
  function takt(ms) {
    requestAnimationFrame(takt);
    if (document.hidden) { vorher = ms; return; }
    const dt = Math.min(0.1, (ms - vorher) / 1000); vorher = ms; jetzt += dt;
    if (f.tut === 'geh') schritt(dt);
    if (!blase.hidden && jetzt > blaseWeg) blase.hidden = true;
    if (!ruhig && jetzt > naechstesFunkeln) { funkle(); naechstesFunkeln = jetzt + 2.4; }
    if (!ruhig && f.tut === 'steh' && jetzt - wach > 16 && jetzt - wach < 240 && jetzt - f.seit > 13) { for (let i = 0; i < 20; i++) { const x = (Math.random() * N) | 0, y = 1 + ((Math.random() * (N - 2)) | 0); if (frei(x, y)) { gewaehlt = null; geh(x, y, nachVorn); break; } } }
    if (f.tut !== 'geh' && jetzt - gemalt < 0.12) return;
    gemalt = jetzt; male();
  }

  function los() {
    document.documentElement.classList.add('zimmer-an');
    zeigeArtikel('start');
    jetzt = 0.01; groesse();
    addEventListener('resize', groesse);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(groesse);
    const wunsch = decodeURIComponent(location.hash.slice(1));
    const gruss = () => { f.richtung = 'SO'; f.tut = ruhig ? 'steh' : 'wink'; f.seit = jetzt; sag(artikel.start.dataset.spruch, 5); };
    if (DINGE[wunsch] && artikel[wunsch]) { f.x = 4.5; f.y = 7.5; waehle(wunsch); }
    else if (ruhig) { f.x = 4.5; f.y = 7.5; gruss(); }
    else geh(4, 7, gruss);
    addEventListener('hashchange', () => { const d = decodeURIComponent(location.hash.slice(1)); if (DINGE[d] && d !== gewaehlt) waehle(d); });
    requestAnimationFrame((ms) => { vorher = ms; requestAnimationFrame(takt); });
  }
  if (bogen.complete && bogen.naturalWidth) los(); else bogen.addEventListener('load', los, { once: true });
})();
