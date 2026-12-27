// Islands of the india map, same format as data/islands.js.
Object.assign(window.ISLANDS,{
maldives:{n:'Maldives',pt:[[73.5,4.18],[73.0,6.8],[73.4,1.9],[73.1,-0.62]],held:[
 {y:'maldives',f:1153,t:1558,g:'C',srcs:[475],note:'Four circles mark the long chain of atolls, with Male in the middle. The last Buddhist king became a Muslim in 1153 (or 1193).'},
 {y:'portuguese-colonies',f:1558,t:1573,g:'C',srcs:[475],note:'A small Portuguese garrison sent from Goa, driven out after fifteen years.'},
 {y:'maldives',f:1573,t:1968.86,g:'C',srcs:[475],note:'The Dutch in Ceylon and later the British had influence over the sultans; a British protectorate by treaty from 1887 to 1965.'},
 {y:'maldives',f:1968.86,t:2026.5,g:'C',srcs:[497],note:'A republic since 11 November 1968.'}]},
ternate:{n:'Ternate',pt:[[127.33,0.8]],held:[
 {y:'ternate-sultanate',f:1257,t:1606.3,g:'C',srcs:[473],note:'The first year is traditional. The Portuguese had a fort here from 1522 to 1575.'},
 {y:'ternate-sultanate',f:1606.3,t:1663,ov:1,g:'C',srcs:[473],note:'The sultanate came back in 1607 with the help of the Dutch, who built a fort at Malayo.'},
 {y:'spanish-empire',f:1606.3,t:1663,ov:1,g:'C',srcs:[473],note:'Spain took the old Portuguese fort in 1606 and stayed until about 1663.'},
 {y:'ternate-sultanate',f:1663,t:1914,g:'C',srcs:[473,493],note:'With a Dutch fort. British forces held it from 1810 to 1817.'},
 {y:'dutch-east-indies',f:1914,t:1949.99,g:'C',srcs:[492,493],note:'Annexed by the Dutch in 1914.'},
 {y:'united-states-of-indonesia',f:1949.99,t:1950.627,g:'C',srcs:[801]},{y:'republic-of-indonesia',f:1950.627,t:2026.5,g:'C',srcs:[492],note:'Part of Indonesia since the Dutch transfer of sovereignty on 27 December 1949.'}]},
tidore:{n:'Tidore',pt:[[127.41,0.68]],held:[{y:'tidore-sultanate',f:1300,t:1872,g:'C',srcs:[473,493],note:'The first year is that of this map; the sultanate is older in the tradition.'},
 {y:'dutch-east-indies',f:1872,t:1949.99,g:'C',srcs:[492,493],note:'The sultan recognised Dutch sovereignty in 1872.'},
 {y:'united-states-of-indonesia',f:1949.99,t:1950.627,g:'C',srcs:[801]},{y:'republic-of-indonesia',f:1950.627,t:2026.5,g:'C',srcs:[492],note:'Part of Indonesia since the Dutch transfer of sovereignty on 27 December 1949.'}]},
banda:{n:'Banda Islands',pt:[[129.9,-4.55]],held:[{y:'dutch-east-india-company',f:1621.2,t:1800,g:'C',srcs:[473],note:'Conquered in 1621 for the sake of nutmeg; most of the people were killed, driven out or enslaved. Before that the villages had no common ruler.'},
 {y:'dutch-east-indies',f:1800,t:1811.7,g:'C',srcs:[492,493],note:'From the company to the Dutch state in 1800. British forces occupied the Moluccas in 1810.'},
 {y:'british-east-india-company',f:1811.7,t:1816.63,g:'C',srcs:[492,493],note:'Under British occupation, like Java.'},
 {y:'dutch-east-indies',f:1816.63,t:1949.99,g:'C',srcs:[492,493],note:'Dutch again after the British occupation.'},
 {y:'united-states-of-indonesia',f:1949.99,t:1950.627,g:'C',srcs:[801]},{y:'republic-of-indonesia',f:1950.627,t:2026.5,g:'C',srcs:[492],note:'Part of Indonesia since the Dutch transfer of sovereignty on 27 December 1949.'}]},
andaman:{n:'Andaman Islands',pt:[[92.75,12.3]],held:[
 {y:'british-east-india-company',f:1789,t:1796.4,g:'C',srcs:[486],note:'A naval base and penal colony of the Bengal Presidency, given up in May 1796 because of disease. Most of the islands stayed with their own people.'},
 {y:'british-east-india-company',f:1858,t:1858.835,g:'C',srcs:[486],note:'A penal colony at Port Blair, set up after the rising of 1857.'},
 {y:'british-raj',f:1858.835,t:1947.62,g:'C',srcs:[486],note:'The penal colony of Port Blair, whose Cellular Jail was completed in 1910. The Japanese occupation of 1942 to 1945 is not shown.'},
 {y:'yindu',f:1947.62,t:2026.5,g:'C',srcs:[33],note:'Part of India since independence, governed from Port Blair (from general knowledge).'}]},
nicobar:{n:'Nicobar Islands',pt:[[93.75,7.1]],held:[
 {y:'danish-india',f:1756,t:1784,g:'C',srcs:[486],note:'Claimed by Denmark as Frederiksøerne and governed from Tranquebar.'},
 {y:'danish-india',f:1809,t:1830,g:'C',srcs:[486],note:'The settlements were given up again and again because of malaria: 1784 to about 1809, 1830 to 1834, and from 1848.'},
 {y:'danish-india',f:1834,t:1868.79,g:'C',srcs:[486],note:'Hardly settled after 1848. Denmark sold its rights to Britain on 16 October 1868.'},
 {y:'british-raj',f:1868.79,t:1947.62,g:'C',srcs:[486],note:'Part of British India from 1869, under the chief commissioner at Port Blair.'},
 {y:'yindu',f:1947.62,t:2026.5,g:'C',srcs:[33],note:'Part of India since independence, governed from Port Blair (from general knowledge).'}]}
});
// three small islands of the coastline get their names here, so that they follow the records above
if(window.BASEMAP&&BASEMAP.islands&&REGION.id==='india') ['ternate','tidore','banda'].forEach(function(k){
  var p=ISLANDS[k].pt[0], near=function(s){ return Math.hypot(s.r[0][0][0]-p[0],s.r[0][0][1]-p[1]); };
  var s=BASEMAP.islands.filter(function(s){ return !s.id; }).sort(function(a,b){ return near(a)-near(b); })[0]; if(s&&near(s)<0.15) s.id=k; });
