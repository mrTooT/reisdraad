# Rondleiding door de code

Voor wie de app zelf wil begrijpen en verbeteren. Lees dit met de code ernaast in VS Code. Een bestand open je met Ctrl+P of Cmd+P.

## In het kort

React Router in framework mode, met TypeScript. De server maakt de eerste pagina als HTML (SSR). Daarna neemt React het over in de browser en haalt de app alleen nog data op.

| Onderdeel | Waarvoor |
| --- | --- |
| React Router | Pagina's, data ophalen en wijzigen, server |
| CSS Modules | Opmaak per component, in een eigen bestand |
| SVGR | Maakt van een `.svg` een component, als CSS erbij moet kunnen |
| Zod | Controleert de data van landen bij het opstarten |
| i18next | Teksten per taal |
| Vitest | Tests |

## Een pagina heeft drie delen

Open `app/routes/destinations.tsx`, de eenvoudigste complete pagina.

1. **`loader`** draait op de server en geeft data terug.
2. **`meta`** maakt de titel en de omschrijving voor zoekmachines.
3. **De component** krijgt die data als `loaderData` en tekent de pagina.

Een pagina die iets wijzigt, heeft ook een **`action`**. Die draait ook op de server. Zie `app/routes/save.ts`.

Je hebt dus bijna nooit `useEffect` nodig om data op te halen. Het type van `loaderData` volgt vanzelf uit de loader: geef je daar iets anders terug, dan zie je in de component meteen wat niet meer klopt.

## De mappen

| Plek | Wat er staat |
| --- | --- |
| `app/routes.ts` | Alle adressen, en welk bestand erbij hoort |
| `app/routes` | Een bestand per pagina |
| `app/quiz` | Vragen, score, uitkomst en het landschap |
| `app/destinations` | Landen: data, controle en omzetten voor de pagina |
| `app/saved` | Bewaarde plekken |
| `app/components` | Onderdelen die meerdere pagina's gebruiken |
| `app/i18n` | Talen, teksten, datums en prijzen |
| `app/styles` | Kleuren, lettertypes en gedeelde vormen |
| `tests` | Tests |

Afspraken in namen:

- `.module.css`: opmaak van een component.
- `.types.ts`: types en props.
- `.server.ts`: komt nooit in de browser terecht. Hier horen sleutels en later de database.
- `+types/...`: maakt React Router zelf. Niet aanpassen.
- `~/`: betekent de map `app`.

## Een onderdeel heeft meerdere bestanden

In een `.tsx` staan alleen HTML en gedrag. Kijk naar het hartje, in `app/components/save-button`:

| Bestand | Wat erin staat |
| --- | --- |
| `save-button.tsx` | HTML en wat er gebeurt als je klikt |
| `save-button.module.css` | Opmaak |
| `save-button.types.ts` | Welke props de component krijgt |
| `heart.svg` | De tekening |

**Opmaak.** `styles.button` in de `.tsx` verwijst naar `.button` in de CSS ernaast. Vite maakt die naam uniek, dus twee componenten mogen allebei `.button` gebruiken. Wat op meerdere pagina's terugkomt, zoals `frame` en `display`, staat in `app/styles/shared.css`. Kleuren staan in `app/styles/tokens.css`.

**Opmaak die van iets afhangt.** De `.tsx` zegt alleen wat er aan de hand is, bijvoorbeeld `data-fit="great"`. De CSS bepaalt hoe dat eruitziet. Het duidelijkste voorbeeld is `app/quiz/landscape`: de antwoorden staan als `data-climate` en `data-focus` op de svg, en de CSS laat de juiste lagen zien.

**Types.** De meeste types schrijven we niet zelf, maar leiden we af. `Destination` in `app/destinations/destination.types.ts` volgt uit de controle in `app/destinations/schema.ts`. Verander je de controle, dan verandert het type mee.

`tests/structure.test.ts` bewaakt deze indeling.

## Volg een klik: "Zon op mijn gezicht"

De quiz bewaart niets in React. **De URL is het geheugen.** Daarom werken de terugknop, herladen en een link delen vanzelf.

1. Elk antwoord in `app/routes/quiz.tsx` is een knop in een `<Form method="get">`. Eerdere antwoorden gaan mee als verborgen velden.
2. Je klikt. De URL wordt `/nl/quiz?climate=sun`. De browser haalt `/nl/quiz.data?climate=sun` op: alleen data, geen hele pagina.
3. De `loader` draait op de server. `readAnswers` in `app/quiz/questions.ts` leest de URL en gooit onzin weg.
4. `currentStep` telt de antwoorden. Een antwoord betekent: toon vraag twee.
5. De component krijgt nieuwe `loaderData` en tekent de volgende vraag. `app/quiz/landscape/landscape.module.css` laat de zon zien.
6. Na vraag zes roept de loader `findMatches` in `app/quiz/score.ts` aan. Dan zie je de landen.

