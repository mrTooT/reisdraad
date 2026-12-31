# Inspiratie 07: Officieel reisadvies tonen

Als Nederlandse reiziger wil ik het officiële reisadvies zien, zodat ik risico's meeneem in mijn keuze.

## Acceptatiecriteria

- [ ] Elk land in een gebied toont het actuele advies van NederlandWereldwijd, met datum en link
- [ ] De server haalt het op via de open data en bewaart het tijdelijk
- [ ] Is de dienst onbereikbaar, dan staat er een link en geen oud advies zonder datum
- [ ] Geldt voor het hele land rood of oranje, dan komt het niet in de suggesties
- [ ] Verschilt het advies per gebied, dan staat dat er duidelijk bij. De app doet niet alsof het hele land een kleur heeft
- [ ] Gebieden met rood of oranje advies raden we niet aan en noemen we niet als bijzondere plek
- [ ] Tests gebruiken vaste voorbeelddata
- [ ] Alle teksten staan in alle taalbestanden
- [ ] `npm run check` slaagt

## Afhankelijk van

Inspiratie 02

## Opmerkingen

Bron: https://www.nederlandwereldwijd.nl/open-data. Colombia is de testcase: Bogotá, Medellín en Cartagena zijn geel, delen van Chocó en Cauca zijn rood (gecontroleerd 31 december 2026). Haal de kleur altijd uit de bron en zet hem niet vast in de code. Kan de open data geen kleur per gebied leveren, meld dat dan in de pull request.

Een andere markt krijgt later een eigen bron.
