// Data check, to run after every data change. Exits 1 if anything is found.
//   node tools/check.js          counts, and the first lines of each group
//   node tools/check.js --all    every finding
// Facts live in tools/facts/<region>.json: who held a place, an island or a throne on a date.
// Dates are on the number line used by the data: mid-210 BCE is -209.5. "-" means no state.
const fs = require('fs'), path = require('path');
const { load, spread } = require('./load');
const { REGION, BASEMAP, ISLANDS, POLITIES, EMPERORS, SOURCES, engine, dates, at } = load();
const facts = JSON.parse(fs.readFileSync(path.join(__dirname, 'facts', REGION.id + '.json'), 'utf8'));
const { nx, lat: lat0, cell } = REGION.grid;
const OVERLAP = 20000;   // km²: hand-drawn neighbours always overlap a little, report only more than this
const EDGE = 0.05;       // years: smaller gaps and overlaps in time are rounding

const year = t => t < 0 ? `${-Math.floor(t)} BCE` : `${+t.toFixed(2)}`;
const byId = Object.fromEntries(POLITIES.map(p => [p.id, p])), known = new Set(SOURCES.map(s => s.id));
const found = {}, add = (group, text) => (found[group] = found[group] || []).push(text);
const cellKm2 = c => (111.2 * cell) ** 2 * Math.cos((lat0 + (Math.floor(c / nx) + 0.5) * cell) * Math.PI / 180);
// islands still in the raster coastline: any of them can be cut by a border drawn too short
const rasterIslands = BASEMAP.land.filter(r => r.length < 400).map(r => {
  const cells = [], xs = r.map(p => p[0]), ys = r.map(p => p[1]);
  for (let y = Math.min(...ys); y < Math.max(...ys); y += cell) for (let x = Math.min(...xs); x < Math.max(...xs); x += cell) {
    const c = engine.cellAt(x, y);
    if (x < REGION.view.lon[1] && y > REGION.view.lat[0] && engine.isLand(c) && r.reduce((s, [x1, y1], i) => { const [x0, y0] = r[(i || r.length) - 1]; return (y1 > y) !== (y0 > y) && x < (x0 - x1) * (y - y1) / (y0 - y1) + x1 ? !s : s; }, false)) cells.push(c);
  }
  return { at: `${((Math.min(...xs) + Math.max(...xs)) / 2).toFixed(1)}E ${((Math.min(...ys) + Math.max(...ys)) / 2).toFixed(1)}N`, cells };
}).filter(i => i.cells.length > 5);

// ---- at every moment the map changes: overlaps not marked contested, part-coloured islands
function moment(t) {
  const { items } = at(t), overlaps = [], cut = [], alike = [];
  for (let i = 0; i < items.length; i++) for (let j = i + 1; j < items.length; j++) {
    const [a, b] = [items[i], items[j]];
    if (a.p.c === b.p.c) alike.push([a.p.id, b.p.id].sort().join(' + '));
    if (a.fr.ov || b.fr.ov) continue;
    const km2 = a.cells.reduce((s, c) => s + (b.mask[c] && engine.isLand(c) ? cellKm2(c) : 0), 0);
    if (km2 > OVERLAP) overlaps.push([[a.p.id, b.p.id].sort().join(' + '), Math.round(km2)]);
  }
  for (const isl of rasterIslands) {
    const share = isl.cells.filter(c => items.some(it => it.fin[c])).length / isl.cells.length;
    if (share > 0.02 && share < 0.98) cut.push([isl.at, Math.round(share * 100)]);
  }
  return { overlaps, cut, alike };
}
// ---- who holds a place (allowing one grid cell, about 15 km) or an island
function holders([t, place, x, y]) {
  const { items, stripes } = at(t), who = new Set();
  if (typeof y !== 'number') {
    items.forEach(it => it.isles.forEach(s => s.id === place && who.add(it.p.id)));
    stripes.forEach(s => s.isle && s.isle.id === place && [s.a, s.b].forEach(k => who.add(items[k].p.id)));
    return { here: [...who], near: [...who] };
  }
  const c = engine.cellAt(x, y), on = k => items.filter(it => it.fin[k] || (it.fr.ov && it.mask[k])).map(it => it.p.id);
  return { here: on(c), near: [-1, 0, 1].flatMap(dy => [-1, 0, 1].flatMap(dx => on(c + dy * nx + dx))) };
}

