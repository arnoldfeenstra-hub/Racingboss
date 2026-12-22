// Controle van het adviesdocument: tabellen, verwijzingen, weekdagen en gelijkloop met de simulator.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs'), path = require('node:path');
const { DOCS, FIX_RULE, HUIDIG, simulate, BASE, SCN, EELDE, K_FIT } = require('./laad-model');
const md = fs.readFileSync(path.join(DOCS, 'warmtepomp-optimalisatie.md'), 'utf8'), regels = md.split('\n');
const cellen = r => r.replace(/\\\|/g, '').split('|').length;

test('elke tabelrij heeft evenveel kolommen als de kop', () => {
  regels.forEach((r, i) => {
    if (!/^\|[-| :]+\|\s*$/.test(r)) return;
    const n = cellen(regels[i - 1]);
    for (let j = i; j < regels.length && regels[j].startsWith('|'); j++) assert.equal(cellen(regels[j]), n, `regel ${j + 1}`);
  });
});

test('elke §-verwijzing bestaat', () => {
  const koppen = new Set([...md.matchAll(/^#{2,3} (\d+(?:\.\d+)?[a-z]?)\.? /gm)].map(m => m[1]));
  for (const [, n] of md.matchAll(/§(\d+(?:\.\d+)?[a-z]?)/g)) assert.ok(koppen.has(n), `§${n}`);
});

test('weekdagen bij datums in 2026 kloppen', () => {
  const dag = ['zondag', 'maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag'], mnd = { november: 10, december: 11 };
  const check = (w, d, m) => assert.equal(dag[new Date(Date.UTC(2026, m, d)).getUTCDay()], w, `${w} ${d}-${m + 1}`);
  for (const [, w, d, m] of md.matchAll(/\b((?:zon|maan|dins|woens|donder|vrij|zater)dag) (\d{1,2}) (november|december)/g)) check(w, +d, mnd[m]);
  for (const [, w, d, m] of md.matchAll(/\b((?:zon|maan|dins|woens|donder|vrij|zater)dag) (\d{1,2})-(1[12])\b/g)) check(w, +d, +m - 1);
});

test('blok "Huidige stand" loopt gelijk met de simulator', () => {
  const blok = md.slice(md.indexOf('## Huidige stand'), md.indexOf('## 1. '));
  for (const [t, T] of [['boven 3 °C', 5], ['0–3', 2], ['−3–0', -1], ['−6–−3', -4], ['kouder', -9]])
    assert.ok(blok.includes(`${t} → **${FIX_RULE(T, 21)}**`), t);
  assert.ok(blok.includes(`**${HUIDIG.dhwSet} °C**, hysterese ${HUIDIG.dhwHyst}`));
  assert.ok(blok.includes(`slaapkamer **${String(HUIDIG.setB).replace('.', ',')} °C**`));
  assert.ok(blok.includes(`${String(HUIDIG.heaterOn).replace('-', '−')} °C; advies`));
});

test('jaarverbruik in "Huidige stand" komt uit het huidige model (± 15 kWh)', () => {
  const jaar = id => EELDE.reduce((som, [, dagen, Tm, RH, sun]) => som + [[-4, 0.25], [0, 0.5], [4, 0.25]].reduce((a, [dT, w]) =>
    a + w * dagen * simulate({ ...BASE, ...SCN[id].build(21), Tout: Tm + dT, RH, sun }, { k: K_FIT, fast: true }).elLG, 0), 0);
  const blok = md.slice(md.indexOf('## Huidige stand'), md.indexOf('## 1. '));
  const [nu, oud, advies] = [...blok.matchAll(/≈ (\d)\.(\d{3}) kWh/g)].map(m => +(m[1] + m[2]));
  for (const [id, v] of [['nu', nu], ['oud', oud], ['advies', advies]]) assert.ok(Math.abs(jaar(id) - v) <= 15, `${id}: document ${v}, model ${jaar(id).toFixed(0)}`);
});
