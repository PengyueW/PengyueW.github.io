// Latin America: hand-made layer over the generated data in data/world/ (merged by js/world.js).
// Part 1: peoples and states before the Europeans, drawn by hand around the sites named. Part 2: everything since the Incas'
// expansion, made from one dated list of who held which district (LAND, further down). Part 3: the texts of those states.
// Fields and frames as in data/polities_*.js. Dates: negative = BCE. A shape drawn around sites and finds is grade D.
window.STATES=window.STATES||[];
(function(){
var FIRST=STATES.length;
if(REGION.id!=='latam') return;      // the empires are drawn here for the Americas only; the other maps keep the generated shapes
var W='English Wikipedia articles (intro and dates) and general reference knowledge of the sites; no survey or treaty border exists';
function A(o){ STATES.push(o); }
// one people or state with one shape for its whole life: S(record, grade, note on the shape, ring, ...)
function S(o,g,note){
  var ps=Array.prototype.slice.call(arguments,3);
  o.frames=[{f:o.f,t:o.t,g:g,srcs:o.srcs,note:note+(g==='D'?'. Searched: '+W:''),ps:ps}];
  if(!o.tp) o.tp=g==='D'?'p':'r';
  A(o);
}

// ---------- Andes and coast ----------
S({id:'caral',n:'Caral–Supe (Norte Chico)',abbr:'Caral',c:'#C98B3A',f:-3500,t:-1800,cap:'Caral, in the Supe valley (largest known town)',fdr:'Unknown; first towns about 3500 BCE at Huaricanga',lr:'Towns abandoned about 1800 BCE',note:'The oldest known cities of the Americas: some thirty towns with platform mounds in four dry valleys north of Lima. Its people had cotton and squash but no pottery.',srcs:[600]},
 'D','Valleys of Huaura, Supe, Pativilca and Fortaleza',[[-78.1,-10.1],[-77.5,-10.0],[-76.9,-10.5],[-76.9,-11.1],[-77.4,-11.3],[-77.9,-10.7]]);
S({id:'valdivia',n:'Valdivia culture',abbr:'Valdivia',c:'#5E8C61',f:-3500,t:-1500,cap:'None; villages such as Real Alto and Loma Alta',fdr:'Unknown; about 3500 BCE',lr:'Followed by the Machalilla culture about 1500 BCE',note:'Farming and fishing villages on the coast of Ecuador, among the first in the Americas to make pottery. Their small clay figures of women are the best known finds.',srcs:[600]},
 'D','Coast of Santa Elena, Guayas and southern Manabí',[[-81.1,-1.0],[-80.3,-0.8],[-79.7,-1.8],[-79.7,-2.9],[-80.0,-3.5],[-80.5,-3.0],[-81.1,-2.2]]);
S({id:'casma-sechin',n:'Sechín and Casma',abbr:'Sechín',c:'#8E5EA2',f:-2000,t:-900,cap:'Sechín Alto, in the Casma valley',fdr:'Unknown; main building about 2000 to 1500 BCE',lr:'Centres abandoned in the early first millennium BCE',note:'Large platform mounds in the Casma valley. Sechín Alto was one of the biggest buildings of its time in the Americas, and Cerro Sechín is known for its carved stone warriors.',srcs:[600]},
 'D','Casma and Nepeña valleys',[[-78.7,-9.0],[-78.0,-8.9],[-77.8,-9.5],[-77.9,-10.0],[-78.5,-9.9]]);
S({id:'cupisnique',n:'Cupisnique culture',abbr:'Cupisnique',c:'#B5533C',f:-1500,t:-500,cap:'None known; temples such as Caballo Muerto',fdr:'Unknown; about 1500 BCE',lr:'Merged into the Chavín style and later local cultures',note:'Temple builders and potters of the north coast of Peru. Their art of felines, birds and spiders came before Chavín and influenced it.',srcs:[600]},
 'D','North coast from Lambayeque to Virú',[[-80.2,-6.2],[-79.2,-6.1],[-78.5,-7.4],[-78.3,-8.4],[-78.8,-8.8],[-79.6,-7.6]]);
A({id:'chavin',n:'Chavín culture',abbr:'Chavín',tp:'p',c:'#2F7F86',f:-900,t:-250,cap:'Chavín de Huántar',fdr:'Unknown; the temple grew from about 900 BCE',lr:'The temple was given up about 250 BCE',note:'A temple in the northern highlands of Peru whose style, with fanged gods and hallucinogenic rites, spread over much of the coast and mountains. It was a shared cult and exchange network more than a state.',srcs:[600],frames:[
 {f:-900,t:-500,g:'D',srcs:[600],note:'Area of the first temple. Searched: '+W,ps:[[[-78.2,-8.4],[-77.3,-8.2],[-76.5,-9.0],[-76.4,-10.2],[-77.2,-10.4],[-78.0,-9.6]]]},
 {f:-500,t:-250,g:'D',srcs:[600],note:'Finds in the Chavín style at its widest. Searched: '+W,ps:[[[-79.6,-6.6],[-78.6,-6.0],[-77.4,-7.0],[-76.2,-9.0],[-75.2,-11.4],[-74.6,-13.0],[-75.6,-13.2],[-76.7,-12.2],[-77.6,-10.8],[-78.6,-8.8]]]}]});
S({id:'paracas',n:'Paracas culture',abbr:'Paracas',c:'#C0504D',f:-800,t:-100,cap:'None; cemeteries on the Paracas peninsula',fdr:'Unknown; about 800 BCE',lr:'Grew into the Nazca culture about 100 BCE',note:'Known from burials on the Paracas peninsula, excavated from the 1920s by Julio Tello: hundreds of mummies in embroidered cloaks, many with reshaped or surgically opened skulls.',srcs:[600]},
 'D','Chincha, Pisco and Ica valleys',[[-76.5,-13.1],[-75.6,-13.0],[-75.0,-14.0],[-75.0,-14.9],[-75.7,-15.0],[-76.6,-14.0]]);
S({id:'nazca',n:'Nazca culture',abbr:'Nazca',c:'#D08C2E',f:-100,t:750,cap:'Cahuachi (ceremonial centre)',fdr:'Unknown; grew out of Paracas about 100 BCE',lr:'Faded in the 8th century under Wari influence',note:'Makers of the giant line drawings in the desert, of many-coloured pottery and of underground water channels. Cahuachi was a place of pilgrimage rather than a city.',srcs:[600]},
 'D','Valleys of Ica and the Río Grande de Nazca',[[-76.3,-13.8],[-75.4,-13.6],[-74.6,-14.3],[-74.2,-15.2],[-74.6,-15.9],[-75.4,-15.3],[-76.1,-14.6]]);
S({id:'moche',n:'Moche',abbr:'Moche',c:'#B8433F',f:100,t:800,cap:'Huacas de Moche in the south; Sipán, San José de Moro and others in the north',fdr:'Unknown; about 100',lr:'Broke up between about 700 and 800 after droughts and floods',note:'Several related kingdoms of the north coast of Peru, with irrigated valleys, great adobe pyramids, fine goldwork and portrait pots. The tomb of the Lord of Sipán was found in 1987.',srcs:[600]},
 'D','Coastal valleys from Piura to Huarmey',[[-80.6,-4.9],[-79.8,-5.2],[-79.1,-6.6],[-78.5,-7.7],[-78.0,-8.9],[-77.8,-10.0],[-78.4,-10.1],[-79.4,-8.2],[-80.4,-6.6],[-81.1,-6.0]]);
S({id:'lima-culture',n:'Lima culture',abbr:'Lima',c:'#4F81BD',f:100,t:650,cap:'Cajamarquilla, Pucllana and other centres near Lima',fdr:'Unknown; about 100',lr:'Declined about 650 as Wari influence reached the coast',note:'Farmers of the valleys around modern Lima, who built pyramids of small upright adobe bricks. Several of them still stand among the houses of the city.',srcs:[600]},
 'D','Chancay, Chillón, Rímac and Lurín valleys',[[-77.6,-11.1],[-76.9,-11.0],[-76.3,-11.7],[-76.3,-12.5],[-76.9,-12.6],[-77.4,-11.8]]);
S({id:'recuay',n:'Recuay culture',abbr:'Recuay',c:'#7A9E3F',f:-200,t:600,cap:'None known; settlements such as Chinchawas and Honcopampa',fdr:'Unknown; about 200 BCE',lr:'Absorbed into the Wari world about 600',note:'Herders and farmers of the Callejón de Huaylas in the highlands of Ancash, neighbours of the Moche. They left stone warriors, underground tombs and white painted pottery.',srcs:[600]},
 'D','Highlands of Ancash',[[-78.0,-8.4],[-77.4,-8.3],[-76.9,-9.2],[-76.9,-10.2],[-77.4,-10.4],[-77.8,-9.6]]);
S({id:'pucara',n:'Pukara culture',abbr:'Pukara',c:'#6B4C9A',f:-200,t:300,cap:'Pukara, north of Lake Titicaca',fdr:'Unknown; about 200 BCE',lr:'Site given up about 200 to 400',note:'A town with terraces and sunken courts north of Lake Titicaca, the strongest centre of the basin before Tiwanaku. Its dates are known only roughly.',srcs:[600]},
 'D','Northern basin of Lake Titicaca',[[-71.3,-14.4],[-70.2,-14.3],[-69.4,-15.0],[-69.8,-15.7],[-70.6,-16.1],[-71.2,-15.5]]);
A({id:'tiwanaku',n:'Tiwanaku',abbr:'Tiwanaku',tp:'r',c:'#A0522D',f:600,t:1000,cap:'Tiwanaku, by Lake Titicaca',fdr:'Unknown; the city grew great from about 600',lr:'Fell apart about 1000',note:'A city of stone temples at 3,850 metres, fed by raised fields along Lake Titicaca. Its colonies and trade reached the coast of southern Peru and northern Chile; how far it was one state is debated.',srcs:[600],frames:[
 {f:600,t:750,g:'D',srcs:[600],note:'Southern lake basin. Searched: '+W,ps:[[[-70.6,-15.8],[-69.6,-15.4],[-68.6,-15.6],[-67.8,-16.6],[-68.0,-17.6],[-69.2,-17.6],[-70.2,-17.0]]]},
 {f:750,t:1000,g:'D',srcs:[600],note:'With the colonies in Moquegua, Azapa and Cochabamba. Searched: '+W,ps:[[[-71.2,-14.9],[-69.8,-14.6],[-68.2,-15.4],[-66.8,-16.6],[-65.6,-17.4],[-66.2,-18.4],[-67.8,-19.2],[-69.2,-19.0],[-70.4,-18.8],[-71.2,-17.6],[-70.8,-16.4]]]}]});
A({id:'wari',n:'Wari Empire',abbr:'Wari',tp:'r',c:'#3E6FA8',f:600,t:1100,cut:['nazca','chincha'],cap:'Huari, near Ayacucho',fdr:'Unknown; about 600',lr:'Collapsed by about 1100',note:'The first large empire of the Andes, ruled from Huari near Ayacucho. It built planned towns such as Pikillacta, roads and terraces, and kept records with knotted cords long before the Incas.',srcs:[600],frames:[
 {f:600,t:700,g:'D',srcs:[600],note:'Core and first provinces. Searched: '+W,ps:[[[-75.6,-12.4],[-74.4,-12.2],[-73.0,-13.0],[-71.4,-13.2],[-71.2,-14.2],[-72.6,-14.8],[-74.2,-15.6],[-75.4,-15.0],[-76.2,-13.6]]]},
 {f:700,t:1000,g:'D',srcs:[600],note:'Greatest reach, from Cajamarca to Moquegua. Searched: '+W,ps:[[[-79.0,-6.8],[-77.8,-7.0],[-76.4,-9.0],[-75.0,-11.0],[-73.2,-12.6],[-71.2,-13.2],[-70.9,-14.6],[-71.4,-16.2],[-71.0,-17.2],[-72.4,-16.8],[-74.4,-15.9],[-75.9,-14.9],[-76.6,-13.4],[-77.4,-11.6],[-78.2,-9.8],[-78.6,-8.4]]]},
 {f:1000,t:1100,g:'D',srcs:[600],note:'Last century, core only. Searched: '+W,ps:[[[-75.4,-12.4],[-74.2,-12.3],[-73.0,-13.2],[-73.2,-14.4],[-74.4,-14.8],[-75.2,-14.0]]]}]});
S({id:'sican',n:'Sicán (Lambayeque)',abbr:'Sicán',c:'#D9A441',f:800,t:1375,cap:'Batán Grande, later Túcume',fdr:'Naymlap in legend',lr:'Conquered by Chimor about 1375',note:'Successors of the Moche in the Lambayeque valleys. Their smiths worked gold, silver and arsenical copper on a large scale, and the capital Batán Grande was burnt about 1100.',srcs:[600]},
 'D','Lambayeque and neighbouring valleys',[[-80.9,-5.9],[-80.0,-5.6],[-79.3,-6.0],[-79.1,-6.9],[-79.5,-7.4],[-80.0,-7.0]]);
A({id:'chimor',drop:1});       // the early years of the same kingdom, joined to chimu-empire
A({id:'chimu-empire',n:'Chimor (Chimú Empire)',abbr:'Chimor',c:'#7D4E8C',f:900,t:1470,cap:'Chan Chan',fdr:'Taycanamo in legend, about 900',lr:'Minchancaman, taken by the Incas about 1470',note:'Kings of the north coast of Peru, ruling from the mud-brick city of Chan Chan. Chimor grew to about 1,000 kilometres of coast and was the strongest rival of the Incas.',srcs:[600,25],frames:[
 {f:900,t:1200,g:'D',srcs:[600],note:'Moche valley and its neighbours. Searched: '+W,ps:[[[-79.6,-7.5],[-78.8,-7.4],[-78.3,-8.2],[-78.5,-8.9],[-79.0,-8.5]]]},
 {f:1200,t:1375,g:'D',srcs:[600],note:'After the first conquests, about 1200. Searched: '+W,ps:[[[-79.8,-7.1],[-78.9,-7.0],[-78.2,-8.0],[-77.9,-9.4],[-78.3,-9.7],[-79.2,-8.4]]]},
 {f:1375,t:1470,g:'C',srcs:[600],note:'From Tumbes to the Chillón valley, as Spanish writers described it',ps:[[[-80.9,-3.4],[-80.2,-3.5],[-79.9,-5.0],[-79.0,-6.4],[-78.3,-7.8],[-77.7,-9.4],[-77.2,-10.8],[-76.8,-11.7],[-77.4,-11.7],[-78.4,-9.9],[-79.3,-8.2],[-80.2,-6.8],[-81.3,-6.1],[-81.5,-4.4]]]}]});
S({id:'cajamarca-culture',n:'Cajamarca culture',abbr:'Cajamarca',c:'#58A08A',f:200,t:1470,cap:'Coyor, later Cajamarca (Cuismancu)',fdr:'Unknown; about 200',lr:'Kingdom of Cuismancu taken by the Incas about 1470',note:'Highland people of northern Peru, known for thin pottery of white clay that was traded as far as the Wari cities. The late kingdom of Cuismancu was allied with Chimor.',srcs:[600]},
 'D','Highlands of Cajamarca',[[-79.0,-6.3],[-78.3,-6.2],[-77.9,-7.1],[-77.9,-7.9],[-78.4,-7.7],[-78.9,-7.0]]);
S({id:'chancay',n:'Chancay culture',abbr:'Chancay',c:'#8FB04E',f:1000,t:1470,cap:'None known; towns in the Chancay and Huaura valleys',fdr:'Unknown; about 1000',lr:'Under Chimor and then the Incas by about 1470',note:'People of the coast north of Lima, known for black and white pottery, gauze textiles and cloth dolls made for graves.',srcs:[600]},
 'D','Huaura and Chancay valleys',[[-77.9,-10.6],[-77.2,-10.5],[-76.7,-11.1],[-76.8,-11.6],[-77.3,-11.7]]);
S({id:'ychsma',n:'Ychsma (Pachacamac)',abbr:'Ychsma',c:'#C46D8E',f:1100,t:1470,cap:'Pachacamac',fdr:'Unknown; about 1100, after Wari',lr:'Absorbed by the Incas about 1470',note:'Lordship of the Rímac and Lurín valleys around the oracle of Pachacamac, which pilgrims from the whole coast visited. The Incas kept the oracle and added a temple of the Sun.',srcs:[600]},
 'D','Rímac and Lurín valleys',[[-77.2,-11.75],[-76.6,-11.65],[-76.1,-12.1],[-76.3,-12.7],[-76.9,-12.6]]);
S({id:'chincha',n:'Chincha kingdom',abbr:'Chincha',c:'#3F9AA8',f:900,t:1476,cap:'La Centinela, near Chincha',fdr:'Unknown; about 900',lr:'Joined the Incas about 1476, by agreement according to the chronicles',note:'A rich coastal kingdom whose merchants traded by raft and caravan. Its lord was the only man besides the Inca who was carried in a litter at Cajamarca in 1532.',srcs:[600]},
 'D','Chincha, Pisco and Ica valleys',[[-76.7,-12.9],[-75.9,-12.8],[-75.2,-13.7],[-75.2,-14.9],[-75.9,-15.0],[-76.6,-14.0]]);
S({id:'chanca',n:'Chanka confederation',abbr:'Chanka',c:'#9C6B30',f:1200,t:1438,cap:'Waman Karpa, near Andahuaylas (by tradition)',fdr:'Unknown; about 1200, after Wari',lr:'Beaten by the Incas about 1438',note:'Hill towns of Andahuaylas and Ayacucho. Their attack on Cusco about 1438 was thrown back by the prince Pachacuti, whose victory is the traditional start of the Inca Empire.',srcs:[600]},
 'D','Andahuaylas and Ayacucho',[[-75.1,-12.7],[-74.2,-12.6],[-73.1,-13.2],[-72.9,-14.0],[-73.6,-14.6],[-74.7,-14.3]]);
A({id:'aymara-kingdoms',tp:'p',n:'Aymara kingdoms',abbr:'Aymara',c:'#5B7FB5',f:1150,t:1471,cap:'Hatunqulla (Colla), Chucuito (Lupaca) and others',fdr:'Unknown; after the fall of Tiwanaku',lr:'Conquered by Pachacuti and Topa Inca, about 1450 to 1477',note:'A dozen herding kingdoms around Lake Titicaca and on the high plain, among them the Colla and Lupaca, often at war with each other. They buried their lords in stone towers.',srcs:[600],frames:[
 {f:1150,t:1463,g:'D',srcs:[600],note:'High plain from Lake Titicaca to Lake Poopó. Searched: '+W,ps:[[[-71.2,-14.6],[-69.8,-14.4],[-68.2,-15.6],[-67.0,-17.0],[-65.6,-18.4],[-66.0,-20.2],[-67.8,-20.2],[-69.0,-18.6],[-70.2,-17.2],[-71.2,-16.0]]]},
 {f:1463,t:1471,g:'D',srcs:[600],note:'Pacajes, Caranga and the others south of the lake after the fall of the Colla and Lupaca. Searched: '+W,ps:[[[-69.0,-16.0],[-68.2,-15.6],[-67.0,-17.0],[-65.6,-18.4],[-66.0,-20.2],[-67.8,-20.2],[-69.0,-18.6],[-69.4,-17.4]]]}]});
A({id:'cuzco',n:'Kingdom of Cusco',abbr:'Cusco',c:'#2E8B57',f:1200,t:1438,cap:'Cusco',fdr:'Manco Cápac in legend, about 1200',lr:'Became the Inca Empire under Pachacuti, 1438',note:'The small state from which the Inca Empire grew. Its first seven or eight kings are known only from later tradition.',srcs:[600,25],frames:[
 {f:1200,t:1438,g:'D',srcs:[600],note:'Cusco valley and the Sacred Valley. Searched: '+W,ps:[[[-72.8,-13.0],[-71.8,-12.9],[-71.1,-13.5],[-71.4,-14.2],[-72.2,-14.2],[-72.8,-13.8]]]}]});
S({id:'diaguita',n:'Diaguita',abbr:'Diaguita',c:'#A8643C',f:1000,t:1475,cap:'None; many chiefdoms and hill forts',fdr:'Unknown; about 1000',lr:'Taken into the Inca Empire about 1475; the Calchaquí fought the Spanish until 1667',note:'Farming peoples of the dry valleys on both sides of the Andes, with fortified towns such as Quilmes and painted burial urns.',srcs:[600]},
 'D','Calchaquí valleys and the Norte Chico of Chile',[[-67.0,-24.6],[-65.6,-24.6],[-65.6,-27.2],[-66.6,-29.4],[-68.4,-30.8],[-70.4,-31.4],[-71.6,-31.0],[-71.4,-29.0],[-70.8,-27.2],[-69.4,-27.0],[-68.0,-26.4]]);

// ---------- Ecuador, Colombia, Panama ----------
S({id:'chorrera',n:'Chorrera culture',abbr:'Chorrera',c:'#4C9F70',f:-1300,t:-300,cap:'None known',fdr:'Unknown; about 1300 BCE',lr:'Followed by several local cultures about 300 BCE',note:'Village culture of the coast and lowlands of Ecuador, known for polished pottery and whistling bottles in the shape of animals and people.',srcs:[600]},
 'D','Coast and western lowlands of Ecuador',[[-80.9,-0.2],[-79.6,0.6],[-79.0,-0.8],[-79.2,-2.4],[-80.0,-3.3],[-81.0,-2.3]]);
S({id:'la-tolita',n:'Tumaco–La Tolita culture',abbr:'La Tolita',c:'#C9A227',f:-600,t:400,cap:'La Tolita island, at the mouth of the Santiago',fdr:'Unknown; about 600 BCE',lr:'Abandoned about 400',note:'Mangrove coast on both sides of the modern border of Ecuador and Colombia. Its smiths were the first known anywhere to work platinum, sintered with gold.',srcs:[600]},
 'D','Coast from Esmeraldas to Tumaco and Buenaventura',[[-80.1,0.8],[-79.2,0.5],[-78.3,1.2],[-77.3,2.6],[-77.0,3.6],[-77.6,3.5],[-78.8,2.2],[-79.4,1.4]]);
S({id:'manteno',n:'Manteño–Huancavilca',abbr:'Manteño',c:'#4A7C9B',f:850,t:1535.0466,cap:'Jocay (Manta) and Salangome',fdr:'Unknown; about 850',lr:'Under Spanish rule from 1535',note:'Seafaring lords of the coast of Ecuador. Their balsa rafts carried red spondylus shell to Peru and Mexico; one was met at sea by Pizarro\'s pilot in 1526.',srcs:[600]},
 'D','Coast of Manabí, Santa Elena and Guayas',[[-80.7,-0.4],[-80.0,-0.3],[-79.6,-1.6],[-79.7,-2.9],[-80.3,-3.2],[-81.1,-2.2]]);
S({id:'canari',n:'Cañari',abbr:'Cañari',c:'#B0713A',f:600,t:1470,cap:'Hatun Cañar and Guapondelig (Cuenca)',fdr:'Unknown',lr:'Conquered by Topa Inca in the late 15th century',note:'Chiefdoms of the southern highlands of Ecuador. They resisted the Incas, were later punished by Atahualpa, and sided with the Spanish in the conquest. The start date is a rough estimate.',srcs:[600]},
 'D','Provinces of Azuay and Cañar',[[-79.7,-2.3],[-78.7,-2.2],[-78.3,-3.0],[-78.9,-3.8],[-79.6,-3.4]]);
S({id:'san-agustin',n:'San Agustín culture',abbr:'San Agustín',c:'#77803A',f:1,t:900,cap:'None; ceremonial ground at San Agustín',fdr:'Unknown; monuments mostly from about 1 to 900',lr:'Building of tombs and statues stopped about 900',note:'Chiefdoms at the source of the Magdalena river that set up hundreds of stone statues of gods, warriors and animals over the graves of their leaders. The site is World Heritage.',srcs:[600]},
 'D','Upper Magdalena',[[-76.9,1.5],[-76.2,1.4],[-75.4,2.0],[-75.5,2.8],[-76.2,2.8],[-76.8,2.2]]);
S({id:'quimbaya',n:'Quimbaya',abbr:'Quimbaya',c:'#E0B040',f:300,t:1541.12,cap:'None; chiefdoms of the middle Cauca',fdr:'Unknown; classic goldwork from about 300',lr:'Under Spanish rule from about 1540',note:'Peoples of the middle Cauca valley, known for cast gold flasks, helmets and figures. Most of the fine pieces are older than the people the Spanish met under this name.',srcs:[600]},
 'D','Middle Cauca valley',[[-76.2,4.3],[-75.4,4.3],[-75.2,5.4],[-75.4,6.4],[-76.0,6.3],[-76.2,5.2]]);
S({id:'zenu',n:'Zenú',abbr:'Zenú',c:'#4FA3A5',f:-200,t:1533.42,cap:'Finzenú, Panzenú and Zenúfana',fdr:'Unknown; about 200 BCE',lr:'Plundered and conquered by the Spanish from the 1530s',note:'Peoples of the Sinú and San Jorge rivers, who drained some 500,000 hectares of wetland with canals and raised fields and buried their dead with gold.',srcs:[600]},
 'D','Sinú and San Jorge valleys',[[-76.4,8.9],[-75.6,9.6],[-74.7,9.2],[-74.6,8.2],[-75.4,7.6],[-76.2,8.0]]);
S({id:'tairona',n:'Tairona',abbr:'Tairona',c:'#6A994E',f:200,t:1600,cap:'Teyuna (Ciudad Perdida), Pocigueica and Bonda',fdr:'Unknown; about 200, towns from about 900',lr:'Broken by the Spanish campaign of 1599 to 1600',note:'Stone-built towns on the slopes of the Sierra Nevada de Santa Marta, linked by paved paths. They held out against the Spanish for 75 years; the Kogi and their neighbours are their descendants.',srcs:[600]},
 'D','Northern slopes of the Sierra Nevada de Santa Marta',[[-74.25,10.8],[-74.2,11.4],[-73.3,11.35],[-73.1,11.0],[-73.7,10.6]]);
S({id:'muisca',n:'Muisca Confederation',abbr:'Muisca',c:'#D4AC0D',f:1000,t:1538.5945,cap:'Bacatá (Funza) and Hunza (Tunja)',fdr:'First named rulers: Michuá of Hunza and Meicuchuca of Bacatá, about 1450',lr:'Sagipa and Aquiminzaque; conquered by Jiménez de Quesada 1537 to 1540',note:'Salt and emerald traders of the highlands around Bogotá, under two main lords, the zipa and the zaque. The rite of a gilded chief on Lake Guatavita is behind the legend of El Dorado.',srcs:[600]},
 'D','Highlands of Cundinamarca and Boyacá',[[-74.6,4.2],[-74.0,4.0],[-73.3,4.8],[-72.6,5.7],[-72.6,6.4],[-73.3,6.4],[-74.1,5.5],[-74.6,4.9]]);
S({id:'cocle',n:'Coclé (Gran Coclé)',abbr:'Coclé',c:'#B95F89',f:500,t:1519.62,cap:'None; cemeteries at Sitio Conte and El Caño',fdr:'Unknown; painted pottery older, rich graves from about 700',lr:'Overrun by the Spanish after 1515',note:'Chiefdoms of central Panama whose lords were buried at Sitio Conte and El Caño with gold breastplates and many attendants. The start date is approximate.',srcs:[600]},
 'D','Azuero peninsula and Coclé',[[-81.6,7.4],[-80.0,7.4],[-79.9,8.4],[-80.2,9.0],[-81.2,8.7],[-81.7,8.1]]);
S({id:'diquis',n:'Diquís culture',abbr:'Diquís',c:'#5F9EA0',f:700,t:1530,cap:'None; Finca 6 and other sites',fdr:'Unknown; about 700',lr:'Ended with the Spanish conquest',note:'Chiefdoms of southern Costa Rica that carved several hundred stone balls, up to 2.6 metres across. What the balls were for is not known.',srcs:[600]},
 'D','Diquís delta and Osa',[[-84.0,9.4],[-83.2,9.5],[-82.6,8.9],[-82.8,8.2],[-83.8,8.4]]);

// ---------- Amazon, Brazil, Antilles ----------
S({id:'casarabe',n:'Casarabe culture',abbr:'Casarabe',c:'#5C8D4C',f:500,t:1400,cap:'Cotoca and Landívar (largest known towns)',fdr:'Unknown; about 500',lr:'Abandoned about 1400, reason unknown',note:'Low-density towns in the plains of Moxos in Bolivia, with stepped platforms, causeways and canals. Aerial laser scans published in 2022 showed how large they were.',srcs:[600]},
 'D','South-east of Trinidad in the Llanos de Moxos',[[-65.2,-14.2],[-63.8,-13.9],[-62.9,-14.8],[-63.4,-15.7],[-64.6,-15.8],[-65.2,-15.1]]);
S({id:'marajoara',n:'Marajoara culture',abbr:'Marajoara',c:'#B5651D',f:400,t:1400,cap:'None; mounds such as Teso dos Bichos and Camutins',fdr:'Unknown; about 400',lr:'Declined by about 1400',note:'Builders of house and burial mounds on Marajó island at the mouth of the Amazon, known for large incised and painted urns. Their height was between about 800 and 1400.',srcs:[600]},
 'D','Marajó; the mounds stand in the grasslands of the east',[[-51.1,0.0],[-48.3,0.0],[-48.1,-1.0],[-48.8,-1.7],[-49.6,-1.95],[-50.9,-1.95]]);
S({id:'tapajos',n:'Santarém (Tapajós)',abbr:'Tapajós',c:'#8C6BB1',f:1000,t:1639,cap:'Santarém',fdr:'Unknown; about 1000',lr:'Raided for slaves by the Portuguese from 1626 to 1639',note:'Populous riverside chiefdom at the mouth of the Tapajós, met by the first European expeditions down the Amazon in 1542. Its people made richly modelled pottery.',srcs:[600]},
 'D','Lower Tapajós',[[-56.0,-1.9],[-54.3,-1.9],[-53.9,-2.9],[-54.8,-3.8],[-55.8,-3.2]]);

// ---------- Mexico ----------
A({id:'olmec-civilization',n:'Olmecs',abbr:'Olmec',tp:'p',c:'#2F8F5B',f:-1400,t:-400,cap:'San Lorenzo, then La Venta',fdr:'Unknown; San Lorenzo grew from about 1400 BCE',lr:'La Venta abandoned about 400 BCE',note:'The first great culture of Mesoamerica, on the hot Gulf coast. It is known for stone heads up to three metres high, brought from quarries far away, and for jade, rubber balls and early pyramids.',srcs:[601],frames:[
 {f:-1400,t:-900,g:'D',srcs:[601],note:'Around San Lorenzo. Searched: '+W,ps:[[[-95.6,18.6],[-94.6,18.4],[-93.9,18.0],[-94.0,17.3],[-94.9,16.9],[-95.7,17.4]]]},
 {f:-900,t:-400,g:'D',srcs:[601],note:'Around La Venta and Tres Zapotes. Searched: '+W,ps:[[[-96.0,18.7],[-94.8,18.7],[-93.4,18.5],[-93.0,17.8],[-93.9,17.2],[-95.0,17.0],[-95.9,17.7]]]}]});
A({id:'zapotec-civilization',n:'Zapotecs (Monte Albán)',abbr:'Zapotec',tp:'r',c:'#5E6B89',f:-500,t:1522.12,cap:'Monte Albán, later Zaachila',fdr:'Unknown; Monte Albán founded about 500 BCE',lr:'Cosijoeza and Cosijopii; under Spanish rule from 1521',note:'From a levelled hilltop above the valley of Oaxaca, Monte Albán ruled much of the highlands. After about 800 the Zapotecs lived in smaller kingdoms such as Zaachila and Tehuantepec.',srcs:[601,25],frames:[
 {f:-500,t:-100,g:'D',srcs:[601],note:'Valley of Oaxaca. Searched: '+W,ps:[[[-97.1,17.4],[-96.6,17.4],[-96.1,16.9],[-96.4,16.5],[-96.9,16.6]]]},
 {f:-100,t:600,g:'C',srcs:[601,25],note:'With the conquests carved on Building J, about 100 BCE to 200',ps:[[[-97.9,17.6],[-97.0,18.0],[-96.3,17.7],[-95.5,17.0],[-95.2,16.4],[-96.2,15.9],[-97.3,16.1],[-97.8,16.7]]]},
 {f:600,t:1000,g:'C',srcs:[601,25],note:'Valley and nearby mountains',ps:[[[-97.2,17.4],[-96.6,17.5],[-95.7,17.0],[-95.7,16.5],[-96.4,16.3],[-97.0,16.5]]]},
 {f:1000,t:1458,g:'D',srcs:[601],note:'Kingdoms of the valley and Tehuantepec. Searched: '+W,ps:[[[-97.0,17.2],[-96.4,17.3],[-95.4,16.9],[-94.6,16.6],[-94.8,16.1],[-95.8,16.0],[-96.6,16.4],[-97.0,16.7]]]},
 {f:1458,t:1522.12,g:'D',srcs:[601],note:'Tehuantepec and the eastern valley, beside the Aztec garrison at Oaxaca. Searched: '+W,ps:[[[-96.4,16.9],[-95.4,16.9],[-94.6,16.6],[-94.8,16.1],[-95.8,16.0],[-96.4,16.4]]]}]});
S({id:'teuchitlan',n:'Teuchitlán tradition',abbr:'Teuchitlán',c:'#C27C3A',f:-300,t:500,cap:'Los Guachimontones',fdr:'Unknown; shaft tombs from about 300 BCE',lr:'Faded about 500',note:'Round stepped pyramids and deep shaft tombs around the Tequila volcano in Jalisco, unlike anything else in Mesoamerica. The tombs held hollow clay figures of people and dogs.',srcs:[601]},
 'D','Around the Tequila volcano',[[-104.9,20.2],[-104.2,19.9],[-103.4,20.2],[-103.3,20.9],[-104.0,21.3],[-104.8,21.0]]);
A({id:'teotihuacan',n:'Teotihuacan',abbr:'Teotihuacan',tp:'r',c:'#A93226',f:-100,t:550,cap:'Teotihuacan',fdr:'Unknown; the city grew from about 100 BCE',lr:'Its palaces were burnt about 550',note:'With over 100,000 people it was the largest city of the Americas, laid out around the pyramids of the Sun and the Moon. Its armies or envoys changed the ruling house of Tikal in 378.',pop:[[400,'over 100,000 in the city (estimates 100,000 to 200,000)']],srcs:[601,25],frames:[
 {f:-100,t:200,g:'C',srcs:[601,25],note:'Basin of Mexico',ps:[[[-99.4,19.9],[-98.6,20.0],[-98.3,19.4],[-98.6,18.9],[-99.3,19.0]]]},
 {f:200,t:550,g:'D',srcs:[601],note:'Central highlands under its rule or strong influence. Searched: '+W,ps:[[[-100.0,20.3],[-98.9,20.6],[-97.8,20.3],[-97.2,19.4],[-97.4,18.5],[-98.6,18.2],[-99.7,18.6]]]}]});
S({id:'cholula',n:'Cholula',abbr:'Cholula',c:'#CA6F1E',f:550,t:1350,cap:'Cholula',fdr:'Unknown; pyramid begun in the 3rd century BCE',lr:'One of several city-states of the Puebla valley from the 14th century',note:'City of the Great Pyramid, by volume the largest pyramid in the world, and a place of pilgrimage for the feathered serpent. The start date is the fall of Teotihuacan.',srcs:[601]},
 'D','Puebla valley',[[-98.6,19.2],[-97.9,19.2],[-97.7,18.7],[-98.1,18.4],[-98.6,18.7]]);
S({id:'xochicalco',n:'Xochicalco',abbr:'Xochicalco',c:'#7E57C2',f:650,t:900,cap:'Xochicalco',fdr:'Unknown; the hill was fortified about 650',lr:'Burnt and abandoned about 900',note:'Walled hill city in Morelos that rose after the fall of Teotihuacan. Its temple of the feathered serpent mixes Maya and highland styles, and a cave served to observe the sun.',srcs:[601]},
 'D','Western Morelos',[[-99.7,19.0],[-99.0,19.0],[-98.9,18.4],[-99.4,18.2],[-99.8,18.5]]);
A({id:'classic-veracruz-culture',n:'Classic Veracruz (El Tajín)',abbr:'El Tajín',tp:'r',c:'#6D8AA3',f:100,t:1200,cap:'El Tajín',fdr:'Unknown; about 100',lr:'El Tajín was burnt and left about 1200',note:'Cities of the Gulf coast, of which El Tajín was the greatest from about 600. It is known for the Pyramid of the Niches and for at least twenty ball courts.',srcs:[601,25],frames:[
 {f:100,t:600,g:'D',srcs:[601],note:'Remojadas and other sites of central Veracruz. Searched: '+W,ps:[[[-97.0,20.0],[-96.3,19.6],[-95.6,18.8],[-96.2,18.4],[-96.9,18.9]]]},
 {f:600,t:1200,g:'C',srcs:[601,25],note:'El Tajín and the north and centre of Veracruz',ps:[[[-98.0,20.9],[-97.2,20.9],[-96.4,19.9],[-95.7,18.8],[-96.3,18.5],[-97.0,19.0],[-97.4,19.9],[-98.0,20.3]]]}]});
A({id:'toltec',n:'Toltecs (Tula)',abbr:'Toltec',c:'#B7950B',f:900,t:1150,cap:'Tula (Tollan)',fdr:'Mixcoatl and Ce Acatl Topiltzin in legend',lr:'Tula was burnt and left about 1150; last king Huemac in legend',note:'State centred on Tula, north of the later Mexico City. The Aztecs saw the Toltecs as the source of all civilised arts, and noble families claimed descent from them.',srcs:[601,25],frames:[
 {f:900,t:1150,g:'D',srcs:[601],note:'Tula and its neighbours; larger claims rest on legend. Searched: '+W,ps:[[[-100.3,20.6],[-99.2,20.8],[-98.3,20.4],[-98.4,19.5],[-99.3,19.2],[-100.1,19.7]]]}]});
S({id:'mixtec',n:'Mixtec kingdoms',abbr:'Mixtec',c:'#D35400',f:940,t:1458,cap:'Tilantongo, Coixtlahuaca and others',fdr:'Dynasty of Tilantongo, about 940',lr:'Coixtlahuaca taken by Moctezuma I in 1458',note:'Many small kingdoms joined by marriage, known from painted books that tell their family histories. Lord Eight Deer of Tilantongo united much of the area before he was sacrificed in 1115.',srcs:[601]},
 'D','Mixteca Alta and Baja',[[-98.4,18.0],[-97.5,18.2],[-97.0,17.8],[-97.1,17.1],[-97.6,16.9],[-98.4,17.2]]);
S({id:'tututepec',n:'Tututepec',abbr:'Tututepec',c:'#16A085',f:1100,t:1522.12,cap:'Tututepec (Yucu Dzaa)',fdr:'Lord Eight Deer, about 1083 to 1100',lr:'Taken by Pedro de Alvarado in 1522',note:'Mixtec state on the Pacific coast of Oaxaca that stayed outside the Aztec empire and ruled more than 25,000 square kilometres.',srcs:[601]},
 'D','Coast of Oaxaca',[[-98.5,16.7],[-97.5,16.8],[-96.8,16.4],[-96.2,16.0],[-96.6,15.6],[-97.8,15.8],[-98.6,16.3]]);
A({id:'huastec',n:'Huastecs',abbr:'Huastec',c:'#48A999',f:900,t:1522.12,cap:'None; Tamuín, Tamtoc and other towns',fdr:'Unknown; the people are much older',lr:'South taken by the Aztecs in the 15th century, the rest by the Spanish in 1522',note:'Speakers of a Maya language far from the other Maya, on the northern Gulf coast. They were known as weavers, sculptors and traders of salt and cotton. Dates here cover their later towns.',srcs:[601],tp:'p',frames:[
 {f:900,t:1480,g:'D',srcs:[601],note:'Pánuco basin and northern Veracruz. Searched: '+W,ps:[[[-99.3,22.6],[-97.9,22.8],[-97.3,21.6],[-97.4,20.9],[-98.3,20.9],[-99.2,21.5]]]},
 {f:1480,t:1522.12,g:'D',srcs:[601],note:'Pánuco basin, north of the Aztec provinces of Tochpan and Tzicoac. Searched: '+W,ps:[[[-99.3,22.6],[-97.9,22.8],[-97.6,21.7],[-98.4,21.4],[-99.2,21.6]]]}]});
S({id:'totonac',n:'Totonacs',abbr:'Totonac',c:'#E59866',f:1200,t:1470,cap:'Cempoala, Quiahuiztlan and others',fdr:'Unknown; towns grew after the fall of El Tajín',lr:'Paid tribute to the Aztecs from the later 15th century; allied with Cortés in 1519',note:'People of the coast and mountains of Veracruz. Cempoala, with some 25,000 people, was the first large town to join Cortés against the Aztecs, in 1519.',srcs:[601]},
 'D','Coast and mountains of central Veracruz',[[-98.0,20.6],[-97.1,20.7],[-96.4,19.8],[-96.2,19.1],[-96.8,19.1],[-97.5,19.9]]);
S({id:'paquime',n:'Paquimé (Casas Grandes)',abbr:'Paquimé',c:'#AF601A',f:1130,t:1450,cap:'Paquimé',fdr:'Unknown; settled after 1130',lr:'Abandoned about 1450',note:'Trading town of up to 2,000 rooms in the desert of Chihuahua, between Mesoamerica and the Pueblo peoples. Macaws were bred here in rows of adobe pens.',srcs:[601]},
 'D','Casas Grandes valley and neighbours',[[-109.0,31.2],[-107.4,31.3],[-106.8,30.2],[-107.4,29.2],[-108.6,29.3],[-109.1,30.1]]);
A({id:'azcapotzalco',n:'Azcapotzalco (Tepanecs)',abbr:'Azcapotzalco',tp:'r',c:'#884EA0',f:1300,t:1428,cap:'Azcapotzalco',fdr:'Founded about 995 according to Chimalpahin',lr:'Maxtla, defeated by the later Triple Alliance in 1428',note:'City on the west shore of Lake Texcoco, whose king Tezozomoc (died 1426) made most of the Valley of Mexico pay tribute, the young Tenochtitlan included.',srcs:[601],frames:[
 {f:1300,t:1371,g:'D',srcs:[601],note:'West shore of the lake. Searched: '+W,ps:[[[-99.5,19.7],[-99.15,19.75],[-99.1,19.45],[-99.3,19.2],[-99.6,19.3]]]},
 {f:1371,t:1428,g:'D',srcs:[601],note:'Tribute area under Tezozomoc. Searched: '+W,ps:[[[-99.9,19.9],[-99.2,20.2],[-98.95,19.8],[-99.05,19.2],[-99.2,18.8],[-99.8,18.9]]]}]});
A({id:'texcoco',n:'Texcoco (Acolhuacan)',abbr:'Texcoco',c:'#D3914F',f:1202,t:1428,cap:'Texcoco',fdr:'Chichimec lords of the line of Xolotl',lr:'Partner in the Triple Alliance from 1428',note:'City east of the lake, second power of the later Aztec empire. Its king Nezahualcoyotl (1431 to 1472) was a lawgiver and poet and built a dyke across the lake.',srcs:[601,25]});
A({id:'tenochtitlan',n:'Tenochtitlan',abbr:'Mexica',c:'#1F9E89',f:1325,t:1428,cap:'Tenochtitlan',fdr:'Tenoch, 1325 by tradition; first king Acamapichtli about 1375',lr:'Head of the Triple Alliance from 1428',note:'Town of the Mexica on an island in Lake Texcoco, at first subject to Azcapotzalco. It stood where the centre of Mexico City is today.',srcs:[601,602,25]});
A({id:'aztec-triple-alliance',n:'Aztec Empire (Triple Alliance)',abbr:'Aztecs',c:'#2E9E6B',f:1428,t:1521.6137,cap:'Tenochtitlan',fdr:'Itzcoatl of Tenochtitlan, with Texcoco and Tlacopan, 1428',lr:'Cuauhtémoc, captured by Hernán Cortés on 13 August 1521',pop:[[1500,'about 6 million (estimate)']],note:'Alliance of three cities that took tribute from most of central Mexico in under a century. Local kings kept their thrones if they paid. Tlaxcala, the Tarascans and Tututepec stayed free.',srcs:[601,602,25]});
S({id:'tlaxcala',n:'Tlaxcala',abbr:'Tlaxcala',c:'#C0392B',f:1348,t:1521.6137,cap:'Tlaxcala (Tizatlan, Ocotelulco, Tepeticpac, Quiahuiztlan)',fdr:'Foundation of Tepeticpac, 1348 by tradition',lr:'Ally of Cortés from September 1519; a self-governing province under Spain',note:'Four towns that held out against the Aztecs, who surrounded them. After first fighting Cortés they joined him, and their warriors made up much of the army that took Tenochtitlan.',srcs:[601]},
 'C','Roughly today\'s state of Tlaxcala',[[-98.6,19.6],[-98.1,19.7],[-97.7,19.4],[-97.9,19.1],[-98.4,19.15]]);
A({id:'michoacan',n:'Tarascan state (Purépecha)',abbr:'Tarascans',c:'#2471A3',f:1300,t:1530.12,cap:'Pátzcuaro, later Tzintzuntzan',fdr:'Tariácuri, 14th century',lr:'Tangáxuan II, submitted in 1522 and killed by Nuño de Guzmán on 14 February 1530',pop:[[1519,'about 1.5 million (estimate)']],note:'Second power of central Mexico, with bronze tools and a fortified border. It beat an Aztec army badly about 1479 and was never conquered by them.',srcs:[601,25]});
S({id:'chichimeca',n:'Chichimeca',abbr:'Chichimeca',c:'#8D8741',f:1150,t:1590.5,cap:'None; bands of Zacatecos, Guachichiles, Pames and others',fdr:'Unknown; the name is a Nahua word for the peoples of the north',lr:'Chichimeca War 1550 to 1590, ended by Spanish gifts and land',note:'Hunters and part-time farmers of the dry north, feared as archers. After silver was found at Zacatecas in 1546 they fought the Spanish for forty years.',srcs:[601]},
 'D','Gran Chichimeca, from the Bajío to Zacatecas',[[-103.6,24.6],[-101.8,25.0],[-100.0,23.6],[-99.6,21.8],[-100.4,20.8],[-101.8,20.8],[-102.6,21.6],[-103.4,22.8]]);

// ---------- Maya ----------
A({id:'mayan-city-states',n:'Maya cities',abbr:'Maya',tp:'p',c:'#4E7D4A',f:-1000,t:909,cut:['el-mirador','kaminaljuyu','tikal','calakmul','palenque','copan','quirigua','caracol','yaxchilan','piedras-negras','tonina','naranjo','dos-pilas','coba','uxmal','chichen-itza'],cap:'None; dozens of independent cities',fdr:'Unknown; first towns before 1000 BCE',lr:'Most southern cities were left between about 800 and 909',note:'The Maya were never one state. The best known kingdoms are drawn on their own; this colour stands for the many others, from Cerros and Seibal to Dzibilchaltún.',srcs:[601,603],frames:[
 {f:-1000,t:-300,g:'D',srcs:[601],note:'First towns, such as Nakbé, Cuello, Ceibal and Komchen. Searched: '+W,ps:[[[-91.6,16.2],[-90.2,16.0],[-88.6,16.6],[-88.1,18.4],[-89.2,18.6],[-90.6,18.2],[-91.6,17.4]]]},
 {f:-300,t:250,g:'D',srcs:[601],note:'Late Preclassic lowlands. Searched: '+W,ps:[[[-92.2,16.6],[-90.2,15.8],[-88.4,16.2],[-87.6,18.4],[-87.2,20.4],[-88.4,21.5],[-90.2,21.1],[-90.7,19.4],[-91.8,18.2]]]},
 {f:250,t:909,g:'C',srcs:[601,603,25],note:'Lowlands and highlands with dated or excavated cities',ps:[[[-93.0,17.8],[-92.6,16.4],[-91.8,15.6],[-90.8,14.6],[-89.6,14.6],[-88.6,15.6],[-88.2,16.6],[-87.4,18.6],[-86.8,20.8],[-87.4,21.6],[-90.2,21.2],[-90.6,19.8],[-91.6,18.5]]]}]});
// a Maya kingdom: first ruler to last known date, as given in the inscriptions
function M(o){ var a=Array.prototype.slice.call(arguments,1); o.srcs=[601,603]; o.tp='r'; S.apply(null,[o].concat(a)); }
S({id:'el-mirador',n:'El Mirador',abbr:'El Mirador',c:'#C2B280',f:-600,t:150,cap:'El Mirador',fdr:'Unknown; great building from about 600 BCE',lr:'Mostly abandoned about 150',note:'The largest early Maya city, with the La Danta pyramid about 72 metres high. Raised causeways linked it to towns across the Mirador basin.',srcs:[601]},
 'D','Mirador basin',[[-90.5,17.9],[-89.6,18.0],[-89.4,17.6],[-89.9,17.4],[-90.5,17.5]]);
S({id:'kaminaljuyu',n:'Kaminaljuyú',abbr:'Kaminaljuyú',c:'#9B7653',f:-400,t:900,cap:'Kaminaljuyú',fdr:'Unknown; the site was settled long before',lr:'Abandoned by about 900',note:'Highland Maya city under today\'s Guatemala City that controlled obsidian and jade. Buildings in the style of Teotihuacan were added in the 4th and 5th centuries.',srcs:[601]},
 'D','Valley of Guatemala',[[-91.1,15.0],[-90.3,15.1],[-89.9,14.6],[-90.4,14.2],[-91.0,14.4]]);
M({id:'tikal',n:'Tikal (Mutal)',abbr:'Tikal',c:'#E74C3C',f:90,t:869,cap:'Tikal',fdr:'Yax Ehb Xook, about 90',lr:'Jasaw Chan Kʼawiil II, last monument 869',pop:[[750,'estimates from 10,000 to 90,000 in the city']],note:'One of the two great powers of the Classic Maya. A change of dynasty in 378 came with envoys from Teotihuacan; Calakmul held it down from 562 until the victory of 695.'},
 'D','Tikal and its near dependencies',[[-90.2,17.5],[-89.5,17.6],[-89.3,17.2],[-89.5,16.8],[-90.2,16.8]]);
M({id:'calakmul',n:'Calakmul (Kaan, Snake kingdom)',abbr:'Calakmul',c:'#2E86C1',f:411,t:909,cap:'Dzibanché, then Calakmul from about 636',fdr:'Kings of the Kaan line, 5th century',lr:'Last known monuments about 909',pop:[[700,'about 50,000 in the city (estimate)']],note:'Rival of Tikal, whose kings used a snake as their sign. Under Yuknoom the Great (636 to 686) it was overlord of cities from Palenque\'s neighbours to Quiriguá.'},
 'D','Calakmul and southern Campeche and Quintana Roo',[[-90.4,18.9],[-88.6,18.9],[-88.5,18.2],[-89.3,17.75],[-90.3,17.7]]);
M({id:'palenque',n:'Palenque (Baakal)',abbr:'Palenque',c:'#D68910',f:431,t:799,cap:'Palenque (Lakamhaʼ)',fdr:'Kʼukʼ Bahlam I, 431',lr:'Janaab Pakal III, 799',note:'Western Maya kingdom, sacked by Calakmul in 599 and 611. Pakal the Great ruled for 68 years from 615; his tomb was found under the Temple of the Inscriptions in 1952.'},
 'D','Northern Chiapas',[[-92.7,17.9],[-91.7,17.9],[-91.4,17.4],[-91.8,17.2],[-92.6,17.4]]);
M({id:'copan',n:'Copán',abbr:'Copán',c:'#8E44AD',f:426,t:822,cap:'Copán',fdr:'Kʼinich Yax Kʼukʼ Moʼ, 426',lr:'Ukit Took, 822',note:'The great Maya city of the south-east, known for portrait statues and a stairway with the longest Maya text. Its thirteenth king was captured and beheaded by Quiriguá in 738.'},
 'D','Copán valley and nearby Honduras',[[-89.5,15.1],[-88.6,15.1],[-88.4,14.5],[-89.0,14.2],[-89.6,14.5]]);
M({id:'quirigua',n:'Quiriguá',abbr:'Quiriguá',c:'#5DADE2',f:426,t:810,cap:'Quiriguá',fdr:'Tok Casper, 426, installed by Copán',lr:'Jade Sky, last date 810',note:'Small city on the Motagua jade route, subject to Copán until it beat it in 738. It then set up the tallest carved stone of the Maya world, over ten metres long.'},
 'D','Lower Motagua valley',[[-89.6,15.4],[-88.6,15.8],[-88.3,15.5],[-89.0,15.1],[-89.6,15.1]]);
M({id:'caracol',n:'Caracol',abbr:'Caracol',c:'#27AE60',f:331,t:859,cap:'Caracol (Oxwitzaʼ)',fdr:'Te Kʼab Chaak, 331',lr:'Last known ruler and last date 859',note:'The largest Maya city of today\'s Belize. In the 560s it turned from Tikal to Calakmul and shared in Tikal\'s defeat of 562.'},
 'D','Maya Mountains and Vaca plateau',[[-89.4,17.0],[-88.6,17.1],[-88.4,16.6],[-88.9,16.3],[-89.4,16.5]]);
M({id:'naranjo',n:'Naranjo',abbr:'Naranjo',c:'#F1948A',f:546,t:820,cap:'Naranjo (Wak Kabʼnal)',fdr:'Aj Wosal, enthroned 546 under Calakmul',lr:'Last known date 820',note:'City between Tikal and Caracol, beaten by both in turn. Lady Six Sky of Dos Pilas restored it from 682 and ruled for her small son.'},
 'D','Eastern Petén',[[-89.3,17.5],[-88.9,17.4],[-88.8,17.1],[-89.3,17.0]]);
M({id:'yaxchilan',n:'Yaxchilán',abbr:'Yaxchilán',c:'#F4D03F',f:359,t:808,cap:'Yaxchilán (Paʼ Chan)',fdr:'Yopaat Bahlam I, 359',lr:'Kʼinich Tatbu Skull IV, last date 808',note:'City in a bend of the Usumacinta, known for carved door beams that show kings and queens giving blood. Bonampak, with its murals, was one of its allies.'},
 'D','Middle Usumacinta',[[-91.3,17.1],[-90.7,17.0],[-90.6,16.6],[-91.1,16.4],[-91.5,16.7]]);
M({id:'piedras-negras',n:'Piedras Negras',abbr:'P. Negras',c:'#A04000',f:450,t:808,cap:'Piedras Negras (Yokib)',fdr:'First known king about 450',lr:'Ruler 7, captured by Yaxchilán in 808',note:'Rival of Yaxchilán downstream on the Usumacinta. From its evenly dated monuments Tatiana Proskouriakoff showed in 1960 that Maya texts tell the lives of kings.'},
 'D','Lower middle Usumacinta',[[-91.5,17.5],[-91.0,17.5],[-90.8,17.1],[-91.3,17.05]]);
M({id:'tonina',n:'Toniná',abbr:'Toniná',c:'#AAB7B8',f:514,t:909,cap:'Toniná (Popoʼ)',fdr:'First known king about 514',lr:'Last date 15 January 909, the last known Maya Long Count date',note:'Hill city in Chiapas and enemy of Palenque, whose king it captured in 711. It has more than a hundred carved monuments, many of bound prisoners.'},
 'D','Ocosingo valley',[[-92.4,17.2],[-91.7,17.1],[-91.6,16.6],[-92.2,16.5]]);
M({id:'dos-pilas',n:'Dos Pilas',abbr:'Dos Pilas',c:'#45B39D',f:648,t:761,cap:'Dos Pilas and Aguateca',fdr:'Bʼalaj Chan Kʼawiil, 648 (outpost of Tikal from 629)',lr:'Kʼawiil Chan Kʼinich, driven out in 761',note:'Founded by a branch of the royal house of Tikal, which it then fought as a vassal of Calakmul. Its people ended behind hasty walls built with stones from their own palaces.'},
 'D','Petexbatún',[[-90.7,16.7],[-90.0,16.7],[-90.0,16.2],[-90.6,16.2]]);
M({id:'coba',n:'Cobá',abbr:'Cobá',c:'#BB8FCE',f:600,t:1000,cap:'Cobá',fdr:'Unknown; first known king about 600',lr:'Lost its lands to Chichén Itzá in the 9th and 10th centuries',note:'Centre of the largest network of Maya stone roads; one ran 100 kilometres to Yaxuná. It may have had 50,000 people.'},
 'D','Eastern Yucatán',[[-88.4,20.8],[-87.3,21.0],[-87.2,20.1],[-88.0,19.9]]);
M({id:'uxmal',n:'Uxmal (Puuc cities)',abbr:'Uxmal',c:'#F0B27A',f:800,t:950,cap:'Uxmal',fdr:'Unknown',lr:'Lord Chac (Chan Chak Kʼakʼnal Ajaw), about 907; abandoned in the 10th century',note:'Hill towns of western Yucatán with fine stone mosaic fronts, among them Kabah, Sayil and Labná. Uxmal led them in the late 9th century.'},
 'D','Puuc hills',[[-90.2,20.7],[-89.3,20.6],[-89.2,20.0],[-89.9,19.8]]);
M({id:'chichen-itza',n:'Chichén Itzá',abbr:'Chichén Itzá',c:'#CB4335',f:800,t:1200,cap:'Chichén Itzá',fdr:'Unknown; Kʼakʼupakal is the best known lord, about 870',lr:'Declined in the 11th and 12th centuries',note:'Leading city of northern Yucatán, with a temple of the feathered serpent and the largest ball court of Mesoamerica. Offerings were thrown into its sacred well.'},
 'D','North-central Yucatán',[[-89.6,21.5],[-88.0,21.6],[-87.9,20.9],[-88.3,20.1],[-89.2,20.0]]);
S({id:'mayapan',n:'Mayapán',abbr:'Mayapán',c:'#2874A6',f:1220,t:1441,cap:'Mayapán',fdr:'Kukulkan in tradition; Cocom family',lr:'The Xiu family killed the Cocom lords about 1441 and the city was burnt',note:'The last Maya capital of Yucatán: a walled town of some 12,000 people where lords of the provinces lived together. After its fall Yucatán split into about sixteen provinces.',srcs:[601,603]},
 'C','Northern Yucatán',[[-90.5,21.2],[-88.2,21.6],[-87.4,21.4],[-87.6,20.4],[-88.4,19.6],[-89.6,19.6],[-90.5,20.2]]);
A({id:'later-mayan-city-states',n:'Maya provinces of Yucatán',abbr:'Yucatán Maya',tp:'p',c:'#58A55C',f:960,t:1546.95,cut:['chichen-itza','coba','mayapan'],cap:'None; Maní, Sotuta, Cochuah, Chetumal and others',fdr:'Unknown',lr:'Conquered by the Montejos; the last great rising failed in 1546 to 1547',note:'Small Maya states of the peninsula beside and after Chichén Itzá and Mayapán. In 1511 two shipwrecked Spaniards reached them; Mérida was founded on the ruins of Tʼho in 1542.',srcs:[601,603,25]});
A({id:'itza-mayans',n:'Petén Itzá',abbr:'Itza',c:'#0096B4',f:1450,t:1697.1973,cap:'Nojpetén (Flores)',fdr:'Itza from Yucatán, 15th century; rulers named Kan Ekʼ',lr:'Kan Ekʼ; stormed by Martín de Ursúa on 13 March 1697',note:'The last independent Maya kingdom, on an island in Lake Petén Itzá. Cortés passed through in 1525; it fell only 172 years later, together with its neighbours the Kowoj.',srcs:[601,603,25],frames:[
 {f:1450,t:1697.1973,g:'C',srcs:[601,603],note:'Lakes of central Petén with the lands of the Kowoj and Yalain',ps:[[[-90.9,17.8],[-89.3,17.7],[-89.15,16.9],[-89.4,16.3],[-90.5,16.3],[-90.9,16.9]]]}]});
S({id:'kiche',n:'Kʼicheʼ kingdom',abbr:'Kʼicheʼ',c:'#B03A2E',f:1225,t:1524.29,cap:'Qʼumarkaj (Utatlán)',fdr:'Bʼalam Kitze in tradition, about 1225',lr:'Oxib Keh and Belejeb Tzʼi, burnt by Pedro de Alvarado in 1524',note:'Strongest state of the Guatemalan highlands, at its height under Kʼiqʼabʼ in the 15th century. Its sacred book, the Popol Vuh, was written down in the 1550s.',srcs:[601,603]},
 'C','Highlands of Quiché, Totonicapán and Quetzaltenango',[[-91.9,15.3],[-90.9,15.4],[-90.7,15.0],[-91.2,14.85],[-91.6,14.3],[-92.0,14.6]]);
var KAQ=[[[-91.2,14.85],[-90.7,15.0],[-90.4,14.7],[-90.7,14.3],[-91.3,14.3]]];
A({id:'kaqchikel',tp:'r',n:'Kaqchikel kingdom',abbr:'Kaqchikel',c:'#7D6608',f:1470,t:1530.4,cap:'Iximché',fdr:'Huntoh and Vukubatz, about 1470',lr:'Kahiʼ Imox, surrendered in 1530',note:'Broke away from the Kʼicheʼ about 1470. It first helped Alvarado, whose tribute demands then drove it into a guerrilla war until 1530.',srcs:[601,603],frames:[
 {f:1470,t:1524.29,g:'C',srcs:[601,603],note:'Chimaltenango and Sololá',ps:KAQ},
 {f:1524.29,t:1530.4,ov:1,g:'C',srcs:[601,603],note:'Ally of the Spanish in 1524, then at war with them',ps:KAQ}]});
S({id:'pipil',n:'Cuzcatlán (Pipil)',abbr:'Cuzcatlán',c:'#17A589',f:1200,t:1528.2,cap:'Cuzcatlán, near San Salvador',fdr:'Unknown; Nahua settlers from Mexico',lr:'Under Spanish rule by 1528, after the first invasion of 1524',note:'State of Nahua speakers between the rivers Paz and Lempa. Pedro de Alvarado was wounded by its warriors in 1524; its last lord is remembered as Atlacatl.',srcs:[601]},
 'C','Western El Salvador',[[-90.1,13.8],[-89.6,14.3],[-88.9,14.0],[-88.7,13.3],[-89.4,13.4]]);

// ============================================================
// Part 2: who held which district, and since when. Districts: data/units/latam.js.
// Event: [date, what happened, {holder: 'district district ...'}]
//   date      number, or 'YYYY-MM-DD', or 'YYYY-MM' when only the month is known (counted as mid-month)
//   holder    'a' alone; 'a+b' contested or occupied, striped, the one with the older or recognised title first;
//             '?+b' contested by b with a people drawn in part 1; '-' nobody on this map
//   district  a name, a group of G, '-name' to leave one out, '@state' everything the state holds just then (contested too),
//             '@a+b' exactly what a and b contest
// ============================================================
var CUM=[0,31,59,90,120,151,181,212,243,273,304,334];
function T(d){
  if(typeof d==='number') return d;
  var a=d.split('-').map(Number);
  return +(a[0]+(CUM[a[1]-1]+(a[2]||15)-1)/365).toFixed(4);
}
var MON='January February March April May June July August September October November December'.split(' ');
function say(d,s){
  if(typeof d==='number') return s;
  var a=d.split('-').map(Number);
  return (a[2]?a[2]+' ':'')+MON[a[1]-1]+' '+a[0]+': '+s;
}
var G={
 MX:'bcs bcn sonora chihuahua sinaloa durango coahuila nuevoleon tamaulipas potosi_mx zacatecas nayarit jalisco michoacan_mx guanajuato hidalgo valley_mx puebla guerrero oaxaca tabasco chiapas campeche yucatan_mx huasteca veracruz qroo bacalar',
 NORTH:'texas nueces transpecos newmexico mesilla arizona gadsden california',
 CA:'peten altos guatemala_u salvador honduras_w olancho_e nicaragua_w guanacaste costarica_u',
 PANAMA:'panama_w panama_c canalzone panama_e',
 NG:'santamarta guajira cartagena choco antioquia bogota neiva popayan pasto llanos_co putumayo_n putumayo_c',
 VE:'zulia merida_ve coro caracas llanos_ve cumana guayana_n guayana_s amazonas_ve',
 EC:'guayaquil eloro quito oriente condor',
 PE:'piura cajamarca trujillo lima jauja huamanga cusco vilcabamba_u arequipa puno tacna arica tarapaca chachapoyas maynas putumayo_s leticia ucayali',
 HIGHPE:'jauja huamanga cusco vilcabamba_u arequipa puno tacna arica tarapaca',
 BO:'lapaz caupolican oruro potosi charcas cochabamba santacruz chiquitos mojos pando litoral taltal puna',
 CL:'copiapo serena santiago maule concepcion',
 AR:'buenosaires santafe cordoba cuyo sanluis tucuman santiago_e salta jujuy',
 LITORAL:'entrerios corrientes',
 UY:'montevideo colonia uruguay_n',
 PY:'paraguay_e misiones_py',
 PATAGONIA:'pampa_e pampa neuquen chubut santacruz_ar fuego_ar magallanes fuego_cl aysen',
 CHACO:'santafe_n chaco_ar formosa salta_e chaco_s chaco_n chaco_bo',
 BR_S:'riogrande desterro curitiba saopaulo saopaulo_w campos guaira missoes campanha',
 BR_E:'rio espirito minas bahia sertao sergipe alagoas pernambuco pernambuco_w paraiba natal ceara piaui',
 BR_N:'maranhao maranhao_s para_e para_w para_s manaus negro solimoes amazonas_s roraima amapa_s',
 BR_W:'goias tocantins cuiaba matogrosso_n corumba rondonia',
 HAITI:'haiti_n haiti_s haiti_c', GULF:'mobile biloxi florida_par louisiana', US_E:'carolina georgia alabama mississippi midsouth', FL:'florida_e florida_w'
};
G.PERU=G.PE+' madrededios'; G.BRAZIL=[G.BR_S,G.BR_E,G.BR_N,G.BR_W].join(' '); G.DIXIE='carolina georgia alabama natchez_al mississippi natchez louisiana texas nueces transpecos '+G.FL+' '+G.GULF.replace(' louisiana','');

// blocks of events: source numbers, then the events
var LAND=[
[[604],[   // ---- the Incas
[1100,'Mapuche-speaking peoples from the Choapa valley to Chiloé',{mapuche:'santiago maule concepcion arauco araucania valdivia_u osorno chiloe'}],
[1438,'Pachacuti beats the Chanka and becomes Inca; the usual date for the start of the empire',{'inca-empire':'cusco vilcabamba_u huamanga'}],
[1450,'Conquests of Pachacuti to the south',{'inca-empire':'arequipa'}],
[1463,'The Colla and Lupaca kingdoms by Lake Titicaca and the Huanca of Jauja are subject',{'inca-empire':'puno jauja'}],
[1470,'Topa Inca, still a prince, conquers Chimor, Cajamarca and the south of Ecuador',{'inca-empire':'cajamarca trujillo piura eloro quito chachapoyas'}],
[1471,'Topa Inca succeeds; the high plain of Bolivia follows',{'inca-empire':'lapaz oruro potosi cochabamba charcas tacna arica tarapaca'}],
[1476,'The central coast with Chincha, Ica and Pachacamac',{'inca-empire':'lima'}],
[1480,'North-west Argentina and northern Chile (recent radiocarbon dates point to an earlier start)',{'inca-empire':'litoral taltal puna salta jujuy tucuman copiapo serena'}],
[1485,'Chile as far as the Maule river, where the Mapuche stop the advance',{'inca-empire':'cuyo santiago maule'}],
[1529,'Civil war: Atahualpa holds the north with the army of Quito, Huáscar holds Cusco',{'inca-empire+inca-atahualpa':'quito eloro'}],
[1531,'Atahualpa\'s generals advance to Cajamarca and beyond',{'inca-empire+inca-atahualpa':'piura cajamarca chachapoyas trujillo'}],
['1532-04','Huáscar is captured before Cusco',{'inca-empire+inca-atahualpa':'jauja huamanga cusco vilcabamba_u lima arequipa puno'}]
]],
[[605],[   // ---- Brazil and the Plata before the Europeans
[1000,'Tupi and Guarani peoples along the coast and the great rivers of the south; approximate',{tupi:'natal paraiba pernambuco alagoas sergipe bahia espirito rio saopaulo maranhao ceara',guarani:'desterro curitiba paraguay_e misiones_py misiones corrientes guaira missoes riogrande'}],
[1200,'Hunting peoples of the Pampas and Patagonia, and the peoples of the Chaco; approximate',{tehuelche:G.PATAGONIA,'chaco-peoples':G.CHACO}],
[1200,'Charrúa and their neighbours between the Uruguay, the Paraná and the sea; approximate',{charrua:'entrerios montevideo colonia uruguay_n campanha'}],
[1200,'Peoples of the Amazon, the Orinoco and the Guianas, and of the highlands of Brazil; approximate',{'amazon-peoples':'llanos_ve llanos_co para_s para_w para_e negro manaus solimoes amazonas_s acre roraima rondonia matogrosso_n ucayali maynas putumayo_s putumayo_n putumayo_c leticia guayana_n guayana_s amazonas_ve madrededios pando caupolican mojos santacruz chiquitos oriente condor amapa_n amapa_s cayenne litani suriname_s suriname_n tigri demerara essequibo',
  'ge-peoples':'goias tocantins maranhao_s cuiaba corumba apa sertao piaui pernambuco_w minas saopaulo_w campos'}],
[1200.5,'Taíno chiefdoms on Hispaniola; approximate',{taino:G.HAITI+' santodomingo'}]
]],
[[606],[   // ---- the Spanish conquest
['1494-01-06','Columbus founds La Isabela on the north coast of Hispaniola; Santo Domingo follows in 1496',{'taino+spanish-empire':'santodomingo'}],
[1504,'The last independent chiefdoms of Hispaniola, Jaragua and Higüey, are crushed',{'spanish-empire':G.HAITI+' santodomingo'}],
[1510.7,'Santa María la Antigua del Darién, first lasting Spanish town on the mainland',{'spanish-empire':'panama_e'}],
['1519-08-15','Panama City founded',{'spanish-empire':'panama_c canalzone'}],
['1519-11-08','Cortés, who landed at Veracruz in April, enters Tenochtitlan; war until August 1521',{'?+spanish-empire':'veracruz puebla valley_mx'}],
['1521-08-13','Tenochtitlan falls',{'spanish-empire':'valley_mx puebla veracruz hidalgo'}],
['1522-02','Oaxaca, Tututepec and the Guerrero coast; Pánuco in 1522 and 1523',{'spanish-empire':'oaxaca guerrero huasteca'}],
['1524-04','Alvarado conquers the highlands of Guatemala; Granada and León are founded in Nicaragua',{'spanish-empire':'altos guatemala_u nicaragua_w guanacaste tabasco'}],
[1525.5,'Santa Marta, and the first towns of Honduras',{'spanish-empire':'santamarta honduras_w'}],
[1528.2,'San Salvador and Ciudad Real de Chiapas (San Cristóbal); the Welsers of Augsburg hold Coro until 1546 under the Spanish crown',{'spanish-empire':'salvador chiapas coro'}],
['1530-02-14','Nuño de Guzmán kills the last Tarascan king and invades the west',{'spanish-empire':'michoacan_mx jalisco'}],
[1531.7,'Culiacán founded; New Galicia',{'spanish-empire':'nayarit sinaloa'}],
['1532-08','San Miguel de Piura, first Spanish town in Peru',{'inca-empire+inca-atahualpa+spanish-empire':'piura'}],
['1532-11-16','Atahualpa is taken prisoner at Cajamarca',{'inca-empire+inca-atahualpa+spanish-empire':'cajamarca'}],
['1533-06-01','Cartagena founded',{'spanish-empire':'cartagena'}],
['1533-07-26','Atahualpa is executed (some date it 29 August); his generals still hold Quito',{'spanish-empire':'piura cajamarca jauja','inca-empire+spanish-empire':'huamanga cusco puno arequipa vilcabamba_u trujillo lima chachapoyas','inca-empire':'quito eloro'}],
['1533-11-15','Pizarro enters Cusco and crowns Manco, a brother of Huáscar, as Inca under Spain; Quito still resists',{'spanish-empire':'cusco huamanga trujillo lima','spanish-empire+vilcabamba':'lapaz oruro potosi charcas cochabamba tacna arica tarapaca litoral taltal puna salta jujuy tucuman copiapo serena cuyo santiago maule puno arequipa chachapoyas vilcabamba_u'}],
['1534-12-06','San Francisco de Quito founded; Benalcázar had beaten Rumiñahui in the summer',{'spanish-empire':'quito eloro'}],
['1535-01-18','Lima founded; Almagro marches to Chile and back',{'spanish-empire':'puno arequipa guayaquil'}],
['1536-05-06','Manco Inca rises and besieges Cusco for ten months',{'-':'@spanish-empire+vilcabamba','spanish-empire+vilcabamba':'cusco',vilcabamba:'vilcabamba_u',mapuche:'maule'}],
[1537,'The siege is lifted; Manco withdraws to Vilcabamba. Popayán and Cali founded; Asunción on 15 August 1537',{'spanish-empire':'cusco popayan pasto paraguay_e'}],
['1538-08-06','Bogotá founded in the Muisca lands; Hernando Pizarro takes the high plain of Charcas',{'spanish-empire':'bogota lapaz oruro charcas potosi chachapoyas'}],
[1540,'Arequipa refounded; the desert coast is shared out',{'spanish-empire':'tacna arica tarapaca'}],
['1541-02-12','Santiago de Chile founded by Pedro de Valdivia',{'spanish-empire':'santiago copiapo serena antioquia cochabamba'}],
[1542.02,'Mérida founded on 6 January 1542; the Maya of the east rise again in 1546',{'?+spanish-empire':'yucatan_mx campeche'}],
[1546.95,'The Maya rising is put down. Silver found at Zacatecas (September 1546)',{'spanish-empire':'yucatan_mx campeche qroo bacalar'}],
[1550.2,'Concepción founded; war with the Mapuche begins. Zacatecas and Guanajuato: the Chichimeca War begins',{'mapuche+spanish-empire':'concepcion arauco araucania','spanish-empire':'maule','?+spanish-empire':'zacatecas guanajuato'}],
[1552.1,'Valdivia founded; Ibagué in 1550',{'mapuche+spanish-empire':'valdivia_u','spanish-empire':'neiva'}],
[1553.5,'Santiago del Estero, first lasting town of today\'s Argentina',{'spanish-empire':'santiago_e'}],
[1558.8,'Osorno; Mérida in Venezuela',{'mapuche+spanish-empire':'osorno','spanish-empire':'merida_ve'}],
[1561.3,'Mendoza; Santa Cruz de la Sierra; Veragua and Costa Rica (Cartago 1563); the Quijos east of Quito',{'spanish-empire':'cuyo santacruz panama_w costarica_u oriente'}],
['1563-07-08','Durango founded, capital of New Biscay; Caracas in 1567, Tucumán in 1565',{'spanish-empire':'durango tucuman'}],
['1565-09-08','Saint Augustine founded in Florida',{'spanish-empire':'florida_e'}],
[1567.6,'Caracas; Castro on Chiloé; Santa Bárbara in the south of Chihuahua',{'spanish-empire':'caracas chiloe chihuahua'}],
[1569.9,'Cumaná refounded; Maracaibo follows in 1574',{'spanish-empire':'cumana zulia'}],
['1572-06-24','Vilcabamba is stormed; Túpac Amaru is executed on 24 September',{'spanish-empire':'vilcabamba_u'}],
[1573.6,'Córdoba and Santa Fe',{'spanish-empire':'cordoba santafe'}],
[1577.6,'Saltillo; Barinas on the plains of Venezuela',{'spanish-empire':'coahuila llanos_ve'}],
['1580-06-11','Buenos Aires founded for good',{'spanish-empire':'buenosaires'}],
[1582.3,'Salta founded',{'spanish-empire':'salta puna'}],
[1588.3,'Corrientes; the first Spaniards on the plains of Casanare',{'spanish-empire':'corrientes llanos_co'}],
[1590.5,'End of the Chichimeca War',{'spanish-empire':'zacatecas guanajuato potosi_mx'}],
[1593.3,'Jujuy; San Luis; Santo Tomé on the Orinoco (1595); Monterrey (1596)',{'spanish-empire':'jujuy sanluis guayana_n nuevoleon'}],
['1598-07-11','Oñate founds the first town of New Mexico near the upper Rio Grande',{'spanish-empire':'newmexico mesilla'}],
['1598-12-23','Curalaba: the governor of Chile is killed and the towns south of the Biobío are lost by 1604',{'mapuche+spanish-empire':'araucania arauco valdivia_u osorno','spanish-empire':'concepcion'}],
[1604.2,'Osorno is given up; the Biobío becomes the frontier',{mapuche:'araucania arauco valdivia_u osorno'}]
]],
[[607],[   // ---- the French in Brazil, the Portuguese, the Dutch
['1532-01-22','São Vicente, first Portuguese town in Brazil',{'portuguese-empire':'saopaulo'}],
[1535.2,'Olinda in Pernambuco, and Espírito Santo: the first captaincies that lasted',{'portuguese-empire':'pernambuco espirito'}],
['1549-03-29','Salvador founded as capital of Brazil',{'portuguese-empire':'bahia'}],
['1555-11-10','The French under Villegagnon settle in Guanabara Bay',{'france-antarctique':'rio'}],
['1560-03-17','The Portuguese take Fort Coligny; the last French are driven out in January 1567',{'portuguese-empire+france-antarctique':'rio'}],
['1567-01-20','The French are expelled; Rio de Janeiro, founded in 1565, moves to its present site',{'portuguese-empire':'rio'}],
['1585-11-04','Paraíba conquered with the help of the Tabajara',{'portuguese-empire':'paraiba alagoas'}],
[1590.1,'Sergipe',{'portuguese-empire':'sergipe'}],
['1598-01-06','Fort at Natal',{'portuguese-empire':'natal'}],
['1612-09-08','French colony at São Luís in Maranhão (France Équinoxiale); Portuguese in Ceará',{'new-france':'maranhao','portuguese-empire':'ceara'}],
['1615-11-04','The French surrender São Luís',{'portuguese-empire':'maranhao'}],
['1616-01-12','Belém founded; Dutch post on the Essequibo',{'portuguese-empire':'para_e','dutch-republic':'essequibo'}],
['1624-05-10','The Dutch take Salvador and lose it a year later',{'portuguese-empire+dutch-republic':'bahia'}],
['1625-05-01','A Spanish and Portuguese fleet retakes Salvador',{'portuguese-empire':'bahia'}],
[1627.5,'Dutch colony of Berbice',{'dutch-republic':'demerara'}],
['1630-02-16','The Dutch West India Company takes Olinda and Recife',{'portuguese-empire+dutch-brazil':'pernambuco alagoas'}],
['1633-12-12','Natal taken; Paraíba follows in December 1634',{'portuguese-empire+dutch-brazil':'natal'}],
['1635-07','Porto Calvo and the last Portuguese camp near Recife fall',{'dutch-brazil':'pernambuco paraiba natal','portuguese-empire+dutch-brazil':'alagoas'}],
['1637-12','Under Johan Maurits of Nassau: Alagoas, Sergipe and the fort of Ceará',{'dutch-brazil':'alagoas ceara','portuguese-empire+dutch-brazil':'sergipe'}],
['1641-11-25','The Dutch take São Luís',{'portuguese-empire+dutch-brazil':'maranhao'}],
['1644-02-28','The Dutch leave Maranhão',{'portuguese-empire':'maranhao'}],
['1645-06-13','Rising of the settlers of Pernambuco against the Dutch',{'dutch-brazil+portuguese-empire':'pernambuco alagoas paraiba natal','portuguese-empire':'sergipe'}],
['1654-01-26','The Dutch surrender Recife',{'portuguese-empire':'pernambuco alagoas paraiba natal ceara'}]
]],
[[608],[   // ---- missions, frontiers and rivals, 1600 to 1763
[1609.95,'First Jesuit missions among the Guarani: San Ignacio Guazú, then Guairá (1610)',{'jesuit-reducciones':'misiones_py guaira'}],
[1627,'Jesuit missions east of the Uruguay and between the Paraná and the Uruguay',{'jesuit-reducciones':'misiones missoes'}],
[1632,'Slave raiders from São Paulo destroy the missions of Guairá',{guarani:'guaira'}],
[1633.5,'Spanish missions among the Apalachee',{'spanish-empire':'florida_w'}],
[1637.6,'Portuguese captaincy of Cabo Norte; Jesuit missions of Maynas from 1638; the Miskito coast deals with English traders',{'portuguese-empire':'amapa_s','spanish-empire':'maynas','mosquito-kingdom':'mosquitia gracias'}],
[1638,'The missions east of the Uruguay are given up; the Guarani defeat the raiders at Mbororé in 1641',{guarani:'missoes'}],
[1645.1,'The Spanish occupy the harbour of Valdivia again, to keep out the Dutch',{'mapuche+spanish-empire':'valdivia_u'}],
[1649,'Portuguese at Paranaguá and Curitiba; missions in Sonora; estates between the Paraná and the Uruguay',{'portuguese-empire':'curitiba','spanish-empire':'sonora entrerios'}],
[1650.8,'English colony of Willoughby in Suriname',{'english-colonial-empire':'suriname_n'}],
[1661.5,'Santarém on the Tapajós; cattle ranches spread inland along the São Francisco',{'portuguese-empire':'para_w pernambuco_w sertao'}],
['1664-05-15','A French expedition takes Cayenne from the Dutch',{'new-france':'cayenne'}],
[1665.5,'French planters in the west of Hispaniola get a governor; Spain protests',{'spanish-empire+new-france':'haiti_n haiti_s'}],
['1667-02-26','Abraham Crijnssen takes Suriname; the Peace of Breda leaves it to the Dutch',{'dutch-republic':'suriname_n'}],
[1669.7,'Fort at the mouth of the Rio Negro, later Manaus',{'portuguese-empire':'manaus'}],
['1670-04','Charleston, English colony of Carolina',{'english-colonial-empire':'carolina'}],
[1675.5,'São Francisco do Sul and Desterro (Florianópolis)',{'portuguese-empire':'desterro'}],
['1680-01-22','The Portuguese found Colônia do Sacramento opposite Buenos Aires; Spain takes it several times and returns it',{'portuguese-empire':'colonia'}],
['1680-08-21','The Pueblo peoples drive the Spanish out of New Mexico; El Paso is held',{'spanish-empire':'mesilla','-':'newmexico'}],
[1682.5,'Jesuit missions return east of the Uruguay (the Seven Missions) and begin in Mojos',{'jesuit-reducciones':'missoes mojos'}],
[1690.5,'Jesuit missions of Chiquitos; the Atrato gold mines',{'jesuit-reducciones':'chiquitos','spanish-empire':'choco'}],
['1692-09-14','Diego de Vargas takes Santa Fe again',{'spanish-empire':'newmexico'}],
[1695.5,'Gold in Minas Gerais; ranches in Piauí',{'portuguese-empire':'minas piaui'}],
['1697-03-13','The Itza capital Nojpetén is stormed',{'spanish-empire':'peten'}],
['1697-09-20','Peace of Ryswick: Spain accepts the French in the west of Hispaniola; Jesuits at Loreto in Baja California',{'new-france':'haiti_n haiti_s','spanish-empire':'bcs'}],
['1699-04','French fort at Biloxi, start of Louisiana; Mobile in 1702',{'new-france':'biloxi mobile'}],
['1707-05-01','England and Scotland become Great Britain',{'british-colonial-empire':'@english-colonial-empire'}],
['1713-04-11','Peace of Utrecht: France gives up its claims south of the Oyapock; Portuguese missions on the Solimões',{'portuguese-empire':'amapa_n solimoes'}],
[1716.6,'French at Natchez; Spanish missions in Texas; New Orleans in 1718',{'new-france':'natchez louisiana florida_par','spanish-empire':'texas'}],
[1719.3,'Gold at Cuiabá',{'portuguese-empire':'cuiaba saopaulo_w'}],
[1724.2,'Montevideo founded, 1724 to 1726',{'spanish-empire':'montevideo'}],
[1726.6,'Gold in Goiás',{'portuguese-empire':'goias'}],
['1733-02-12','Savannah, British colony of Georgia; Spain also claims the coast',{'british-colonial-empire':'georgia'}],
['1737-02-19','Portuguese fort at Rio Grande; Tocantins mines',{'portuguese-empire':'riogrande tocantins'}],
[1749,'New Santander: Laredo and the lower Rio Grande',{'spanish-empire':'tamaulipas nueces'}],
['1750-01-13','Treaty of Madrid: Portugal keeps the west it has settled, Spain is to get Colônia. The Guarani resist, war 1754 to 1756',{'portuguese-empire':'matogrosso_n para_s maranhao_s negro amazonas_s guaira','spanish-empire':'uruguay_n','jesuit-reducciones+portuguese-empire':'missoes'}],
[1752.5,'Fort Tubac, after the Pima rising',{'spanish-empire':'gadsden'}],
['1761-02-12','Treaty of El Pardo annuls the Treaty of Madrid',{'jesuit-reducciones':'missoes'}],
['1763-02-10','Peace of Paris: Florida and Louisiana east of the Mississippi to Britain, Louisiana west of it to Spain',{'first-french-colonial-empire':'@new-france','british-colonial-empire':G.FL+' mobile biloxi florida_par natchez natchez_al alabama mississippi midsouth','spanish-empire':'louisiana'}]
]],
[[608],[   // ---- 1763 to 1809
['1767-07','The Jesuits are expelled from Spanish America; the missions go to Spanish officials',{'spanish-empire':'@jesuit-reducciones'}],
[1766.9,'Lages in the highlands of Santa Catarina',{'portuguese-empire':'campos'}],
['1769-07-16','San Diego, first Spanish mission of Upper California',{'spanish-empire':'california bcn'}],
[1775.5,'Forts of São Joaquim, Coimbra and Príncipe da Beira on the western rivers',{'portuguese-empire':'roraima corumba rondonia'}],
['1775-04-19','American War of Independence',{'british-colonial-empire+united-states-of-america':'carolina georgia'}],
['1777-10-01','Treaty of San Ildefonso: Colônia and the Missions to Spain. The lines run through lands still held by Amazon peoples',{'spanish-empire':'colonia uruguay_n ucayali maynas putumayo_s leticia madrededios caupolican pando acre putumayo_n putumayo_c guayana_s amazonas_ve condor transpecos arizona litoral taltal'}],
['1781-05-10','Spain takes Pensacola, after Baton Rouge, Natchez and Mobile (1779 and 1780)',{'spanish-empire':'florida_w mobile biloxi florida_par natchez'}],
['1781-10-19','Yorktown; the British keep Charleston and Savannah until 1782',{'united-states-of-america':'carolina georgia'}],
['1783-09-03','Peace of Paris: the United States reach the Mississippi; Spain gets both Floridas back and disputes the strip north of 31°',{'united-states-of-america':'alabama mississippi midsouth','spanish-empire':G.FL,'spanish-empire+united-states-of-america':'natchez natchez_al'}],
['1786-07-14','Convention of London: Britain leaves the Mosquito Coast but may cut wood between the Hondo and the Sibun',{'spanish-empire+british-colonial-empire':'belize_n'}],
['1791-08-22','Slave rising in Saint-Domingue',{'first-french-colonial-empire+saint-domingue':'haiti_n'}],
['1793-09-19','British troops land in Saint-Domingue; Spain supports the rebels until 1795',{'first-french-colonial-empire+british-colonial-empire':'haiti_s'}],
['1795-01-19','The Batavian Republic replaces the Dutch Republic',{'batavian-republic':'@dutch-republic'}],
['1795-07-22','Peace of Basel: Spain cedes Santo Domingo to France',{'first-french-colonial-empire':'santodomingo haiti_c'}],
['1795-10-27','Treaty of San Lorenzo: Spain accepts the border at 31°; its garrisons leave in 1798',{'united-states-of-america':'natchez natchez_al'}],
['1796-01-13','Osorno refounded after the peace of Las Canoas (1793) with the Huilliche',{'spanish-empire':'osorno valdivia_u'}],
['1796-04-22','Britain takes the Dutch colonies on the Essequibo, Demerara and Berbice',{'british-colonial-empire':'essequibo demerara'}],
['1798-09-10','The settlers of Belize beat off a Spanish fleet; the British stay',{'british-colonial-empire':'belize_n belize_s'}],
['1798-10-02','The last British leave Saint-Domingue; Toussaint Louverture is in control',{'first-french-colonial-empire+saint-domingue':'haiti_s haiti_n'}],
['1799-08-20','Britain occupies Suriname',{'british-colonial-empire':'suriname_n'}],
['1800-10-01','Secret treaty of San Ildefonso: Louisiana goes back to France; Spain still runs it',{'spanish-empire+french-louisiana':'louisiana'}],
['1801-01-26','Toussaint Louverture enters Santo Domingo',{'first-french-colonial-empire+saint-domingue':'santodomingo haiti_c'}],
['1801-08','The Portuguese take the Seven Missions; the border with Spain moves to the Quaraí',{'portuguese-empire':'missoes campanha apa'}],
['1802-03-27','Peace of Amiens: the Dutch colonies in Guiana are returned for a year; French troops hold Santo Domingo',{'batavian-republic':'essequibo demerara suriname_n','first-french-colonial-empire':'santodomingo'}],
['1803-09-19','Britain takes Demerara, Essequibo and Berbice, and Suriname in May 1804',{'british-colonial-empire':'essequibo demerara suriname_n'}],
['1803-11-30','Louisiana is handed to France, and on 20 December to the United States',{'united-states-of-america':'louisiana'}],
['1804-01-01','Haiti declares independence',{'empire-of-haiti':'haiti_n haiti_s haiti_c'}],
['1806-10-17','Dessalines is killed; the north under Henri Christophe parts from the republic in the south',{'kingdom-of-haiti':'haiti_n','republic-of-haiti':'haiti_s haiti_c'}],
['1809-01-14','Portuguese and British troops take French Guiana',{'portuguese-empire':'cayenne'}],
['1809-07-09','The French surrender Santo Domingo; it returns to Spain',{'spanish-empire':'santodomingo'}]
]],
[[609],[   // ---- independence of Spanish America
['1810-05-25','May Revolution: a junta in Buenos Aires takes over from the viceroy',{'rio-de-la-plata':G.AR+' '+G.LITORAL+' misiones','spanish-empire+rio-de-la-plata':'potosi charcas cochabamba lapaz oruro'}],
['1810-07-20','Junta in Bogotá; Cartagena and Antioquia follow in August',{cundinamarca:'bogota neiva','new-granada':'cartagena antioquia choco llanos_co','spanish-empire+new-granada':'popayan'}],
['1810-09-16','Hidalgo starts the Mexican War of Independence at Dolores',{'spanish-empire+mexicans':'guanajuato michoacan_mx jalisco'}],
['1810-09-18','First junta in Santiago de Chile',{'republic-of-chile':G.CL}],
['1810-10-27','The United States annex the west of Spanish West Florida',{'united-states-of-america':'florida_par','spanish-empire+united-states-of-america':'biloxi mobile'}],
['1811-01-17','Hidalgo is beaten at Calderón Bridge; Morelos fights on in the south',{'spanish-empire+mexicans':'guerrero michoacan_mx','spanish-empire':'guanajuato jalisco'}],
['1811-05-15','Paraguay deposes its Spanish governor',{paraguay:G.PY+' misiones','portuguese-empire+paraguay':'apa'}],
['1811-06-20','Huaqui: the army of Buenos Aires loses Upper Peru',{'spanish-empire':'potosi charcas cochabamba lapaz oruro'}],
['1811-07-05','Venezuela declares independence; Coro, Maracaibo and Guayana stay with Spain',{'republic-of-venezuela':'caracas cumana merida_ve llanos_ve'}],
['1811-12-11','Quito declares independence for a year',{'spanish-empire+state-of-quito':'quito'}],
['1812-07-25','Miranda surrenders; the First Republic of Venezuela ends, fighting goes on',{'spanish-empire+republic-of-venezuela':'caracas cumana merida_ve llanos_ve'}],
['1812-11-25','Morelos takes Oaxaca; Quito fell to the royalists on 8 November',{'spanish-empire+mexicans':'oaxaca puebla','spanish-empire':'quito'}],
['1813-04-15','The United States take Mobile',{'united-states-of-america':'mobile biloxi'}],
['1813-08-06','Bolívar enters Caracas: Second Republic, until late 1814',{'republic-of-venezuela':'caracas cumana merida_ve'}],
['1814-03-29','Royalists retake Oaxaca',{'spanish-empire':'oaxaca puebla'}],
['1814-06-20','Montevideo surrenders to Buenos Aires',{'rio-de-la-plata':'montevideo colonia uruguay_n'}],
['1814-07-16','Boves takes Caracas; war without quarter',{'spanish-empire+republic-of-venezuela':'caracas cumana merida_ve'}],
['1814-10-02','Rancagua: the royalists take Chile back; the patriots cross to Mendoza',{'spanish-empire+republic-of-chile':G.CL}],
['1814-12-12','Bolívar takes Bogotá for the United Provinces',{'new-granada':'bogota neiva'}],
['1815-02-25','Artigas\'s men enter Montevideo; the Federal League against Buenos Aires',{'federal-league':G.UY+' '+G.LITORAL+' misiones santafe'}],
['1815-12-22','Morelos is shot; guerrillas hold out in the south',{'spanish-empire':'michoacan_mx'}],
['1815-12-06','Morillo takes Cartagena after a siege of 106 days',{'spanish-empire':'cartagena santamarta'}],
['1816-05-06','Royalist troops enter Bogotá; patriots hold out on the plains of Casanare',{'spanish-empire':'bogota neiva antioquia choco popayan','spanish-empire+new-granada':'llanos_co'}],
['1817-01-20','The Portuguese occupy Montevideo; Artigas fights on',{'federal-league+portuguese-empire':G.UY}],
['1817-02-12','Chacabuco: San Martín frees central Chile',{'republic-of-chile':'copiapo serena santiago maule','republic-of-chile+spanish-empire':'concepcion'}],
['1817-07-18','Bolívar takes Angostura on the Orinoco',{'republic-of-venezuela':'guayana_n guayana_s amazonas_ve llanos_ve'}],
['1817-11-08','French Guiana goes back to France',{'bourbon-kingdom-of-france':'cayenne'}],
['1819-08-10','Bolívar enters Bogotá after the battle of Boyacá',{'new-granada':'bogota neiva antioquia choco llanos_co'}],
['1819-12-17','Congress of Angostura: Republic of Colombia, today called Gran Colombia',{'gran-colombia':'@new-granada guayana_n guayana_s amazonas_ve llanos_ve','spanish-empire+gran-colombia':'caracas cumana merida_ve popayan'}],
['1820-01-22','Tacuarembó: Artigas is beaten, the Portuguese hold the east bank',{'portuguese-empire':G.UY,'rio-de-la-plata':G.LITORAL+' santafe','rio-de-la-plata+paraguay':'misiones'}],
['1820-02-04','Lord Cochrane takes Valdivia for Chile',{'republic-of-chile':'concepcion valdivia_u osorno'}],
['1820-10-09','Guayaquil declares independence; Christophe is dead and Haiti is one again',{'guayaquil-junta':'guayaquil eloro','republic-of-haiti':'haiti_n'}],
['1820-12-29','Trujillo and the north of Peru join San Martín',{'republic-of-peru':'trujillo cajamarca piura chachapoyas maynas putumayo_s leticia ucayali'}],
['1821-06-24','Carabobo: Venezuela is free except for a few forts',{'gran-colombia':'caracas cumana merida_ve coro zulia santamarta'}],
['1821-07-17','Spain hands Florida to the United States',{'united-states-of-america':G.FL}],
['1821-07-28','San Martín declares the independence of Peru in Lima',{'republic-of-peru':'lima','spanish-empire+republic-of-peru':'jauja'}],
['1821-09-15','Central America declares independence',{'united-provinces-of-central-america':G.CA+' chiapas'}],
['1821-09-27','The army of Iturbide enters Mexico City',{'first-mexican-empire':G.MX+' '+G.NORTH+' chiapas'}],
['1821-10-10','Cartagena surrenders to the patriots; Panama joins on 28 November',{'gran-colombia':'cartagena popayan guajira '+G.PANAMA+' putumayo_n putumayo_c'}],
['1822-01-05','Central America is joined to Mexico; San Salvador resists',{'united-provinces-of-central-america+first-mexican-empire':G.CA}],
['1822-02-09','Haiti occupies the east of Hispaniola, independent since 1 December 1821',{'republic-of-haiti':'santodomingo'}],
['1822-05-24','Pichincha: Quito joins Colombia; Pasto in June, Guayaquil on 31 July',{'gran-colombia':'quito pasto oriente condor guayaquil eloro','republic-of-peru+gran-colombia':'maynas putumayo_s'}],
['1822-09-07','Pedro declares the independence of Brazil; Portuguese troops hold Bahia, the north and Montevideo',{'empire-of-brazil':'@portuguese-empire -apa','portuguese-empire+empire-of-brazil':'bahia maranhao para_e montevideo','empire-of-brazil+paraguay':'apa'}],
['1823-03-19','Iturbide abdicates; Mexico becomes a federal republic in 1824',{'federated-republic-of-mexico':G.MX+' '+G.NORTH}],
['1823-07-01','Central America leaves Mexico; Chiapas stays by vote of 1824',{'united-provinces-of-central-america':G.CA}],
['1823-07-02','The Portuguese leave Salvador; São Luís and Belém follow by August',{'empire-of-brazil':'bahia maranhao para_e'}],
['1824-02','The last Portuguese troops leave Montevideo',{'empire-of-brazil':'montevideo'}],
['1824-07-02','Confederation of the Equator in the north-east of Brazil',{'empire-of-brazil+equator-confederation':'pernambuco paraiba natal ceara'}],
['1824-11-29','The Confederation of the Equator is put down',{'empire-of-brazil':'pernambuco paraiba natal ceara'}],
['1824-12-09','Ayacucho: the viceroy of Peru surrenders',{'republic-of-peru':G.PE.replace('maynas putumayo_s ',''),'spanish-empire+rio-de-la-plata':'potosi charcas cochabamba lapaz oruro santacruz'}],
['1825-08-06','Upper Peru becomes the republic of Bolivia',{bolivia:G.BO+' acre','bolivia+republic-of-peru':'madrededios'}],
['1825-08-25','The Thirty-Three Orientals bring the east bank to the side of Buenos Aires; war with Brazil',{'empire-of-brazil+rio-de-la-plata':G.UY}],
['1826-01-19','Chiloé, the last Spanish garrison in Chile, surrenders; Callao on 23 January',{'republic-of-chile':'chiloe'}],
['1828-08-27','Treaty of Montevideo: Uruguay is independent',{'oriental-republic-of-uruguay':G.UY}]
]],
[[610],[   // ---- the republics, 1830 to 1870
['1830-01-13','Venezuela leaves Colombia; Ecuador on 13 May',{venezuela:G.VE}],
['1830-05-13','Ecuador leaves Colombia',{'republic-of-ecuador':G.EC,'republic-of-peru+republic-of-ecuador':'maynas putumayo_s'}],
['1831-01-04','Federal Pact of the Argentine provinces',{'argentine-confederation':G.AR+' '+G.LITORAL+' santafe','argentine-confederation+paraguay':'misiones'}],
['1831-11-20','What is left of Colombia becomes New Granada',{'republic-of-new-granada':'@gran-colombia'}],
['1835-10-23','Mexico drops the federal constitution',{'centralist-republic-of-mexico':G.MX+' '+G.NORTH}],
['1836-03-02','Texas declares independence; it claims the land to the Rio Grande',{'republic-of-texas':'texas','centralist-republic-of-mexico+republic-of-texas':'nueces'}],
['1836-09-11','The Ragamuffin rebels proclaim a republic in Rio Grande do Sul',{'empire-of-brazil+riograndense-republic':'campanha missoes','empire-of-brazil+bourbon-kingdom-of-france':'amapa_n'}],
['1836-10-28','Santa Cruz joins Peru and Bolivia in a confederation',{'peru-bolivian-confederation':'@republic-of-peru @bolivia -maynas -putumayo_s','peru-bolivian-confederation+republic-of-ecuador':'maynas putumayo_s'}],
['1838-02-02','Los Altos leaves Guatemala',{'los-altos':'altos'}],
['1838-04-30','Nicaragua leaves the federation; Honduras and Costa Rica in November',{'republic-of-nicaragua':'nicaragua_w'}],
['1838-11-05','Honduras and Costa Rica (14 November) leave the federation',{honduras:'honduras_w olancho_e','republic-of-costa-rica':'costarica_u guanacaste'}],
['1839-02-20','After the defeat of Santa Cruz at Yungay (20 January) the confederation breaks up',{'republic-of-peru':G.PE.replace('maynas putumayo_s ',''),bolivia:G.BO+' acre','bolivia+republic-of-peru':'madrededios','republic-of-peru+republic-of-ecuador':'maynas putumayo_s'}],
['1839-04-17','Guatemala leaves the federation',{guatemala:'guatemala_u peten'}],
['1839-07-22','The rebels of the south hold Laguna in Santa Catarina until November',{'empire-of-brazil+riograndense-republic':'desterro'}],
['1839-11-01','Laguna is retaken',{'empire-of-brazil':'desterro'}],
['1840-01-23','Republic of the Rio Grande in the north-east of Mexico',{'centralist-republic-of-mexico+republic-of-the-rio-grande':'coahuila nuevoleon tamaulipas','centralist-republic-of-mexico+republic-of-texas+republic-of-the-rio-grande':'nueces'}],
['1840-01-27','Rafael Carrera takes Los Altos back for Guatemala',{guatemala:'altos'}],
['1840-11-06','The Republic of the Rio Grande gives up',{'centralist-republic-of-mexico':'coahuila nuevoleon tamaulipas','centralist-republic-of-mexico+republic-of-texas':'nueces'}],
['1841-02-02','El Salvador declares itself a republic; the federation is over',{'republic-of-el-salvador':'salvador'}],
['1841-10-01','Yucatán declares independence',{yucatan:'yucatan_mx campeche qroo bacalar'}],
[1841.9,'Britain has the Schomburgk line surveyed; Venezuela claims the land to the Essequibo',{'british-colonial-empire+venezuela':'essequibo'}],
[1842.8,'Chile claims the coast up to 23° south',{'bolivia+republic-of-chile':'taltal'}],
['1843-09-21','Chile takes possession of the Strait of Magellan',{'republic-of-chile':'magallanes'}],
['1843-12-14','Yucatán returns to Mexico on terms',{'centralist-republic-of-mexico':'yucatan_mx campeche qroo bacalar'}],
['1844-02-27','The Dominican Republic declares independence from Haiti',{'dominican-republic':'santodomingo'}],
['1845-03-01','Peace of Poncho Verde ends the Ragamuffin War',{'empire-of-brazil':'campanha missoes'}],
['1845-12-29','Texas joins the United States',{'united-states-of-america':'texas','centralist-republic-of-mexico+united-states-of-america':'nueces'}],
['1846-01-01','Yucatán separates again and stays neutral in the war with the United States',{yucatan:'yucatan_mx campeche qroo bacalar'}],
['1846-08-22','Mexico restores the federal constitution; the Americans have entered Santa Fe',{'second-federal-republic-of-mexico':'@centralist-republic-of-mexico -newmexico -arizona -california -nueces -mesilla','second-federal-republic-of-mexico+united-states-of-america':'newmexico arizona california mesilla nueces'}],
['1846-09-24','The Americans take Monterrey, then Saltillo and Tampico',{'second-federal-republic-of-mexico+united-states-of-america':'nuevoleon coahuila tamaulipas'}],
['1847-03-29','The Americans take Veracruz',{'second-federal-republic-of-mexico+united-states-of-america':'veracruz'}],
['1847-09-14','The Americans enter Mexico City',{'second-federal-republic-of-mexico+united-states-of-america':'puebla valley_mx'}],
['1848-02-02','Treaty of Guadalupe Hidalgo: Mexico cedes the north for 15 million dollars',{'united-states-of-america':'newmexico arizona california transpecos nueces'}],
['1848-02-24','France becomes a republic; slavery ends in its colonies in April',{'french-second-republic':'@bourbon-kingdom-of-france -amapa_n','empire-of-brazil+french-second-republic':'amapa_n'}],
['1848-06-12','The last American troops leave Mexico City',{'second-federal-republic-of-mexico':'nuevoleon coahuila tamaulipas veracruz puebla valley_mx','second-federal-republic-of-mexico+united-states-of-america':'mesilla'}],
['1848-08-17','Yucatán rejoins Mexico in the middle of the Caste War',{'second-federal-republic-of-mexico':'yucatan_mx campeche','second-federal-republic-of-mexico+chan-santa-cruz':'qroo bacalar'}],
['1849-08-26','Faustin Soulouque makes himself emperor of Haiti',{'second-empire-of-haiti':'@republic-of-haiti'}],
['1852-09-11','Buenos Aires leaves the Confederation',{'state-of-buenos-aires':'buenosaires'}],
['1852-12-02','Second Empire in France',{'second-french-empire':'@french-second-republic -amapa_n','empire-of-brazil+second-french-empire':'amapa_n'}],
['1853-11-03','The adventurer William Walker proclaims a republic at La Paz in Baja California',{'second-federal-republic-of-mexico+republic-of-baja-california':'bcs bcn'}],
['1854-05-08','Walker surrenders to American troops at the border',{'second-federal-republic-of-mexico':'bcs bcn'}],
['1854-06-29','Gadsden Purchase in force: the United States buy the Mesilla strip',{'united-states-of-america':'gadsden mesilla'}],
['1858-05-22','New Granada becomes the Granadine Confederation',{'granadine-confederation':'@republic-of-new-granada'}],
[1859,'15 January 1859: Haiti is a republic again',{'republic-of-haiti':'@second-empire-of-haiti'}],
['1859-11-28','Britain gives up the Honduran part of the Mosquito Coast; Nicaragua signs on 28 January 1860',{honduras:'gracias','republic-of-nicaragua+mosquito-kingdom':'mosquitia'}],
['1861-02-08','Seven southern states form the Confederate States; Texas joins on 2 March',{'united-states-of-america+confederate-states-of-america':G.DIXIE}],
['1861-03-18','The Dominican Republic returns to Spain',{'spanish-empire':'santodomingo'}],
['1861-07-18','Mosquera takes Bogotá: United States of New Granada, from 1863 United States of Colombia',{'united-states-of-colombia':'@granadine-confederation'}],
['1861-12-12','After the battle of Pavón (17 September) the Confederation dissolves and Buenos Aires leads one republic',{'argentine-republic':'@argentine-confederation buenosaires -misiones','argentine-republic+paraguay':'misiones'}],
['1863-06-10','French troops enter Mexico City; Maximilian is emperor from 10 April 1864',{'second-federal-republic-of-mexico+second-mexican-empire':'veracruz puebla valley_mx hidalgo'}],
['1863-08-16','War of Restoration against Spain in Santo Domingo',{'spanish-empire+dominican-republic':'santodomingo'}],
['1862-12-07','Chile refounds Angol and moves its frontier from the Biobío to the Malleco',{'republic-of-chile':'arauco'}],
['1864-06-12','Maximilian enters Mexico City; French troops hold the centre and the west',{'second-federal-republic-of-mexico+second-mexican-empire':'guanajuato michoacan_mx jalisco zacatecas potosi_mx yucatan_mx campeche tabasco huasteca nayarit nuevoleon coahuila tamaulipas'}],
['1864-12-28','Paraguay invades Mato Grosso',{'empire-of-brazil+paraguay':'corumba'}],
['1865-02-09','The French take Oaxaca; Juárez withdraws to the northern border by August',{'second-federal-republic-of-mexico+second-mexican-empire':'oaxaca durango sinaloa sonora chihuahua'}],
['1865-04-14','Paraguay occupies Corrientes until October',{'argentine-republic+paraguay':'corrientes'}],
['1865-05-26','The last Confederate army surrenders',{'united-states-of-america':G.DIXIE}],
['1865-07-11','Spain leaves Santo Domingo',{'dominican-republic':'santodomingo'}],
['1865-10-31','The Paraguayans withdraw across the Paraná',{'argentine-republic':'corrientes'}],
['1866-08-10','Chile and Bolivia settle on 24° south',{'republic-of-chile':'taltal'}],
['1866-11','The French leave the north and west of Mexico',{'second-federal-republic-of-mexico':'nuevoleon coahuila tamaulipas sonora chihuahua sinaloa durango oaxaca jalisco nayarit zacatecas potosi_mx huasteca tabasco'}],
['1867-06-19','Maximilian is shot at Querétaro; Juárez enters Mexico City on 15 July',{mexico:'@second-federal-republic-of-mexico','mexico+chan-santa-cruz':'qroo bacalar'}],
['1868-04','Brazil recovers southern Mato Grosso',{'empire-of-brazil':'corumba'}]
]],
[[611],[   // ---- 1869 to 1945
['1869-01-01','Brazilian troops enter Asunción; occupation until 1876',{'paraguay+empire-of-brazil':G.PY,'argentine-republic+paraguay':'chaco_s formosa'}],
['1870-09-04','Third Republic in France',{'french-third-republic':'@second-french-empire -amapa_n','empire-of-brazil+french-third-republic':'amapa_n'}],
['1872-01-09','Treaty with Brazil: the Apa becomes the border',{'empire-of-brazil':'apa'}],
['1876-06-22','The last Brazilian troops leave Paraguay; Argentina gets Misiones and Formosa',{paraguay:G.PY,'argentine-republic':'misiones formosa'}],
['1878-11-12','President Hayes of the United States awards the Chaco between the Pilcomayo and the Verde to Paraguay',{paraguay:'chaco_s'}],
['1879-02-14','War of the Pacific: Chilean troops land at Antofagasta',{'bolivia+republic-of-chile':'litoral'}],
['1879-06-11','Roca\'s campaign reaches the Río Negro',{'argentine-republic':'pampa pampa_e'}],
['1879-10-15','First border treaty for the northern Chaco, never ratified; both Bolivia and Paraguay build forts',{'paraguay+bolivia':'chaco_n',bolivia:'chaco_bo'}],
['1879-11-27','Chile takes Iquique and Tarapacá',{'republic-of-peru+republic-of-chile':'tarapaca'}],
['1880-06-07','Chile takes Tacna and Arica',{'republic-of-peru+republic-of-chile':'tacna arica'}],
['1881-01-17','Chilean troops occupy Lima; war goes on in the highlands',{'republic-of-peru+republic-of-chile':'lima'}],
['1881-07-23','Border treaty: Chile gets the Strait and western Tierra del Fuego, Argentina eastern Patagonia',{'republic-of-chile':'magallanes fuego_cl','mapuche+republic-of-chile':'araucania'}],
['1883-01-01','Villarrica refounded: Chile holds all of Araucanía',{'republic-of-chile':'araucania aysen'}],
['1883-10-20','Treaty of Ancón: Tarapacá to Chile; Tacna and Arica under Chile until a vote that is never held',{'republic-of-chile':'tarapaca','republic-of-peru':'lima','republic-of-peru+republic-of-chile':'tacna arica'}],
['1885-01-01','The last free chiefs of northern Patagonia surrender; the Chaco campaign of 1884',{'argentine-republic':'neuquen chubut santacruz_ar fuego_ar chaco_ar santafe_n salta_e'}],
['1886-08-05','Republic of Colombia',{'republic-of-colombia':'@united-states-of-colombia'}],
['1889-11-15','Brazil becomes a republic',{'brazilian-republic':'@empire-of-brazil -amapa_n','brazilian-republic+french-third-republic':'amapa_n'}],
['1884-04-04','Truce between Bolivia and Chile; Chile also takes over the Puna de Atacama',{'bolivia+republic-of-chile':'puna litoral'}],
[1893.5,'Bolivia has ceded the Puna de Atacama to Argentina; Chile holds it',{'argentine-republic+republic-of-chile':'puna'}],
['1894-11-20','The Mosquito reserve is joined to Nicaragua',{'republic-of-nicaragua':'mosquitia'}],
['1899-03-24','American arbitration shares out the Puna de Atacama',{'argentine-republic':'puna'}],
['1899-07-14','Rubber tappers proclaim the Republic of Acre',{'bolivia+republic-of-acre':'acre'}],
['1899-10-03','The Paris tribunal gives most of the disputed land to British Guiana',{'british-colonial-empire':'essequibo'}],
['1900-04-25','Bolivia and Brazil end the first republic of Acre',{bolivia:'acre'}],
['1900-12-01','Swiss award: the land between the Oyapock and the Araguari is Brazilian',{'brazilian-republic':'amapa_n'}],
['1901-05-04','General Bravo enters Chan Santa Cruz',{mexico:'qroo bacalar'}],
[1901.5,'Peruvian rubber companies hold the land between the Putumayo and the Caquetá, which Colombia claims',{'republic-of-colombia+republic-of-peru':'putumayo_c'}],
['1902-08-06','Rising under Plácido de Castro in Acre',{'bolivia+republic-of-acre':'acre'}],
['1903-11-03','Panama separates from Colombia',{'republic-of-panama':G.PANAMA}],
['1903-11-17','Treaty of Petrópolis: Brazil buys Acre for two million pounds and a railway',{'brazilian-republic':'acre'}],
['1904-05-04','The United States take over the Canal Zone',{'united-states-of-america':'canalzone'}],
['1904-10-20','Bolivia cedes its coast to Chile',{'republic-of-chile':'litoral'}],
['1909-09-17','Bolivia and Peru settle their Amazon border',{'republic-of-peru':'madrededios'}],
['1912-03-19','Nicaragua rejects the Spanish king\'s award of 1906 on the land north of the Coco',{'honduras+republic-of-nicaragua':'gracias'}],
['1915-07-28','American marines land in Port-au-Prince',{'republic-of-haiti+united-states-of-america':G.HAITI}],
['1916-05-16','American marines in Santo Domingo; military government from 29 November',{'dominican-republic+united-states-of-america':'santodomingo'}],
['1924-09-18','The marines leave the Dominican Republic',{'dominican-republic':'santodomingo'}],
['1929-08-28','Treaty of Lima: Tacna returns to Peru, Arica stays Chilean',{'republic-of-peru':'tacna','republic-of-chile':'arica'}],
['1930-08-17','Peru hands Leticia to Colombia; the border is the Putumayo, by the treaty of 1922',{'republic-of-colombia':'leticia putumayo_c'}],
['1932-09-01','Peruvian civilians and soldiers seize Leticia',{'republic-of-colombia+republic-of-peru':'leticia'}],
['1933-06-25','Leticia goes back through a League of Nations commission',{'republic-of-colombia':'leticia'}],
['1934-08-15','The marines leave Haiti',{'republic-of-haiti':G.HAITI}],
['1935-06-14','Truce in the Chaco War: Paraguay holds nearly all of the northern Chaco',{paraguay:'chaco_n'}],
['1940-07-10','The governors of the French colonies follow the Vichy government',{'vichy-france':'@french-third-republic'}],
['1941-07-31','Peru occupies El Oro in the war with Ecuador',{'republic-of-ecuador+republic-of-peru':'eloro'}],
['1942-02-12','After the Rio protocol of 29 January the Peruvians leave El Oro; the upper Amazon is Peruvian',{'republic-of-ecuador':'eloro','republic-of-peru':'maynas putumayo_s'}]
]],
[[612],[   // ---- since 1945
['1946-10-27','Fourth Republic; Guiana, Martinique and Guadeloupe have been overseas departments since March',{'french-fourth-republic':'@free-french'}],
[1951.5,'Ecuador rejects the unmarked part of the border in the Cordillera del Cóndor',{'republic-of-ecuador+republic-of-peru':'condor'}],
['1954-12-15','Suriname and the Antilles become partners in the Kingdom of the Netherlands',{'netherlands':'suriname_n suriname_s'}],
['1958-10-05','Fifth Republic in France',{'french-fifth-republic':'@french-fourth-republic'}],
['1960-11-18','The International Court of Justice upholds the award of 1906 for Honduras',{honduras:'gracias'}],
['1962-02-14','Venezuela takes its claim to the land west of the Essequibo to the United Nations',{'british-colonial-empire+venezuela':'essequibo'}],
['1966-05-26','Guyana is independent; the Geneva agreement of 17 February leaves the claim open',{guyana:'demerara','guyana+venezuela':'essequibo','guyana+netherlands':'tigri'}],
['1975-11-25','Suriname is independent',{'republic-of-suriname':'suriname_n suriname_s','guyana+republic-of-suriname':'tigri','french-fifth-republic+republic-of-suriname':'litani'}],
['1979-10-01','The Canal Zone is abolished; the canal itself passes to Panama on 31 December 1999',{'republic-of-panama':'canalzone'}],
['1981-09-21','Belize is independent',{belize:'belize_n belize_s'}],
['1998-10-26','Peru and Ecuador sign peace in Brasília; the border follows the crest of the Cóndor',{'republic-of-ecuador':'condor'}]
]]
];
// lands without an event of their own above
LAND[8][1].push(['1943-03-17','French Guiana joins Free France; the Antilles follow in July',{'free-french':'@vichy-france'}]);
LAND[5][1].push(
['1815-08-13','Convention of London: Suriname returns to the Netherlands, Britain keeps Essequibo, Demerara and Berbice',{'netherlands':'suriname_n'}],
[1816.2,'Dutch rule reaches, on paper, the forests inland, home of Maroon and Amerindian peoples',{'netherlands':'suriname_s litani','british-colonial-empire':'tigri'}]);

// states that also held, or only held, islands (data/islands/latam.js): [from, to] of the state itself
var ISLES={'spanish-empire':[1494.0137,1899],'english-colonial-empire':[1612.5,1707.3288],'british-colonial-empire':[1707.3288,2002.1534],'british-overseas-territories':[2002.1534,2026.5],
'new-france':[1612.6849,1763.1096],'first-french-colonial-empire':[1763.1096,1814.4082],'bourbon-kingdom-of-france':[1814.4082,1848.1479],'french-second-republic':[1848.1479,1852.9178],'second-french-empire':[1852.9178,1870.674],
'french-third-republic':[1870.674,1940.5205],'vichy-france':[1940.5205,1943.2055],'free-french':[1943.2055,1946.8192],'french-fourth-republic':[1946.8192,1958.7589],'french-fifth-republic':[1958.7589,2026.5],
'dutch-republic':[1616.0301,1795.0493],'batavian-republic':[1795.0493,1806.43],'kingdom-of-holland':[1806.43,1810.13],netherlands:[1815.6137,2026.5],'denmark-norway':[1672.4,1814.0356],denmark:[1814.0356,1917.2466],'kingdom-of-sweden':[1785.18,1878.2027],
'netherlands-antilles':[1954.9534,2010.7726],aruba:[1986,2026.5],curacao:[2010.7726,2026.5],'sint-maarten':[2010.7726,2026.5],taino:[1200.5,1520],kalinago:[1250,1796.82],rapanui:[1200,1888.6877],
'cuban-nationalists':[1868.7753,1898.6137],'republic-of-cuba':[1902.3808,2026.5],jamaica:[1962.5945,2026.5],'republic-of-trinidad-and-tobago':[1962.6658,2026.5],
barbados:[1966.9123,2026.5],'commonwealth-of-the-bahamas':[1973.5205,2026.5],grenada:[1974.1014,2026.5],'commonwealth-of-dominica':[1978.8384,2026.5],'saint-lucia':[1979.1425,2026.5],
'saint-vincent':[1979.8192,2026.5],'antigua-and-barbuda':[1981.8329,2026.5],'saint-kitts':[1983.7151,2026.5]};
// grade of the shapes: treaties, surveys and today's borders A; everything else C, peoples without fixed borders D
var GRADE={mapuche:'D',tupi:'D',guarani:'D',charrua:'D',tehuelche:'D','chaco-peoples':'D','amazon-peoples':'D','ge-peoples':'D',taino:'D',kalinago:'D',rapanui:'D','mosquito-kingdom':'D','inca-empire':'C',vilcabamba:'D','inca-atahualpa':'D','equator-confederation':'D','chan-santa-cruz':'D','france-antarctique':'D','state-of-quito':'D'};
// since when a state's whole border on this map is fixed by treaties or awards
var FIXED={'united-states-of-america':1854.49,mexico:1867.47,guatemala:1895.2,honduras:1960.88,'republic-of-el-salvador':1992.7,'republic-of-nicaragua':1960.88,'republic-of-costa-rica':1941.4,'republic-of-panama':1941.4,
'republic-of-colombia':1942.12,venezuela:1941.3,'republic-of-ecuador':1998.82,'republic-of-peru':1942.12,bolivia:1938.55,'republic-of-chile':1929.65,'argentine-republic':1902.88,paraguay:1938.55,'oriental-republic-of-uruguay':1851.8,
'brazilian-republic':1907.3,guyana:1966.4,'republic-of-suriname':1975.8986,belize:1981.7,'republic-of-haiti':1936,'dominican-republic':1936};
// claims still open today (Essequibo, the Tigri area, the upper Litani), by claimant: contested frames from then on get the dashed outline
var OPEN={venezuela:1962.1,netherlands:1966.3,'republic-of-suriname':1975.8};
var END=2026.5, holder={}, frames={};
function units(list){
  var out=[];
  list.split(' ').forEach(function(w){
    var minus=w[0]==='-', k=minus?w.slice(1):w;
    var add=k[0]!=='@' ? (G[k]?G[k].split(' '):[k]) : Object.keys(holder).filter(function(u){
      return k.indexOf('+')>0 ? holder[u]===k.slice(1) : holder[u].split('+').indexOf(k.slice(1))>=0;
    });
    out=minus ? out.filter(function(u){ return add.indexOf(u)<0; }) : out.concat(add);
  });
  out.forEach(function(u){ if(!UNITS[u]) throw Error('no unit '+u); });
  return out;
}
function record(id,t,note,srcs){
  if(id==='?') return;
  var fs=frames[id]=frames[id]||[], last=fs[fs.length-1], alive=ISLES[id], own=[], ov=0;
  for(var u in holder){ var i=holder[u].split('+').indexOf(id); if(i>=0) own.push(u); if(i>0) ov=1; }
  if(last&&last.f===t) fs.pop(); else if(last&&!last.t) last.t=t;
  if(!own.length&&!(alive&&t>=alive[0]-0.001&&t<alive[1])) return;
  var g=GRADE[id]||(t>=FIXED[id]?'A':'C'), fr={f:t,g:g,srcs:srcs.concat(613),note:note+(g==='D'?'. Approximate lands, made up of modern provinces. Searched: '+W:''),keep:1,u:own.sort()};
  if(ov) fr.ov=1;
  if(ov&&t>=OPEN[id]) fr.dis=1;
  fs.push(fr);
}
LAND.reduce(function(a,b){ return a.concat(b[1].map(function(e){ return {t:T(e[0]),note:say(e[0],e[1]),to:e[2],srcs:b[0]}; })); },
  Object.keys(ISLES).map(function(id){ return {t:ISLES[id][0],id:id,note:'Islands',to:{},srcs:[614]}; }))
.map(function(e,i){ e.i=i; return e; }).sort(function(a,b){ return a.t-b.t||a.i-b.i; }).forEach(function(e){
  var touched=e.id?[e.id]:[], next=Object.keys(e.to).map(function(who){ return [who,units(e.to[who])]; });
  next.forEach(function(x){ x[1].forEach(function(u){
    if(holder[u]) touched=touched.concat(holder[u].split('+'));
    if(x[0]==='-') delete holder[u]; else { holder[u]=x[0]; touched=touched.concat(x[0].split('+')); }
  }); });
  touched.filter(function(id,i){ return touched.indexOf(id)===i; }).forEach(function(id){ record(id,e.t,e.note,e.srcs); });
});
for(var k in frames) frames[k].forEach(function(f){ if(!f.t) f.t=ISLES[k]&&!f.u.length?ISLES[k][1]:END; });
// a border fixed by a treaty that is not an event above still changes the grade
for(k in FIXED) frames[k]=frames[k].reduce(function(a,f){
  if(f.g==='A'||f.t<=FIXED[k]) return a.concat(f);
  return a.concat(Object.assign({},f,{t:FIXED[k]}),Object.assign({},f,{f:FIXED[k],g:'A',note:'Borders fixed by treaties and awards'+(f.ov?'; striped areas are disputed':'')}));
},[]);

// ============================================================
// Part 3: the texts. N(id, name, short name, colour, capital, founder, end, population, note, other fields)
// ============================================================
function real(f){ return f.u; }
function N(id,n,abbr,c,cap,fdr,lr,pop,note,more){
  var fs=frames[id]; if(!fs) throw Error('no land for '+id);
  delete frames[id];
  var f0=fs.filter(real)[0].f, t0=fs.filter(real).pop().t;
  fs=fs.filter(function(f){ return f.f>=f0&&f.t<=t0; });
  var srcs=[]; fs.forEach(function(f){ f.srcs.forEach(function(s){ if(srcs.indexOf(s)<0) srcs.push(s); }); });
  A(Object.assign({id:id,n:n,abbr:abbr,c:c,tp:'r',cap:cap,fdr:fdr,lr:lr,note:note,srcs:srcs,f:f0,t:t0,frames:fs},pop?{pop:pop}:{},more||{}));
}
var NOW='Still exists', NONE='None';

// ---- peoples and the Incas
N('mapuche','Mapuche','Mapuche','#3B6E4F','None; free communities (lof) under lonkos and, in war, toquis','Unknown; ancestors settled by about 1100 at the latest','Conquered by Chile (1861 to 1883) and Argentina (1878 to 1885)',[[2024,'about 1.7 million in Chile (census)']],'They stopped the Incas at the Maule and, after the victory of Curalaba in 1598, kept their land south of the Biobío for almost three centuries. Spain recognised the border in talks from 1641 on.',{tp:'p'});
N('tehuelche','Peoples of the Pampas and Patagonia','Patagonia','#8A9A5B',NONE,'Unknown; people have lived here for over 10,000 years','Argentine and Chilean campaigns and settlement, about 1843 to 1885',0,'Tehuelche, Puelche, Selkʼnam, Yahgan and others: hunters of guanaco, on horseback from the 17th century, and canoe peoples in the channels. Mapuche settled among them from the 18th century. The start date is arbitrary.',{tp:'p'});
N('chaco-peoples','Peoples of the Gran Chaco','Chaco peoples','#A38B4A',NONE,'Unknown','Lands taken by Argentina, Paraguay and Bolivia between about 1870 and 1885',0,'Some 35 peoples of the hot plains west of the Paraguay river, such as Toba, Wichí, Abipón and Guaycurú. Mounted warriors kept the Spanish out for three centuries. The start date is arbitrary.',{tp:'p'});
N('amazon-peoples','Peoples of the Amazon, the Orinoco and the Guianas','Amazonia','#4E7F6E',NONE,'Unknown; people have lived here for over 10,000 years','Claimed by Portugal, Spain, the Dutch and the French step by step between 1580 and 1816',0,'Hundreds of peoples, among them Arawak, Carib and Tukano speakers. The first Europeans on the great river, in 1541 and 1542, reported large towns; epidemics and slave raids emptied its banks. The start date is arbitrary.',{tp:'p',cut:['marajoara','casarabe','tapajos']});
N('ge-peoples','Gê and other peoples of the Brazilian highlands','Gê peoples','#9A7B4F',NONE,'Unknown; people have lived here for over 10,000 years','Lands taken by ranchers and gold seekers from São Paulo and Bahia, about 1660 to 1801',0,'Kayapó, Xavante, Timbira, Kaingang, Bororo and others in the savannas behind the coast. The Portuguese called them all Tapuia, a Tupi word for foreigners. The start date is arbitrary.',{tp:'p'});
N('charrua','Charrúa and neighbours','Charrúa','#6E7F80',NONE,'Unknown','Pushed back by missions, ranches and forts from 1649; the last large group was massacred at Salsipuedes in 1831',0,'Hunters of the grasslands of Uruguay and Entre Ríos, skilled with the bola and later the horse. The start date is arbitrary.',{tp:'p'});
N('tupi','Tupi peoples','Tupi','#7FB069','None; large palisaded villages','Unknown; along the coast by about 1000','Conquered or driven inland by the Portuguese in the 16th and early 17th centuries',0,'Tupinambá, Potiguara, Caeté, Tupiniquim and others: farmers of cassava along the coast of Brazil, the first people the Portuguese met in 1500. Their language became the common speech of the colony.',{tp:'p'});
N('guarani','Guarani','Guarani','#4F9D69','None; villages','Unknown; in the basin by about 1000','Under Spanish towns from 1537 and in Jesuit missions from 1609; later drawn into Portuguese Brazil',0,'Farmers of the forests along the Paraná, Paraguay and Uruguay rivers. Guarani is today an official language of Paraguay, spoken by most of its people.',{tp:'p'});
N('taino','Taíno chiefdoms','Taíno','#D98E04','None; chiefs (caciques) such as Guacanagarí, Caonabo and Anacaona','Unknown; Taíno culture from about 1200','Destroyed by conquest, forced labour and epidemics between 1493 and about 1520',0,'The first people Columbus met in 1492. Hispaniola had five chiefdoms, Cuba, Puerto Rico, Jamaica and the Bahamas others. Hammock, tobacco, canoe and hurricane are words from their language.',{tp:'p'});
N('kalinago','Kalinago (Island Caribs)','Kalinago','#C75B7A',NONE,'Unknown; in the islands by about 1250','Driven from most islands in the 17th century; those of Saint Vincent were deported in 1796 and 1797',0,'Seafarers of the Lesser Antilles who held Dominica and Saint Vincent, together with the Black Caribs or Garifuna, until the 18th century. A Kalinago territory still exists on Dominica.',{tp:'p'});
N('rapanui','Rapa Nui (Easter Island)','Rapa Nui','#8E6C8A','Orongo and ʼAnakena (ritual centres)','Hotu Matuʼa in legend, about 1200','Atamu Tekena signed the annexation by Chile on 9 September 1888',0,'Polynesians who settled the most remote inhabited island and set up nearly a thousand stone figures. Slave raiders from Peru and disease reduced them to 111 people by 1877.',{tp:'p'});
N('inca-empire','Inca Empire (Tawantinsuyu)','Incas','#006543','Cusco','Pachacuti, 1438','Atahualpa, executed by Pizarro in 1533; Cusco fell on 15 November 1533, Quito in 1534',[[1530,'estimates range from 6 to 14 million']],'The largest state of the Americas before Columbus, 4,000 kilometres from north to south. It ran on labour service, storehouses, 40,000 kilometres of roads and knotted-cord records, without writing or money.',{srcs:[604,606,613]});
N('inca-atahualpa','Atahualpa (Quito)','Atahualpa','#C0392B','Quito, later Cajamarca','Atahualpa, son of Huayna Capac, 1529','Won the civil war in 1532; prisoner of Pizarro from 16 November 1532, executed in 1533',0,'Side of Atahualpa in the war against his half-brother Huáscar after a plague had killed their father. His army had just won when 168 Spaniards took him at Cajamarca.');
N('vilcabamba','Inca state of Vilcabamba','Vilcabamba','#2E8B57','Vitcos and Vilcabamba','Manco Inca, crowned by the Spanish in 1533, in revolt from 1536','Túpac Amaru, executed at Cusco on 24 September 1572',0,'Remnant of the Inca Empire in the mountain forests north-west of Cusco. Four rulers held out there for 35 years, sometimes at war and sometimes in talks with the Spanish.');

// the generated shapes are not wanted before, between and after the frames made here: a frame off this map keeps them out
var OFF=[[[0,0],[1,0],[1,1],[0,1]]];
WORLD_INDEX.states.forEach(function(b){
  var fs=frames[b.id], at=b.f;
  if(!fs) return;
  fs.slice().concat({f:b.t,t:b.t}).forEach(function(f){ if(f.f>at) fs.push({f:at,t:f.f,g:'C',srcs:[25],ps:OFF}); at=Math.max(at,f.t); });
  fs.sort(function(x,y){ return x.f-y.f; });
});

// ---- colonial powers: their cards belong to the files of other regions; here only what they held on this map
['spanish-empire','portuguese-empire','english-colonial-empire','british-colonial-empire','british-overseas-territories','united-states-of-america','new-france','first-french-colonial-empire',
 'bourbon-kingdom-of-france','french-second-republic','second-french-empire','french-third-republic','vichy-france','free-french','french-fourth-republic','french-fifth-republic',
 'dutch-republic','batavian-republic','kingdom-of-holland','netherlands','denmark-norway','denmark','kingdom-of-sweden'].forEach(function(id){
  if(!frames[id]) throw Error('no land for '+id);
  A({id:id,frames:frames[id]});
  delete frames[id];
});

N('french-louisiana','French Louisiana (1800 to 1803)','Fr. Louisiana','#17632A','New Orleans','Treaty of San Ildefonso, 1 October 1800','Sold to the United States; handed over on 20 December 1803',0,'Napoleon got Louisiana back from Spain but could not hold it after losing Haiti. Spain went on governing until 30 November 1803; the sale cost the United States 15 million dollars.');
N('france-antarctique','France Antarctique','France','#A44F43','Fort Coligny, in Guanabara Bay','Nicolas Durand de Villegagnon, November 1555','Fort taken in March 1560; last French expelled in January 1567',0,'French colony on the site of today\'s Rio de Janeiro, meant in part as a refuge for Protestants. It failed through quarrels over religion and a Portuguese attack.');
N('dutch-brazil','Dutch Brazil (New Holland)','Dutch Brazil','#E67E22','Mauritsstad (Recife)','Dutch West India Company, February 1630','Surrendered on 26 January 1654; peace with Portugal in 1661',0,'Sugar colony in the north-east of Brazil. Under Count Johan Maurits of Nassau (1637 to 1644) it had religious freedom, scientists and painters, and the first synagogue of the Americas.');
N('jesuit-reducciones','Jesuit missions','Jesuits','#85371B','None; superiors at Candelaria (Guarani), San Javier and others','Jesuits of the province of Paraguay, 1609','Jesuits expelled by Charles III in 1767 and 1768',[[1732,'about 141,000 Guarani in thirty towns']],'Self-governing native towns under Jesuit priests, subject to the Spanish crown but closed to settlers. The Guarani missions had their own militia, printing press and workshops. Shown with the missions of Chiquitos and Mojos.');
N('mosquito-kingdom','Mosquito Kingdom','Miskito','#5D8AA8','Bluefields (19th century)','Oldman, first king known to the English, 17th century','Reserve under Nicaragua from 1860; joined to Nicaragua on 20 November 1894',0,'Kingdom of the Miskito, a people of native and African descent on the Caribbean coast of Central America. Its kings were allies of the English, later under British protection.');

// ---- independence
N('mexicans','Mexican insurgents','Insurgents','#007D90','Dolores, Guadalajara, Zitácuaro, Chilpancingo (seats in turn)','Miguel Hidalgo, 16 September 1810','José María Morelos shot on 22 December 1815; guerrillas until independence in 1821',0,'First phase of the Mexican War of Independence, led by two priests, Hidalgo and Morelos. The congress of Chilpancingo declared independence in November 1813.',{tp:'s'});
N('first-mexican-empire','First Mexican Empire','Mexico','#5DA9E4','Mexico City','Agustín de Iturbide, 27 September 1821; emperor from May 1822','Iturbide abdicated on 19 March 1823',[[1821,'about 6.5 million']],'Mexico at its largest, from California to Costa Rica. Mexico declared independence as a monarchy after three centuries of Spanish rule; the experiment lasted eighteen months.');
N('federated-republic-of-mexico','First Mexican Republic','Mexico','#C26869','Mexico City','Provisional government of March 1823; Guadalupe Victoria first president, October 1824','Replaced by the centralist republic on 23 October 1835',0,'Federation of 19 states under the constitution of 4 October 1824. It abolished slavery in 1829, beat off a Spanish landing the same year, and let American settlers into Texas.');
N('centralist-republic-of-mexico','Centralist Republic of Mexico','Mexico','#BE6781','Mexico City','Santa Anna\'s party, October 1835','Federal constitution restored on 22 August 1846',0,'Eleven unstable years with the presidency changing hands some twenty times. Texas, Yucatán, Zacatecas and the north-east rose against rule from the capital.');
N('second-federal-republic-of-mexico','Second Mexican Republic','Mexico','#8A9A2B','Mexico City (Juárez moved it north from 1863)','Restoration of the constitution of 1824, August 1846','Juárez returned to Mexico City in July 1867',[[1864,'8.6 million']],'Lost half the country\'s territory to the United States in 1848. The reform of the 1850s took land from the Church and led to a civil war, then to the French invasion of 1862.');
N('second-mexican-empire','Second Mexican Empire','Mexico (Emp.)','#D4A5A5','Mexico City','Regency under French protection, June 1863; Maximilian of Habsburg, 10 April 1864','Maximilian shot at Querétaro on 19 June 1867',0,'Napoleon III put an Austrian archduke on a Mexican throne. President Juárez never gave up, the French left in early 1867 and the empire fell within months.',{tp:'s'});
N('mexico','Mexico','Mexico','#B66897','Mexico City','Republic restored by Benito Juárez, July 1867',NOW,[[1960,'38.7 million'],[2024,'about 132 million']],'Under Porfirio Díaz (1876 to 1911) it gained railways and lost village lands. The revolution of 1910 to 1920 brought the constitution of 1917, land reform and, in 1938, state oil.');
N('republic-of-the-rio-grande','Republic of the Rio Grande','Rio Grande','#2671AA','Laredo','Jesús de Cárdenas, January 1840','General Canales made peace in November 1840',0,'Federalist rising in Coahuila, Nuevo León and Tamaulipas, helped by Texans. It never controlled its claimed territory.',{tp:'s'});
N('yucatan','Republic of Yucatán','Yucatán','#3A9188','Mérida','Declared independent on 1 October 1841','Rejoined Mexico on 17 August 1848',0,'The peninsula left centralist Mexico twice, in 1841 and 1846. The Maya rising of 1847, the Caste War, drove it to seek help abroad and then back to Mexico.');
N('chan-santa-cruz','Chan Santa Cruz (Maya state)','Cruzoob','#6C8E3E','Chan Santa Cruz (Felipe Carrillo Puerto)','Followers of the Talking Cross, 1850; risings from July 1847','Town taken by the Mexican army on 4 May 1901',0,'Maya who fought on after the Caste War, guided by a speaking cross. They traded with British Honduras and kept eastern Yucatán free for half a century.',{tp:'s'});
N('republic-of-baja-california','Walker\'s Republic of Lower California','Walker','#8E7CC3','La Paz, then Ensenada','William Walker, 3 November 1853','Walker surrendered to the United States on 8 May 1854',0,'Raid of 45 American adventurers who claimed Baja California and Sonora. Walker later made himself president of Nicaragua (1856 to 1857) and was shot in Honduras in 1860.',{tp:'s'});
N('republic-of-texas','Republic of Texas','Texas','#63B680','Several, then Austin (from 1839)','Sam Houston and the convention at Washington-on-the-Brazos, 2 March 1836','Joined the United States on 29 December 1845',0,'American settlers rose against centralist Mexico and won at San Jacinto on 21 April 1836. Mexico never accepted the loss; the border strip to the Rio Grande was a cause of the war of 1846.');
N('confederate-states-of-america','Confederate States','CSA','#7F8C8D','Montgomery, then Richmond','Jefferson Davis, 8 February 1861','Surrenders of April and May 1865',[[1860,'9.1 million, of them 3.5 million enslaved']],'Eleven slave states that left the United States and were beaten in the Civil War. This map shows its southern edge; the ports of Texas and Matamoros in Mexico kept its cotton trade alive.',{tp:'s'});
N('saint-domingue','Saint-Domingue under Toussaint Louverture','Louverture','#227F4E','Cap-Français and Port-au-Prince','Slave rising of 22 August 1791; Toussaint Louverture from 1794','Toussaint captured in June 1802; war until independence on 1 January 1804',0,'The only slave rising that led to a state. Toussaint, himself once enslaved, served France after it abolished slavery and ruled the colony by 1798; Bonaparte\'s army of 1802 was destroyed by war and yellow fever.',{tp:'s'});
N('empire-of-haiti','Haiti (Dessalines)','Haiti','#BA723B','Marchand (Dessalines)','Jean-Jacques Dessalines, 1 January 1804; emperor from October 1804','Dessalines killed on 17 October 1806',0,'First independent state of Latin America and the first anywhere founded by people who had freed themselves from slavery. Most remaining French settlers were killed in 1804.');
N('kingdom-of-haiti','Northern Haiti (Christophe)','N. Haiti','#A9446C','Cap-Haïtien; palace of Sans-Souci at Milot','Henri Christophe, 1806; King Henri I from March 1811','Christophe killed himself on 8 October 1820; the north joined the republic',0,'State, from 1811 a kingdom, in the north of Haiti. Christophe kept the plantations going with forced labour, built schools and the mountain fortress of the Citadelle.');
N('republic-of-haiti','Haiti','Haiti','#624961','Port-au-Prince','Alexandre Pétion, president of the south from March 1807',NOW,[[1887,'960,000'],[2017,'11 million']],'Ruled the whole island from 1822 to 1844. France recognised it in 1825 for a payment that weighed on it for over a century. American occupation 1915 to 1934, Duvalier dictatorship 1957 to 1986, earthquake 2010.');
N('second-empire-of-haiti','Second Empire of Haiti','Haiti','#6B474D','Port-au-Prince','Faustin Soulouque, 26 August 1849','Faustin I overthrown by Fabre Geffrard, 15 January 1859',0,'The president made himself emperor and tried several times without success to take back the Dominican Republic.');
N('dominican-republic','Dominican Republic','Dominican Rep.','#808C6B','Santo Domingo','Juan Pablo Duarte, Francisco del Rosario Sánchez and Matías Ramón Mella, 27 February 1844',NOW,[[1960,'3.3 million'],[2022,'10.8 million (census)']],'Independent from Haiti in 1844, Spanish again from 1861 to 1865, under American military rule from 1916 to 1924 and under the dictator Trujillo from 1930 to 1961.');
N('united-provinces-of-central-america','Federal Republic of Central America','Cen. America','#4A583A','Guatemala City, from 1834 San Salvador','Independence on 15 September 1821; federation of 1 July 1823','Members left from 1838; over by February 1841',0,'Guatemala, El Salvador, Honduras, Nicaragua and Costa Rica in one union, torn by war between liberals under Francisco Morazán and conservatives under Rafael Carrera. All five flags still show its blue and white.');
N('los-altos','Los Altos','Los Altos','#3D5E05','Quetzaltenango','Marcelo Molina, 2 February 1838','Taken by Rafael Carrera, January 1840',[[1838,'about 200,000']],'Sixth state of the Central American federation in the western highlands of Guatemala; a second attempt in 1848 and 1849 also failed.');
N('guatemala','Guatemala','Guatemala','#5A4FCF','Guatemala City','Left the federation on 17 April 1839; republic of Rafael Carrera, 21 March 1847',NOW,[[1960,'4.1 million'],[2018,'17.3 million']],'After a coup against a reforming president in 1954 came a civil war from 1960 to 1996 that killed about 200,000 people, most of them Maya. It claims part of Belize; the case is before the International Court of Justice.');
N('honduras','Honduras','Honduras','#985C09','Tegucigalpa (since 1880; before that Comayagua)','Left the federation on 5 November 1838',NOW,[[1960,'2 million'],[2025,'11 million']],'Banana companies dominated the north coast in the early 20th century. A four-day war with El Salvador in July 1969 followed the expulsion of settlers and riots at football matches.');
N('republic-of-el-salvador','El Salvador','El Salvador','#00807C','San Salvador','Left the federation on 2 February 1841',NOW,[[1960,'2.8 million'],[2024,'6 million']],'The smallest state of the mainland, long ruled by coffee planters. In the civil war of 1980 to 1992 about 75,000 people died.');
N('republic-of-nicaragua','Nicaragua','Nicaragua','#B896AA','Managua (since 1852)','Left the federation on 30 April 1838',NOW,[[1906,'502,000'],[2025,'7 million']],'American marines were stationed here from 1912 to 1933. The Somoza family ruled from 1937 until the Sandinista revolution of July 1979; war against American-backed rebels lasted through the 1980s.');
N('republic-of-costa-rica','Costa Rica','Costa Rica','#945085','San José','Left the federation on 14 November 1838; republic in 1848',NOW,[[1864,'120,499 (census)'],[2024,'5.3 million']],'Coffee and small farms shaped it in the 19th century. After a short civil war in 1948 it abolished its army.');
N('new-granada','United Provinces of New Granada','New Granada','#3D8E65','Tunja, later Bogotá','Juntas of 1810; act of federation 27 November 1811','Retaken by Pablo Morillo in 1816; freed in 1819 and joined to Colombia',0,'Loose federation that spent its first years in quarrels with Cundinamarca, a time later called the Foolish Fatherland. Patriots on the plains of Casanare kept fighting until 1819.');
N('cundinamarca','Free State of Cundinamarca','Cundinamarca','#0096B4','Bogotá','Junta of 20 July 1810; Antonio Nariño president from 1811','Taken by Bolívar for the United Provinces, 12 December 1814',0,'Bogotá and its surroundings, which wanted one central government and fought two short civil wars against the federation.');
N('republic-of-venezuela','First republics of Venezuela','Venezuela','#A0567A','Caracas, later Angostura','Declaration of 5 July 1811; Francisco de Miranda, then Simón Bolívar','Joined Gran Colombia on 17 December 1819',0,'The first Spanish colony in America to declare independence. The first republic fell after an earthquake in 1812, the second in 1814; the third grew from the Orinoco in 1817.');
N('gran-colombia','Gran Colombia','Gran Colombia','#A96CAB','Bogotá','Simón Bolívar, 17 December 1819','Venezuela and Ecuador left in 1830; dissolved on 20 November 1831',[[1825,'2.6 million']],'Republic of today\'s Colombia, Venezuela, Ecuador and Panama, called simply Colombia at the time. From here Bolívar and Sucre freed Peru and Bolivia; he died in December 1830 as it fell apart.');
N('state-of-quito','State of Quito','Quito','#C9B037','Quito','Junta of 1810; independence declared 11 December 1811','Retaken by royal troops in November 1812',0,'Short-lived state after one of the first juntas in Spanish America, that of 10 August 1809, whose leaders were killed in prison.',{tp:'s'});
N('guayaquil-junta','Free Province of Guayaquil','Guayaquil','#28B8B1','Guayaquil','Rising of 9 October 1820; José Joaquín de Olmedo','Joined to Gran Colombia by Bolívar in July 1822',0,'The port city freed itself and was courted by both Peru and Colombia. Bolívar occupied it before his only meeting with San Martín there, on 26 and 27 July 1822.');
N('republic-of-new-granada','Republic of New Granada','New Granada','#9F8322','Bogotá','Constituent assembly of November 1831; Francisco de Paula Santander president in 1832','Granadine Confederation from 22 May 1858',0,'Colombia and Panama after the end of Gran Colombia. It ended slavery in 1851, and a railway crossed the isthmus of Panama from 1855.');
N('granadine-confederation','Granadine Confederation','Granadine C.','#C0A040','Bogotá','Mariano Ospina Rodríguez, 22 May 1858','Overthrown by Tomás Cipriano de Mosquera, July 1861',0,'Federation of eight states that broke down in a civil war between conservatives and liberals.');
N('united-states-of-colombia','United States of Colombia','Colombia','#7E9F35','Bogotá','Tomás Cipriano de Mosquera, 1861; constitution of Rionegro, 8 May 1863','Republic of Colombia from 5 August 1886',0,'Nine nearly sovereign states with their own armies and a president elected for two years. There were some forty local civil wars.');
N('republic-of-colombia','Colombia','Colombia','#1F7A5C','Bogotá','Rafael Núñez; constitution of 5 August 1886',NOW,[[1960,'16 million'],[2023,'52.3 million']],'Lost Panama in 1903 after the War of a Thousand Days. A civil war known as La Violencia (1948 to 1958) and the conflict with guerrillas from 1964 followed; the largest group, the FARC, signed peace in 2016.');
N('republic-of-panama','Panama','Panama','#B7791F','Panama City','Manuel Amador Guerrero, 3 November 1903',NOW,[[1950,'860,000'],[2025,'4.6 million']],'Separated from Colombia with American support, two weeks before granting the canal strip. The canal opened in 1914 and has been Panamanian since 31 December 1999.');
N('venezuela','Venezuela','Venezuela','#8579C6','Caracas','José Antonio Páez, 1830',NOW,[[1960,'7.6 million'],[2024,'31.3 million']],'Oil exports began in the 1920s under the dictator Juan Vicente Gómez. Hugo Chávez (1999 to 2013) called his government Bolivarian. It claims the part of Guyana west of the Essequibo.');
N('republic-of-ecuador','Ecuador','Ecuador','#7D3460','Quito','Juan José Flores, 13 May 1830',NOW,[[1910,'1.5 million'],[2022,'16.9 million (census)']],'Its claim to the upper Amazon was cut back by the Rio protocol of 1942. The last border war with Peru was fought in the Cenepa valley in January and February 1995 and settled in 1998.');
N('republic-of-peru','Peru','Peru','#C9445C','Lima','José de San Martín, 28 July 1821',NOW,[[1960,'9.9 million'],[2025,'34.2 million']],'Rich from guano in the 1840s to 1870s, then beaten in the War of the Pacific (1879 to 1883), losing Tarapacá and Arica. In the war with the Shining Path from 1980 to 2000 almost 70,000 people died. No separate state from 1836 to 1839.');
N('bolivia','Bolivia','Bolivia','#CD86BF','Sucre (constitutional), La Paz (seat of government)','Antonio José de Sucre and Simón Bolívar, 6 August 1825',NOW,[[1960,'3.4 million'],[2023,'12.2 million']],'Named after Bolívar. It lost its coast to Chile (1879 to 1904), Acre to Brazil (1903) and most of the Chaco to Paraguay (1932 to 1938). Part of the confederation with Peru from 1836 to 1839.');
N('peru-bolivian-confederation','Peru–Bolivian Confederation','Peru-Bolivia','#AA91E0','Tacna','Andrés de Santa Cruz, 28 October 1836','Beaten by a Chilean army at Yungay on 20 January 1839',0,'Union of North Peru, South Peru and Bolivia under Santa Cruz. Chile and the Argentine Confederation saw it as a threat and went to war.');
N('republic-of-chile','Chile','Chile','#9A5B13','Santiago','First junta 18 September 1810; Bernardo O\'Higgins, independence declared 12 February 1818',NOW,[[1960,'7.6 million'],[2021,'19.5 million']],'Won the nitrate provinces in the War of the Pacific and took the Mapuche lands by 1883. The coup of 11 September 1973 against Salvador Allende began seventeen years of rule by Augusto Pinochet.');
N('rio-de-la-plata','United Provinces of the Río de la Plata','La Plata','#55448C','Buenos Aires','May Revolution, 25 May 1810; independence declared at Tucumán on 9 July 1816','Argentine Confederation by the Federal Pact of 4 January 1831',0,'Successor of the viceroyalty. It lost Paraguay, Upper Peru and the Banda Oriental, had no national government after 1820, and sent San Martín\'s army over the Andes in 1817.');
N('federal-league','Federal League (Artigas)','Federal League','#C06C52','Purificación, on the Uruguay river','José Gervasio Artigas, 1815','Artigas beaten at Tacuarembó on 22 January 1820 and exiled to Paraguay',0,'Provinces on both sides of the Uruguay that wanted a federation without rule by Buenos Aires. Artigas gave land to the poor, blacks and natives; Uruguay honours him as its founder.');
N('argentine-confederation','Argentine Confederation','Argentina','#B2A346','None at first; Paraná from 1853','Federal Pact, 4 January 1831; Juan Manuel de Rosas','Dissolved in December 1861 after the battle of Pavón',0,'League of provinces led by the governor of Buenos Aires, Rosas, until he was beaten at Caseros in 1852. A constitution followed in 1853, without Buenos Aires.');
N('state-of-buenos-aires','State of Buenos Aires','Buenos Aires','#87615D','Buenos Aires','Rising of 11 September 1852','Rejoined after Pavón, 1861; Bartolomé Mitre became president of the whole country',0,'The richest province stayed out of the Confederation for nine years to keep the income of its customs house.');
N('argentine-republic','Argentina','Argentina','#6262AC','Buenos Aires','Bartolomé Mitre, December 1861; president from October 1862',NOW,[[1895,'3.95 million (census)'],[2022,'47.3 million']],'Took Patagonia and the Chaco from their native peoples by 1885, and by 1914 almost a third of its people were immigrants. A military junta from 1976 to 1983 killed thousands; it fought Britain over the Falklands (Malvinas) in 1982.');
N('paraguay','Paraguay','Paraguay','#227F4E','Asunción','Junta of 15 May 1811; José Gaspar Rodríguez de Francia ruled until 1840',NOW,[[1960,'1.9 million'],[2017,'6.8 million']],'Lost perhaps half of its people or more in the war of 1864 to 1870 against Brazil, Argentina and Uruguay. It won the Chaco War against Bolivia. Alfredo Stroessner ruled from 1954 to 1989.');
N('oriental-republic-of-uruguay','Uruguay','Uruguay','#5DA9E4','Montevideo','Treaty of 27 August 1828; constitution of 18 July 1830',NOW,[[1960,'2.5 million'],[2023,'3.4 million (census)']],'Set up as a buffer between Argentina and Brazil. Montevideo stood a siege from 1843 to 1851. The reforms of José Batlle y Ordóñez after 1903 made it an early welfare state.');
N('empire-of-brazil','Empire of Brazil','Brazil','#85371B','Rio de Janeiro','Pedro I, 7 September 1822','Pedro II deposed on 15 November 1889',[[1889,'14.3 million']],'The only lasting monarchy of independent Latin America. Coffee and slavery carried it; it was the last country of the Americas to end slavery, on 13 May 1888.');
N('equator-confederation','Confederation of the Equator','Equator','#D35470','Recife','Manuel de Carvalho, 2 July 1824','Put down by November 1824; Friar Caneca shot in January 1825',0,'Republican rising in the north-east of Brazil against the constitution imposed by Pedro I.',{tp:'s'});
N('riograndense-republic','Riograndense Republic','Rio Grande','#4C78A8','Piratini and other towns','Antônio de Sousa Neto, 11 September 1836; president Bento Gonçalves','Peace of Poncho Verde, 1 March 1845',0,'State of the ranchers of Rio Grande do Sul in the Ragamuffin War, which began in September 1835. Giuseppe Garibaldi fought for it. The ports stayed with the empire.',{tp:'s'});
N('republic-of-acre','Republic of Acre','Acre','#B5A642','Puerto Alonso (Porto Acre)','Luis Gálvez, 14 July 1899; Plácido de Castro from August 1902','Sold by Bolivia to Brazil on 17 November 1903',0,'Brazilian rubber tappers in Bolivian territory declared a state of their own twice. Shown only while it controlled land.',{tp:'s'});
N('brazilian-republic','Brazil','Brazil','#9BAB53','Rio de Janeiro; Brasília since 21 April 1960','Deodoro da Fonseca, 15 November 1889',NOW,[[1960,'72.8 million'],[2026,'214 million (estimate)']],'First a federation of coffee states, then under Getúlio Vargas from 1930 to 1945, under generals from 1964 to 1985, and a democracy with the constitution of 1988. It has almost half the area and people of South America.');
N('guyana','Guyana','Guyana','#A44F43','Georgetown','Forbes Burnham, 26 May 1966; republic since 23 February 1970',NOW,[[1960,'560,000'],[2022,'879,000']],'The former British Guiana. Oil found offshore in 2015 made it one of the fastest growing economies. Venezuela claims the land west of the Essequibo, about two thirds of the country; the case is before the International Court of Justice.');
N('republic-of-suriname','Suriname','Suriname','#007D90','Paramaribo','Independence from the Netherlands, 25 November 1975; president Johan Ferrier',NOW,[[1960,'290,000'],[2017,'563,000']],'People of Indian, Creole, Javanese, Maroon and native descent live here. Army rule from 1980 to 1987 and a civil war until 1992. It disputes its southern corners with Guyana and France.');
N('belize','Belize','Belize','#43B999','Belmopan (since 1970)','George Price, 21 September 1981',NOW,[[1960,'92,000'],[2023,'411,000']],'British Honduras until 1973. Guatemala claims the southern part of the country, about half of it; both sides agreed by referendum in 2018 and 2019 to let the International Court of Justice decide. Guatemala does not hold any of it.');

// ---- island states
frames['cuban-nationalists']=[[1868.7753,1878.1123],[1895.1507,1898.6137]].map(function(x){ return Object.assign({},frames['cuban-nationalists'][0],{f:x[0],t:x[1]}); });
N('cuban-nationalists','Cuban insurgents','Cuban rebels','#C06C52','None; assemblies at Guáimaro (1869) and Jimaguayú (1895)','Carlos Manuel de Céspedes, 10 October 1868; José Martí in 1895','Spain gave up the island after the American intervention of 1898',0,'Three wars against Spain: 1868 to 1878, 1879 to 1880 and 1895 to 1898. Spain moved the rural population into camps, where well over 100,000 died.',{tp:'s'});
N('republic-of-cuba','Cuba','Cuba','#63B680','Havana','Tomás Estrada Palma, 20 May 1902',NOW,[[1960,'7.1 million'],[2023,'11 million']],'Under American tutelage until 1934. Fidel Castro\'s revolution won on 1 January 1959; the American blockade, the Bay of Pigs (1961) and the missile crisis (1962) followed. The United States hold Guantánamo Bay under a lease of 1903.');
N('jamaica','Jamaica','Jamaica','#DF8291','Kingston','Alexander Bustamante, 6 August 1962',NOW,[[2019,'2.7 million']],'British from 1655 to 1962. Home of reggae, Marcus Garvey and the Rastafari movement. The Maroons, descendants of escaped slaves, have had their own lands by treaty since 1739.');
N('republic-of-trinidad-and-tobago','Trinidad and Tobago','Trinidad & T.','#C59A44','Port of Spain','Eric Williams, 31 August 1962; republic since 1976',NOW,[[1960,'848,000'],[2017,'1.4 million']],'Two islands joined in 1889, with people mostly of Indian and African descent. Oil and gas, carnival and the steel drum are what it is known for.');
N('barbados','Barbados','Barbados','#6F6E4C','Bridgetown','Errol Barrow, 30 November 1966; republic since 30 November 2021',NOW,[[1960,'231,000'],[2023,'303,000']],'English and British without a break from 1627. It was the first big sugar and slave island of the English and the richest colony of its day.');
N('commonwealth-of-the-bahamas','The Bahamas','Bahamas','#736583','Nassau','Lynden Pindling, 10 July 1973',NOW,[[1960,'110,000'],[2023,'399,000']],'About 700 islands and thousands of cays. Columbus made his first landfall on one of them on 12 October 1492; pirates ruled Nassau until 1718.');
N('grenada','Grenada','Grenada','#873335','Saint George\'s','Eric Gairy, 7 February 1974',NOW,[[1960,'90,000'],[2023,'114,000']],'Spice island. A revolution in 1979 under Maurice Bishop ended with his killing in October 1983 and an American invasion days later.');
N('commonwealth-of-dominica','Dominica','Dominica','#5289CA','Roseau','Patrick John, 3 November 1978',NOW,[[1960,'60,000'],[2023,'75,000']],'Mountainous island that the Kalinago held longest; about 3,000 still live in their own territory. Hurricane Maria damaged most buildings in 2017.');
N('saint-lucia','Saint Lucia','Saint Lucia','#7A7F2A','Castries','John Compton, 22 February 1979',NOW,[[1960,'90,000'],[2023,'168,000']],'Changed hands between France and Britain fourteen times by the usual count before 1814. Its people speak a French-based Creole beside English.');
N('saint-vincent','Saint Vincent and the Grenadines','St Vincent','#AA91E0','Kingstown','Milton Cato, 27 October 1979',NOW,[[1960,'81,000'],[2023,'109,000']],'The Black Caribs or Garifuna fought the British here until they were deported to Honduras in 1797. The volcano La Soufrière last erupted in 2021.');
N('antigua-and-barbuda','Antigua and Barbuda','Antigua & B.','#26B5C7','Saint John\'s','Vere Bird, 1 November 1981',NOW,[[1960,'55,000'],[2023,'101,000']],'Base of the British fleet in the 18th century, with Nelson\'s Dockyard. Barbuda was emptied for a time after Hurricane Irma in 2017.');
N('saint-kitts','Saint Kitts and Nevis','St Kitts','#C2703D','Basseterre','Kennedy Simmonds, 19 September 1983',NOW,[[2011,'47,000 (census); 35,000 on Saint Kitts']],'The smallest state of the Americas. English and French settlers shared Saint Kitts from the 1620s and killed or drove out the Kalinago in 1626.');
N('netherlands-antilles','Netherlands Antilles','Neth. Antilles','#00636D','Willemstad','Charter of the Kingdom, 15 December 1954','Dissolved on 10 October 2010',[[2009,'197,000']],'Self-governing group of six islands far apart: Curaçao, Bonaire and Aruba off Venezuela, Sint Maarten, Saba and Sint Eustatius in the north. Aruba left in 1986.');
N('aruba','Aruba','Aruba','#E3B23C','Oranjestad','Betico Croes; separate status since 1 January 1986',NOW,[[1960,'54,000'],[2022,'107,000']],'Country within the Kingdom of the Netherlands. A large oil refinery opened in 1924; today it lives from tourism.');
N('curacao','Curaçao','Curaçao','#DC8A62','Willemstad','Separate country since 10 October 2010',NOW,[[1950,'100,000'],[2023,'149,000']],'Country within the Kingdom of the Netherlands. Its port was a centre of the slave trade in the 17th century; its people speak Papiamentu.');
N('sint-maarten','Sint Maarten','Sint Maarten','#2E5A61','Philipsburg','Separate country since 10 October 2010',NOW,[[2020,'44,000']],'Southern half of an island shared with France since the treaty of 1648. Country within the Kingdom of the Netherlands.');
delete frames['?'];
if(Object.keys(frames).length) throw Error('no text for '+Object.keys(frames));

// everything else in the generated data that would show here is replaced by the above: umbrella names, successive names of one
// state, European governments whose colonies are in the list, and shapes outside the map (New Netherland is New York)
var mine={}; STATES.forEach(function(s){ mine[s.id]=1; });
WORLD_INDEX.states.forEach(function(b){
  if(!mine[b.id]&&b.b[0]<-34&&b.b[2]>-118&&b.b[1]<33&&b.b[3]>-56) A({id:b.id,drop:1});
});
// Grades. Outlines drawn by hand (ps) rest on towns, rivers and texts, not on a source that shows the line. So they count as D, except where
// Cliopatria's shape of the same state agrees by 65% or more (area in common by area of both; measured in December 2026): these are C,
// with Cliopatria as the source. Listed: the years in which such frames begin.
var AGREE={'chimu-empire':[1375]};
STATES.slice(FIRST).forEach(function(s){ (s.frames||[]).forEach(function(f){
  if(f.g!=='C'||!(f.ps||[]).length||(f.u||[]).length||f.srcs.indexOf(25)>=0) return;
  if((AGREE[s.id]||[]).indexOf(f.f)>=0) f.srcs=[25].concat(f.srcs);
  else { f.g='D'; f.note=f.note||'Drawn by hand from towns, rivers and ranges. Compared with Cliopatria; no source at hand shows this line'; }
}); });
})();
