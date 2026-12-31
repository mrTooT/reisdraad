# Story 04: AI-bestemmingen op basis van wensen

Als reiziger wil ik drie passende bestemmingen zien, zodat ik gericht kan kiezen.

## Acceptatiecriteria

- [ ] De server vraagt Claude om drie bestemmingen en controleert het antwoord met een schema
- [ ] Elke bestemming toont: waarom die past, een nadeel en hoe het seizoen is
- [ ] De teksten komen in de taal van de gebruiker
- [ ] Laden, fout en opnieuw proberen zijn uitgewerkt
- [ ] Er is een limiet op het aantal aanvragen per bezoeker
- [ ] Tests gebruiken een nepantwoord en doen geen betaalde aanroepen
- [ ] Alle teksten staan in alle taalbestanden
- [ ] `npm run check` slaagt

## Afhankelijk van

Story 01

## Opmerkingen

Vraagt `ANTHROPIC_API_KEY` als geheim in Railway. Zet nooit de sleutel in de repo.
