/* Allemansrätten – spel. Rättigheter och skyldigheter i naturen, idrott och hälsa åk 4–6. */
(function () {
  "use strict";
  var D = window.AR;
  var S = { niva: 1, idx: 0, stjarnor: 0, nivaStart: 0, fel: 0, svarad: false, ljud: true };

  var $ = function (id) { return document.getElementById(id); };
  var hudniva = $("hudniva"), hudupg = $("hudupg"), hudstjarnor = $("hudstjarnor");
  var fragrad = $("fragrad"), scen = $("scen"), svar = $("svar"), forklaring = $("forklaring");
  var ljudknapp = $("ljudknapp");

  /* Dubbeltryck: ett andra tryck inom 450 ms efter ett godkänt tryck, eller efter att skärmen
     bytts, räknas inte. Ett fel kort som redan är markerat räknas inte igen. */
  var sparrTill = 0;
  function sparr(ms) { sparrTill = Date.now() + (ms || 450); }
  document.addEventListener("click", function (e) {
    var b = e.target && e.target.closest && e.target.closest("button");
    if (!b || b.id === "ljudknapp") return;
    if (Date.now() < sparrTill || b.classList.contains("fel")) {
      e.stopImmediatePropagation(); e.preventDefault(); return;
    }
    sparr();
  }, true);

  function prata(t) { if (S.ljud && typeof window.__rost === "function") window.__rost(t); }
  function tyst() { if (typeof window.__rostStopp === "function") window.__rostStopp(); }
  function skicka(namn, varde) { if (window.skolappar && window.skolappar.event) window.skolappar.event(namn, varde); }

  function items() { return D.UPPGIFTER.filter(function (u) { return u.niva === S.niva; }); }
  function nu() { return items()[S.idx]; }

  /* ---------- färger ---------- */
  var K = "#22303a", GR = "#3f6b46", GR2 = "#5d8a5f", JOR = "#8a6a45", L = "#d9e4d6",
    GUL = "#e8b53a", RED = "#b5493f", BLUE = "#4a7fa5", PAPER = "#fdf8ec", HIMMEL = "#e8f0e4";

  function svg(inner) { return '<svg viewBox="0 0 400 300" aria-hidden="true">' + inner + '</svg>'; }
  function txt(x, y, s, size, fill, weight) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + (size || 18) +
      '" font-weight="' + (weight || 400) + '" fill="' + (fill || K) + '">' + s + '</text>';
  }
  function botten(y) { return '<rect x="0" y="' + y + '" width="400" height="' + (300 - y) + '" fill="' + L + '"/>'; }
  function tall(x, y, s) {
    s = s || 1;
    return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')">' +
      '<rect x="-5" y="-14" width="10" height="20" fill="' + JOR + '"/>' +
      '<path d="M0 -84 L30 -34 H-30 Z" fill="' + GR + '"/>' +
      '<path d="M0 -62 L38 -8 H-38 Z" fill="' + GR2 + '"/>' +
      '<path d="M0 -42 L46 12 H-46 Z" fill="' + GR + '"/></g>';
  }
  function lov(x, y, s, f) {
    s = s || 1; f = f || GR2;
    return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')">' +
      '<rect x="-5" y="-26" width="10" height="30" fill="' + JOR + '"/>' +
      '<circle cx="0" cy="-46" r="30" fill="' + f + '"/></g>';
  }
  function person(x, y, s, f) {
    s = s || 1; f = f || BLUE;
    return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')">' +
      '<circle cx="0" cy="-42" r="11" fill="#f0c9a0" stroke="' + K + '" stroke-width="2"/>' +
      '<path d="M-12 -32 q12 -8 24 0 l6 30 h-36 Z" fill="' + f + '"/>' +
      '<rect x="-8" y="-2" width="7" height="22" fill="' + K + '"/>' +
      '<rect x="2" y="-2" width="7" height="22" fill="' + K + '"/></g>';
  }
  function svamp(x, y, s, f) {
    s = s || 1; f = f || RED;
    return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')">' +
      '<rect x="-5" y="-14" width="10" height="16" rx="3" fill="' + PAPER + '"/>' +
      '<path d="M-16 -14 a16 12 0 0 1 32 0 Z" fill="' + f + '"/>' +
      '<circle cx="-6" cy="-19" r="3" fill="' + PAPER + '"/><circle cx="7" cy="-21" r="2.5" fill="' + PAPER + '"/></g>';
  }
  function blomma(x, y, s, f) {
    s = s || 1; f = f || GUL;
    var o = '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')"><line x1="0" y1="0" x2="0" y2="-30" stroke="' + GR + '" stroke-width="3"/>';
    for (var i = 0; i < 5; i++) {
      var a = i * 72 * Math.PI / 180;
      o += '<circle cx="' + (Math.cos(a) * 8).toFixed(1) + '" cy="' + (-30 + Math.sin(a) * 8).toFixed(1) + '" r="6" fill="' + f + '"/>';
    }
    return o + '<circle cx="0" cy="-30" r="5" fill="' + K + '"/></g>';
  }

  /* ---------- ritningar ---------- */
  function blabarSvg() {
    var s = botten(214);
    s += '<rect x="0" y="0" width="400" height="214" fill="' + HIMMEL + '"/>' + botten(214);
    s += '<path d="M40 214 q60 -34 120 0 Z" fill="' + GR + '"/>';
    s += '<circle cx="96" cy="196" r="26" fill="' + GR2 + '"/><circle cx="140" cy="202" r="20" fill="' + GR + '"/>';
    var pts = [[84, 186], [102, 192], [120, 184], [136, 198], [94, 206], [116, 208], [146, 192]];
    pts.forEach(function (p) { s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="5" fill="' + BLUE + '"/>'; });
    s += person(250, 232, 1.1, BLUE);
    s += '<path d="M276 206 h44 l-6 26 h-32 Z" fill="' + JOR + '"/>';
    s += '<path d="M276 206 q22 -14 44 0" stroke="' + JOR + '" stroke-width="4" fill="none"/>';
    s += '<circle cx="288" cy="204" r="4" fill="' + BLUE + '"/><circle cx="300" cy="200" r="4" fill="' + BLUE + '"/>';
    s += txt(200, 282, "blåbär i skogen", 18);
    return svg(s);
  }

  function tomtSvg() {
    var s = '<rect x="0" y="0" width="400" height="214" fill="' + HIMMEL + '"/>' + botten(214);
    s += '<rect x="212" y="86" width="150" height="108" fill="' + PAPER + '" stroke="' + K + '" stroke-width="3"/>';
    s += '<path d="M202 88 L287 34 L372 88 Z" fill="' + RED + '"/>';
    s += '<rect x="272" y="136" width="34" height="58" fill="' + JOR + '"/>';
    s += '<rect x="228" y="108" width="30" height="26" fill="' + BLUE + '" stroke="' + K + '" stroke-width="2"/>';
    s += '<rect x="322" y="108" width="30" height="26" fill="' + BLUE + '" stroke="' + K + '" stroke-width="2"/>';
    for (var i = 0; i < 6; i++) s += '<rect x="' + (14 + i * 26) + '" y="176" width="9" height="40" fill="' + PAPER + '" stroke="' + K + '" stroke-width="2"/>';
    s += '<line x1="14" y1="186" x2="170" y2="186" stroke="' + K + '" stroke-width="4"/>';
    s += '<line x1="14" y1="204" x2="170" y2="204" stroke="' + K + '" stroke-width="4"/>';
    s += person(150, 232, 1.05, BLUE);
    s += txt(200, 282, "huset och tomten", 18);
    return svg(s);
  }

  function taltSvg() {
    var s = '<rect x="0" y="0" width="400" height="214" fill="#dfe9dc"/>' + botten(214);
    s += '<circle cx="330" cy="60" r="22" fill="' + PAPER + '"/>';
    s += tall(52, 212, 0.9) + tall(350, 208, 0.75);
    s += '<path d="M130 214 L200 96 L270 214 Z" fill="' + GUL + '" stroke="' + K + '" stroke-width="3"/>';
    s += '<path d="M200 96 L200 214" stroke="' + K + '" stroke-width="3"/>';
    s += '<path d="M200 118 L228 214 H200 Z" fill="' + JOR + '"/>';
    s += '<path d="M96 214 h220" stroke="' + K + '" stroke-width="4"/>';
    s += '<path d="M300 200 q10 -16 20 0" stroke="' + GR + '" stroke-width="3" fill="none"/>';
    s += txt(200, 282, "tält i naturen", 18);
    return svg(s);
  }

  function kvistSvg() {
    var s = '<rect x="0" y="0" width="400" height="214" fill="' + HIMMEL + '"/>' + botten(214);
    s += '<rect x="176" y="70" width="22" height="150" fill="' + PAPER + '" stroke="' + K + '" stroke-width="3"/>';
    /* björkens svarta streck på den vita stammen */
    [[177, 86, 11, 4], [187, 102, 10, 5], [177, 126, 8, 3], [183, 146, 14, 5], [177, 170, 12, 4], [188, 190, 9, 3]].forEach(function (b) {
      s += '<rect x="' + b[0] + '" y="' + b[1] + '" width="' + b[2] + '" height="' + b[3] + '" rx="1.5" fill="' + K + '"/>';
    });
    s += '<path d="M198 120 q52 -18 70 -52" stroke="' + JOR + '" stroke-width="9" fill="none" stroke-linecap="round"/>';
    s += '<path d="M240 96 q18 -6 26 -20" stroke="' + GR + '" stroke-width="4" fill="none"/>';
    s += '<circle cx="212" cy="104" r="18" fill="' + GR2 + '"/><circle cx="246" cy="76" r="16" fill="' + GR + '"/>';
    s += person(120, 232, 1.1, RED);
    s += '<path d="M132 196 q24 -22 42 -42" stroke="' + K + '" stroke-width="5" fill="none" stroke-linecap="round"/>';
    s += txt(200, 282, "en kvist på ett träd", 18);
    return svg(s);
  }

  function ridSvg() {
    var s = '<rect x="0" y="0" width="400" height="214" fill="' + HIMMEL + '"/>' + botten(214);
    s += tall(44, 210, 0.8) + tall(348, 206, 0.7);
    s += '<path d="M40 250 q120 -30 320 -6" stroke="' + JOR + '" stroke-width="26" fill="none" stroke-linecap="round" opacity="0.55"/>';
    s += '<ellipse cx="196" cy="176" rx="74" ry="30" fill="' + JOR + '"/>';
    /* hals, huvud med mule nedåt framåt, öra och svans */
    s += '<path d="M248 162 L282 110 L304 118 L274 174 Z" fill="' + JOR + '"/>';
    s += '<ellipse cx="306" cy="124" rx="25" ry="12" transform="rotate(32 306 124)" fill="' + JOR + '"/>';
    s += '<path d="M286 108 L292 92 L299 110 Z" fill="' + JOR + '"/>';
    s += '<circle cx="302" cy="117" r="2.5" fill="' + K + '"/>';
    s += '<path d="M124 166 q-22 10 -20 44" stroke="' + JOR + '" stroke-width="9" fill="none" stroke-linecap="round"/>';
    s += '<rect x="140" y="196" width="12" height="34" fill="' + JOR + '"/><rect x="170" y="200" width="12" height="30" fill="' + JOR + '"/>';
    s += '<rect x="226" y="198" width="12" height="32" fill="' + JOR + '"/><rect x="250" y="196" width="12" height="34" fill="' + JOR + '"/>';
    s += person(188, 160, 0.95, RED);
    s += txt(200, 282, "rida på stigen", 18);
    return svg(s);
  }

  function fagelboSvg() {
    var s = '<rect x="0" y="0" width="400" height="214" fill="' + HIMMEL + '"/>' + botten(214);
    s += '<circle cx="200" cy="150" r="96" fill="' + GR + '"/>';
    s += '<circle cx="132" cy="120" r="46" fill="' + GR2 + '"/><circle cx="268" cy="126" r="50" fill="' + GR2 + '"/>';
    s += '<circle cx="200" cy="186" r="42" fill="' + GR2 + '"/>';
    s += '<ellipse cx="200" cy="140" rx="46" ry="26" fill="' + JOR + '"/>';
    s += '<ellipse cx="200" cy="134" rx="36" ry="17" fill="#6b4c2a"/>';
    s += '<ellipse cx="188" cy="132" rx="9" ry="11" fill="' + PAPER + '"/><ellipse cx="208" cy="130" rx="9" ry="11" fill="' + PAPER + '"/><ellipse cx="200" cy="144" rx="9" ry="11" fill="#f2e6c8"/>';
    s += txt(200, 282, "ett fågelbo", 18);
    return svg(s);
  }

  function skrapSvg() {
    var s = botten(214);
    s += '<rect x="0" y="0" width="400" height="214" fill="' + HIMMEL + '"/>' + botten(214);
    s += '<path d="M70 214 q130 -40 280 -10 v40 h-280 Z" fill="#b9b3a4"/>';
    s += '<rect x="150" y="164" width="66" height="46" rx="6" fill="' + PAPER + '" stroke="' + K + '" stroke-width="2"/>';
    s += '<rect x="232" y="180" width="34" height="30" rx="4" fill="' + PAPER + '" stroke="' + K + '" stroke-width="2"/>';
    s += '<path d="M240 180 l8 -14 h10 l8 14" fill="' + PAPER + '" stroke="' + K + '" stroke-width="2"/>';
    s += '<path d="M282 206 q14 -18 28 0 q-14 14 -28 0 Z" fill="#d9c48f" stroke="' + K + '" stroke-width="2"/>';
    s += '<path d="M286 206 q10 -8 20 0" stroke="' + RED + '" stroke-width="3" fill="none"/>';
    s += '<rect x="118" y="196" width="26" height="18" rx="3" fill="' + RED + '" opacity="0.8"/>';
    s += txt(200, 282, "efter picknicken", 18);
    return svg(s);
  }

  function grindSvg() {
    var s = '<rect x="0" y="0" width="400" height="214" fill="' + HIMMEL + '"/>' + botten(214);
    s += '<line x1="20" y1="170" x2="150" y2="170" stroke="' + JOR + '" stroke-width="8"/>';
    s += '<line x1="250" y1="170" x2="380" y2="170" stroke="' + JOR + '" stroke-width="8"/>';
    s += '<rect x="20" y="170" width="10" height="60" fill="' + JOR + '"/><rect x="140" y="170" width="10" height="60" fill="' + JOR + '"/>';
    s += '<rect x="250" y="170" width="10" height="60" fill="' + JOR + '"/><rect x="370" y="170" width="10" height="60" fill="' + JOR + '"/>';
    s += '<g><rect x="152" y="176" width="98" height="10" fill="' + PAPER + '" stroke="' + K + '" stroke-width="2"/>';
    s += '<rect x="152" y="200" width="98" height="10" fill="' + PAPER + '" stroke="' + K + '" stroke-width="2"/>';
    s += '<line x1="170" y1="176" x2="170" y2="210" stroke="' + K + '" stroke-width="3"/><line x1="232" y1="176" x2="232" y2="210" stroke="' + K + '" stroke-width="3"/>';
    s += '<line x1="152" y1="182" x2="250" y2="204" stroke="' + K + '" stroke-width="3"/></g>';
    s += '<circle cx="246" cy="196" r="6" fill="' + GUL + '" stroke="' + K + '" stroke-width="2"/>';
    s += txt(200, 282, "grinden i hagen", 18);
    return svg(s);
  }

  function hundSvg() {
    var s = '<rect x="0" y="0" width="400" height="214" fill="' + HIMMEL + '"/>' + botten(214);
    s += tall(340, 206, 0.7);
    s += '<g opacity="0.85"><ellipse cx="316" cy="150" rx="26" ry="14" fill="' + JOR + '"/>';
    s += '<path d="M338 144 q10 -22 16 -30" stroke="' + JOR + '" stroke-width="6" fill="none"/>';
    s += '<rect x="298" y="160" width="5" height="26" fill="' + JOR + '"/><rect x="322" y="160" width="5" height="26" fill="' + JOR + '"/></g>';
    s += '<ellipse cx="150" cy="196" rx="42" ry="18" fill="' + JOR + '"/>';
    s += '<circle cx="192" cy="180" r="18" fill="' + JOR + '"/>';
    s += '<path d="M182 166 l-6 -14 l14 8 Z" fill="' + JOR + '"/>';
    s += '<circle cx="198" cy="178" r="2.5" fill="' + K + '"/>';
    s += '<path d="M204 186 q10 4 12 -4" stroke="' + K + '" stroke-width="3" fill="none"/>';
    s += '<path d="M112 196 q-22 -8 -30 -26" stroke="' + JOR + '" stroke-width="8" fill="none" stroke-linecap="round"/>';
    s += '<path d="M176 204 v22 M158 206 v20" stroke="' + JOR + '" stroke-width="7"/>';
    s += person(70, 236, 1.1, BLUE);
    s += '<path d="M96 200 q40 6 62 -6" stroke="' + RED + '" stroke-width="4" fill="none" stroke-dasharray="7 5"/>';
    s += txt(200, 282, "hunden i skogen", 18);
    return svg(s);
  }

  function eldSvg() {
    var s = '<rect x="0" y="0" width="400" height="214" fill="' + HIMMEL + '"/>' + botten(214);
    s += tall(50, 208, 0.8) + tall(348, 210, 0.85);
    s += '<ellipse cx="200" cy="212" rx="86" ry="22" fill="#c9c3b2"/>';
    for (var i = 0; i < 9; i++) {
      var a = i * 40 * Math.PI / 180;
      s += '<circle cx="' + (200 + Math.cos(a) * 56).toFixed(1) + '" cy="' + (206 + Math.sin(a) * 16).toFixed(1) + '" r="9" fill="#9a9486"/>';
    }
    s += '<path d="M168 206 l64 -12 M164 196 l64 12" stroke="' + JOR + '" stroke-width="7" stroke-linecap="round"/>';
    s += '<path d="M200 196 q-18 -22 -4 -44 q4 14 12 20 q-2 -18 10 -30 q10 26 2 44 q-8 16 -20 10 Z" fill="' + GUL + '"/>';
    s += '<path d="M200 190 q-8 -12 0 -24 q8 12 0 24 Z" fill="' + RED + '"/>';
    s += '<rect x="150" y="150" width="100" height="6" rx="3" fill="' + K + '"/>';
    s += txt(200, 282, "grillplatsen", 18);
    return svg(s);
  }

  function reservatSvg() {
    var s = '<rect x="0" y="0" width="400" height="214" fill="' + HIMMEL + '"/>' + botten(214);
    s += tall(70, 208, 0.75) + tall(330, 210, 0.8);
    s += '<rect x="120" y="76" width="160" height="120" rx="6" fill="' + PAPER + '" stroke="' + K + '" stroke-width="4"/>';
    s += '<rect x="192" y="196" width="16" height="52" fill="' + JOR + '"/>';
    s += txt(200, 108, "NATURRESERVAT", 15, K, 700);
    s += '<path d="M200 128 L200 176" stroke="' + K + '" stroke-width="3" opacity="0.5"/>';
    s += '<path d="M160 152 L240 152 L200 118 Z" fill="none" stroke="' + RED + '" stroke-width="5"/>';
    s += '<line x1="152" y1="186" x2="248" y2="122" stroke="' + RED + '" stroke-width="7" stroke-linecap="round"/>';
    s += txt(200, 282, "skylten vid ingången", 18);
    return svg(s);
  }

  function odlingSvg() {
    var s = '<rect x="0" y="0" width="400" height="214" fill="' + HIMMEL + '"/>' + botten(214);
    /* åkern slutar vid x = 290; personen står på gräset bredvid och går runt */
    s += '<path d="M0 150 h290 v90 H0 Z" fill="#8a6a45"/>';
    for (var i = 0; i < 4; i++) {
      s += '<path d="M' + (10 + i * 72) + ' 240 L' + (40 + i * 72) + ' 152" stroke="#6b4c2a" stroke-width="8"/>';
    }
    for (var r = 0; r < 3; r++) {
      for (var c = 0; c < 4; c++) {
        var x = 32 + c * 70 + r * 8, y = 178 + r * 28;
        s += '<path d="M' + x + ' ' + y + ' q-10 -14 0 -22 M' + x + ' ' + y + ' q10 -14 0 -22" stroke="' + GR2 + '" stroke-width="4" fill="none"/>';
      }
    }
    s += person(345, 214, 1.0, BLUE);
    s += txt(200, 282, "en nyplöjd åker", 18);
    return svg(s);
  }

  function motorSvg() {
    var s = '<rect x="0" y="0" width="400" height="214" fill="' + HIMMEL + '"/>' + botten(214);
    s += tall(56, 208, 0.8) + tall(340, 206, 0.7);
    s += '<path d="M40 258 q140 -44 330 -14" stroke="' + JOR + '" stroke-width="24" fill="none" opacity="0.5"/>';
    s += '<circle cx="150" cy="200" r="30" fill="' + K + '"/><circle cx="150" cy="200" r="14" fill="' + L + '"/>';
    s += '<circle cx="266" cy="200" r="30" fill="' + K + '"/><circle cx="266" cy="200" r="14" fill="' + L + '"/>';
    s += '<path d="M150 200 L196 168 h56 l14 32" stroke="' + RED + '" stroke-width="14" fill="none" stroke-linejoin="round"/>';
    s += '<path d="M196 168 l-10 -26 h34 l8 26" fill="' + RED + '"/>';
    s += '<path d="M206 142 h26" stroke="' + K + '" stroke-width="5"/>';
    s += person(228, 168, 0.8, K);
    s += txt(200, 282, "motorcykel på stigen", 18);
    return svg(s);
  }

  function blomsterSvg() {
    var s = '<rect x="0" y="0" width="400" height="214" fill="' + HIMMEL + '"/>' + botten(214);
    s += blomma(70, 236, 1.2, "#c9a6d8") + blomma(126, 244, 1.0, PAPER) + blomma(272, 238, 1.15, GUL);
    s += blomma(322, 246, 0.9, "#e0a0a0") + blomma(364, 238, 1.1, "#c9a6d8");
    s += person(196, 232, 1.1, GR);
    /* armen håller fram en liten bukett */
    s += '<path d="M210 196 q16 -10 26 -26" stroke="' + K + '" stroke-width="5" fill="none" stroke-linecap="round"/>';
    s += '<path d="M236 170 l-6 -16 M236 170 l2 -18 M236 170 l9 -14" stroke="' + GR + '" stroke-width="2.5" stroke-linecap="round"/>';
    s += '<circle cx="230" cy="152" r="6" fill="#c9a6d8"/><circle cx="239" cy="149" r="6" fill="#e0a0a0"/><circle cx="246" cy="155" r="6" fill="' + PAPER + '" stroke="' + L + '"/>';
    s += '<circle cx="230" cy="152" r="2" fill="' + K + '"/><circle cx="239" cy="149" r="2" fill="' + K + '"/><circle cx="246" cy="155" r="2" fill="' + K + '"/>';
    s += txt(200, 282, "en bukett vilda blommor", 18);
    return svg(s);
  }

  function sjalvaSvg() {
    var s = '<rect x="0" y="0" width="400" height="214" fill="' + HIMMEL + '"/>' + botten(214);
    s += tall(58, 208, 0.85) + tall(340, 208, 0.9) + lov(120, 208, 0.8) + lov(290, 210, 0.7);
    s += person(200, 232, 1.25, BLUE);
    s += '<rect x="140" y="60" width="120" height="52" rx="8" fill="' + PAPER + '" stroke="' + K + '" stroke-width="3"/>';
    s += txt(200, 84, "ALLEMANS-", 14, K, 700) + txt(200, 102, "RÄTTEN", 14, K, 700);
    s += '<path d="M200 112 v26" stroke="' + K + '" stroke-width="3" stroke-dasharray="5 5"/>';
    s += '<path d="M120 214 q80 -26 160 0" stroke="' + GR + '" stroke-width="6" fill="none"/>';
    s += txt(200, 282, "rättighet och skyldighet", 18);
    return svg(s);
  }

  function rita(u) {
    var r = u.ritning, h;
    if (r === "blabar") h = blabarSvg();
    else if (r === "tomt") h = tomtSvg();
    else if (r === "talt") h = taltSvg();
    else if (r === "kvist") h = kvistSvg();
    else if (r === "rid") h = ridSvg();
    else if (r === "fagelbo") h = fagelboSvg();
    else if (r === "skrap") h = skrapSvg();
    else if (r === "grind") h = grindSvg();
    else if (r === "hund") h = hundSvg();
    else if (r === "eld") h = eldSvg();
    else if (r === "reservat") h = reservatSvg();
    else if (r === "odling") h = odlingSvg();
    else if (r === "motor") h = motorSvg();
    else if (r === "blomster") h = blomsterSvg();
    else h = sjalvaSvg();
    scen.innerHTML = h;
  }

  /* ---------- spel ---------- */
  function blanda(n) {
    var a = [], i, j, t;
    for (i = 0; i < n; i++) a.push(i);
    for (i = n - 1; i > 0; i--) { j = Math.floor(Math.random() * (i + 1)); t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  function visa() {
    var u = nu();
    S.fel = 0; S.svarad = false;
    hudniva.textContent = "Nivå " + S.niva;
    hudupg.textContent = (S.idx + 1) + "/" + items().length;
    hudstjarnor.textContent = S.stjarnor + " ★";
    fragrad.textContent = u.fraga;
    forklaring.hidden = true; forklaring.textContent = "";
    $("nastarad").hidden = true;
    svar.innerHTML = "";
    rita(u);
    blanda(u.alt.length).forEach(function (i) {
      var b = document.createElement("button");
      b.className = "kort"; b.dataset.i = i; b.textContent = u.alt[i];
      b.setAttribute("aria-label", "Svar " + u.alt[i]);
      b.addEventListener("click", function () { svara(i); });
      svar.appendChild(b);
    });
    $("spela").scrollTop = 0;
    sparr();
    setTimeout(function () { prata(u.fraga); }, 600);
  }

  function markera(i, klass) {
    var b = svar.querySelector('[data-i="' + i + '"]');
    if (b) b.classList.add(klass);
  }

  function svara(i) {
    var u = nu();
    if (S.svarad) return;
    if (i === u.r) {
      S.svarad = true;
      if (S.fel === 0) S.stjarnor++;
      hudstjarnor.textContent = S.stjarnor + " ★";
      markera(i, "ratt");
      forklaring.textContent = u.forklaring; forklaring.hidden = false;
      $("nastarad").hidden = false;
      sparr();
      $("nasta").scrollIntoView({ block: "nearest" });
      prata(D.RATT + " " + u.forklaring);
    } else {
      var kort = svar.querySelector('[data-i="' + i + '"]');
      if (kort && kort.classList.contains("fel")) return;
      S.fel++;
      markera(i, "fel");
      if (S.fel === 1) prata(D.FEL1);
      else { markera(u.r, "puls"); prata(D.FEL2); }
    }
  }

  /* Nästa: rösten får tala klart tills barnet trycker. Efter nivå 3 kommer slutskärmen direkt. */
  function nasta() {
    if (!S.svarad) return;
    $("nastarad").hidden = true;
    S.svarad = false;
    tyst();
    S.idx++;
    if (S.idx < items().length) { visa(); return; }
    if (S.niva < 3) nivaKlar(); else slut();
  }

  function nivaKlar() {
    var n = items().length;
    $("spela").hidden = true;
    $("niva-titel").textContent = "Nivån är klar!";
    $("niva-stjarnor").textContent = n + " uppgifter gjorda · " + (S.stjarnor - S.nivaStart) + " av " + n + " stjärnor";
    $("niva-vidare").textContent = "Nästa nivå";
    $("nivaklar").hidden = false;
    sparr();
    prata(D.NIVA_KLAR);
  }

  function nastaNiva() {
    $("nivaklar").hidden = true;
    S.niva++; S.idx = 0; S.nivaStart = S.stjarnor;
    $("spela").hidden = false;
    visa();
    skicka("level", S.niva);
    prata(D.NIVAER[S.niva - 1].intro);
  }

  function slut() {
    $("spela").hidden = true;
    $("nivaklar").hidden = true;
    $("slutskarm").hidden = false;
    $("slut-stjarnor").textContent = "★ " + S.stjarnor + " av 15";
    sparr();
    prata(D.ALLA_KLARA + " " + D.SLUT_RAD);
    skicka("round_done", Math.round(S.stjarnor / 15 * 100));
  }

  function starta() {
    var ljud = S.ljud;
    S = { niva: 1, idx: 0, stjarnor: 0, nivaStart: 0, fel: 0, svarad: false, ljud: ljud };
    $("startskarm").hidden = true; $("nivaklar").hidden = true; $("slutskarm").hidden = true;
    $("spela").hidden = false;
    skicka("round_start");
    skicka("level", 1);
    visa();
    prata(D.NIVAER[0].intro);
  }

  $("nasta").addEventListener("click", nasta);
  $("niva-vidare").addEventListener("click", nastaNiva);
  document.querySelector("#startskarm .play").addEventListener("click", starta);
  $("spela-igen").addEventListener("click", function () { $("slutskarm").hidden = true; starta(); });

  ljudknapp.addEventListener("click", function () {
    S.ljud = !S.ljud;
    ljudknapp.textContent = S.ljud ? "🔊" : "🔇";
    ljudknapp.setAttribute("aria-label", S.ljud ? "Stäng av ljud" : "Sätt på ljud");
    if (!S.ljud) { tyst(); skicka("sound_off"); }
  });

  window.__spel = { get S() { return S; }, starta: starta, visa: visa, svara: svara, nasta: nasta, items: items, nu: nu };
})();
