# Racingboss

Simulator en adviesdocument voor de LG Therma V-warmtepomp, in `docs/`.

- `docs/simulator.html`: de simulator (één bestand, direct te bewerken)
- `docs/warmtepomp-optimalisatie.md`: het adviesdocument
- `reviews/`: reviewrapporten

## Tests

```
npm ci
npx playwright install chromium   # eenmalig, voor de paginatests
npm test                          # alles
npm run test:snel                 # alleen model en document, zonder browser
npm run kalibreer                 # na een wijziging in het model of de metingen
```
