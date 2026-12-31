# Plan

## Voor wie

Nederlanders die drie weken of langer op reis gaan en nu blogs, hotelsites, kaarten en een spreadsheet naast elkaar open hebben.

## Wat ons anders maakt dan Wanderlog

1. **Gemaakt voor lange reizen.** Reistijd, tempo, rustdagen en seizoen tellen mee in de route.
2. **Tips met bron.** Je ziet uit welke blog een idee komt en kunt doorklikken.
3. **Vandaag.** Onderweg een scherm: waar moet je heen, wat kun je doen, waar slaap je. Ook zonder internet.

Dit zijn aannames. Toets ze bij vijf mensen die net een lange reis hebben gemaakt of er een plannen.

## Versies

| Versie | Wat je ermee kunt | Stories |
| --- | --- | --- |
| 0.1 Plannen | Wensen invullen, bestemming kiezen, route per dag maken en schuiven | 01 t/m 06 |
| 0.2 Onderweg | Inloggen, reis bewaren, Vandaag-scherm, offline | 07 t/m 09 |
| 0.3 Bronnen en slapen | Tips uit blogs, links naar hotels | 10, 11 |
| Later | Live beschikbaarheid, boeken in de app, samen plannen, Wayloom | nog uit te werken |

## Keuzes

| Onderwerp | Keuze | Waarom |
| --- | --- | --- |
| App | React Router, server-rendered | Snel op mobiel en vindbaar in Google |
| Taal | `/nl` en `/en` in de URL | Duidelijk voor zoekmachines en deelbaar |
| Merk | Per taal ingesteld in `app/i18n/config.ts` | Een codebase voor Reisdraad en Wayloom |
| Database en inloggen | Neon Postgres en Neon Auth | Al gekoppeld, regio Frankfurt mogelijk |
| Hosting | Railway | Deploy na een merge naar `main` |
| Hotels | Eerst doorlinken met de datums ingevuld | Live boeken vraagt een contract met een partner |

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
