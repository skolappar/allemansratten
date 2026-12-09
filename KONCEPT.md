# Allemansrätten – ut i naturen

**Mål:** en sak – eleven ska kunna allemansrätten i praktiken: vad man får göra i naturen och vilka
skyldigheter som följer med rätten.

**Målgrupp:** idrott och hälsa åk 4–6 (katalogband 3–6), spelbart från ca 9 år.

**Kärnmekanik:** en ritad naturscen (skog, åker, tältplats, grind, grillplats) + en fråga + tre
svarskort. Tryck på kortet som passar. Fel svar kostar inget: en ledtråd, sedan nytt försök. Rätt
svar på första försöket ger en stjärna. 15 uppgifter i tre nivåer, 15 stjärnor möjliga.

**Nivåer:**
1. *Får man?* – blåbär, tomt/hemfridszon, tältning, kvistar på levande träd, ridning.
2. *Ta hänsyn* – fågelbo, skräp, grind, hund 1 mars–20 augusti, eldning och brandrisk.
3. *Kluriga fall* – naturreservatets regler, odlad mark, terrängkörning, fridlysta växter,
   vad allemansrätten egentligen betyder.

**5-minuterssession:** 15 frågor à ca 20 sekunder, två korta nivåpauser, en slutskärm med stjärnor.

**Belöning barnet kan berätta om:** "Jag fick femton stjärnor och vet varför man inte får gå över
någons tomt eller tälta i ett naturreservat där det är förbjudet."

**Vad barnet lär:** allemansrättens innehåll (gå, rida, plocka bär och svamp, tälta en eller två
nätter, bada) och dess gränser (hemfridszon, odlad mark, levande träd, fågelbon, skräp, motorfordon,
fridlysta växter, reservatsföreskrifter), samt grundregeln "inte störa, inte förstöra".

**Lgr22:** IDH.4-6.2.3 "Rättigheter och skyldigheter i naturen enligt allemansrätten och dess
tillämpning i praktiken." (Idrott och hälsa, område 2.)

**Källor:** Skolverkets kursplan idrott och hälsa (Lgr22); Naturvårdsverket "Allemansrätten – vad
säger lagen?"; Naturvårdsverket/Länsstyrelserna om naturreservat, eldning och hundars tillsyn
1 mars–20 augusti; terrängkörningslagen.

**Varför iPad:** allt ritas i SVG (inga bildfiler, inga CDN), en skärm utan scroll, kort ≥72 px,
röst som mp3 med omni, ljudreglage, respekterar prefers-reduced-motion.

**Testplan (mätbar):**
- 1024×768, 768×1024, 390×844, 1440×900: `scrollHeight-innerHeight = 0`, `scrollWidth-innerWidth = 0`.
- Hela sessionen spelad med touch-event: 15 frågor, stjärnor räknas, fel svar ger ledtråd och nytt
  försök, nivå- och slutskärm fungerar.
- Alla 38 repliker har mp3 (omni), `grep -c speechSynthesis` = 0.
- Kortbild 1200×900 från ett spelmoment, inget pålagt.
- `node verify.cjs` grönt, inklusive faktakontroller av varje rätt svar.

**Validering (annan agent):** se nedan.
