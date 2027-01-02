# Ontwerp

Dit document groeit mee. Nieuwe afspraken komen hier zodra we ze maken, niet vooruit.

## Voor wie we ontwerpen

De zelfstandige reiziger die avontuur zoekt en liever een bijzondere plek betaalt dan de goedkoopste. Het moet voelen als een goede tip van een vriend die er net was.

## Uitgangspunten

- **Een duidelijke mening.** Zeg wat de moeite waard is en wat je kunt overslaan.
- **De plek is de hoofdrol.** De app zelf blijft rustig.
- **Eerlijk.** Nadelen zijn net zo zichtbaar als pluspunten.
- **Een hand, onderweg, in de zon.** Grote knoppen, sterk contrast, weinig typen.

## Wat er nu staat

**Ochtendmist met de lijnen van een wandelkaart.** Gekozen door mrTooT na een knock-out tussen acht stijlen.

- **Beeld:** elke bestemming heeft een eigen getekend landschap in ochtendlicht, met dikke inktlijnen zoals in een strip. Zie `app/components/scene/svg`. Geen foto's.
- **Kleur:** perzik als achtergrond, inktblauw voor tekst en lijnen, koraal voor spelden en route, zongeel voor nadruk, mistblauw voor water. De waarden staan in `app/styles/tokens.css`.
- **Letters:** Barlow Condensed voor titels en feiten, Barlow voor de rest.
- **Informatie:** feiten in kaders met een lijn van 2,5 px. Liever een kaart, balk of teken dan een alinea. Nooit alleen kleur.
- **Kaart:** echte landsgrenzen, met spelden voor de minder bekende plekken.
- **Stippellijn:** is altijd een route. In de quiz langs de vragen, onderweg langs een dag.

## Voorbeelden

| Voorbeeld | Wat goed is | Wat niet past |
| --- | --- | --- |
| Reisjunk | Alternatief en avontuurlijk, volgens mrTooT | Nog bespreken |

We gebruiken voorbeelden voor richting. We nemen geen vormgeving, teksten of foto's over.

## Open vragen

- Wie tekent de landschappen als er meer bestemmingen bij komen?
- Menubalk onderin, zodra Plannen en Onderweg bestaan?
- Hoe verschilt Wayloom straks van Reisdraad: alleen de naam, of ook de stijl?
- Donkere modus voor onderweg?

## Besluitenlog

| Datum | Besluit | Reden |
| --- | --- | --- |
| 31-12-2026 | Ontwerp groeit mee met de stories | Zo ontwerpen we alleen wat we echt bouwen |
| 31-12-2026 | De quiz heeft een getekend landschap dat meeverandert met je antwoorden | Speels en herkenbaar, zonder foto's of licenties. Stijl is nog voorlopig |
| 02-01-2027 | Stijl: beeld en kleuren van "Ochtendmist", informatie en striplijnen van "Wandelkaart" | Keuze van mrTooT na zeven duels. Finalist was Wandelkaart, halve finale Reisblad en Lampionnen |
| 02-01-2027 | De app begint bij wat voor reis je zoekt, een land is de uitkomst | mrTooT: eerst bepalen wat iemand wil |
| 02-01-2027 | Eerst web, later iOS en Android | Web is te delen met een link. Een app wordt pas nuttig bij Onderweg, met offline en meldingen |
| 02-01-2027 | "Waarom kiezen met Reisdraad" belooft dat commissie de volgorde niet bepaalt | Verandert het verdienmodel dat, dan moet eerst deze tekst weg |
