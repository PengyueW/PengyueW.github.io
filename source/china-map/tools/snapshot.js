// Regression check: runs the border engine without a browser at every moment the map changes
// and compares each state's drawn outline, islands and label position with tools/reference.json.
//   node tools/snapshot.js          compare, list every difference
//   node tools/snapshot.js --save   accept the current output as the new reference
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const { load, spread } = require('./load'), { dates, at, engine } = load();
const ref = path.join(__dirname, 'reference.json');
const hash = s => crypto.createHash('md5').update(s).digest('hex').slice(0, 8);

(async () => {
  const moments = dates.slice(1).map((d, i) => [dates[i], d]);
  const results = await spread(moments, ([a, b]) => {
    const { items, stripes } = at((a + b) / 2), out = {};
    for (const it of items) out[it.p.id] = hash(engine.pathOf(it.rings) + it.isles.map(s => s.d) + (it.lab || []).map(v => v.toFixed(1)));
    for (const s of stripes) {
      const k = items[s.a].p.id + '/' + items[s.b].p.id;
      out[k] = hash((out[k] || '') + (s.isle ? s.isle.d : engine.pathOf(s.rings)));
    }
    return out;
  });
  const now = {};
  moments.forEach((m, i) => { if (Object.keys(results[i]).length) now[m.join('..')] = results[i]; });

  if (process.argv.includes('--save')) {
    fs.writeFileSync(ref, JSON.stringify(now).replace(/\},/g, '},\n') + '\n');
    return console.log('saved', Object.keys(now).length, 'moments');
  }
  const old = JSON.parse(fs.readFileSync(ref, 'utf8')), diff = [];
  for (const m of new Set([...Object.keys(old), ...Object.keys(now)])) {
    const a = old[m] || {}, b = now[m] || {};
    const ids = [...new Set([...Object.keys(a), ...Object.keys(b)])].filter(k => a[k] !== b[k]);
    if (ids.length) diff.push(m + ': ' + ids.join(', '));
  }
  console.log(diff.length ? diff.join('\n') : 'identical at all ' + Object.keys(now).length + ' moments');
  process.exitCode = diff.length ? 1 : 0;
})();
