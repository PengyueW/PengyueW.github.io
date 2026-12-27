// Map settings: Africa, with Arabia and the Mediterranean shore
window.REGION = {
  id: 'africa',
  time: [-7500, 2026.5],                                  // range of the timeline (negative: BCE; there is no year 0)
  start: 1850,                                            // opens here: the last decades before the colonial partition
  view: {lon:[-26,60], lat:[-36,38], proj:'equirect', lat0:0},
  grid: {cell:0.2, lon:-27.2, lat:-37.2, nx:442, ny:382},     // cell in degrees, south-west corner, columns, rows: six cells past the view on every side
  // tight seams, the borders are sourced: gaps up to about 0.4° are closed, detached pieces under about 1,400 km² join
  // their neighbour, islands of one or two cells stay
  // pocket: blank land shut in by states stays blank if it has more cells than this (about 30,000 km²; js/borders.js step 5)
  seam: {fill:0.4, fillPre:0.4, close:0.2, minPiece:3, minIsle:1, pocket:60, striped:1},
  // the full timeline's scale: [year, position 0-1]
  anchors: [[-7500,0],[-3000,0.08],[-1000,0.17],[-146,0.25],[640,0.35],[1000,0.44],[1450,0.57],[1650,0.66],[1800,0.74],[1880,0.81],[1914,0.87],[1960,0.94],[2026.5,1]],
  // [from, to, colour, name]
  eras: [[-7500,-3000,'#3a3427','Green Sahara'],[-3000,-1000,'#4a3b22','Egypt and Kerma'],[-1000,-146,'#3d3040','Kush and Carthage'],[-146,640,'#31404d','Rome and Aksum'],[640,1450,'#4d4327','Trading empires'],[1450,1650,'#4d2b2b','First European posts'],[1650,1880,'#2b3d4d','Kingdoms and slave trade'],[1880,1960,'#4a3f20','Colonial rule'],[1960,2026.5,'#28405c','Independence']],
  scripts: ['data/basemap/africa.js','data/islands.js','data/sources.js','data/world/index.js','js/world.js',
    'data/sources/africa.js','data/sources/mideast.js','data/sources/mideast-2.js','data/sources/europe.js','data/sources/europe-2.js','data/sources/europe-3.js','data/sources/europe-4.js','data/sources/europe-6.js','data/sources/europe-5.js','data/sources/europe-7.js','data/sources/europe-8.js',
    'data/islands/africa.js','data/islands/mideast.js','data/islands/europe.js',
    // africa last: its cut lists for European and Middle Eastern states hold those of the other files too
    'data/states/mideast.js','data/states/mideast-2.js','data/states/europe.js','data/states/europe-2.js','data/states/europe-3.js','data/states/europe-4.js','data/states/europe-6.js','data/states/europe-5.js','data/states/europe-7.js','data/states/europe-8.js','data/states/africa.js','data/colours.js',
    'data/rulers/africa.js','data/rulers/mideast.js','data/rulers/mideast-2.js','data/rulers/europe.js','data/rulers/europe-2.js','data/rulers/europe-3.js','data/rulers/europe-4.js','data/rulers/europe-6.js','data/rulers/europe-5.js']
};
