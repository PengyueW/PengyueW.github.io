// Shared by the check scripts: loads a region's page data and border engine into node (no browser),
// and splits work over the processor's cores.
const fs = require('fs'), path = require('path'), os = require('os');
const { Worker, isMainThread, parentPort, workerData } = require('worker_threads');
const root = path.join(__dirname, '..');

exports.load = () => {
  const read = f => fs.readFileSync(path.join(root, f), 'utf8');
  global.window = {};
  for (const [, src] of read('index.html').matchAll(/<script src="((?:regions|data)\/[^"]+|js\/borders\.js)"/g)) (0, eval)(read(src));
  const { REGION, BASEMAP, ISLANDS, POLITIES, EMPERORS, SOURCES } = window;
  const engine = window.Borders(REGION, BASEMAP, ISLANDS);
  // every moment anything on the map changes
  const dates = [...new Set([...POLITIES.flatMap(p => p.frames), ...Object.values(ISLANDS).flatMap(i => i.held)]
    .flatMap(f => [f.f, f.t]))].sort((a, b) => a - b);
  const at = t => { const items = engine.activeAt(POLITIES, t); return { items, stripes: items.length ? engine.refineItems(items) : [] }; };
  return { REGION, BASEMAP, ISLANDS, POLITIES, EMPERORS, SOURCES, engine, dates, at };
};

// Runs work(job) for every job in up to 4 threads; results come back in the order of the jobs.
// Call it at the top level of a script: the threads run the same file again.
exports.spread = async (jobs, work) => {
  if (!isMainThread) { parentPort.postMessage(workerData.map(([i, job]) => [i, work(job)])); return new Promise(() => {}); }
  const n = Math.min(4, Math.max(1, os.cpus().length - 1)), out = [];
  await Promise.all(Array.from({ length: n }, (_, k) => new Promise((done, fail) => {
    const w = new Worker(process.argv[1], { workerData: jobs.map((j, i) => [i, j]).filter(([i]) => i % n === k) });
    w.on('message', r => { r.forEach(([i, v]) => { out[i] = v; }); done(); });
    w.on('error', fail);
  })));
  return out;
};
