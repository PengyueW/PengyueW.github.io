// Map settings: Latin America: northern Mexico to Cape Horn
window.REGION = {
  id: 'latam',
  time: [-3500, 2026.5],                                  // range of the timeline (negative: BCE; there is no year 0)
  start: 1840,                                            // opens here: the young republics, with Texas, Los Altos and the Rio Grande
  view: {lon:[-118,-34], lat:[-56,33], proj:'mercator'},
  grid: {cell:0.2, lon:-119.2, lat:-57.2, nx:432, ny:457},     // cell in degrees, south-west corner, columns, rows: six cells past the view on every side
  // tight seams, the borders are sourced: gaps up to about 0.4° are closed, detached pieces under about 1,400 km² join
  // their neighbour, islands of one or two cells stay
  seam: {fill:0.4, fillPre:0.4, close:0.2, minPiece:3, minIsle:1, striped:1},
  // the full timeline's scale: [year, position 0-1]
  anchors: [[-3500,0],[-1200,0.08],[-200,0.17],[600,0.27],[1000,0.35],[1430,0.45],[1535,0.53],[1700,0.61],[1810,0.68],[1840,0.76],[1900,0.86],[1950,0.92],[2026.5,1]],
  // [from, to, colour, name]
  eras: [[-3500,-1200,'#3a3427','First cities'],[-1200,-200,'#4a3b22','Olmec and Chavín'],[-200,600,'#3d3040','Early kingdoms'],[600,1000,'#31404d','Maya, Wari, Tiwanaku'],[1000,1521,'#4d4327','Aztecs and Incas'],[1521,1810,'#4d2b2b','Colonial rule'],[1810,1900,'#2b3d4d','Independence'],[1900,2026.5,'#4a3f20','Modern']],
  // the districts come before the states drawn with them, and latam's own states last: of two entries with one id the last counts
  scripts: ['data/basemap/latam.js','data/islands.js','data/sources.js','data/world/index.js','data/units/latam.js','js/world.js',
    'data/sources/latam.js','data/sources/europe.js','data/sources/europe-2.js','data/sources/europe-3.js','data/sources/europe-4.js','data/sources/europe-6.js','data/sources/europe-5.js','data/sources/europe-7.js','data/sources/europe-8.js',
    'data/islands/latam.js','data/islands/europe.js',
    'data/states/europe.js','data/states/europe-2.js','data/states/europe-3.js','data/states/europe-4.js','data/states/europe-6.js','data/states/europe-5.js','data/states/europe-7.js','data/states/europe-8.js','data/states/latam.js','data/colours.js',
    'data/rulers/latam.js','data/rulers/europe.js','data/rulers/europe-2.js','data/rulers/europe-3.js','data/rulers/europe-4.js','data/rulers/europe-6.js','data/rulers/europe-5.js']
};
