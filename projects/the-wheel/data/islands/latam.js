// Islands of the latam map, same format as data/islands.js. add(id, name, place, records); a record is
// [from, to, state, what happened, 1 if shared or contested, 2 if still in dispute today]; 0 as end: until the next record that is not shared, or today.
(function(){
if(REGION.id!=='latam') return;     // the states named here exist only on this map
var SP='spanish-empire', EN='english-colonial-empire', GB='british-colonial-empire', UK='british-overseas-territories', NF='new-france', FF='first-french-colonial-empire',
    NL='dutch-republic', BAT='batavian-republic', NED='netherlands', NA='netherlands-antilles', US='united-states-of-america', KAL='kalinago', AR='argentine-republic';
var UNION=1707.3288, PARIS=1763.1096, BOT=2002.1534, CHARTER=1954.9534, DISS=2010.7726, V=1783.674, AMIENS=1802.2329, P14=1814.4082, BATAVIA=1795.0493, HOLLAND=1806.43;
function add(id,n,place,recs){
  var main=recs.filter(function(r){ return !r[4]; }), also=recs.filter(function(r){ return r[4]; }), held=[];
  function rec(f,t,r,ov){ held.push(Object.assign({y:r[2],f:f,t:t,g:r[2]==='taino'||r[2]===KAL?'C':'B',srcs:[614],note:r[3]},ov?{ov:1}:{},ov===2?{dis:1}:{})); }
  main.forEach(function(r,i){
    // a holder is cut where a rival comes or goes: both are marked contested as long as they overlap
    var f=r[0], t=r[1]||(main[i+1]?main[i+1][0]:2026.5), cuts=[f,t];
    also.forEach(function(o){ [o[0],o[1]].forEach(function(x){ if(x>f&&x<t&&cuts.indexOf(x)<0) cuts.push(x); }); });
    cuts.sort(function(x,y){ return x-y; }).slice(1).forEach(function(x,k){
      rec(cuts[k],x,r,also.reduce(function(m,o){ return o[0]<x&&o[1]>cuts[k]?Math.max(m,o[4]):m; },0));
    });
  });
  also.forEach(function(r){ rec(r[0],r[1],r,r[4]); });
  ISLANDS[id]=Object.assign({n:n,held:held},place);
}
var british=function(from,note){ return [[from,0,EN,note],[UNION,0,GB,'Great Britain after the union of 1707']]; };
// the governments of France since the peace of 1814
var france=function(from,note){
  return [[P14,'bourbon-kingdom-of-france',''],[1848.1479,'french-second-republic','France a republic; slavery ends in April 1848'],[1852.9178,'second-french-empire','Second Empire in France'],[1870.674,'french-third-republic','Third Republic in France'],
    [1940.5205,'vichy-france','Under the Vichy government until 1943'],[1943.2055,'free-french','Free France, then the provisional government; the Antilles changed sides in July 1943'],[1946.8192,'french-fourth-republic','Fourth Republic in France'],[1958.7589,'french-fifth-republic','Fifth Republic in France']]
    .filter(function(x,i,l){ return !l[i+1]||l[i+1][0]>from; }).map(function(x,i){ return [Math.max(x[0],from),0,x[1],i?x[2]:note]; });
};
var bot=[BOT,0,UK,'Overseas territory of the United Kingdom'];

// ---- Greater Antilles and the Bahamas (Hispaniola is divided and stays with the mainland districts)
add('bahamas-south','Inagua and Mayaguana',{box:[-74.5,20.8,-72.6,22.9]},[[1200.5,1513,'taino','Lucayans, a Taíno people; carried off as slaves by the Spanish by 1513'],[1718.55,0,GB,'Governor Woodes Rogers'],[1973.5205,0,'commonwealth-of-the-bahamas','Independent on 10 July 1973']]);
add('bahamas','Bahamas',{box:[-79.5,22.8,-73.55,27.4]},[[1200.5,1513,'taino','Lucayans, a Taíno people; carried off as slaves by the Spanish by 1513']].concat(british(1648.5,'Puritans from Bermuda settle Eleuthera'),
  [[1782.35,1783.29,SP,'Spain takes Nassau; retaken in April 1783',1],[1973.5205,0,'commonwealth-of-the-bahamas','Independent on 10 July 1973']]));
add('cuba','Cuba',{box:[-85.05,19.75,-74.1,23.25]},[[1200.5,0,'taino','Taíno, and Guanahatabey in the west'],[1511.5,0,SP,'Conquest by Diego Velázquez, from 1511'],
  [1762.6164,1763.51,GB,'Britain takes Havana on 13 August 1762 and gives it back for Florida in July 1763',1],
  [1868.7753,1878.1123,'cuban-nationalists','Ten Years\' War, ended by the pact of Zanjón',1],[1895.1507,1898.6137,'cuban-nationalists','War of independence from 24 February 1895',1],
  [1899,0,US,'American military government'],[1902.3808,0,'republic-of-cuba','Independent on 20 May 1902'],[1906.7452,1909.0767,US,'Second American occupation',1]]);
add('jamaica','Jamaica',{box:[-78.5,17.6,-76.1,18.6]},[[1200.5,0,'taino','Taíno'],[1509.9,0,SP,'Settled under Juan de Esquivel'],[1655.3616,1660.5,EN,'English landing in May 1655; Spanish resistance until 1660',1],
  [1660.5,0,EN,'Ceded by Spain in 1670'],[UNION,0,GB,'Great Britain after the union of 1707'],[1962.5945,0,'jamaica','Independent on 6 August 1962']]);
add('puertorico','Puerto Rico',{box:[-68,17.85,-65.2,18.6]},[[1200.5,0,'taino','Taíno'],[1508.61,0,SP,'Settled by Juan Ponce de León'],[1898.7945,0,US,'American rule from 18 October 1898; commonwealth since 25 July 1952']]);
add('cayman','Cayman Islands',{box:[-81.5,19.2,-79.7,19.8]},british(1670.5,'Ceded by Spain with Jamaica in 1670; settled in the 18th century').concat([bot]));
add('turks','Turks and Caicos Islands',{box:[-72.6,21.3,-71.1,22.0]},[[1200.5,1513,'taino','Lucayans, a Taíno people']].concat(british(1681.5,'Salt rakers from Bermuda'),[bot]));
add('bermuda','Bermuda',{box:[-64.95,32.2,-64.6,32.45]},british(1612.5,'Settled by the Virginia Company; no earlier population').concat([bot]));

// ---- Leeward Islands
add('stthomas','Saint Thomas and Saint John',{box:[-65.1,18.28,-64.66,18.4]},[[1250,1590,KAL,'Taíno and Kalinago'],[1672.4,0,'denmark-norway','Danish West India Company; Saint John from 1718'],[1807.97,1815.29,GB,'Occupied by Britain in the Napoleonic wars'],
  [1815.29,0,'denmark','Returned'],[1917.2466,0,US,'Bought on 31 March 1917; U.S. Virgin Islands']]);
add('stcroix','Saint Croix',{box:[-64.95,17.6,-64.5,17.85]},[[1250,1590,KAL,'Taíno and Kalinago'],[1650.6,1696,NF,'French settlement, given up in 1696'],[1733.45,0,'denmark-norway','Bought from France'],[1807.98,1815.29,GB,'Occupied by Britain in the Napoleonic wars'],
  [1815.29,0,'denmark','Returned'],[1917.2466,0,US,'Bought on 31 March 1917; U.S. Virgin Islands']]);
add('bvi','British Virgin Islands',{box:[-64.86,18.3,-64.2,18.8]},[[1250,1590,KAL,'Taíno and Kalinago'],[1648.5,0,NL,'Dutch settlers on Tortola']].concat(british(1672.5,'Taken by England'),[bot]));
add('anguilla','Anguilla',{box:[-63.2,18.14,-62.9,18.32]},british(1650.5,'Settled from Saint Kitts').concat([bot]));
add('saintmartin','Saint-Martin (north)',{box:[-63.2,17.99,-62.97,18.14],cut:[-63.2,18.06,-62.97,18.14]},[[1648.2247,0,NF,'Island divided between France and the Netherlands on 23 March 1648'],[PARIS,0,FF,'French'],[1810.13,0,GB,'Occupied by Britain in the Napoleonic wars']].concat(france(P14,'Returned; an overseas collectivity since 2007')));
add('sintmaarten','Sint Maarten (south)',{box:[-63.2,17.99,-62.97,18.14],cut:[-63.2,17.99,-62.97,18.06]},[[1631.5,0,NL,'Dutch salt works'],[1633.5,0,SP,'Spanish garrison'],[1648.2247,0,NL,'Island divided between France and the Netherlands on 23 March 1648'],[BATAVIA,0,BAT,'Batavian Republic'],[HOLLAND,0,'kingdom-of-holland','The Batavian Republic becomes the Kingdom of Holland'],[1810.13,0,GB,'Occupied by Britain in the Napoleonic wars'],
  [1816.13,0,NED,'Returned'],[CHARTER,0,NA,'Part of the Netherlands Antilles'],[DISS,0,'sint-maarten','Country within the Kingdom of the Netherlands']]);
add('stbarth','Saint-Barthélemy',{box:[-62.95,17.85,-62.75,17.97]},[[1648.5,0,NF,'French settlers from Saint Kitts'],[PARIS,0,FF,'French'],[1785.18,0,'kingdom-of-sweden','Ceded in 1784, taken over in March 1785']].concat(france(1878.2027,'Bought back by France')));
add('bes','Saba and Sint Eustatius',{box:[-63.3,17.45,-62.9,17.7]},[[1636.3,0,NL,'Dutch settlers'],[1781.0918,0,GB,'Taken by Admiral Rodney on 3 February 1781'],[1781.9,0,FF,'Taken by France'],[1784.1,0,NL,'Returned'],[BATAVIA,0,BAT,'Batavian Republic'],[HOLLAND,0,'kingdom-of-holland','The Batavian Republic becomes the Kingdom of Holland'],[1810.13,0,GB,'Occupied by Britain in the Napoleonic wars'],
  [1816.13,0,NED,'Returned'],[CHARTER,0,NA,'Part of the Netherlands Antilles'],[DISS,0,NED,'Special municipalities of the Netherlands']]);
add('stkitts','Saint Kitts and Nevis',{box:[-62.9,17.05,-62.5,17.45]},[[1250,0,KAL,'Kalinago']].concat(british(1624.07,'First lasting English colony in the Caribbean, 28 January 1624'),
  [[1625.5,1713.2767,NF,'Shared with the French until the Peace of Utrecht',1],[1782.1151,0,FF,'Taken by France on 12 February 1782'],[V,0,GB,'Returned by the Peace of Paris'],[1983.7151,0,'saint-kitts','Independent on 19 September 1983']]));
add('antigua','Antigua and Barbuda',{box:[-61.95,16.95,-61.6,17.75]},[[1250,0,KAL,'Kalinago and Arawak']].concat(british(1632.5,'Settled from Saint Kitts'),[[1981.8329,0,'antigua-and-barbuda','Independent on 1 November 1981']]));
add('montserrat','Montserrat',{box:[-62.27,16.65,-62.1,16.85]},[[1250,0,KAL,'Kalinago']].concat(british(1632.6,'Irish settlers from Saint Kitts'),[[1782.1452,0,FF,'Taken by France in February 1782'],[V,0,GB,'Returned by the Peace of Paris'],bot]));

// ---- Windward Islands
add('guadeloupe','Guadeloupe',{box:[-61.85,15.8,-60.95,16.55]},[[1250,0,KAL,'Kalinago'],[1635.4877,0,NF,'French settlement on 28 June 1635'],[1759.3315,0,GB,'Taken by Britain on 1 May 1759'],[PARIS,0,FF,'Returned by the Peace of Paris'],
  [1794.3041,0,GB,'Taken by Britain'],[1794.95,0,FF,'Retaken by Victor Hugues, who ends slavery'],[1810.0986,0,GB,'Taken by Britain on 6 February 1810']].concat(france(P14,'Returned; an overseas department since 1946')));
add('dominica','Dominica',{box:[-61.52,15.18,-61.22,15.67]},[[1250,0,KAL,'Kalinago; treaties of 1660 and 1748 left them the island'],[1763.1096,0,GB,'Ceded to Britain, which had taken it in 1761'],[1778.6822,0,FF,'Taken by France on 7 September 1778'],[V,0,GB,'Returned by the Peace of Paris'],
  [1978.8384,0,'commonwealth-of-dominica','Independent on 3 November 1978']]);
add('martinique','Martinique',{box:[-61.26,14.37,-60.78,14.9]},[[1250,0,KAL,'Kalinago'],[1635.7041,0,NF,'French settlement under Belain d\'Esnambuc, September 1635'],[1762.1,0,GB,'Taken by Britain'],[PARIS,0,FF,'Returned by the Peace of Paris'],
  [1794.22,0,GB,'Taken by Britain'],[AMIENS,0,FF,'Returned by the Peace of Amiens'],[1809.1479,0,GB,'Taken by Britain on 24 February 1809']].concat(france(P14,'Returned; an overseas department since 1946')));
add('stlucia','Saint Lucia',{box:[-61.1,13.68,-60.85,14.13]},[[1250,0,KAL,'Kalinago'],[1650.5,0,NF,'French settlement; England and Britain also claim the island'],[1723.02,0,KAL,'Declared neutral by France and Britain'],[1743.8,0,NF,'French again'],[PARIS,0,FF,'Left to France by the Peace of Paris'],
  [1778.99,0,GB,'Taken by Britain, December 1778'],[V,0,FF,'Returned by the Peace of Paris'],[1794.25,0,GB,'Taken by Britain'],[1795.46,0,FF,'Retaken by French troops and freed slaves'],[1796.3973,0,GB,'Taken by Britain'],[AMIENS,0,FF,'Returned by the Peace of Amiens'],
  [1803.4712,0,GB,'Taken for good on 22 June 1803'],[1979.1425,0,'saint-lucia','Independent on 22 February 1979']]);
add('stvincent','Saint Vincent and the Grenadines',{box:[-61.5,12.55,-61.1,13.4]},[[1250,0,KAL,'Kalinago and Black Caribs (Garifuna)'],[PARIS,1779.4575,GB,'Ceded to Britain; the Black Caribs resist',1],[1779.4575,V,FF,'Taken by France with the help of the Black Caribs',1],[V,1796.82,GB,'Second Carib War from 1795',1],
  [1796.82,0,GB,'The Black Caribs are deported'],[1979.8192,0,'saint-vincent','Independent on 27 October 1979']]);
add('grenada','Grenada',{box:[-61.85,11.95,-61.35,12.55]},[[1250,0,KAL,'Kalinago'],[1649.21,0,NF,'French settlement; the Kalinago are killed or driven out by 1654'],[1762.17,0,GB,'Taken by Britain in March 1762'],[1779.5041,0,FF,'Taken by France on 4 July 1779'],[V,0,GB,'Returned by the Peace of Paris'],
  [1974.1014,0,'grenada','Independent on 7 February 1974'],[1983.8137,1983.9562,US,'American invasion on 25 October 1983; combat troops leave in December',1]]);
add('barbados','Barbados',{box:[-59.72,13,-59.35,13.4]},british(1627.13,'Settled on 17 February 1627; found without inhabitants').concat([[1966.9123,0,'barbados','Independent on 30 November 1966']]));
add('tobago','Tobago',{box:[-60.9,11.1,-60.5,11.4]},[[1250,0,KAL,'Kalinago'],[1654.7,0,NL,'Dutch and Couronian (Latvian) settlers side by side, both driven out in the end'],[1677.94,0,KAL,'Destroyed by a French fleet; then neutral on paper'],[PARIS,0,GB,'Ceded to Britain'],
  [1781.4164,0,FF,'Taken by France on 2 June 1781'],[1793.2877,0,GB,'Taken by Britain'],[AMIENS,0,FF,'Returned by the Peace of Amiens'],[1803.4959,0,GB,'Taken by Britain; ceded in 1814, joined with Trinidad in 1889'],[1962.6658,0,'republic-of-trinidad-and-tobago','Independent on 31 August 1962']]);
add('trinidad','Trinidad',{box:[-62,10.0,-60.85,10.9]},[[1250,0,KAL,'Arawak and Carib peoples'],[1592.38,0,SP,'San José de Oruña founded'],[1797.1315,0,GB,'Taken by Britain on 18 February 1797; ceded in 1802'],[1962.6658,0,'republic-of-trinidad-and-tobago','Independent on 31 August 1962']]);

// ---- off Venezuela and Central America
var south=function(taken){ return [[1527.5,0,SP,'Spanish; the native Caquetio, an Arawak people, stay'],[taken,0,NL,'Taken by the Dutch West India Company'],[BATAVIA,0,BAT,'Batavian Republic'],[HOLLAND,0,'kingdom-of-holland','The Batavian Republic becomes the Kingdom of Holland'],[1807.0027,0,GB,'Taken by Britain at New Year 1807'],[1816.17,0,NED,'Returned'],[CHARTER,0,NA,'Part of the Netherlands Antilles']]; };
add('curacao','Curaçao',{box:[-69.2,12.0,-68.7,12.42]},south(1634.64).concat([[DISS,0,'curacao','Country within the Kingdom of the Netherlands']]));
add('bonaire','Bonaire',{box:[-68.45,11.98,-68.15,12.35]},south(1636.2).concat([[DISS,0,NED,'Special municipality of the Netherlands']]));
add('aruba','Aruba',{box:[-70.1,12.38,-69.85,12.66]},south(1636.5).concat([[1986,0,'aruba','Separate status from 1 January 1986']]));
add('sanandres','San Andrés and Providencia',{pt:[[-81.7,12.55],[-81.37,13.35]]},[[1629.98,0,EN,'Puritan colony on Providence Island'],[1641.4,0,SP,'Taken by Spain'],[1822.48,0,'gran-colombia','Joins Colombia'],[1831.8849,0,'republic-of-new-granada','New Granada'],[1858.3863,0,'granadine-confederation','Granadine Confederation'],
  [1861.5425,0,'united-states-of-colombia','United States of Colombia'],[1886.5918,0,'republic-of-colombia','Colombia; Nicaragua accepted this in 1928, claimed the islands from 1980 and lost at the International Court of Justice in 2012']]);
add('bayislands','Bay Islands',{box:[-87.1,16.0,-85.7,16.6]},[[1525.5,0,SP,'Spanish; often held by pirates and English settlers'],[1821.7041,0,'united-provinces-of-central-america','Central America'],[1838.8438,0,'honduras','Honduras'],[1852.21,0,GB,'British colony of the Bay Islands'],[1861.4164,0,'honduras','Handed over by the treaty of 1859']]);

// ---- Pacific
add('galapagos','Galápagos Islands',{box:[-92.1,-1.5,-89.1,0.8]},[[1832.1178,0,'republic-of-ecuador','Annexed on 12 February 1832']]);
add('rapanui','Easter Island (Rapa Nui)',{box:[-109.55,-27.25,-109.2,-27.0]},[[1200,0,'rapanui','Settled by Polynesians, by most dates about 1200'],[1888.6877,0,'republic-of-chile','Annexed on 9 September 1888']]);
add('juanfernandez','Juan Fernández Islands',{box:[-80.85,-33.85,-78.7,-33.5]},[[1749.5,0,SP,'Spanish fort'],[1817.24,0,'republic-of-chile','Chile']]);

// ---- South Atlantic
add('falklands','Falkland Islands (Malvinas)',{box:[-61.5,-52.5,-57.6,-50.9]},[[1764.2575,0,FF,'French colony of Port Louis'],[1767.2493,1811.1,SP,'France hands its colony to Spain on 1 April 1767; the garrison leaves in 1811'],
  [1766.02,1774.4,GB,'British post at Port Egmont, taken by Spain in 1770 and given back in 1771',1],
  [1820.8521,0,'rio-de-la-plata','David Jewett claims the islands for Buenos Aires; Luis Vernet\'s settlement from 1828'],[1831.0082,0,'argentine-confederation','Settlement of Luis Vernet, damaged by an American warship in December 1831'],
  [1833.0055,0,GB,'British since 3 January 1833. Sovereignty disputed with Argentina; Argentine troops held the islands from 2 April to 14 June 1982'],[BOT,0,UK,'Administered by the United Kingdom, on the UN list of non-self-governing territories. Sovereignty disputed with Argentina'],
  [1833.0055,1861.9452,'argentine-confederation','Claimed; Argentina protested against the British occupation',2],[1861.9452,1982.2507,AR,'Claimed by Argentina',2],[1982.2507,1982.4521,AR,'Occupied by Argentina from 2 April to 14 June 1982',2],[1982.4521,2026.5,AR,'Claimed by Argentina',2]]);
add('sgeorgia','South Georgia',{box:[-38.4,-55.1,-35.6,-53.9]},[[1908.5534,0,GB,'Falkland Islands Dependency; claimed for Britain by James Cook in 1775. Argentine troops held it from 3 to 25 April 1982'],[BOT,0,UK,'Administered by the United Kingdom. Sovereignty disputed with Argentina'],[1927.5,2026.5,AR,'Claimed by Argentina since 1927',2]]);
})();
