// Haalt het rekenmodel uit docs/simulator.html, zodat de tests precies de code controleren die online staat.
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const DOCS = process.env.DOCS_MAP || path.join(__dirname, '..', 'docs');
const html = fs.readFileSync(path.join(DOCS, 'simulator.html'), 'utf8');
const js = html.slice(html.lastIndexOf('<script>') + 8, html.lastIndexOf('</script>'));
const einde = js.indexOf('/* ===================== HULP');
if (einde < 0) throw new Error('Begin van het blok HULP niet gevonden in simulator.html');
const model = vm.runInNewContext(js.slice(0, einde)
  + '\n;({ simulate, calibrate, periodCop, copInst, frostIndex, FIX_RULE, BASE, HUIDIG, SCN, EELDE, PULSE, MEASURED, K_FIT, C })', {});
module.exports = { ...model, DOCS };
