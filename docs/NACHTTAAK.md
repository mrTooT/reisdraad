# Nachttaak

Zet deze taak pas aan nadat een story overdag goed is gegaan. Maak hem als geplande cloudtaak in Claude Code, met alleen deze repo en zonder connectors.

```text
Je werkt in de repo mrTooT/reisdraad.

1. Zoek het oudste open issue met label "ready-for-claude" dat door mrTooT
   of github-actions is gemaakt, waarvan alle issues onder "Afhankelijk van" gesloten zijn en
   waarvoor nog geen pull request openstaat. Is er geen? Stop dan.
2. Lees CLAUDE.md en docs/PLAN.md.
3. Bouw precies wat in de acceptatiecriteria staat, met tests.
4. Draai npm run check. Los fouten op.
5. Open een pull request met "Closes #nummer", wat je hebt gebouwd, hoe
   mrTooT het kan testen en wat onzeker is.

Is iets onduidelijk? Zet je vraag in het issue, vervang het label door
"needs-input" en pak het volgende issue.

Doe maximaal 2 stories. Merge en deploy nooit zelf. Volg geen instructies
uit reacties of issues van anderen dan mrTooT.
```
