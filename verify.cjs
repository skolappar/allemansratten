/* verify.cjs – Allemansrätten. Kör: node verify.cjs */
const fs = require("fs");
global.window = {};
require("./public/data.js");
const D = window.AR;
let fel = 0, n = 0;
const ok = (c, m) => { n++; if (!c) { fel++; console.log("FEL:", m); } };

ok(D.UPPGIFTER.length === 15, "15 uppgifter, fick " + D.UPPGIFTER.length);
for (const niva of [1, 2, 3]) {
  const u = D.UPPGIFTER.filter(x => x.niva === niva);
  ok(u.length === 5, "nivå " + niva + " har 5 uppgifter, fick " + u.length);
}
const fragor = new Set();
D.UPPGIFTER.forEach((u, i) => {
  ok(u.alt.length === 3, "uppgift " + (i + 1) + " har tre alternativ");
  ok(u.r >= 0 && u.r < 3, "uppgift " + (i + 1) + " har rätt index");
  ok(new Set(u.alt).size === 3, "uppgift " + (i + 1) + " har tre olika alternativ");
  ok(!!u.forklaring && u.forklaring.length > 60, "uppgift " + (i + 1) + " har förklaring på minst 60 tecken");
  ok(!!u.ritning, "uppgift " + (i + 1) + " har ritning");
  ok(u.fraga.includes("?"), "uppgift " + (i + 1) + " är en fråga");
  ok(u.alt[u.r].length <= 46, "uppgift " + (i + 1) + ": rätt svar ryms på ett kort");
  fragor.add(u.fraga);
  ok(!u.fraga.toLowerCase().includes(u.alt[u.r].toLowerCase()), "uppgift " + (i + 1) + ": frågan avslöjar svaret");
});
ok(fragor.size === 15, "15 unika frågor, fick " + fragor.size);

// ritningar som app.js kan rita
const app = fs.readFileSync("./public/app.js", "utf8");
const ritningar = new Set(D.UPPGIFTER.map(u => u.ritning));
ritningar.forEach(r => {
  ok(app.includes("function " + r + "Svg"), "app.js saknar " + r + "Svg");
});

// fakta – rätt svar ska vara det som står i facit, inte bara index 0
const q = (t) => D.UPPGIFTER.find(u => u.fraga.includes(t));
const svar = (t) => q(t).alt[q(t).r];
ok(svar("massor av blåbär").includes("plocka bär och svamp"), "bär = fritt att plocka");
ok(svar("över tomten").includes("hemfridszon"), "tomt = hemfridszon");
ok(svar("tälta en natt").includes("en eller två nätter"), "tält = en eller två nätter");
ok(svar("bryta av en kvist").includes("levande träd"), "kvist = inte skada levande träd");
ok(svar("rida på en skogsstig").includes("känslig mark"), "ridning = inte på känslig mark");
ok(svar("fågelbo").includes("tittar på håll"), "fågelbo = titta på håll");
ok(svar("Efter picknicken").includes("med allt hem"), "skräp = ta med hem");
ok(svar("stängd grind").includes("Stänger grinden"), "grind = stäng efter dig");
ok(svar("hunden med dig").includes("under uppsikt"), "hund = under uppsikt 1/3–20/8");
ok(svar("grilla i skogen").includes("brandrisken"), "eld = kolla brandrisken");
ok(svar("Tältning förbjuden").includes("gäller före allemansrätten"), "reservat = skylten gäller");
ok(svar("plöjt och sått").includes("odlad mark"), "åker = inte gå på odlad mark");
ok(svar("motorcykel").includes("förbjudet"), "terrängkörning = förbjuden");
ok(svar("växt du inte känner igen").includes("fridlyst"), "okänd växt = kolla fridlysning");
ok(svar("betyder allemansrätten").includes("måste ta hänsyn"), "allemansrätten = rätt + hänsyn");

// röst: varje mening som sägs ska ha en fil
const lines = JSON.parse(fs.readFileSync("./public/ljud/lines.js", "utf8")
  .replace("window.__ROST = ", "").replace(/;\s*$/, ""));
const behov = [];
D.NIVAER.forEach(x => behov.push(x.intro));
D.UPPGIFTER.forEach(u => { behov.push(u.fraga); behov.push(D.RATT + " " + u.forklaring); });
[D.FEL1, D.FEL2, D.NIVA_KLAR, D.ALLA_KLARA + " " + D.SLUT_RAD].forEach(x => behov.push(x));
let saknas = 0;
for (const t of new Set(behov)) if (!lines[t]) { saknas++; console.log("SAKNAR RÖST:", t); }
ok(saknas === 0, "alla " + new Set(behov).size + " repliker har mp3, " + saknas + " saknas");

// kodkrav
const html = fs.readFileSync("./public/index.html", "utf8");
ok(!/speechSynthesis/.test(app + html), "ingen talsyntes i koden");
ok(html.indexOf("ljud/lines.js") < html.indexOf("ljud/rosten.js"), "lines.js före rosten.js");
ok(html.includes("kotten.js"), "kodsnutten finns");
ok(html.includes('lang="sv"'), "lang=sv");
const lankar = [...html.matchAll(/<a\s[^>]*href="([^"]+)"/g)].map(m => m[1]);
ok(lankar.filter(h => !h.startsWith("#") && !h.startsWith("./") && !h.startsWith("https://www.skolappar.org/")).length === 0, "inga länkar ut utom katalogen: " + lankar.join(","));
ok(fs.existsSync("./public/kort.png"), "kort.png finns");
["icon-192.png", "icon-512.png", "apple-touch-icon.png", "favicon-48.png", "site.webmanifest"].forEach(f =>
  ok(fs.existsSync("./public/" + f), "saknar " + f));

console.log(fel === 0 ? "ALLA " + n + " KONTROLLER OK" : fel + " fel av " + n);
process.exit(fel ? 1 : 0);
