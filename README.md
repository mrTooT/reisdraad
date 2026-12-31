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

- [Plan](docs/PLAN.md): keuzes, versies en open vragen
- [Stories](docs/stories): de eerste stories
- [Nachttaak](docs/NACHTTAAK.md): opdracht voor Claude
- [CLAUDE.md](CLAUDE.md): vaste afspraken voor Claude