// the atolls are too small for the outlines in data/basemap/india.js: four circles of 0.2 degrees, larger than the islands
if(window.BASEMAP&&BASEMAP.islands&&REGION.id==='india') BASEMAP.islands.push({id:'maldives',r:ISLANDS.maldives.pt.map(function(p){
  var r=[]; for(var i=0;i<16;i++) r.push([+(p[0]+0.2*Math.cos(i*Math.PI/8)).toFixed(3),+(p[1]+0.2*Math.sin(i*Math.PI/8)).toFixed(3)]); return r; })});
// the Andaman and Nicobar Islands: the larger ones are part of the land outline, the smaller ones islands without a name; each group becomes one island here
if(window.BASEMAP&&BASEMAP.islands&&REGION.id==='india') [['andaman',10.3,14.3],['nicobar',6.5,9.5]].forEach(function(g){
  var here=function(r){ return r[0][0][0]>92&&r[0][0][0]<94.3&&r[0][0][1]>g[1]&&r[0][0][1]<g[2]; };
  var small=BASEMAP.islands.filter(function(s){ return !s.id&&here(s.r); });
  BASEMAP.islands=BASEMAP.islands.filter(function(s){ return small.indexOf(s)<0; });
  BASEMAP.islands.push({id:g[0],r:[].concat.apply([],small.map(function(s){ return s.r; }).concat(BASEMAP.land.filter(here)))}); });
// islands of data/islands.js that are in dispute today get the dashed outline on this map; the China map loads neither this file nor the flag
if(REGION.id==='india') ['xisha_e','xisha_w','nansha','huangyan'].forEach(function(k){
  ISLANDS[k].held.forEach(function(h){ if(h.ov) h.dis=1; }); });
// the State of Vietnam has its own entry on this map until the republic of 26 October 1955
if(REGION.id==='india') ['xisha_e','xisha_w'].forEach(function(k){ var l=ISLANDS[k].held;
  l.filter(function(h){ return h.y==='nanyuerv'&&h.f<1955.816; }).forEach(function(h){ l.push(Object.assign({},h,{y:'state-of-vietnam',t:1955.816})); h.f=1955.816; }); });
