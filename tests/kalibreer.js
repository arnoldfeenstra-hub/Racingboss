// npm run kalibreer: berekent K_FIT opnieuw en laat per periode zien hoe goed het model past.
const { calibrate, periodCop, PULSE, K_FIT } = require('./laad-model');
const k = calibrate();
console.log(`K_FIT hoort ${k.toFixed(3)} te zijn; in simulator.html staat ${K_FIT}.`);
for (const d of PULSE) {
  const m = d.warmte / d.stroom, b = periodCop(d, k);
  console.log(`${d.l.padEnd(26)} gemeten ${m.toFixed(2)}  model ${b.toFixed(2)}  ${((b / m - 1) * 100).toFixed(0)} %`);
}
