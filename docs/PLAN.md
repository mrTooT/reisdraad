# Plan

## Voor wie

**Hoofddoelgroep:** de zelfstandige, avontuurlijke reiziger die drie weken of langer weggaat. Zoekt plekken buiten de standaardroute en geeft liever iets meer uit aan een bijzondere overnachting of ervaring. Leest sites als Reisjunk.

**Moet ook werken:** een reis van twee weken, bijvoorbeeld in Europa. Je vult dan zelf je bestemming in en gaat direct plannen. We maken hier in het begin geen eigen suggesties voor.

Bij twijfel kiezen we wat het beste is voor de lange reis.

**Eerste bestemmingen:** Japan, Colombia en Vietnam.

## Belofte

**Van "we willen lang weg" naar een keuze waar je achter staat.** Reisdraad laat zien welke bestemming past bij jouw maand, tijd en budget, wat er tegen pleit en waar dat op gebaseerd is.

De belangrijkste concurrent in Nederland is Polarsteps, niet Wanderlog. Zie [het onderzoek](ONDERZOEK.md).

## Wat ons anders maakt

1. **Hulp bij kiezen.** Eerlijke vergelijking, met nadelen. Geen eindeloze feed.
2. **Feiten met bron en datum.** AI legt uit, maar verzint geen feiten.
3. **Met smaak.** Minder bekende plekken en goede reisblogs, met de bron erbij.
4. **Gemaakt voor lange reizen.** Reistijd, tempo, rustdagen en seizoen tellen mee.

## Fases

Een reis is een geheel. Je kunt altijd terug, bijvoorbeeld van plannen naar kiezen, zonder iets kwijt te raken.

| Fase | Resultaat voor de reiziger | Status |
| --- | --- | --- |
| 1. Inspiratie | Een gekozen bestemming, met reden | Stories klaar |
| 2. Plannen | Een route per dag die je kunt verschuiven, met boeklinks | Eerste opzet in `stories/later` |
| 3. Onderweg | Vandaag: waarheen, wat doen, waar slapen, ook offline | Eerste opzet in `stories/later` |

### Inspiratie in stappen

- **1a, testbaar zonder AI:** Inspiratie 01 t/m 06, reisadvies (07), leestips (11), zelf zoeken (12) en meer bestemmingen (13). Laat dit aan vijf mensen zien.
- **1b, afmaken:** Inspiratie 08 t/m 10. Pas bouwen als mensen met 1a tot een keuze komen.

Het ontwerp loopt mee in [ONTWERP.md](ONTWERP.md). Kies de richting voor Inspiratie 02.

### Bewust niet in Inspiratie

- Boeklinks. Wie nog kiest, boekt niet, en Booking.com betaalt alleen bij een boeking in dezelfde sessie.
- Een feed met foto's en video's. Dat wint Instagram.
- Een account. Eerst waarde, dan pas inloggen.

## Keuzes

| Onderwerp | Keuze | Waarom |
| --- | --- | --- |
| App | React Router, server-rendered | Snel op mobiel en vindbaar in Google |
| Taal | `/nl` en `/en` in de URL | Duidelijk voor zoekmachines en deelbaar |
| Merk | Per taal ingesteld in `app/i18n/config.ts` | Een codebase voor Reisdraad en Wayloom |
| Database en inloggen | Neon Postgres en Neon Auth | Al gekoppeld, regio Frankfurt mogelijk |
| Hosting | Railway | Deploy na een merge naar `main` |
| Bestemmingsdata | Zelf samengesteld, met bron en controledatum | AI uit het geheugen is te vaak fout |
| Verdienen | Eenmalige reispas testen, affiliate erbij | Affiliate alleen levert per reis weinig op |
| Hotels | In Plannen, doorlinken per stop met datums ingevuld | Live boeken vraagt een contract met een partner |

## Van Reisdraad naar Wayloom

De Engelse teksten groeien vanaf het begin mee, maar `/en` geeft in productie een 404. Live zetten:

1. Laat de teksten nakijken door iemand die vloeiend Engels schrijft.
2. Zet `live: true` bij `en`.
3. Koppel het Wayloom-domein en voeg `hreflang` toe.

## Nog uit te zoeken

- Zijn de domeinen en merknamen Reisdraad en Wayloom vrij?
- Welke kaart- en plaatsendienst past qua prijs en voorwaarden?
- Welke hotelpartner accepteert een nieuwe app?
- Wat kost een AI-reisplan gemiddeld, en wat mag het kosten?
