# Een bestemming toevoegen

1. Kopieer een bestand in `app/destinations/data` en pas alles aan.
2. Voeg de bestemming toe aan de lijst in `app/destinations/index.server.ts`.
3. Zet de kaart en spelden in `scripts/make-maps.mjs` en draai `node scripts/make-maps.mjs`.
4. Teken een landschap in `app/components/scene/svg` en voeg het toe in `scene.tsx` ernaast.
5. Draai `npm run check`. De controle meldt een ontbrekende bron, maand of vertaling.
6. Open elke bron zelf voordat je een pull request maakt.

## Regels voor feiten

- **Bron:** elk feit verwijst naar een bron die je hebt geopend. `checkedAt` is de dag waarop je dat deed.
- **Maanden:** de oordelen `good`, `mixed` en `poor` zijn onze eigen inschatting op basis van de bronnen. Spreken bronnen elkaar tegen, kies dan het voorzichtigste oordeel.
- **Budget:** per persoon per dag, zonder internationale vlucht, in de munt van de bron. `smart` loopt van laag naar gemiddeld, `comfortable` van gemiddeld naar luxe. Reken niet stil om.
- **Reisadvies:** noem geen plekken met een rood of oranje advies van NederlandWereldwijd.
- **Teksten:** schrijf in eigen woorden. Beschrijf waarom iets de moeite waard is, niet hoe een blog het noemt.

## Waarom deze teksten niet in de taalbestanden staan

Feiten en vertalingen van een bestemming horen bij elkaar en gaan niet allemaal naar de browser. Ze staan daarom samen in het databestand. TypeScript en de tests dwingen af dat elke taal er is. Vaste waarden, zoals redenen en interesses, staan wel in `app/i18n/locales`.

## Beste tijd

De app rekent dit zelf uit: de maanden waarin het in de meeste gebieden tegelijk goed is. Voor Japan is dat alleen oktober, terwijl het voorjaar in een deel van het land ook mooi is. Dat zie je terug in de balken per gebied.
