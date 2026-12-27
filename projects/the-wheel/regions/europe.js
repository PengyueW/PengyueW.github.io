// Map settings: Europe: Iceland to the Urals, with the Mediterranean and the North African coast
window.REGION = {
  id: 'europe',
  time: [-7000, 2026.5],                                  // range of the timeline (negative: BCE; there is no year 0)
  start: 1200,                                            // opens here: the Holy Roman Empire, the Angevins, Byzantium, Almohads and the principalities of Rus
  view: {lon:[-25,65], lat:[27,72], proj:'mercator'},
  grid: {cell:0.15, lon:-25.9, lat:26.1, nx:612, ny:312},     // cell in degrees, south-west corner, columns, rows: six cells past the view on every side
  // tight seams, the borders are sourced: gaps up to about 0.4° are closed, detached pieces under about 1,400 km² join
  // their neighbour, islands of one or two cells stay
  seam: {fill:0.4, fillPre:0.4, close:0.2, minPiece:8, minIsle:1, striped:1},
  // the full timeline's scale: [year, position 0-1]
  anchors: [[-7000,0],[-3000,0.07],[-1000,0.14],[-500,0.2],[-31,0.29],[476,0.38],[800,0.45],[1100,0.53],[1453,0.63],[1648,0.71],[1789,0.78],[1914,0.88],[1945,0.94],[2026.5,1]],
  // [from, to, colour, name]
  eras: [[-7000,-3000,'#3a3427','Stone Age'],[-3000,-1000,'#4a3b22','Bronze Age'],[-1000,-500,'#3d3040','Iron Age'],[-500,-31,'#31404d','Greece and Rome'],[-31,476,'#4d4327','Roman Empire'],[476,1000,'#4d2b2b','Early Middle Ages'],[1000,1453,'#2b3d4d','High and Late Middle Ages'],[1453,1789,'#4a3f20','Early modern'],[1789,1914,'#28405c','Age of revolutions'],[1914,1945.4,'#5c2a2a','World wars'],[1945.4,2026.5,'#3a3427','Today']],
  notes: [
    'Before writing the map shows archaeological cultures: ways of building, burying and making pots, not states or peoples with one ruler. Dates come from radiocarbon and can be off by a century or more. An empty area had people too, but no culture is drawn there.',
    'The borders before 600 follow hand-drawn districts between rivers, mountains and Roman provinces. Peoples such as Gauls, Germani or Slavs were many tribes; they are drawn together where no single one can be mapped.',
    'Greek leagues are drawn by region, not city by city. Hundreds of Greek colonies on the coasts were too small to draw.',
    'The kings of Rome are legend. The Roman Republic was led by two consuls who changed every year; they are not listed.',
    'The Byzantine Empire is the eastern half of the Roman Empire. The map changes the name in January 395, when the Empire was divided for good; its people went on calling themselves Romans.'
  ],
  scripts: ['data/basemap/europe.js','data/islands.js','data/sources.js','data/world/index.js','js/world.js',
    'data/sources/europe.js','data/sources/europe-2.js','data/sources/europe-3.js','data/sources/europe-4.js','data/sources/europe-6.js','data/sources/europe-5.js','data/sources/europe-7.js','data/sources/europe-8.js','data/sources/europe-8b.js','data/sources/mideast.js','data/sources/mideast-2.js','data/sources/africa.js',
    'data/islands/europe.js','data/islands/mideast.js','data/islands/africa.js',
    'data/states/europe.js','data/states/europe-2.js','data/states/europe-3.js','data/states/europe-4.js','data/states/europe-6.js','data/states/europe-5.js','data/states/europe-7.js','data/states/europe-8.js','data/states/mideast.js','data/states/mideast-2.js','data/states/africa.js','data/colours.js',
    'data/rulers/europe.js','data/rulers/europe-2.js','data/rulers/europe-3.js','data/rulers/europe-4.js','data/rulers/europe-6.js','data/rulers/europe-5.js','data/rulers/europe-7.js','data/rulers/europe-8.js','data/rulers/mideast.js','data/rulers/mideast-2.js','data/rulers/africa.js']
};
