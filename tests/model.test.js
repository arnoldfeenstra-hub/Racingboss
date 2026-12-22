// Controle van het rekenmodel: tegen de metingen en op zichzelf. Zonder browser.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const M = require('./laad-model');
const { simulate, calibrate, periodCop, BASE, HUIDIG, SCN, EELDE, PULSE, K_FIT, FIX_RULE, C } = M;
const K = K_FIT;
const rh = T => T < 6 ? 90 : 82;
const sim = (id, T, extra = {}, opt = {}) => simulate({ ...BASE, ...SCN[id].build(21), Tout: T, RH: rh(T), sun: 50, ...extra }, { k: K, fast: true, ...opt });
const binnen = (v, a, b, wat) => assert.ok(v >= a && v <= b, `${wat}: ${v.toFixed(2)} ligt niet tussen ${a} en ${b}`);

test('K_FIT past bij de Pulse-perioden', () => {
  assert.ok(Math.abs(calibrate() - K_FIT) < 0.002, `calibrate() geeft ${calibrate().toFixed(3)}, K_FIT is ${K_FIT}: draai npm run kalibreer`);
});

test('COP per Pulse-periode wijkt hooguit 15 % af', () => {
  for (const d of PULSE) binnen(periodCop(d, K) / (d.warmte / d.stroom), 0.85, 1.15, d.l);
});

test('11 november (oude instellingen) klopt zonder dat het in de afstemming zit', () => {
  const r = simulate({ ...BASE, ...HUIDIG, Tout: 3, RH: 94, sun: 0 }, { k: K });
  binnen(r.copLG, 2.72 * 0.95, 2.72 * 1.05, 'COP');
  binnen(r.elLG, 19.5 * 0.9, 19.5 * 1.1, 'stroom');
  binnen(r.starts, 40, 60, 'starts');
});

test('dagen buiten de afstemming: COP hooguit 25 % ernaast', () => {
  for (const [l, T, RH, sun, fixT, setA, cop] of [['12 nov', 5.2, 82, 330, 23, 20.5, 3.23], ['14 nov', 4.0, 92, 310, 24, 21.5, 3.57],
    ['17 nov', 5.0, 95, 45, 23, 21.5, 3.79], ['24 nov', -0.2, 94, 270, 25, 21.5, 2.26]])
    binnen(sim('nu', T, { RH, sun, fixFollow: false, fixT, setA }).copLG / cop, 0.75, 1.25, l);
});

test('hele week 17 t/m 23 november: warmte en stroom hooguit 15 % ernaast', () => {
  // 21 nov: stroom volgens de Pulse geschat op 8–10 kWh (de LG telde spookverbruik)
  const week = [...PULSE, { T: 4.8, RH: 94, sun: 45, water: 23, uren: 24, stroom: 12.7, warmte: 48.1 }, { T: 4.8, RH: 87, sun: 257, water: 23, uren: 24, stroom: 9, warmte: 36.6 }];
  let el = 0, q = 0, elM = 0, qM = 0;
  for (const d of week) {
    const r = sim('nu', d.T, { RH: d.RH, sun: d.sun, fixFollow: false, fixT: d.water }), f = d.uren / 24, x = d.ontsmetting ? 7 : 0;
    el += d.stroom; q += d.warmte; elM += (r.elLG - r.disEl) * f + x * r.disEl; qM += (r.heatTotal - r.disHeat) * f + x * r.disHeat;
  }
  console.log(`week: stroom gemeten ${el.toFixed(1)} model ${elM.toFixed(1)} | warmte gemeten ${q.toFixed(1)} model ${qM.toFixed(1)}`);
  binnen(elM / el, 0.85, 1.15, 'stroom'); binnen(qM / q, 0.85, 1.15, 'warmte');
});

test('oude instellingen, 1 januari t/m 11 november bij 20 °C: hooguit 10 % naast de LG-teller (2.404 kWh)', () => {
  let el = 0;
  EELDE.forEach(([, dagen, Tm, RH, sun], i) => {
    const deel = i < 10 ? 1 : i === 10 ? 11 / 30 : 0;
    if (deel) for (const [dT, w] of [[-4, 0.25], [0, 0.5], [4, 0.25]]) el += deel * w * dagen * simulate({ ...BASE, ...SCN.oud.build(20), Tout: Tm + dT, RH, sun }, { k: K, fast: true }).elLG;
  });
  console.log(`1 jan t/m 11 nov: model ${el.toFixed(0)} kWh, LG-teller 2404 kWh`);
  binnen(el / 2404, 0.9, 1.1, 'stroom');
});

