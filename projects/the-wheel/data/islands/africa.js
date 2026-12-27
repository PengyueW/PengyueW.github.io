// Islands of the africa map, same format as data/islands.js. add(id, name, place, records); a record is
// [from, to, state, what happened, 1 if disputed, 2 if disputed today]; 0 as end: until the next undisputed record, or today.
// Rodrigues and Chagos lie east of the map's edge (60°E). Madagascar had several states at once and stays with the mainland shapes; so do Socotra (Mahra Sultanate, then Yemen) and islets close to a coast.
(function(){
var PT='portuguese-africa', ES='spanish-africa', BR='british-africa', FR='french-africa', KF='kingdom-of-france', F5='french-fifth-republic', DE='german-africa',
    ZZ='sultanate-of-zanzibar', TZ='tanzania', CO='comoros', COS='comoros-sultanates', EG='equatorial-guinea', MG='madagascar', MU='mauritius', SH='saint-helena', SP='kingdom-of-spain',
    REV=1792.7, V=1958.76, NOW=2026.5;
function add(id,n,place,recs){
  var main=recs.filter(function(r){ return !r[4]; }), also=recs.filter(function(r){ return r[4]; }), held=[];
  function rec(f,t,r,ov,dis){ held.push(Object.assign({y:r[2],f:f,t:t,g:r[2]===COS?'C':'B',srcs:[565],note:r[3]},ov?{ov:1}:{},dis?{dis:1}:{})); }
  main.forEach(function(r,i){
    // a holder is cut where a rival comes or goes: both are marked contested as long as they overlap
    var f=r[0], t=r[1]||(main[i+1]?main[i+1][0]:NOW), cuts=[f,t];
    also.forEach(function(o){ [o[0],o[1]].forEach(function(x){ if(x>f&&x<t&&cuts.indexOf(x)<0) cuts.push(x); }); });
    cuts.sort(function(x,y){ return x-y; }).slice(1).forEach(function(x,k){
      var o=also.filter(function(o){ return o[0]<x&&o[1]>cuts[k]; });
      rec(cuts[k],x,r,o.length,o.some(function(o){ return o[4]===2; }));
    });
  });
  also.forEach(function(r){ rec(r[0],r[1],r,1,r[4]===2); });
  ISLANDS[id]=Object.assign({n:n,held:held},place);
}
// ---- Atlantic
add('cape-verde','Cape Verde',{box:[-25.5,14.7,-22.6,17.3]},[[1462,0,PT,'Settled at Ribeira Grande on Santiago in 1462; the islands were empty before. A hub of the slave trade'],[1975.51,0,'republic-of-cabo-verde','Independent on 5 July 1975']]);
add('madeira','Madeira',{box:[-17.4,32.3,-16.2,33.2]},[[1420,0,PT,'Settled from about 1420 to 1425; no people lived there before'],[1975.86,0,'portugal','Autonomous region of Portugal since 1976']]);
add('lanzarote','Lanzarote and Fuerteventura',{box:[-14.6,28,-13.3,29.5]},[[1402.5,0,'crown-of-castile','Taken by Jean de Béthencourt for Castile, 1402 to 1405'],[1497.72,0,ES,'Spanish'],[1976.16,0,SP,'Part of Spain, an autonomous community since 1982']]);
add('grancanaria','Gran Canaria',{box:[-15.9,27.7,-15.3,28.2]},[[1483.3,0,'crown-of-castile','Conquered between 1478 and 1483 against the native Guanche kings'],[1497.72,0,ES,'Spanish'],[1976.16,0,SP,'Part of Spain']]);
add('tenerife','Tenerife',{box:[-17,27.95,-16.05,28.65]},[[1496.7,0,'crown-of-castile','Last of the islands to be conquered, in 1496'],[1497.72,0,ES,'Spanish'],[1976.16,0,SP,'Part of Spain']]);
add('lapalma','La Palma',{box:[-18.05,28.4,-17.7,28.9]},[[1493.35,0,'crown-of-castile','Conquered in 1492 and 1493'],[1497.72,0,ES,'Spanish'],[1976.16,0,SP,'Part of Spain']]);
add('hierro','La Gomera and El Hierro',{box:[-18.2,27.6,-17.05,28.25]},[[1405,0,'crown-of-castile','El Hierro was taken in 1405, La Gomera in the middle of the 15th century'],[1497.72,0,ES,'Spanish'],[1976.16,0,SP,'Part of Spain']]);
add('ascension','Ascension',{box:[-14.5,-8.1,-14.2,-7.8]},[[1815.8,0,SH,'British garrison since October 1815, to guard Napoleon on Saint Helena']]);
add('sthelena','Saint Helena',{box:[-5.9,-16.2,-5.5,-15.8]},[[1659.35,0,SH,'East India Company since 1659, taken by the Dutch for some months in 1673; crown colony since 1834. Napoleon died here in 1821']]);
// ---- Gulf of Guinea
add('sao-tome','São Tomé',{box:[6.35,-.1,6.85,.5]},[[1486,0,PT,'Settled from 1486; empty before. Dutch between 1641 and 1648'],[1975.53,0,'sao-tome-and-principe','Independent on 12 July 1975']]);
add('principe','Príncipe',{box:[7.3,1.5,7.5,1.75]},[[1500,0,PT,'Settled about 1500'],[1975.53,0,'sao-tome-and-principe','Independent on 12 July 1975']]);
add('bioko','Bioko (Fernando Pó)',{box:[8.3,3.1,9.1,3.9]},[[1472,0,PT,'Seen by Fernão do Pó in 1472 and claimed by Portugal; the native Bubi kept Europeans out'],[1778.8,0,ES,'Given to Spain by the treaty of El Pardo, 1778; Britain had a naval base there from 1827, lasting Spanish rule only since 1858'],[1968.78,0,EG,'Independent on 12 October 1968']]);
add('annobon','Annobón',{pt:[[5.63,-1.43]]},[[1473,0,PT,'Seen on New Year\'s Day 1473, hence the name'],[1778.8,0,ES,'Given to Spain in 1778'],[1968.78,0,EG,'Independent on 12 October 1968']]);
// ---- Mediterranean
add('djerba','Djerba',{box:[10.7,33.6,11.1,33.95],coast:1},[[1146.5,1158.8,'kingdom-of-africa','Norman since 1135, with a revolt in 1153'],[1284.7,1335,'kingdom-of-sicily','Taken by Roger of Lauria in 1284, held by him and by the kings of Sicily'],[1560.2,1560.6,ES,'Taken by a Spanish fleet, lost again after the Ottoman victory at sea in May 1560']]);
// ---- East African coast
var omani=function(){ return [[1503,0,PT,'Paid tribute to Portugal since 1503'],[1698.95,0,'yarubid-dynasty','Omani since the fall of Fort Jesus in December 1698'],[1744,0,'sultanate-of-oman','Under the Al Said rulers of Oman'],[1814,0,'omani-slave-coast','Under Said ibn Sultan, who made Zanzibar his main residence about 1840'],[1856.8,0,ZZ,'Sultanate of its own; British protectorate since November 1890']]; };
var union=[[1964.03,0,'people-s-republic-of-zanzibar','Revolution of 12 January 1964'],[1964.32,0,TZ,'Union with Tanganyika on 26 April 1964']];
add('zanzibar','Zanzibar (Unguja)',{box:[39.1,-6.55,39.65,-5.65]},omani().concat(union));
add('pemba','Pemba',{box:[39.55,-5.5,39.95,-4.8]},omani().concat(union));
add('mafia','Mafia',{box:[39.55,-8.1,39.95,-7.6]},omani().concat([[1890.99,0,DE,'Bought by Germany with the coast in 1890'],[1915.03,0,BR,'Taken by British troops on 12 January 1915'],[1961.93,0,TZ,'Part of Tanganyika, now Tanzania']]));
// ---- Comoros
add('grandecomore','Grande Comore (Ngazidja)',{box:[43.1,-12,43.6,-11.3]},[[1500,0,COS,'Several sultans at once'],[1886.03,0,FR,'French protectorate since January 1886'],[1975.51,0,CO,'Independent on 6 July 1975']]);
add('anjouan','Anjouan (Nzwani)',{box:[44.15,-12.45,44.6,-12]},[[1500,0,COS,'Sultanate of Anjouan'],[1886.3,0,FR,'French protectorate since 1886'],[1975.51,0,CO,'Broke away between 1997 and 2001; African Union troops ended a second secession in March 2008']]);
add('moheli','Mohéli (Mwali)',{box:[43.55,-12.5,43.95,-12.15]},[[1500,0,COS,'Under Anjouan until 1830, then a sultanate of its own'],[1886.3,0,FR,'French protectorate since 1886'],[1975.51,0,CO,'Independent on 6 July 1975']]);
add('mayotte','Mayotte',{box:[44.95,-13.1,45.35,-12.55]},[[1500,0,COS,'Sultanate of Mayotte'],[1841.31,0,FR,'Sold to France by Andriantsoly in April 1841'],[V,0,F5,'Voted in 1974 and 1976 to stay French; a department of France since 31 March 2011'],[1975.51,NOW,CO,'Claimed by the Comoros. The UN General Assembly has backed the claim in several resolutions since 1976',2]]);
// ---- Mascarenes, Seychelles
add('mauritius','Mauritius',{box:[57.2,-20.6,57.9,-19.9]},[[1638.35,1658.5,'dutch-republic','First Dutch settlement; the dodo died out in these years'],[1664.5,1710.1,'dutch-republic','Second Dutch settlement, given up in 1710'],[1715.72,0,KF,'Isle de France, taken in September 1715'],[REV,0,FR,'French until the British conquest'],[1810.92,0,BR,'Taken by Britain in December 1810'],[1968.19,0,MU,'Independent on 12 March 1968']]);
add('reunion','Réunion',{box:[55.1,-21.5,55.95,-20.8]},[[1642,0,KF,'Claimed in 1642, settled since 1665 as Île Bourbon'],[REV,0,FR,'British from July 1810 to April 1815; a department of France since 1946'],[V,0,F5,'Overseas department and region of France']]);
add('seychelles','Seychelles',{box:[55.3,-4.9,55.9,-4.2]},[[1756.85,0,KF,'Claimed in 1756, settled in 1770'],[REV,0,FR,'French; surrendered to British ships several times without a garrison'],[1811.3,0,BR,'British since 1811, a colony of its own since 1903'],[1976.49,0,'seychelles','Independent on 29 June 1976']]);
add('aldabra','Aldabra',{box:[46.1,-9.55,46.6,-9.25]},[[1811.3,0,BR,'With the Seychelles; part of the British Indian Ocean Territory from 1965 to 1976'],[1976.49,0,'seychelles','Nature reserve with some 100,000 giant tortoises']]);
// ---- around Madagascar
add('nosybe','Nosy Be',{box:[48.1,-13.5,48.45,-13.1]},[[1841,0,FR,'French colony since 1840 or 1841'],[1960.48,0,MG,'Part of Madagascar']]);
add('stemarie','Île Sainte-Marie (Nosy Boraha)',{box:[49.75,-17.2,50.1,-16.6]},[[1750.6,1752.5,KF,'Given to France in 1750; the settlers were killed in 1752'],[1818.8,0,FR,'French again since 1818'],[1960.48,0,MG,'Part of Madagascar']]);
var scattered=[[1897.8,0,FR,'French since 1897'],[V,0,F5,'Administered by France. Claimed by Madagascar'],[1972.5,NOW,MG,'Claimed since 1972; the UN General Assembly asked France in 1979 to hand the islands over',2]];
add('juandenova','Juan de Nova',{pt:[[42.75,-17.05]]},scattered);
add('europa','Europa and Bassas da India',{pt:[[40.35,-22.35],[39.7,-21.48]]},scattered);
add('glorioso','Glorioso Islands',{pt:[[47.33,-11.55]]},[[1892.6,0,FR,'French since 1892'],[V,0,F5,'Administered by France. Claimed by Madagascar'],[1972.5,NOW,MG,'Claimed since 1972; the UN General Assembly asked France in 1979 to hand the islands over',2]]);
add('tromelin','Tromelin',{pt:[[54.52,-15.89]]},[[1776.91,0,KF,'French claim of 29 November 1776, after the rescue of eight survivors of a slave ship'],[REV,0,FR,'French'],[V,0,F5,'Administered by France. Claimed by Mauritius'],[1976.5,NOW,MU,'Claimed by Mauritius',2]]);
})();
