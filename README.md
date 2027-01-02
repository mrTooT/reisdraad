# Reisdraad

Plan een lange reis: kies een bestemming, maak een route per dag, schuif ermee en heb onderweg alles bij de hand.

Nederland krijgt het merk **Reisdraad**. Internationaal wordt dezelfde app **Wayloom**.

## Starten

Nodig: Node 22.22 of nieuwer.

```sh
npm install
npm run dev
```

Open http://localhost:5173. Je komt vanzelf op `/nl`. `/en` werkt alleen tijdens het ontwikkelen.

| Commando | Wat het doet |
| --- | --- |
| `npm run check` | Types, tests en build. Moet slagen voor elke pull request |
| `npm run build` en `npm start` | Productieversie bouwen en draaien |

## Waar staat wat

- [Plan](docs/PLAN.md): belofte, fases en keuzes
- [Rondleiding door de code](docs/CODE.md): hoe de app werkt, met oefeningen
- [Bestemmingen](docs/BESTEMMINGEN.md): feiten toevoegen en controleren
- [Ontwerp](docs/ONTWERP.md): stijl en besluiten, groeit mee
- [Onderzoek](docs/ONDERZOEK.md): markt, concurrenten en verdienmodel
- [Stories](docs/stories): fase Inspiratie, klaar om op te pakken
- [Stories laten bouwen](docs/NACHTTAAK.md): van bord naar pull request
- [CLAUDE.md](CLAUDE.md): vaste afspraken voor Claude