test('slimme meter, 12 november t/m 21 december: stroom klopt over 40 dagen en per week', () => {
  const { HUISHOUDEN, WEER, HUIS_ZONDER_AUTO } = require('./meter-2026');
  const dag = WEER.slice(0, -1).map(([d, T, RH, zon], i) => {
    const r = sim('nu', T, { RH, sun: 240 * zon, fixFollow: false, fixT: FIX_RULE((T + WEER[i + 1][1]) / 2, 21), setA: i ? 21.5 : 20.5 });
    return r.elLG - r.disEl + (new Date(d + 'T12:00Z').getUTCDay() === 5 ? 7 * r.disEl : 0);
  });
  let i = 0, som = 0, meter = 0;
  for (const [van, n, huis] of HUIS_ZONDER_AUTO) {
    const m = dag.slice(i, i + n).reduce((a, b) => a + b, 0), g = huis - n * HUISHOUDEN;
    i += n; som += m; meter += g;
    console.log(`vanaf ${van}: warmtepomp volgens de meter ${g.toFixed(0)} kWh, model ${m.toFixed(0)} kWh`);
    binnen(m / g, 0.8, 1.2, `week vanaf ${van}`);
  }
  console.log(`40 dagen: meter ${meter.toFixed(0)} kWh, model ${som.toFixed(0)} kWh`);
  binnen(som / meter, 0.9, 1.1, '40 dagen');
});

test('energiebalans sluit: warmte = verlies − winst − boilerverlies naar de kamer', () => {
  for (const T of [-5, 0, 3, 10]) {
    const r = sim('nu', T, {}, { fast: false });
    const boiler = 0.0016 * (47 - r.TAavg) * 24;
    assert.ok(Math.abs(r.heatSH + r.heatElem - (r.lossTrans + r.lossVent - r.gain - boiler)) < 0.6, `balans bij ${T} °C`);
  }
});

test('watertabel: grenzen en kamertemperatuur', () => {
  assert.deepEqual([4, 3, 1, 0, -2, -3, -5, -6, -9].map(T => FIX_RULE(T, 21)), [23, 24, 24, 25, 25, 26, 26, 27, 27]);
  assert.deepEqual([4, 1, -2, -5, -9].map(T => FIX_RULE(T, 20)), [22, 23, 24, 25, 26]);
  for (const T of [-10, -7, -4, -1.5, 1.5, 4, 7, 10]) binnen(sim('nu', T).TAavg, 20.5, 21.6, `woonkamer bij ${T} °C`);
});

test('kouder kost meer stroom, en nieuwe instellingen zijn zuiniger dan oude', () => {
  for (const id of ['oud', 'nu', 'advies']) {
    const el = [-7, -4, 0, 4, 8, 13].map(T => sim(id, T).elLG);
    for (let i = 1; i < el.length; i++) assert.ok(el[i] < el[i - 1], `${id}: ${el.map(x => x.toFixed(1))}`);
  }
  for (const T of [0, 4, 8]) assert.ok(sim('nu', T).elLG < sim('oud', T).elLG, `nu tegen oud bij ${T} °C`);
});

test('ontdooien: het meest rond 0–2 °C, bijna niet boven 6 °C, geloofwaardig aantal', () => {
  const d = T => sim('nu', T).defrosts;
  assert.ok(d(1) > d(-7) && d(1) > d(4)); assert.ok(d(7) <= 1); assert.ok(d(1) <= 24, `${d(1)} per dag`);
});

test('defect element: verbruikt niets en de ontsmetting stopt bij de compressorgrens', () => {
  assert.equal(BASE.elemOK, false);
  assert.equal(sim('oud', -12).elElem, 0);
  assert.ok(sim('oud', -12, { elemOK: true }).elElem > 0);
  assert.ok(sim('nu', 3).disEl < sim('nu', 3, { elemOK: true }).disEl);
});

test('snelle en volledige berekening komen overeen (≤ 3 %)', () => {
  for (const id of ['oud', 'nu', 'advies']) for (const T of [-4, 5]) binnen(sim(id, T).elLG / sim(id, T, {}, { fast: false }).elLG, 0.97, 1.03, `${id} bij ${T} °C`);
});

test('uiterste en willekeurige instellingen geven nooit NaN of negatieve waarden', () => {
  let z = 12345; const rnd = () => (z = (z * 1103515245 + 12345) % 2147483648) / 2147483648;
  const goed = p => { const r = simulate(p, { k: K, fast: true }); for (const s of ['elLG', 'copLG', 'TAavg', 'heatTotal']) assert.ok(Number.isFinite(r[s]) && r[s] >= 0, `${s}=${r[s]} bij ${JSON.stringify(p)}`); };
  const basis = { ...BASE, ...SCN.nu.build(21) };
  for (const T of [-15, 1, 20]) for (const c of C.filter(c => c.min != null)) for (const v of [c.min, c.max]) goed({ ...basis, Tout: T, [c.id]: v });
  for (let i = 0; i < 100; i++) {
    const p = { ...basis, Tout: -15 + 35 * rnd(), RH: 40 + 60 * rnd(), sun: 1500 * rnd() };
    for (const c of C) p[c.id] = c.type === 'chk' ? rnd() < 0.5 : c.type === 'sel' ? c.opts[Math.floor(rnd() * c.opts.length)][0] : c.min + (c.max - c.min) * rnd();
    goed(p);
  }
});
