/* ============================================================
   The China + Japan data (data/polities_*.js, data/emperors*.js, read unchanged) as a hand-made layer of another map.
   Load after data/world/index.js and the China files, before data/states/*.js and data/rulers/*.js.
   Both sets use the same ids (tools/matches.json), so a reviewed state simply takes the place of its generated twin.
   Texts are in Simplified Chinese; the other languages come from i18n/<lang>/china.js, which every map loads.
   ============================================================ */
(function(){
'use strict';
// generated states of the same area that the reviewed map draws under other ids, or on purpose not at all
var DROP=['cai','cao','chen','teng','wey','xu','zhu','dai','eighteen-kingdoms','qi-18','wei-18','changshan','han','jiaodong-kingdom','jiujiang',
  'kingdom-of-henan','linjiang','sai','yin','yong','korean-jin','byeonhan-confederacy','dongye','jinhan','mahan-confederacy','western-qin','western-yan',
  'southern-liang','later-western-liang','later-jin','qi-li-maozhen','former-jin','shunten-dynasty','chuzan','hokuzan','nanzan','four-oirats',
  'warring-states-japan','empire-of-china','kuomintang','russian-state','anti-kuomintang-coalition',
  'protectorate-of-the-western-regions','tumed'];
// cut off at the edge of the China map: only the card is taken, the shapes come from the world data
var CARD=['eguo','sulian','eluosi','feilvbin'];
// neighbours from the world data whose rough outline gives way to the reviewed border
var YIELD=['chagatai-khanate','kara-khanids','eastern-kara-khanids','turgesh','shan-states','sukhothai-kingdom','lan-xang','toungoo-dynasty','konbaung-dynasty','burma',
  'british-raj','british-east-india-company','trinh-lords','mac-dynasty','nguyen-dynasty','kingdom-of-luang-phrabang','french-indochina','emirate-of-bukhara',
  'emirate-of-afghanistan','kingdom-of-afghanistan','republics-of-the-soviet-union','sulian','eguo','united-states-of-america','eastern-moghulistan',
  'great-seljuk-empire','khwarezmid-empire','khwarezmid-dynasty','ghaznavid-empire','samanid-empire','rashidun-caliphate','umayyad-caliphate'];
window.STATES=window.STATES||[];
var ids=[];
POLITIES.splice(0).forEach(function(p){
  ids.push(p.id);
  p=Object.assign({},p);
  if(CARD.indexOf(p.id)>=0){ delete p.frames; delete p.f; delete p.t; }
  // drawn for that map's wider seams (regions/china.js); the engine uses this where it knows `close`
  p.fill=p.fill||(p.tp==='p'?0.7:2); p.close=1.3;
  // the Mongols in Khorasan: that map ends at 63 E, their land did not
  if(p.id==='menggu') p.frames=p.frames.map(function(fr){
    return fr.f<1220||!fr.ps?fr:Object.assign({},fr,{ps:fr.ps.map(function(r){ return r.map(function(q){ return q[0]<=63?[56,q[1]]:q; }); })});
  });
  STATES.push(p);
});
YIELD.forEach(function(id){ STATES.push({id:id,cut:ids}); });
// where the reviewed map has its own answer for part of the time
STATES.push({id:'tibet',f:1368.7,t:1720.75},{id:'gorkha-kingdom',t:1768.73},{id:'yindu',cut:['hyderabad-state','kashmir-and-jammu']});
DROP.forEach(function(id){ STATES.push({id:id,drop:1}); });
})();
