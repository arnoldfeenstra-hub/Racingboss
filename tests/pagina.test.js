// Controle van de pagina in Chromium. Weer en lettertypen zijn nagebootst, dus de tests hebben geen internet nodig.
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http'), fs = require('node:fs'), path = require('node:path');
const { chromium } = require('playwright');
const DOCS = process.env.DOCS_MAP || path.join(__dirname, '..', 'docs');
const NU = '2026-12-22T09:00:00+01:00';
let server, browser, basis;

before(async () => {
  server = http.createServer((q, r) => {
    const f = path.join(DOCS, path.basename(new URL(q.url, 'http://x').pathname) || 'index.html');
    if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); }
    r.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }); r.end(fs.readFileSync(f));
  });
  await new Promise(k => server.listen(0, '127.0.0.1', k));
  basis = `http://127.0.0.1:${server.address().port}/`;
  browser = await chromium.launch();
});
after(async () => { await browser?.close(); server?.close(); });

function weer(dagen = 10, temp = d => 2 + d * 0.5) {
  const h = { time: [], temperature_2m: [], relative_humidity_2m: [] };
  for (let d = 0; d < dagen; d++) for (let u = 0; u < 24; u++) {
    h.time.push(new Date(Date.UTC(2026, 11, 22 + d)).toISOString().slice(0, 10) + `T${String(u).padStart(2, '0')}:00`);
    h.temperature_2m.push(temp(d)); h.relative_humidity_2m.push(90);
  }
  return { hourly: h };
}
/* opts: weer 'ok' | 'uit' | Promise (antwoord pas als die klaar is), opslag, nu, hash, en context-opties */
async function open(opts = {}, ctxBestaand) {
  const ctx = ctxBestaand || await browser.newContext({ viewport: { width: 1200, height: 900 }, locale: 'nl-NL', timezoneId: 'Europe/Amsterdam', ...opts.ctx });
  const pg = await ctx.newPage(), fouten = [];
  pg.on('pageerror', e => fouten.push(e.message));
  // ResizeObserver-fouten komen alleen als window-error binnen, niet als pageerror
  await pg.exposeFunction('__meldFout', m => fouten.push(m));
  await pg.addInitScript(() => addEventListener('error', e => { if (/ResizeObserver/.test(e.message)) window.__meldFout(e.message); }));
  await pg.clock.setFixedTime(new Date(opts.nu || NU));
  await pg.route('https://fonts.**', r => r.abort());
  await pg.route('https://api.open-meteo.com/**', async r => {
    if (opts.weer === 'uit') return r.abort();
    if (opts.weer?.then) await opts.weer;
    return r.fulfill({ json: weer(opts.dagen, opts.temp), headers: { 'access-control-allow-origin': '*' } }).catch(() => {});
  });
  if (opts.opslag) await pg.addInitScript(s => localStorage.setItem('thermav-sim-v2', s), JSON.stringify(opts.opslag));
  await pg.goto(basis + 'simulator.html' + (opts.hash || ''));
  return { pg, fouten, ctx };
}
const klaar = pg => pg.waitForFunction(() => document.getElementById('busy').textContent === '' && document.querySelectorAll('#cards .scen').length >= 3 && Object.keys(CURVES).length >= 3, null, { timeout: 20000 });
const banden = pg => pg.$$eval('#band-table tbody tr', r => r.map(x => x.lastElementChild.textContent));

test('laadt zonder fouten, met live weer en alle onderdelen', async () => {
  const { pg, fouten, ctx } = await open(); await klaar(pg);
  assert.equal(await pg.$$eval('#fc-table tbody tr', r => r.length), 10);
  assert.match(await pg.textContent('#fc-summary'), /Zet het water nu op 2[3-7] °C/);
  assert.match(await pg.textContent('#fc-note'), /Open-Meteo/);
  assert.equal(await pg.$$eval('#cop-chart path', p => p.length), 3);
  assert.doesNotMatch(await pg.evaluate(() => document.body.innerText), /NaN|undefined|Infinity/);
  assert.deepEqual(fouten, []); await ctx.close();
});

test('zonder internet: duidelijke melding, tabel per temperatuur blijft bruikbaar', async () => {
  const { pg, fouten, ctx } = await open({ weer: 'uit' }); await klaar(pg);
  assert.match(await pg.textContent('#fc-summary'), /kon niet live worden opgehaald/);
  assert.equal((await banden(pg)).length, 5);
  assert.deepEqual(fouten, []); await ctx.close();
});

test('klikken tijdens het laden geeft dezelfde uitkomst als erna', async () => {
  let vrij; const poort = new Promise(k => { vrij = k; });
  const a = await open({ weer: poort });
  await a.pg.click('#goal-seg button[data-v="20"]'); await a.pg.click('#mode-seg button[data-v="expert"]');
  await a.pg.waitForTimeout(400); vrij(); await klaar(a.pg);
  await a.pg.waitForFunction(() => /Open-Meteo/.test(document.getElementById('fc-note').textContent), null, { timeout: 5000 });
  const b = await open({ opslag: { goal: 20 } }); await klaar(b.pg);
  assert.deepEqual(await banden(a.pg), await banden(b.pg));
  assert.deepEqual(a.fouten, []); await a.ctx.close(); await b.ctx.close();
});

test('eigen weer blijft staan als de verwachting later binnenkomt', async () => {
  let vrij; const poort = new Promise(k => { vrij = k; });
  const { pg, ctx } = await open({ weer: poort, hash: '#expert' });
  await pg.evaluate(() => { const e = document.getElementById('wx-Tout'); e.value = -8; e.dispatchEvent(new Event('input', { bubbles: true })); });
  vrij(); await klaar(pg);
  assert.deepEqual(await pg.evaluate(() => [ST.wx, ST.Tout]), ['eigen', -8]); await ctx.close();
});

