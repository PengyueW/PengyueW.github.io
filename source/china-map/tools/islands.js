// Moves islands out of a region's coastline into their own list, with finer outlines, so the
// border engine can give each one a single owner instead of colouring part of it.
//   node tools/islands.js <region> <folder with ne_10m_land.geojson>
// Source: Natural Earth 1:10m (public domain), https://github.com/nvkelso/natural-earth-vector
// Writes BASEMAP.islands = [{id?, r:[ring, ...]}]: first the islands named in data/islands.js
// (every ring inside the island's box), then each unnamed island of 15 km² or more that the
// coastline lacks. Islands divided between states, such as Honshu, stay in BASEMAP.land.
const fs = require('fs'), path = require('path');
const [region, folder] = process.argv.slice(2), root = path.join(__dirname, '..');
global.window = {};
for (const f of [`regions/${region}.js`, `data/basemap/${region}.js`, 'data/islands.js'])
  (0, eval)(fs.readFileSync(path.join(root, f), 'utf8'));
const { REGION, BASEMAP, ISLANDS } = window, { lon, lat } = REGION.view;

const box = r => r.reduce((b, [x, y]) => [Math.min(b[0], x), Math.min(b[1], y), Math.max(b[2], x), Math.max(b[3], y)], [999, 999, -999, -999]);
const within = (b, c) => b[0] >= c[0] && b[1] >= c[1] && b[2] <= c[2] && b[3] <= c[3];
const inside = ([x, y], r) => r.reduce((c, [x1, y1], i) => {
  const [x0, y0] = r[(i || r.length) - 1];
  return (y1 > y) !== (y0 > y) && x < (x0 - x1) * (y - y1) / (y0 - y1) + x1 ? !c : c;
}, false);
const km2 = r => {
  const b = box(r), a = r.reduce((s, [x, y], i) => { const p = r[(i || r.length) - 1]; return s + p[0] * y - x * p[1]; }, 0) / 2;
  return Math.abs(a) * 111.2 ** 2 * Math.cos((b[1] + b[3]) / 2 * Math.PI / 180);
};
// Douglas-Peucker on a ring split at its two farthest points; tol in degrees
function simplify(r, tol) {
  const line = p => {
    if (p.length < 3) return p;
    const [a, b] = [p[0], p[p.length - 1]], dx = b[0] - a[0], dy = b[1] - a[1], l = dx * dx + dy * dy || 1e-12;
    let worst = 0, at = 0;
    for (let i = 1; i < p.length - 1; i++) {
      const u = Math.max(0, Math.min(1, ((p[i][0] - a[0]) * dx + (p[i][1] - a[1]) * dy) / l));
      const d = Math.hypot(p[i][0] - a[0] - u * dx, p[i][1] - a[1] - u * dy);
      if (d > worst) { worst = d; at = i; }
    }
    return worst > tol ? line(p.slice(0, at + 1)).slice(0, -1).concat(line(p.slice(at))) : [a, b];
  };
  const far = r.reduce((m, p, i) => Math.hypot(p[0] - r[0][0], p[1] - r[0][1]) > Math.hypot(r[m][0] - r[0][0], r[m][1] - r[0][1]) ? i : m, 0);
  return line(r.slice(0, far + 1)).slice(0, -1).concat(line(r.slice(far).concat([r[0]])).slice(0, -1))
    .map(p => p.map(v => +v.toFixed(3)));
}

const all = JSON.parse(fs.readFileSync(path.join(folder, 'ne_10m_land.geojson'), 'utf8')).features
  .flatMap(f => f.geometry.type === 'Polygon' ? [f.geometry.coordinates[0]] : f.geometry.coordinates.map(p => p[0]))
  .map(r => r.slice(0, -1)).map(r => ({ r, b: box(r), a: km2(r) }))
  .filter(o => o.a < 1e5 && within(o.b, [lon[0], lat[0], lon[1], lat[1]]));
const out = [], used = new Set();
for (const [id, isl] of Object.entries(ISLANDS)) {
  const rings = all.filter(o => o.a >= 1 && within(o.b, isl.box));
  if (!rings.length) { if (within(isl.box, [lon[0], lat[0], lon[1], lat[1]])) throw Error('no outline for ' + id); continue; }
  rings.forEach(o => used.add(o));
  out.push({ id, r: rings.map(o => simplify(o.r, o.a > 1e4 ? 0.01 : 0.004)) });
}
// drop the coarse outlines of the named islands, then add what the coastline is missing
const mid = b => [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2];
const land = BASEMAP.land.filter(r => !Object.values(ISLANDS).some(i => within(box(r), i.box.map((v, k) => v + (k < 2 ? -0.1 : 0.1)))));
for (const o of all)
  if (!used.has(o) && o.a >= 15 && !land.some(r => inside(mid(o.b), r) || o.r.filter(p => inside(p, r)).length > o.r.length * 0.3))
    out.push({ r: [simplify(o.r, 0.004)] });

fs.writeFileSync(path.join(root, `data/basemap/${region}.js`),
  'window.BASEMAP=' + JSON.stringify({ land, islands: out, rivers: BASEMAP.rivers, lakes: BASEMAP.lakes }) + ';\n');
console.log(`${BASEMAP.land.length - land.length} coarse outlines replaced, ${out.filter(o => o.id).length} named islands, ${out.filter(o => !o.id).length} others`);
