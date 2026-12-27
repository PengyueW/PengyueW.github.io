// Islands of the europe map, same format as data/islands.js. add(id, name, box, source, records); a record is
// [from, to, state, what happened, 1 if contested]; 0 as end: until the next record that is not contested, or today.
// Where the state that held an island is not in the data yet (Russian Empire, Knights Hospitaller, Soviet Union), the time is left blank.
// Written for the time before 600; the later records are first versions for parts 2 (600-1200) and 3 (from 1200).
(function(){
if(!/^(europe|mideast|africa)$/.test(REGION.id)) return;
var RR='roman-republic', RE='roman-empire', WR='western-roman-empire', BY='byzantine-empire', GC='greek-city-states', MA='macedonian-empire', AN='antigonid-macedonia', PT='ptolemaic-kingdom',
    VE='republic-of-venice', GE='republic-of-genoa', OT='ottoman-empire', KG='kingdom-of-greece', G3='third-hellenic-republic', NZ='nazi-germany', LA='latin-empire', NI='nicaean-empire',
    NO='old-kingdom-of-norway', KA='kalmar-union', DN='denmark-norway', DE='denmark', SW='kingdom-of-sweden', SC='kingdom-of-scotland', EN='kingdom-of-england', GB='kingdom-of-great-britain', UK='united-kingdom',
    HO='hospitaller-rhodes', GA='house-of-gattilusio',
    AR='crown-of-aragon', MJ='kingdom-of-majorca', SP='kingdom-of-spain', G1='first-hellenic-republic', IT='kingdom-of-italy', BE='british-empire';
function add(id,n,box,src,recs){
  var main=recs.filter(function(r){ return !r[4]; }), also=recs.filter(function(r){ return r[4]; }), held=[];
  function rec(f,t,r,ov){ held.push(Object.assign({y:r[2],f:f,t:t,g:'C',srcs:[].concat(src,f>=1870&&src!==779&&id!=='iceland'?779:[]),note:r[3]||''},ov?{ov:1}:{})); }
  main.forEach(function(r,i){   // a holder is cut where a rival comes or goes: both are marked contested as long as they overlap
    var f=r[0], t=r[1]||(main[i+1]?main[i+1][0]:2026.5), cuts=[f,t];
    also.forEach(function(o){ [o[0],o[1]].forEach(function(x){ if(x>f&&x<t) cuts.push(x); }); });
    cuts.sort(function(x,y){ return x-y; }).slice(1).forEach(function(x,k){ if(x>cuts[k]) rec(cuts[k],x,r,also.some(function(o){ return o[0]<x&&o[1]>cuts[k]; })); });
  });
  also.forEach(function(r){ rec(r[0],r[1],r,1); });
  ISLANDS[id]={n:n,box:box,held:held.sort(function(a,b){ return a.f-b.f; })};
}
// Greece since 1912 or 1948: the changes of government, from a given date
var greece=function(from,note){
  return [[1912.8,KG,''],[1924.23,'second-hellenic-republic','Republic from 1924 to 1935'],[1935.78,KG,'Monarchy restored'],[1967.3,'greek-junta','Military rule, 1967 to 1974'],[1974.56,G3,'']]
    .filter(function(x,i,l){ return !l[i+1]||l[i+1][0]>from; }).map(function(x,i){ return [Math.max(x[0],from),0,x[1],i?x[2]:note]; });
};
// the occupation of 1941-1944, striped like the mainland: [from, to, occupier, note]
var war=function(l){ return l.map(function(r){ return r.concat(1); }); };
// Spain since 1873; the civil war differs from island to island
var spain=function(civil){
  return [[1873.12,0,'first-spanish-republic',''],[1874.99,0,SP,''],[1931.28,0,'second-spanish-republic','']].concat(civil,[[1939.25,0,'francoist-spain',''],[1976,0,SP,'']]);
};
var UNION=1707.33, KIEL=1814.04;

// ---- Mediterranean
add('crete','Crete',[23.4,34.75,26.4,35.75],[259,350],[
  [-3100,0,'minoan-civilization','Palaces of Knossos, Phaistos and Malia from about 1900 BCE'],[-1450,0,'mycenaean-greece','Greek rulers at Knossos; tablets in Linear B'],
  [-1100,0,'greek-dark-ages',''],[-800,0,GC,'Dozens of small cities at war with one another'],[-66.5,0,RR,'Conquered by Metellus in three years of war, 69-67 BCE'],[-26.96,0,RE,''],[395.05,0,BY,''],
  [824,828,'emirate-of-crete','Muslims from Andalusia under Abu Hafs land in the 820s; the exact year is not known',1],[828,0,'emirate-of-crete','Base of a feared fleet'],
  [961.2,0,BY,'Nikephoros Phokas takes Chandax in 961'],[1205,0,VE,'Given to Venice after the Fourth Crusade'],[1207,1212,GE,'The Genoese corsair Enrico Pescatore holds most of the island and is driven out by 1212',1],[1645.5,1669.74,OT,'War for Candia, 1645-1669',1],[1669.74,0,OT,'Candia surrenders in September 1669'],
  [1898.94,0,'cretan-state','Self-government under a high commissioner, the Sultan still sovereign in name'],[1908.76,0,KG,'Union declared in 1908, recognised in 1913'],[1941.42,1945.35,NZ,'German occupation after the landing by parachute in May 1941',1]].concat(greece(1924.23,'Republic from 1924 to 1935')));
add('malta','Malta',[14.1,35.75,14.65,36.15],260,[
  [-800,0,'phoenician-colonies','Phoenician settlers'],[-540,0,'carthage','Under Carthage; the date is approximate'],[-217.5,0,RR,'Taken in 218 BCE'],[-26.96,0,RE,''],[395.05,0,WR,''],[455.5,0,'vandal-kingdom','Probably under the Vandals'],
  [534.3,0,BY,''],[870.65,0,'aghlabid-dynasty','Taken after a siege in 870'],[909.2,0,'fatimid-caliphate',''],[950,0,'emirate-of-sicily',''],[1091.1,0,'norman-italy','Roger I makes its rulers his vassals'],[1130.98,0,'kingdom-of-sicily',''],[1282.8,0,AR,'After the Sicilian Vespers'],[1516,0,SP,'With Sicily under the Spanish crown'],
  [1530.2,0,'hospitaller-malta','Given to the Knights of Saint John by Charles V in 1530 (month not confirmed)'],[1798.45,1800.68,'french-first-republic','Taken by Bonaparte in June 1798; the Maltese rose in September'],[1800.68,0,GB,'British protection'],[1801,0,UK,'British protection from 1800, colony from 1813'],[1964.72,0,'malta','Independent on 21 September 1964; republic in 1974']]);
add('mallorca','Mallorca',[2.3,39.2,3.55,40.0],260,[
  [-1000,0,'talaiotic','Stone towers and feared slingers'],[-123,0,RR,'Conquered by Metellus Balearicus in 123 BCE'],[-26.96,0,RE,''],[395.05,0,WR,''],[467,0,'vandal-kingdom','Conquered between 461 and 468'],[534.3,0,BY,''],
  [903,0,'emirate-of-cordoba','Taken by Issam al-Khawlani in 902-903'],[929,0,'caliphate-of-cordoba',''],[1015,0,'taifa-of-denia','Ruled from Dénia'],[1076,0,'taifa-of-majorca','Independent when Dénia fell to Zaragoza'],[1116,0,'almoravid-dynasty','Taken after a Pisan and Catalan fleet had sacked Palma'],[1147.25,0,'banu-ghaniya','Governors of the Almoravids, who outlived the dynasty here'],[1203,0,'almohad-caliphate',''],
  [1229.998,0,AR,'James I takes Palma on the last day of 1229'],[1276.6,0,MJ,'Kingdom of its own for a younger line'],[1344,0,AR,''],[1516,0,SP,'']].concat(spain([[1936.55,0,'spanish-nationalists','A Republican landing of August and September 1936 failed']])));
add('menorca','Menorca',[3.75,39.75,4.35,40.12],260,[
  [-1000,0,'talaiotic','Stone towers and T-shaped monuments'],[-123,0,RR,'Conquered in 123 BCE'],[-26.96,0,RE,''],[395.05,0,WR,''],[467,0,'vandal-kingdom',''],[534.3,0,BY,''],[903,0,'emirate-of-cordoba',''],[929,0,'caliphate-of-cordoba',''],[1015,0,'taifa-of-denia',''],[1076,0,'taifa-of-majorca',''],
  [1116,0,'almoravid-dynasty',''],[1147.25,0,'banu-ghaniya',''],[1203,1231.5,'almohad-caliphate',''],[1287.05,0,AR,'Conquered by Alfonso III in January 1287; until then under Muslim rulers who paid tribute'],[1516,0,SP,''],[1708.7,0,GB,'Taken in 1708, ceded in 1713'],[1756.5,1763.4,'kingdom-of-france','French in the Seven Years\' War'],
  [1763.4,0,GB,''],[1782.1,0,SP,''],[1798.86,0,GB,'Last British occupation'],[1801,1802.4,UK,'Last British occupation'],[1802.4,0,SP,'Returned by the peace of Amiens']].concat(spain([[1939.11,0,'spanish-nationalists','Taken from the Republic in February 1939']])));
add('ibiza','Ibiza and Formentera',[1.1,38.6,1.7,39.15],260,[
  [-654,0,'carthage','By tradition a colony of Carthage, founded in 654 BCE'],[-146,0,RR,'An ally of Rome after the fall of Carthage'],[-26.96,0,RE,''],[395.05,0,WR,''],[467,0,'vandal-kingdom',''],[534.3,0,BY,''],[903,0,'emirate-of-cordoba',''],[929,0,'caliphate-of-cordoba',''],[1015,0,'taifa-of-denia',''],[1076,0,'taifa-of-majorca',''],
  [1116,0,'almoravid-dynasty',''],[1147.25,0,'banu-ghaniya',''],[1203,0,'almohad-caliphate',''],[1235.6,0,AR,'Conquered in 1235'],[1276.6,0,MJ,''],[1344,0,AR,''],[1516,0,SP,'']].concat(spain([[1936.72,0,'spanish-nationalists','Taken by the garrison of Mallorca on 19 September 1936']])));

// ---- Aegean. Antiquity up to 146 BCE stays with the mainland districts (coast:1), because leagues and kings changed often
var aegean=function(id,n,box,recs,src){ add(id,n,box,src||261,recs); ISLANDS[id].coast=1; };
aegean('lesbos','Lesbos',[25.8,38.9,26.65,39.45],[[395.05,0,BY,''],[1204.3,0,LA,'After the Fourth Crusade'],[1225,0,NI,''],[1261.6,0,BY,''],[1355.5,0,GA,'Given to the Genoese Francesco Gattilusio, who had married the emperor\'s sister'],[1462.7,0,OT,''],[1912.9,0,KG,'Taken in the First Balkan War']].concat(war([[1941.42,1944.79,NZ,'German occupation']]),greece(1924.23,'')),[261,350]);
aegean('chios','Chios',[25.8,38.1,26.3,38.65],[[395.05,0,BY,''],[1204.3,0,LA,''],[1225,0,NI,''],[1261.6,0,BY,''],[1304.5,0,'lordship-of-chios','The Genoese Zaccaria family, vassals of Byzantium in name'],[1329.5,0,BY,'Taken back with the help of the islanders'],[1346.7,0,GE,'A company of Genoese merchants, the Maona'],[1566.3,0,OT,'The massacre of 1822 followed a rising'],[1912.88,0,KG,'']].concat(war([[1941.42,1944.79,NZ,'German occupation']]),greece(1924.23,'')),[261,350]);
aegean('samos','Samos',[26.45,37.6,27.12,37.85],[[1346.7,0,GE,'Property of the Genoese family Giustiniani, like Chios'],[1479.5,0,OT,'Ottoman from 1475 or about 1479; from 1834 the Principality of Samos, which paid tribute to the Sultan'],[1913.2,0,KG,'United with Greece in March 1913']].concat(war([[1941.36,1943.7,IT,'Italian occupation from May 1941'],[1943.9,1944.79,NZ,'Taken by the Germans after the Battle of Leros']]),greece(1924.23,'')),[779]);
aegean('rhodes','Rhodes',[27.65,35.85,28.27,36.5],[[395.05,1204.3,BY,''],[1205,0,NI,'In practice a domain of its own under Leo Gabalas and his brother John; Genoese from 1248 to 1250'],[1261.6,1310.62,BY,''],[1306.5,1310.62,HO,'The Knights of Saint John fight for the island for four years',1],[1310.62,0,HO,'The city surrenders to the Knights of Saint John on 15 August 1310'],[1522.98,0,OT,'The knights leave after a siege of six months'],[1912.35,1943.7,'kingdom-of-italy','Seized by Italy in the war with the Ottomans, formally annexed in 1923'],[1943.7,1945.35,NZ,'German occupation'],[1945.35,0,BE,'Surrendered to the British on 8 May 1945'],[1947.71,0,KG,'Ceded to Greece by the peace treaty with Italy of 1947']].concat(greece(1967.3,'Military rule, 1967 to 1974')),[261,350]);
aegean('naxos','Naxos',[25.3,36.9,25.65,37.25],[[395.05,0,BY,''],[1207.5,0,'duchy-of-the-archipelago','Conquered by the Venetian Marco Sanudo'],[1566.5,0,OT,''],[1830.1,0,G1,'In the first Greek state'],[1832.6,0,KG,'']].concat(greece(1924.23,'')));
aegean('lemnos','Lemnos',[25.0,39.75,25.5,40.05],[[395.05,1204.3,BY,''],[1204.3,1261.56,LA,'Fief of the Navigajoso family, who held out until 1278'],[1278.5,0,BY,'Surrendered by the Navigajoso family in 1278'],[1453.3,0,GA,'Fief of Dorino Gattilusio, lord of Lesbos'],[1456.5,0,OT,'The islanders rise against Niccolò Gattilusio and submit to the Sultan'],[1464.5,0,VE,'Taken in the war between Venice and the Ottomans'],[1479.1,0,OT,'By the treaty of Constantinople'],[1912.8,0,KG,'']].concat(war([[1941.32,1944.79,NZ,'German occupation from 25 April 1941']]),greece(1924.23,'')),[261,350]);
aegean('thasos','Thasos',[24.45,40.55,24.85,40.83],[[395.05,1204.3,BY,''],[1261.6,0,BY,'Under the Genoese Tedisio Zaccaria from 1307 to 1313'],[1434.5,0,GA,'Taken about 1434'],[1455.5,0,OT,'Surrendered by the Gattilusi'],[1912.8,0,KG,'Taken by the Greek navy on 20 October 1912']].concat(war([[1941.32,1944.79,'kingdom-of-bulgaria','In the Bulgarian zone from April 1941 to October 1944']]),greece(1924.23,'')),[261,350]);
// Euboea and Corfu before 1204, Saaremaa before 1227: with the coast opposite
aegean('euboea','Euboea',[22.8,37.9,24.65,39.1],[[1205.5,0,'negroponte','Three barons from Verona; under the overlordship of Venice from 1209'],[1390,0,VE,'Left to Venice by the last triarchs'],[1470.53,0,OT,'The city of Negroponte falls on 12 July 1470'],[1830.1,0,G1,'In the first Greek state'],[1832.6,0,KG,'']].concat(war([[1941.42,1941.79,NZ,'German occupation'],[1941.79,1943.7,IT,'Handed over to the Italian zone in October 1941'],[1943.7,1944.79,NZ,'German after the Italian armistice']]),greece(1924.23,'')),350);
aegean('corfu','Corfu',[19.6,39.33,20.15,39.85],[[1207,0,VE,'Genoese corsairs driven out'],[1214,0,'despotate-of-epirus',''],[1259,0,'kingdom-of-sicily','Dowry of the bride of Manfred of Sicily; to the house of Anjou in 1267'],[1282.3,0,'kingdom-of-naples','Under the house of Anjou'],[1386.5,0,VE,'Formal sovereignty from 1401'],
  [1797,1799,'french-first-republic','French for two years'],[1800.25,1807.64,'septinsular-republic','Republic of the Seven Islands under Ottoman suzerainty'],[1807.64,1814.5,'first-french-empire','French again after the peace of Tilsit'],[1814.5,0,UK,'British from 1814, a protectorate by the treaty of Paris of 5 November 1815'],[1864.24,0,KG,'Ceded by the treaty of London of 29 March 1864. Italian forces bombarded and occupied the island in 1923']].concat(war([[1941.32,1943.7,IT,'Italian occupation, with the other Ionian Islands'],[1943.7,1944.79,NZ,'German after the Italian armistice']]),greece(1924.23,'')),350);

// ---- Atlantic. Kiel: the treaty of January 1814 that divided Denmark and Norway
add('iceland','Iceland',[-25,63.2,-13.3,66.7],262,[
  [930,0,'icelandic-commonwealth','Settled from 874 by tradition; the Althing met from 930'],[1262.5,0,NO,'The chiefs swear loyalty to the king of Norway, 1262-1264'],[1397.45,0,KA,''],[1523.5,0,DN,''],[KIEL,0,DE,'Kept by Denmark when it lost Norway'],[1918.92,0,'kingdom-of-iceland','Sovereign state, same king as Denmark'],
  [1944.46,0,'republic-of-iceland','Republic on 17 June 1944']]);
add('faroes','Faroe Islands',[-7.75,61.35,-6.2,62.45],262,[[1035,0,NO,'Norse settlers since the 9th century; under the Norwegian crown from 1035'],[1397.45,0,KA,''],[1523.5,0,DN,''],[KIEL,0,DE,'Home rule since 1948'],[1940.28,1945.37,BE,'British occupation from 13 April 1940 to May 1945, after Germany had invaded Denmark',1]]);
var north=function(first,pawn){ return [[80,843,'picts',''],[875,0,NO,first],[1397.45,0,KA,'Norse earldom under the crown of Norway, in the Kalmar Union'],[pawn,0,SC,'Pledged for the dowry of Margaret of Denmark and annexed by Scotland on 20 February 1472'],[1652.1,0,'commonwealth-of-england','With Scotland under the English republic, 1652 to 1660'],[1660.4,0,SC,''],[UNION,0,GB,'Great Britain after the union of 1707'],[1801,0,UK,'']]; };
add('orkney','Orkney',[-3.45,58.7,-2.35,59.42],[262,25,700],north('Norse earldom of Orkney; the founding date is approximate',1468.7));
add('shetland','Shetland',[-2.2,59.8,-0.7,60.9],[262,25,700],north('Norse settlement; the date is approximate',1469.4));
add('man','Isle of Man',[-4.85,54.03,-4.3,54.43],[263,25,700],[[410.5,0,'brythons','Britons, then Gaels; dates unknown'],[850,0,'kingdom-of-the-isles','Norse rulers; who held the island before 1079 is uncertain'],[1079,0,'kingdom-of-the-isles','Godred Crovan takes the island'],[1266.5,0,'kingdom-of-alba','Sold by Norway in the treaty of Perth'],[1294,0,SC,''],[1333.5,0,EN,'Lords under the English crown; not part of the kingdom itself'],
  [1649.08,0,'commonwealth-of-england','As in Cliopatria; the Earl of Derby, lord of the island, fought for the king until 1651'],[1660.4,0,EN,''],
  [UNION,0,GB,'The lordship went back to the Crown in 1765'],[1801,0,UK,'Crown dependency, not part of the United Kingdom']]);
ISLANDS.man.held[0].t=700;
add('channel-islands','Channel Islands',[-2.75,49.1,-1.96,49.78],779,[[1214.5,0,EN,'Kept by King John when he lost mainland Normandy, 1204 to 1214'],[1649.08,0,'commonwealth-of-england',''],[1660.4,0,EN,''],[UNION,0,GB,''],
  [1801,0,UK,'Jersey and Guernsey, two Crown dependencies, not part of the United Kingdom'],[1940.5,1945.35,NZ,'German occupation from 30 June 1940; Jersey and Guernsey were freed on 9 May 1945',1]]);
ISLANDS['channel-islands'].coast=1;
add('outer-hebrides','Outer Hebrides',[-7.75,56.75,-6.1,58.55],[263,25,700],[[80,0,'picts',''],[850,0,'kingdom-of-the-isles','Norse rulers; the dates before 1079 are uncertain'],[1266.5,0,'kingdom-of-alba','By the treaty of Perth'],[1294,0,SC,'Under the Lords of the Isles until 1493'],[1652.1,0,'commonwealth-of-england','With Scotland under the English republic, 1652 to 1660'],[1660.4,0,SC,''],[UNION,0,GB,''],[1801,0,UK,'']]);
ISLANDS['outer-hebrides'].held[0].t=800;

// ---- Baltic
add('gotland','Gotland',[18.0,56.85,19.4,58.02],263,[[-1750,0,'nordic-bronze-age','Stone ships and cairns'],[-500,0,'nordic-iron-age',''],[50,0,'svear','Its people kept their own law; the bond with the Swedes was loose'],[600,0,'scandinavian-minor-kingdoms',''],[995.5,0,SW,'Under the Swedish king, with its own law'],[1361.57,0,'kingdom-of-denmark','Valdemar Atterdag takes Visby'],
  [1397.45,0,KA,'Pirates and the Teutonic Order held it for some years, 1394-1408'],[1523.5,0,DN,''],[1645.6,0,SW,'Peace of Brömsebro']]);
add('oland','Öland',[16.3,56.18,17.2,57.4],263,[[-1750,0,'nordic-bronze-age',''],[-500,0,'nordic-iron-age',''],[50,0,'gotar',''],[600,0,'scandinavian-minor-kingdoms',''],[995.5,0,SW,''],[1397.45,0,KA,''],[1523.45,0,SW,'']]);
add('bornholm','Bornholm',[14.65,54.97,15.2,55.32],263,[[-1750,0,'nordic-bronze-age',''],[-500,0,'nordic-iron-age',''],[50,0,'danes',''],[600,0,'scandinavian-minor-kingdoms',''],[958,0,'kingdom-of-denmark',''],[1397.45,0,KA,''],[1523.5,0,DN,'Pawned to Lübeck for fifty years from 1525'],[1658.2,1660.4,SW,'Ceded to Sweden; the islanders rose and gave themselves back to Denmark'],[1660.4,0,DN,''],[KIEL,0,DE,'Soviet troops stayed from May 1945 to April 1946'],[1940.27,1945.35,NZ,'German occupation from 9 April 1940',1]]);
add('aland','Åland',[19.3,59.85,21.1,60.5],263,[[-1750,0,'nordic-bronze-age',''],[-500,0,'nordic-iron-age',''],[50,0,'svear',''],[600,0,'scandinavian-minor-kingdoms',''],[995.5,0,SW,''],[1397.45,0,KA,''],[1523.45,1809.71,SW,'Ceded to Russia with Finland in 1809'],[1809.71,0,'grand-duchy-of-finland','Demilitarised by the treaty of Paris of 1856'],[1917.93,0,'republic-of-finland','Self-government confirmed by the League of Nations in 1921']]);
add('heligoland','Heligoland',[7.82,54.14,7.95,54.21],371,[[1714.6,0,DN,'Conquered by Denmark-Norway in August 1714'],[1807.69,0,UK,'Taken by the British in September 1807, ceded in 1814'],[1890.5,1918.86,'german-empire','Exchanged by the Anglo-German agreement of 1 July 1890'],
  [1918.86,0,'weimar-republic',''],[1933.08,0,NZ,''],[1945.35,0,UK,'Under British control after the war; the Royal Navy set off large explosions there in 1947'],[1952.17,0,'federal-republic-of-germany','Placed under West German control on 1 March 1952'],[1990.76,0,'federated-republic-of-germany','']]);
add('saaremaa','Saaremaa',[21.75,57.85,23.45,58.72],350,[[1227,0,'livonian-brothers-of-the-sword','Conquered by the Brothers of the Sword'],[1237.4,0,'livonian-conference','Shared by the bishop and the Order'],[1559.5,0,DN,'Sold with the bishopric; the whole island Danish from 1570'],[1645.6,0,SW,'Peace of Brömsebro'],[1721.84,0,'eguo','Ceded by the peace of Nystad'],
  [1917.2,0,'russian-republic',''],[1917.8,0,'german-occupied-lands-1914','Occupied from October 1917 to November 1918'],[1918.86,0,'estonia',''],[1940.6,0,'sulian','Occupied in June, annexed in August 1940'],[1941.76,1944.85,NZ,'German occupation; the fighting ended in November 1944',1],[1991.64,0,'republic-of-estonia','Independent again in August 1991']]);
ISLANDS.saaremaa.coast=1;
})();