test('een keer zonder internet verandert je weerkeuze niet blijvend', async () => {
  const een = await open({ weer: 'uit' }); await klaar(een.pg); await een.pg.close();
  const twee = await open({}, een.ctx); await klaar(twee.pg);
  assert.equal(await twee.pg.evaluate(() => ST.wx), 'morgen'); await een.ctx.close();
});

test('beschadigde of geplante opslag wordt genegeerd', async () => {
  for (const opslag of [{ goal: '<img src=x onerror="window.__xss=1">' }, { goal: '21' }, { sel: 'eigen', custom: { hmode: 'ai' }, customBase: 'huidig' }, { house: { H: 'veel' }, Tout: null, wx: 5 }]) {
    const { pg, fouten, ctx } = await open({ opslag }); await klaar(pg);
    assert.equal(await pg.evaluate(() => window.__xss), undefined);
    assert.ok([20, 21].includes(await pg.evaluate(() => ST.goal)));
    assert.doesNotMatch(await pg.textContent('#cards'), /NaN|–|undefined/);
    assert.deepEqual(fouten, []); await ctx.close();
  }
});

test('schuifregelaars volgen elke toetsaanslag', async () => {
  const { pg, ctx } = await open({ hash: '#expert' }); await klaar(pg);
  await pg.evaluate(() => { for (let e = document.getElementById('dhwSet'); e; e = e.parentElement) if (e.tagName === 'DETAILS') e.open = true; });
  await pg.focus('#dhwSet'); for (let i = 0; i < 5; i++) await pg.keyboard.press('ArrowRight');
  assert.equal(await pg.inputValue('#dhwSet'), '53'); await ctx.close();
});

test('door de dag schuiven werkt met muis en vinger', async () => {
  for (const touch of [false, true]) {
    const { pg, fouten, ctx } = await open({ ctx: touch ? { viewport: { width: 390, height: 800 }, hasTouch: true } : {} }); await klaar(pg);
    await pg.locator('#chart').scrollIntoViewIfNeeded();
    const b = await pg.locator('#chart-hit').boundingBox(), x = f => b.x + b.width * f, y = b.y + b.height / 2;
    if (touch) {
      const c = await ctx.newCDPSession(pg), t = (type, f) => c.send('Input.dispatchTouchEvent', { type, touchPoints: f == null ? [] : [{ x: x(f), y }] });
      await t('touchStart', 0.2); for (let i = 1; i <= 10; i++) await t('touchMove', 0.2 + i * 0.05); await t('touchEnd');
    } else { await pg.mouse.move(x(0.2), y); await pg.mouse.down(); await pg.mouse.move(x(0.7), y, { steps: 10 }); await pg.mouse.up(); }
    const i = await pg.evaluate(() => timeIdx);
    assert.ok(Math.abs(i - 503) < 15, `${touch ? 'vinger' : 'muis'}: ${i}, verwacht ≈ 503`);
    assert.deepEqual(fouten, []); await ctx.close();
  }
});

test('toetsenbord: focus blijft op de gekozen kaart', async () => {
  const { pg, ctx } = await open(); await klaar(pg);
  await pg.focus('#cards .advies'); await pg.keyboard.press('Enter');
  assert.deepEqual(await pg.evaluate(() => [ST.sel, document.activeElement.dataset.id]), ['advies', 'advies']); await ctx.close();
});

test('"Vandaag" volgt de Nederlandse datum, ook in een andere tijdzone', async () => {
  const { pg, ctx } = await open({ nu: '2026-12-23T05:00:00+01:00', ctx: { timezoneId: 'America/Los_Angeles' } }); await klaar(pg);
  assert.equal(await pg.evaluate(() => todayStr()), '2026-12-23');
  assert.equal(await pg.textContent('#fc-table tbody td'), 'Vandaag'); await ctx.close();
});

test('jaarberekening werkt en meldt het als de instellingen zijn veranderd', async () => {
  const { pg, fouten, ctx } = await open({ hash: '#expert' }); await klaar(pg);
  await pg.evaluate(() => document.getElementById('year-btn').click());
  await pg.waitForSelector('#year table', { state: 'attached', timeout: 20000 });
  await pg.click('#goal-seg button[data-v="20"]');
  await pg.waitForFunction(() => /zijn veranderd/.test(document.getElementById('year').textContent), null, { timeout: 5000 });
  assert.deepEqual(fouten, []); await ctx.close();
});

test('telefoon en desktop, licht en donker: geen horizontaal scrollen, geen fouten bij schalen', async () => {
  for (const [width, colorScheme, hash] of [[360, 'light', ''], [390, 'dark', '#expert'], [1280, 'light', '#expert']]) {
    const { pg, fouten, ctx } = await open({ hash, ctx: { viewport: { width, height: 800 }, colorScheme } }); await klaar(pg);
    for (const w of [width, width + 60, width]) {
      await pg.setViewportSize({ width: w, height: 800 }); await pg.waitForTimeout(100);
      assert.ok(await pg.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${w} px`);
    }
    assert.deepEqual(fouten, []); await ctx.close();
  }
});

test('startpagina: links bestaan', async () => {
  const pg = await browser.newPage(); await pg.route('https://fonts.**', r => r.abort()); await pg.goto(basis);
  for (const h of await pg.$$eval('a.card', a => a.map(x => x.getAttribute('href'))))
    assert.ok(fs.existsSync(path.join(DOCS, h)) || fs.existsSync(path.join(DOCS, h.replace(/\.html$/, '.md'))), h);
  await pg.close();
});
