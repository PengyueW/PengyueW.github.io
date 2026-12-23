// Regression check: runs the border engine without a browser at every moment the map changes
// and compares each state's drawn outline and label position with tools/reference.json.
//   node tools/snapshot.js          compare, list every difference
//   node tools/snapshot.js --save   accept the current output as the new reference
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const root = path.join(__dirname, '..'), ref = path.join(__dirname, 'reference.json');
const read = f => fs.readFileSync(path.join(root, f), 'utf8');

global.window = {};
for (const [, src] of read('index.html').matchAll(/<script src="(data\/[^"]+)"/g)) (0, eval)(read(src));

const app = read('js/app.js');
const part = (from, to) => app.slice(app.indexOf(from), app.indexOf(to));
const engine = new Function('BASEMAP', 'POLITIES',
  part('var LON=68', '/* ---------- 状态 ---------- */') + part('function frameAt', '/* ---------- 渲染地图图层') +
  ';return {buildLandGrid, refineItems, activeList, pathOf};')(window.BASEMAP, window.POLITIES);
engine.buildLandGrid();

const hash = s => crypto.createHash('md5').update(s).digest('hex').slice(0, 8);
const dates = [...new Set(window.POLITIES.flatMap(p => p.frames.flatMap(f => [f.f, f.t])))].sort((a, b) => a - b);
const now = {};
for (let i = 0; i + 1 < dates.length; i++) {
  const t = (dates[i] + dates[i + 1]) / 2;
  const items = engine.activeList(t).map(a => ({ p: a.p, fr: a.fr, raw: a.fr.ps }));
  if (!items.length) continue;
  const stripes = engine.refineItems(items), out = now[dates[i] + '..' + dates[i + 1]] = {};
  for (const it of items) out[it.p.id] = hash(engine.pathOf(it.rings) + (it.lab || []).map(v => v.toFixed(1)));
  for (const s of stripes) out[items[s.a].p.id + '/' + items[s.b].p.id] = hash(engine.pathOf(s.rings));
}

if (process.argv.includes('--save')) {
  fs.writeFileSync(ref, JSON.stringify(now, null, 0).replace(/\},/g, '},\n') + '\n');
  console.log('saved', Object.keys(now).length, 'moments');
} else {
  const old = JSON.parse(fs.readFileSync(ref, 'utf8')), diff = [];
  for (const m of new Set([...Object.keys(old), ...Object.keys(now)])) {
    const a = old[m] || {}, b = now[m] || {};
    const ids = [...new Set([...Object.keys(a), ...Object.keys(b)])].filter(k => a[k] !== b[k]);
    if (ids.length) diff.push(m + ': ' + ids.join(', '));
  }
  console.log(diff.length ? diff.join('\n') : 'identical at all ' + Object.keys(now).length + ' moments');
  process.exitCode = diff.length ? 1 : 0;
}