(async () => {
  const moments = dates.slice(1).map((d, i) => (dates[i] + d) / 2), asked = [...facts.places, ...facts.islands];
  const out = await spread([...moments.map(t => ['m', t]), ...asked.map(f => ['f', f])], ([k, v]) => k === 'm' ? moment(v) : holders(v));

  // shapes, dates, texts
  for (const p of POLITIES) {
    const bare = p.frames.filter(f => !f.g || !f.srcs);
    if (bare.length) add('Shapes without their own grade or source', `${p.id}: ${bare.length} of ${p.frames.length}`);
    const fs = [...p.frames].sort((a, b) => a.f - b.f);
    [{ t: p.f }, ...fs].forEach((f, i) => {
      const next = fs[i] ? fs[i].f : p.t, gap = next - f.t;
      if (Math.abs(gap) > EDGE) add('Gaps or overlaps in a state\'s dates', `${p.id}: ${gap > 0 ? 'no shape' : 'two shapes'} ${year(Math.min(f.t, next))} to ${year(Math.max(f.t, next))}`);
    });
    for (const k of ['n', 'abbr', 'c', 'cap', 'fdr', 'lr', 'note']) if (!p[k]) add('Missing texts', `${p.id}: ${k}`);
    if (!(p.pop || []).length) add('Missing texts', `${p.id}: pop`);
    for (const id of [p, ...p.frames].flatMap(o => o.srcs || [])) if (!known.has(id)) add('Unknown sources', `${p.id}: ${id}`);
  }
  if (new Set(POLITIES.map(p => p.id)).size < POLITIES.length) add('Gaps or overlaps in a state\'s dates', 'two states share an id');

  // islands
  for (const [id, isl] of Object.entries(ISLANDS)) isl.held.forEach((h, i) => {
    const p = byId[h.y], say = s => add('Islands', `${id}, ${h.y} ${year(h.f)} to ${year(h.t)}: ${s}`);
    if (!p) return say('no such state');
    if (h.f < p.f - EDGE || h.t > p.t + EDGE) say(`outside the state's dates (${year(p.f)} to ${year(p.t)})`);
    if (!h.g || !(h.srcs || []).length) say('no grade or source');
    for (const s of h.srcs || []) if (!known.has(s)) say('unknown source ' + s);
    const same = isl.held.filter((o, j) => j !== i && o.f < h.t && o.t > h.f);
    if (!h.ov && same.length) say('overlaps ' + same.map(o => o.y));
    if (h.ov && !same.length) say('marked contested, but nobody else holds it');
  });
  const cuts = {}, overs = {};
  for (const k of new Set(out.slice(0, moments.length).flatMap(o => o.alike))) add('Two states on the map at once in the same colour', k);
  moments.forEach((t, i) => {
    for (const [k, share] of out[i].cut) (cuts[k] = cuts[k] || []).push([t, share]);
    for (const [k, km2] of out[i].overlaps) (overs[k] = overs[k] || []).push([t, km2]);
  });
  const span = l => `${year(l[0][0])} to ${year(l[l.length - 1][0])}`;
  for (const k in cuts) add('Islands', `island at ${k} only partly coloured, ${span(cuts[k])}`);
  for (const [k, l] of Object.entries(overs).sort((a, b) => Math.max(...b[1].map(v => v[1])) - Math.max(...a[1].map(v => v[1]))))
    add('States overlapping without being marked contested', `${k}: up to ${Math.max(...l.map(v => v[1])).toLocaleString('en')} km², around ${span(l)}`);

  // rulers
  const last = {};
  for (const e of EMPERORS) {
    const p = byId[e.y], say = s => add('Rulers', `${e.y} ${e.t} (${year(e.rf)} to ${year(e.rt)}): ${s}`);
    if (!p) { say('no such state'); continue; }
    if (e.rf < p.f - 1 || e.rt > p.t + 1) say(`outside the state's dates (${year(p.f)} to ${year(p.t)})`);
    if (last[e.y] && e.rf < last[e.y].rt - EDGE) say('overlaps ' + last[e.y].t);
    last[e.y] = e;
  }

  // facts
  let right = 0;
  asked.forEach((f, i) => {
    const isle = typeof f[3] !== 'number', want = f[isle ? 2 : 4], why = f[isle ? 3 : 5], { here, near } = out[moments.length + i];
    const lost = want.split('/').filter(w => w !== '-' && !byId[w]);
    if (lost.length) return add('States missing from the map', `${lost}: ${f[1]}, ${year(f[0])} (${why})`);
    if (want === '-' ? !here.length : want.split('/').every(w => near.includes(w))) right++;
    else add('Wrong facts', `${f[1]}, ${year(f[0])}: should be ${want}, map shows ${[...new Set(here)].join('/') || 'nobody'} (${why})`);
  });
  for (const [t, y, n, why] of facts.rulers) {
    const r = EMPERORS.filter(e => e.y === y && t >= e.rf && t < e.rt).map(e => e.n);
    if (r.some(v => v.includes(n))) right++;
    else add('Wrong facts', `ruler of ${y}, ${year(t)}: should be ${n}, map shows ${r.join('/') || 'nobody'} (${why})`);
  }

  const all = process.argv.includes('--all'), total = asked.length + facts.rulers.length;
  for (const [g, l] of Object.entries(found)) {
    console.log(`\n${g}: ${l.length}`);
    (all ? l : l.slice(0, 6)).forEach(s => console.log('  ' + s));
    if (!all && l.length > 6) console.log(`  ... ${l.length - 6} more (--all)`);
  }
  console.log(`\n${right} of ${total} facts right. ${Object.keys(found).length ? Object.values(found).flat().length + ' findings.' : 'No findings.'}`);
  process.exitCode = Object.keys(found).length ? 1 : 0;
})();
