/* Allemansrätten – ut i naturen. Rättigheter och skyldigheter enligt allemansrätten,
   idrott och hälsa åk 4–6 (Lgr22 IDH.4-6.2.3). 15 uppgifter i tre nivåer.
   All text som appen säger står här, så mp3.py kan spela in exakt samma meningar. */
(function () {
  var NIVAER = [
    { intro: "Nivå ett. Får man? Titta på bilden och välj rätt svar." },
    { intro: "Nivå två. Ta hänsyn. Vad gör du i skogen?" },
    { intro: "Nivå tre. Kluriga fall. Läs noga och välj." }
  ];

  var U = [
    { niva: 1, ritning: "blabar",
      fraga: "Du är i skogen och ser massor av blåbär. Får du plocka dem?",
      alt: ["Nej, bären ägs av markägaren", "Ja, du får plocka bär och svamp", "Bara om du frågar markägaren först"], r: 1,
      forklaring: "Allemansrätten ger alla rätt att plocka bär, svamp och vilda blommor som inte är fridlysta. Du behöver inte fråga, men du får bara ta så mycket att det finns kvar åt andra och åt djuren." },
    { niva: 1, ritning: "tomt",
      fraga: "Stigen slutar vid ett hus. Får du gå över tomten för att komma vidare?",
      alt: ["Nej, tomten är hemfridszon", "Ja, naturen är allas", "Ja, om du går snabbt"], r: 0,
      forklaring: "En tomt och en gårdsplan hör till hemmet och kallas hemfridszon. Där får du inte gå utan lov, även om det ser ut som natur runt huset." },
    { niva: 1, ritning: "talt",
      fraga: "Du vill tälta en natt i skogen. Får du sätta upp tältet?",
      alt: ["Nej, tält är alltid förbjudet", "Bara på en camping", "Ja, en eller två nätter om du inte stör"], r: 2,
      forklaring: "Du får tälta en eller två nätter på mark som inte kan skadas, en bit från hus och trädgårdar. I ett naturreservat kan det finnas egna regler, så läs skyltarna." },
    { niva: 1, ritning: "kvist",
      fraga: "Du behöver en pinne och vill bryta av en kvist från en björk. Får du det?",
      alt: ["Ja, en kvist gör ingenting", "Nej, du får inte skada levande träd", "Ja, om trädet är stort"], r: 1,
      forklaring: "Du får inte bryta kvistar, fälla träd eller ta näver från levande träd. Däremot får du plocka torra pinnar och grenar som redan ligger på marken." },
    { niva: 1, ritning: "rid",
      fraga: "Får du rida på en skogsstig?",
      alt: ["Ja, men inte på känslig mark", "Nej, ridning är förbjuden i skogen", "Bara på vintern när marken är frusen"], r: 0,
      forklaring: "Du får rida i naturen, men inte där marken lätt skadas, som på mjuk mossa, i unga planteringar eller på odlad mark. Rid också hänsynsfullt förbi människor och djur." },

    { niva: 2, ritning: "fagelbo",
      fraga: "Du hittar ett fågelbo med ägg i en buske. Vad gör du?",
      alt: ["Går därifrån och tittar på håll", "Tar en bild alldeles intill boet", "Flyttar boet till en säkrare plats"], r: 0,
      forklaring: "Fågelbon, ägg och fågelungar är fredade, så du får inte röra dem. Om du stannar vid boet kan fågeln överge äggen, och då kläcks de aldrig. Titta på avstånd och gå vidare." },
    { niva: 2, ritning: "skrap",
      fraga: "Efter picknicken ligger servetter och äppleskrutt kvar på stenen. Vad gör du?",
      alt: ["Gräver ner skräpet", "Lämnar det, det förmultnar", "Tar med allt hem"], r: 2,
      forklaring: "Nedskräpning är förbjuden, och även frukt och matrester lockar djur till platser där de inte borde vara. Ta med dig allt du har haft med dig." },
    { niva: 2, ritning: "grind",
      fraga: "Du går genom en hage och kommer fram till en stängd grind. Vad gör du?",
      alt: ["Stänger grinden efter dig", "Låter grinden stå öppen", "Klättrar över staketet"], r: 0,
      forklaring: "Djurägaren räknar med att grinden hålls stängd så att djuren inte rymmer. Öppna, gå igenom och stäng efter dig. Lämna också staketet som du hittade det." },
    { niva: 2, ritning: "hund",
      fraga: "Det är mars och du har hunden med dig i skogen där det finns vilt. Vad gäller?",
      alt: ["Hunden får springa fritt", "Håll hunden nära och under uppsikt", "Lämna hunden vid bilen"], r: 1,
      forklaring: "Mellan första mars och tjugonde augusti har viltet ungar. Då ska hunden hållas under sådan uppsikt att den inte kan skada eller störa djuren, i praktiken nära dig eller i koppel." },
    { niva: 2, ritning: "eld",
      fraga: "Du vill grilla i skogen en torr sommardag. Vad gör du först?",
      alt: ["Gör upp en stor eld så den syns", "Kolla brandrisken, elda på grus", "Eldar under en stor gran"], r: 1,
      forklaring: "Kolla alltid brandrisken och om kommunen har eldningsförbud. Elda på grus, sand eller en befintlig eldplats, aldrig direkt på berghäll som spricker, och släck ordentligt med vatten." },

    { niva: 3, ritning: "reservat",
      fraga: "I ett naturreservat står en skylt: Tältning förbjuden. Vad gäller?",
      alt: ["Allemansrätten gäller alltid", "Skylten är bara ett förslag", "Skyltens regel gäller före allemansrätten"], r: 2,
      forklaring: "Ett naturreservat skyddas av särskilda regler, och de kan vara strängare än allemansrätten. Skyltarna vid ingången berättar vad som gäller just där, och dem följer du." },
    { niva: 3, ritning: "odling",
      fraga: "En bonde har plöjt och sått en åker. Får du gena över den?",
      alt: ["Nej, odlad mark får du inte gå på", "Ja, om ingen ser dig", "Ja, om det är torrt väder"], r: 0,
      forklaring: "Odlad mark och plantskolor får du inte gå in på, för där kan du förstöra ett helt års arbete. Gå runt åkern i stället, även om vägen blir längre." },
    { niva: 3, ritning: "motor",
      fraga: "Det är sommar och du vill köra motorcykel på en skogsstig. Får du det?",
      alt: ["Ja, om du kör sakta", "Nej, motorfordon i terräng är förbjudet", "Ja, om du har hjälm på dig"], r: 1,
      forklaring: "På barmark är det förbjudet att köra motorfordon i terrängen, med några få undantag som skogsarbete och räddning. En skogsstig är terräng, och körningen skadar marken och stör djuren." },
    { niva: 3, ritning: "blomster",
      fraga: "Du vill plocka en bukett av en vacker växt du inte känner igen. Vad gör du?",
      alt: ["Plockar, det växer ju mycket", "Kollar först om växten är fridlyst", "Tar hela plantan med rötterna"], r: 1,
      forklaring: "Många vilda växter är fridlysta och får inte plockas alls. I naturreservat kan till och med allt plockande vara förbjudet. Kolla reglerna först, och ta bara enstaka blommor där det är tillåtet." },
    { niva: 3, ritning: "sjalva",
      fraga: "Vad betyder allemansrätten egentligen?",
      alt: ["Att du får göra vad du vill i naturen", "Att bara markägaren får vara i skogen", "Att du får vara i naturen men måste ta hänsyn"], r: 2,
      forklaring: "Allemansrätten är både en rättighet och en skyldighet. Du får röra dig fritt i naturen, men du måste ta hänsyn till djur, växter, markägare och andra människor. Grundregeln är enkel: inte störa, inte förstöra." }
  ];

  window.AR = {
    UPPGIFTER: U,
    NIVAER: NIVAER,
    RATT: "Rätt!",
    FEL1: "Nästan. Tänk på vad allemansrätten säger om att ta hänsyn och prova igen.",
    FEL2: "Inte riktigt. Rätt svar pulserar nu.",
    NIVA_KLAR: "Snyggt! Nu går vi vidare till nästa nivå.",
    ALLA_KLARA: "Alla nivåer är klara!",
    SLUT_RAD: "Du kan allemansrätten – rätten att vara i naturen och skyldigheten att ta hänsyn."
  };
})();
