# Allemansrätten – ut i naturen

Allemansrätten – ut i naturen is a learning app for children on [Skolappar](https://www.skolappar.org).

## Play it

**https://allemansratten.skolappar.org/** – free, no account, works on a tablet, a phone and a computer.
In the catalogue: https://www.skolappar.org/app/allemansratten

> Får man plocka blåbären? Tälta i skogen? Gå över någons tomt? Titta på bilden, välj bland tre kort och lär dig allemansrätten: rätten att vara i naturen och skyldigheten att ta hänsyn. Femton uppgifter i tre nivåer, idrott och hälsa åk 4–6.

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

Får man plocka blåbären? Tälta i skogen? Gå över någons tomt? Titta på bilden, välj bland tre kort och lär dig allemansrätten: rätten att vara i naturen och skyldigheten att ta hänsyn. Femton uppgifter i tre nivåer, idrott och hälsa åk 4–6.

![Allemansrätten – ut i naturen](public/kort.png)

**Spela:** https://allemansratten.skolappar.org · **På Skolappar:** [skolappar.org/app/allemansratten](https://www.skolappar.org/app/allemansratten) · öppen källkod (MIT)

## Om appen

Allemansrätten ger alla rätt att gå, rida, plocka bär och svamp, tälta en eller två nätter och bada i naturen – men den kräver också hänsyn. Appen tränar båda sidorna i femton ritade naturscener: blåbärsplockning, hemfridszonen kring ett hus, tältning, kvistar på levande träd, ridning på känslig mark, fågelbon under häckning, skräp efter picknicken, grindar i hagar, hund under 1 mars–20 augusti, eldning och brandrisk, naturreservatets egna föreskrifter, odlad mark, terrängkörning med motorfordon, fridlysta växter och vad allemansrätten egentligen betyder.

Varje uppgift är en bild, en fråga och tre svarskort. Rätt svar på första försöket ger en stjärna; fel svar kostar inget – eleven får en ledtråd, ser vilket kort som var rätt och försöker igen. Efter varje svar kommer en kort förklaring som säger varför. Frågorna är upplästa (inbyggda ljudfiler) och det finns en tydlig av/på-knapp för ljudet.

Tre nivåer: Får man? – Ta hänsyn – Kluriga fall. Fem uppgifter per nivå, femton stjärnor totalt, ingen timer och inget som tar slut.

Källor: Skolverkets kursplan i idrott och hälsa (Lgr22); Naturvårdsverket, Allemansrätten – vad säger lagen?; Naturvårdsverket och Länsstyrelserna om naturreservat, eldning och hundars tillsyn; terrängkörningslagen.

Gratis, utan konto, utan reklam och utan länkar ut.

## Läroplanen

Allemansrätten följer Lgr22 och tränar det här centrala innehållet:

- **Idrott och hälsa, åk 4–6 – Friluftsliv och utevistelse:** Rättigheter och skyldigheter i naturen enligt allemansrätten och dess tillämpning i praktiken. (IDH.4-6.2.3)

## Om Skolappar

Allemansrätten är en av apparna på [Skolappar](https://www.skolappar.org) – enkla pedagogiska appar som föräldrar bygger för att göra lärande tillgängligt för alla barn. Apparna följer svensk läroplan (Lgr22), är gratis att använda och är öppen källkod. Allemansrätten körs på [Shipholm](https://shipholm.com), som driftar appar på servrar i EU.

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
