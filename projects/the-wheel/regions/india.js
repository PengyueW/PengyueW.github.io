// Map settings: India and South-East Asia: the Indus to New Guinea
window.REGION = {
  id: 'india',
  time: [-7000, 2026.5],                                  // range of the timeline (negative: BCE; there is no year 0)
  start: 1550,                                            // opens here: the Suris in Delhi, the Deccan sultanates, Vijayanagara, Toungoo Burma and Ayutthaya
  view: {lon:[60,141], lat:[-11,38], proj:'equirect', lat0:15},
  grid: {cell:0.15, lon:59.1, lat:-11.9, nx:552, ny:339},     // cell in degrees, south-west corner, columns, rows: six cells past the view on every side
  // tight seams, the borders are sourced: gaps up to about 0.4° are closed, detached pieces under about 1,400 km² join
  // their neighbour, islands of one or two cells stay
  seam: {fill:0.4, fillPre:0.4, close:0.2, minPiece:5, minIsle:1, striped:1},
  // the full timeline's scale: [year, position 0-1]
  anchors: [[-7000,0],[-3000,0.08],[-1500,0.15],[-600,0.22],[-322,0.29],[320,0.39],[647,0.47],[1206,0.6],[1526,0.71],[1757,0.8],[1858,0.86],[1947,0.93],[2026.5,1]],
  // [from, to, colour, name]
  eras: [[-7000,-3000,'#3a3427','First farmers'],[-3000,-1500,'#4a3b22','Indus civilisation'],[-1500,-600,'#3d3040','Vedic period'],[-600,-322,'#31404d','Mahajanapadas'],[-322,320,'#4d4327','Mauryas to Kushans'],[320,647,'#4d2b2b','Guptas'],[647,1206,'#2b3d4d','Regional kingdoms'],[1206,1526,'#4a3f20','Sultanates'],[1526,1757,'#28405c','Mughals'],[1757,1947.6,'#5c2a2a','Colonial rule'],[1947.6,2026.5,'#3a3427','Independence']],
  scripts: ['data/basemap/india.js','data/islands.js','data/sources.js','data/world/index.js','js/world.js',
    // the reviewed China + Japan states, laid over the world data by js/china-layer.js
    'data/units/japan.js','data/units/modern.js','data/units/districts.js',
    'data/polities_pre.js','data/polities_mid.js','data/polities_late.js','data/polities_kr.js','data/polities_jp.js','data/polities_ext.js','data/polities_modern.js',
    'data/emperors1.js','data/emperors2.js','data/emperors_jp.js','js/china-layer.js',
    'data/sources/india.js','data/sources/india-2.js','data/sources/india-3.js','data/sources/india-4.js','data/sources/mideast.js','data/sources/mideast-2.js','data/sources/europe.js','data/sources/europe-2.js','data/sources/europe-3.js','data/sources/europe-4.js','data/sources/europe-6.js','data/sources/europe-5.js','data/sources/europe-7.js','data/sources/europe-8.js','data/sources/europe-8b.js',
    'data/islands/india.js','data/islands/mideast.js','data/islands/europe.js',
    'data/states/mideast.js','data/states/mideast-2.js','data/states/europe.js','data/states/europe-2.js','data/states/europe-3.js','data/states/europe-4.js','data/states/europe-6.js','data/states/europe-5.js','data/states/europe-7.js','data/states/europe-8.js',
    'data/states/india.js','data/states/india-2.js','data/states/india-3.js','data/states/india-4.js','data/colours.js',     // after the others: india.js adds land in India to some of their states
    'data/rulers/india.js','data/rulers/india-2.js','data/rulers/india-3.js','data/rulers/india-4.js','data/rulers/mideast.js','data/rulers/mideast-2.js','data/rulers/europe.js','data/rulers/europe-2.js','data/rulers/europe-3.js','data/rulers/europe-4.js','data/rulers/europe-6.js','data/rulers/europe-5.js','data/rulers/europe-8.js']
};