Zelf zien: open in Chrome de ontwikkelaarstools, kies **Network** en daarna **Fetch/XHR**, en beantwoord een vraag.

## Volg een klik: het hartje

1. `app/components/save-button/save-button.tsx` stuurt met een `fetcher` de plek naar `/nl/save`. Een fetcher verstuurt iets zonder dat je van pagina wisselt.
2. Het hartje kleurt meteen, nog voor de server antwoordt. Dat heet *optimistic UI*: je toont vast wat waarschijnlijk gaat gebeuren.
3. De `action` in `app/routes/save.ts` controleert of de plek bestaat en zet de lijst in een cookie.
4. React Router draait daarna de loaders van de pagina opnieuw. Zo klopt de teller bovenaan, zonder dat wij iets hoeven bij te werken.

Zonder JavaScript verstuurt de browser hetzelfde formulier op de gewone manier. Dan stuurt de action je terug met `redirect`.

## Hoe een land punten krijgt

Dit is het hart van de app: `scoreDestination` in `app/quiz/score.ts`. Het is een pure functie: dezelfde invoer geeft altijd dezelfde uitkomst. Daardoor is hij goed te testen.

| Antwoord | Punten te halen |
| --- | --- |
| Weer of maand | 5. Past een andere maand wel, dan 2 |
| Wat je belangrijk vindt | 3, naar verhouding |
| Budget | 2 |
| Reisduur | 2 |
| Tempo | 1 |

De score is behaald gedeeld door mogelijk. "Maakt niet uit" telt niet mee. Onder 0,4 valt een land af. Is het gevraagde weer er nooit, zoals sneeuw in Vietnam, dan valt het ook af.

## Oefeningen

Werk op een eigen branch: `git switch -c oefenen`. Alles terugdraaien kan met `git restore .`

### 1. Een tekst aanpassen

Draai `npm run dev`. Verander `home.cta` in `app/i18n/locales/nl.json` en kijk in de browser. Haal daarna in `en.json` een regel weg en draai `npm test`. De test zegt welke tekst er mist.

### 2. Het weer zwaarder laten tellen

Open `/nl/quiz?climate=sun&pace=active&focus=food&budget=low&month=11&weeks=any`. Je ziet Vietnam, Japan en Colombia.

Maak in `app/quiz/score.ts` van `possible += 5` en `points += 5` allebei 10, en laat de `points += 2` staan. Herlaad. Alleen Vietnam blijft over.

Draai nu `npm test`. Er gaan twee tests stuk. Lees welke, en bedenk: is de test verouderd, of is je wijziging een slecht idee?

### 3. "Wandelen" toevoegen als wens

1. Zet `"hiking"` bij de opties van `focus` in `app/quiz/questions.ts`.
2. Draai `npm run typecheck`. TypeScript wijst de plek aan die je vergeet. Vul die aan in `app/quiz/score.ts`.
3. Draai `npm test`. Nu missen de teksten. Zet `hiking` in beide taalbestanden bij `quiz.focus` en bij `quiz.result.wish`.

Zo helpen types en tests je door een wijziging heen.

### 4. Een te lang bestand opsplitsen

`app/routes/destination.tsx` doet te veel. Verplaats `RegionMonths` naar een eigen map in `app/components`, met de `.tsx`, `.module.css` en `.types.ts` die erbij horen. Zoek uit welke klassen de pagina zelf ook nog gebruikt. De pagina moet er precies hetzelfde uitzien en `npm run check` moet slagen. Maak er een pull request van, dan is dit je eerste echte verbetering.

## Als iets niet werkt

- Een `console.log` in een loader of action zie je in de **terminal**, niet in de browser.
- Rode lijn onder `+types`? Draai `npm run typecheck`, dan worden ze opnieuw gemaakt.
- Werkt een pagina na herladen wel, maar na doorklikken niet? Kijk of de loader `url` gebruikt en niet `request.url`. Bij doorklikken eindigt dat laatste op `.data`.
- Meldt React een *hydration*-fout? Dan maakte de server andere HTML dan de browser, bijvoorbeeld door `Date.now()` of `window` in een component.

## Wat nog beter moet

- Doorklikken in een echte browser zit nog niet in de tests. De 404 op "Bestemmingen" was daarmee eerder gevonden.
- De landen staan in codebestanden. Dat is goed voor twaalf, niet voor honderd.
- `app/routes/destination.tsx` is te lang, zie oefening 4.
