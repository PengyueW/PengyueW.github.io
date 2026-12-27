// Map settings: Middle East: Greece to the Indus, Sudan to the Caspian
window.REGION = {
  id: 'mideast',
  time: [-9500, 2026.5],                                  // range of the timeline (negative: BCE; there is no year 0)
  start: 1160,                                            // opens here: crusader states, Zengids and Seljuks, with Byzantium and the last Fatimids
  view: {lon:[19,75], lat:[8,47], proj:'equirect', lat0:30},
  grid: {cell:0.12, lon:18.28, lat:7.28, nx:479, ny:337},     // cell in degrees, south-west corner, columns, rows: six cells past the view on every side
  // tight seams, the borders are sourced: gaps up to about 0.4° are closed, detached pieces under about 1,400 km² join
  // their neighbour, islands of one or two cells stay
  seam: {fill:0.4, fillPre:0.4, close:0.2, minPiece:9, minIsle:1, striped:1, pocket:60},
  // the full timeline's scale: [year, position 0-1]
  anchors: [[-9500,0],[-3400,0.07],[-2000,0.17],[-1200,0.26],[-550,0.35],[-323,0.42],[224,0.51],[632,0.59],[1258,0.71],[1517,0.78],[1800,0.86],[1920,0.92],[2026.5,1]],
  // [from, to, colour, name]
  eras: [[-9500,-3400,'#3a3427','First farmers'],[-3400,-2000,'#4a3b22','Early Bronze Age'],[-2000,-1200,'#3d3040','Bronze Age'],[-1200,-550,'#31404d','Iron Age'],[-550,-323,'#4d4327','Persia'],[-323,-141,'#33472f','Hellenism'],[-141,224,'#4d2b2b','Parthia and Rome'],[224,632,'#2b3d4d','Late Antiquity'],[632,1258,'#4a3f20','Caliphates'],[1258,1517,'#28405c','Mongols'],[1517,1920,'#5c2a2a','Ottomans, Safavids, Qajars'],[1920,2026.5,'#3a3427','Modern']],
  // shown in the sources dialog
  notes: [
    'Dates before about 1400 BCE depend on the chronology used. Mesopotamia follows the Middle Chronology (Hammurabi 1792 to 1750 BCE), Egypt the conventional chronology (Ramesses II 1279 to 1213 BCE). Other systems differ by up to about a century.',
    'Before the first millennium BCE no state had a border line. The shapes show the districts around the cities a state is known to have held.',
    'Cultures without writing are drawn where their sites were found. Neighbouring areas were not empty.',
    'Early empires ruled through vassals. A vassal with its own king is drawn as a state of its own, or striped where its overlord also held the land.'
  ],
  scripts: ['data/basemap/mideast.js','data/islands.js','data/sources.js','data/world/index.js','js/world.js',
    'data/sources/mideast.js','data/sources/mideast-2.js','data/sources/europe.js','data/sources/europe-2.js','data/sources/europe-3.js','data/sources/europe-4.js','data/sources/europe-6.js','data/sources/europe-5.js','data/sources/europe-7.js','data/sources/europe-8.js','data/sources/europe-8b.js','data/sources/africa.js','data/sources/india.js','data/sources/india-2.js','data/sources/india-3.js','data/sources/india-4.js',
    'data/islands/mideast.js','data/islands/europe.js','data/islands/africa.js','data/islands/india.js',
    'data/states/mideast.js','data/states/mideast-2.js','data/states/europe.js','data/states/europe-2.js','data/states/europe-3.js','data/states/europe-4.js','data/states/europe-6.js','data/states/europe-5.js','data/states/europe-7.js','data/states/europe-8.js','data/states/africa.js','data/states/india.js','data/states/india-2.js','data/states/india-3.js','data/states/india-4.js','data/colours.js',
    'data/rulers/mideast.js','data/rulers/mideast-2.js','data/rulers/europe.js','data/rulers/europe-2.js','data/rulers/europe-3.js','data/rulers/europe-4.js','data/rulers/europe-6.js','data/rulers/europe-5.js','data/rulers/europe-7.js','data/rulers/europe-8.js','data/rulers/africa.js','data/rulers/india.js','data/rulers/india-2.js','data/rulers/india-3.js']
};
