// Middle East: hand-made layer over the generated data in data/world/ (merged by js/world.js).
// STATES.push({id, ...}): with an id from data/world/index.js the fields given replace the generated ones; frames replace the
// generated shapes in the years they cover; f/t trim or extend; drop:1 removes. A new id adds a state (n, abbr, c, f, t, frames).
// Fields and frames as in data/polities_*.js: {f, t, g:'A'-'D', srcs:[...], note, ps:[ring, ...]}. Write a state once, here if it mainly belongs here.
// This file: everything that begins before 632. Later states are in mideast-2.js.
window.STATES=window.STATES||[];
(function(){
var FIRST=STATES.length;
var A=function(o){ if(o.cut) (o.frames||[]).forEach(function(f){ f.cut=o.cut.concat(f.cut||[]); }); STATES.push(o); };   // cut also per frame: a later file may set its own
// Building blocks: districts that meet along the same lines, so that neighbours share a border and a conquest moves whole
// districts. Drawn by hand around the ancient cities and along rivers and ranges; [lon, lat].
var D={
delta_w:[[28.9,31.3],[31.25,31.9],[31.2,30.15],[30.7,29.9],[30.1,30.2],[28.9,30.7]],
delta_e:[[31.25,31.9],[32.8,31.4],[32.6,29.9],[31.7,29.9],[31.2,30.15]],
memphis:[[30.7,29.9],[31.2,30.15],[31.7,29.9],[31.6,29],[30.6,28.75],[30.1,29.1],[30,29.6]],
hermop:[[30.6,28.75],[31.6,29],[31.4,27.9],[31.5,27.45],[30.3,27.45],[30.25,28.2]],
asyut:[[30.3,27.45],[31.5,27.45],[32,26.9],[31,26.65]],
thinis:[[31,26.65],[32,26.9],[32.4,26.6],[32.35,25.95],[31.5,25.75]],
thebes:[[31.5,25.75],[32.35,25.95],[32.4,26.6],[33.2,26.3],[33.4,25],[32.1,25]],
eleph:[[32.1,25],[33.4,25],[33.4,23.9],[32.4,23.9]],
nubia1:[[32.4,23.9],[33.4,23.9],[33.2,22.9],[32.5,22.3],[31.7,21.5],[30.8,21.9],[31.5,22.9]],
nubia2:[[30.8,21.9],[31.7,21.5],[31,20.8],[31.1,19.4],[29.9,19.4],[29.9,20.9]],
nubia3:[[29.9,19.4],[31.1,19.4],[31.9,19.2],[33.2,19.9],[33.9,19.2],[32.4,18.2],[31.2,17.5],[30.3,17.7]],
eastdes:[[32.6,29.9],[33.1,28.7],[34.4,26.5],[35.4,24.6],[35.9,23.3],[33.2,22.9],[33.4,23.9],[33.4,25],[33.2,26.3],[32.4,26.6],[32,26.9],[31.5,27.45],[31.4,27.9],[31.6,29],[31.7,29.9]],
oases:[[30,29.6],[30.1,29.1],[30.6,28.75],[30.25,28.2],[30.3,27.45],[31,26.65],[31.5,25.75],[32.1,25],[32.4,23.9],[31.2,23.9],[29,24.5],[27,26.5],[28,28.7]],
siwa:[[28.9,31.3],[28.9,30.7],[30.1,30.2],[30,29.6],[28,28.7],[26,28.6],[25,29.3],[25,31.9]],
sinai:[[32.8,31.4],[34.1,31.5],[34.3,31.1],[34.95,29.5],[34.4,27.6],[33.1,28.7],[32.6,29.9]],
philistia:[[34.1,31.5],[34.6,32.1],[34.95,32],[34.85,31.45],[34.3,31.1]],
judah:[[34.95,32],[35.15,31.95],[35.55,31.97],[35.6,31.7],[35.4,31.1],[34.85,31.1],[34.85,31.45]],
negev:[[34.3,31.1],[34.85,31.45],[34.85,31.1],[35.4,31.1],[35.45,30.95],[35.35,30.6],[34.95,29.5]],
samaria:[[34.6,32.1],[34.8,32.9],[35.15,32.65],[35.55,32.5],[35.55,32.15],[35.55,31.97],[35.15,31.95],[34.95,32]],
galilee:[[34.8,32.9],[35,33.1],[35.3,33.1],[35.6,33.3],[35.75,32.75],[35.55,32.5],[35.15,32.65]],
phoen_s:[[35,33.1],[35.2,33.9],[35.65,33.9],[35.6,33.3],[35.3,33.1]],
phoen_n:[[35.2,33.9],[35.4,34.6],[35.6,35.1],[36.15,35.1],[36.2,34.9],[36.15,34.6],[35.95,34.2],[35.65,33.9]],
damascus:[[35.6,33.3],[35.65,33.9],[35.95,34.2],[36.6,34.3],[37.3,33.9],[37.2,33],[36.2,33],[35.75,32.75]],
bashan:[[35.75,32.75],[36.2,33],[37.2,33],[37.2,32.3],[36.3,32.2],[35.55,32.5]],
gilead:[[35.55,32.5],[36.3,32.2],[35.55,32.15]],
ammon:[[35.55,32.15],[36.3,32.2],[36.6,31.7],[35.6,31.7],[35.55,31.97]],
moab:[[35.6,31.7],[36.6,31.7],[36.5,30.95],[35.45,30.95],[35.4,31.1]],
edom:[[35.45,30.95],[36.5,30.95],[36.4,30],[35.5,29.3],[34.95,29.5],[35.35,30.6]],
homs:[[35.95,34.2],[36.15,34.6],[36.2,34.9],[37.6,34.95],[37.6,34.2],[36.6,34.3]],
hama:[[36.15,35.1],[36.3,35.55],[37.5,35.6],[37.6,34.95],[36.2,34.9]],
ugarit:[[35.6,35.1],[35.6,35.95],[36.2,35.95],[36.3,35.55],[36.15,35.1]],
amuq:[[35.6,35.95],[35.75,36.4],[36.1,36.75],[36.6,36.75],[36.7,36.1],[36.2,35.95]],
ebla:[[36.3,35.55],[36.2,35.95],[36.7,36.1],[37.4,35.9],[37.5,35.6]],
aleppo:[[36.7,36.1],[36.6,36.75],[37.2,36.75],[38,36.45],[38.1,35.9],[37.4,35.9]],
palmyra:[[36.6,34.3],[37.6,34.2],[37.6,34.95],[37.5,35.6],[37.4,35.9],[38.1,35.9],[38.9,35.6],[39.8,34.9],[39.6,34],[38.3,33.4],[37.3,33.9]],
carchem:[[37.2,36.75],[37.4,37.2],[38.1,37.2],[38.4,36.6],[38,36.45]],
gurgum:[[36.6,36.75],[36.3,37.5],[36.8,38],[37.5,37.8],[37.4,37.2],[37.2,36.75]],
kummuh:[[37.5,37.8],[38.2,38],[38.9,37.75],[38.6,37.3],[38.1,37.2],[37.4,37.2]],
melid:[[36.8,38],[37.3,38.8],[38.6,39],[38.9,38.35],[38.2,38],[37.5,37.8]],
adini:[[38.1,37.2],[38.75,37],[38.9,36.4],[39.2,35.75],[38.9,35.6],[38.1,35.9],[38,36.45],[38.4,36.6]],
harran:[[38.1,37.2],[38.6,37.3],[39.5,37.4],[39.8,36.5],[39.5,35.9],[39.2,35.75],[38.9,36.4],[38.75,37]],
khabur:[[39.5,37.4],[40.2,37.15],[41.5,36.95],[41.6,36.2],[40.9,35.7],[40.2,35.9],[39.5,35.9],[39.8,36.5]],
turabdin:[[40.2,37.15],[40.2,37.55],[41.6,37.6],[42.1,37.25],[42.2,36.9],[41.5,36.95]],
amida:[[38.6,37.3],[38.9,37.75],[39,38.1],[39.6,38.45],[40.6,38.35],[41.5,38.2],[41.6,37.6],[40.2,37.55],[40.2,37.15],[39.5,37.4]],
sophene:[[38.9,38.35],[38.6,39],[39,39.2],[40.4,39],[40.6,38.35],[39.6,38.45],[39,38.1],[38.9,37.75],[38.2,38]],
shubria:[[41.5,38.2],[40.6,38.35],[40.4,39],[41.4,38.7],[42.3,38.4],[42.8,37.6],[42.1,37.25],[41.6,37.6]],
mari:[[39.2,35.75],[39.5,35.9],[40.2,35.9],[40.9,35.7],[41.4,34.7],[41.4,34.1],[40.7,34],[39.6,34],[39.8,34.9],[38.9,35.6]],
suhu:[[41.4,34.7],[42.3,34.8],[43.2,33.9],[43.2,33.3],[42.3,33.3],[41.4,34.1]],
hatra:[[40.9,35.7],[41.6,36.2],[42.2,36.3],[42.9,35.9],[43,35.2],[43.4,34.6],[43.2,33.9],[42.3,34.8],[41.4,34.7]],
nineveh:[[41.6,36.2],[41.5,36.95],[42.2,36.9],[42.1,37.25],[42.8,37.6],[43.4,37.3],[43.6,36.4],[43.4,36],[42.9,35.9],[42.2,36.3]],
assur:[[42.9,35.9],[43.4,36],[43.9,35.6],[43.7,35],[43.4,34.6],[43,35.2]],
arbela:[[43.4,37.3],[44.3,37],[44.7,36.3],[44.3,35.75],[43.9,35.6],[43.4,36],[43.6,36.4]],
arrapha:[[43.9,35.6],[44.3,35.75],[45.1,35.6],[45.1,35],[44.5,34.7],[43.7,35]],
zamua:[[44.7,36.3],[45.4,36.3],[46.2,35.8],[46.2,35.1],[45.4,34.8],[45.1,35],[45.1,35.6],[44.3,35.75]],
eshnunna:[[43.4,34.6],[43.7,35],[44.5,34.7],[45.1,35],[45.4,34.8],[45.6,34],[45.2,33.4],[44.6,33.3],[44.2,33.6]],
rapiqum:[[43.4,34.6],[44.2,33.6],[43.9,33.2],[43.2,33.3],[43.2,33.9]],
sippar:[[44.2,33.6],[44.6,33.3],[45.2,33.4],[45.2,32.95],[45,32.7],[44.5,32.75],[44,32.8],[43.9,33.2]],
kish:[[44,32.8],[44.5,32.75],[45,32.7],[45,32.25],[44.4,32],[44,32.2]],
der:[[45.2,33.4],[45.6,34],[46.3,33.6],[47,32.8],[46.4,32.4],[45.6,32.6],[45.2,32.95]],
nippur:[[45,32.7],[45.2,32.95],[45.6,32.6],[45.6,32.1],[45,32],[45,32.25]],
isin:[[44.4,32],[45,32.25],[45,32],[45.6,32.1],[45.6,31.72],[45.1,31.65],[44.6,31.7]],
umma:[[45.6,32.1],[45.6,32.6],[46.4,32.4],[46.2,32.2],[46.05,31.7],[46,31.4],[45.75,31.5],[45.6,31.72]],
lagash:[[46.2,32.2],[46.4,32.4],[47.2,31.6],[46.9,31.1],[46.4,31.05],[46.2,31.1],[46,31.4],[46.05,31.7]],
uruk:[[44.6,31.7],[45.1,31.65],[45.6,31.72],[45.75,31.5],[45.75,31.2],[45.4,31],[44.9,31.1]],
larsa:[[45.75,31.5],[46,31.4],[46.2,31.1],[45.75,31.2]],
ur:[[45.75,31.2],[46.2,31.1],[46.4,31.05],[46.5,30.6],[45.8,30.5],[45.4,31]],
sealand:[[46.4,31.05],[46.9,31.1],[47.2,31.6],[47.7,31.2],[48,30.4],[47.9,29.9],[47,30.2],[46.5,30.6]],
susa:[[47,32.8],[47.9,33],[49,32.5],[49.6,31.3],[49.5,30.1],[48.6,29.9],[48,30.4],[47.7,31.2],[47.2,31.6],[46.4,32.4]],
luristan:[[46.3,33.6],[45.6,34],[45.4,34.8],[46.2,35.1],[47.2,34.4],[48.6,33.9],[49.4,33],[49,32.5],[47.9,33],[47,32.8]],
anshan:[[49.6,31.3],[49,32.5],[49.4,33],[50.9,32.3],[53,31.3],[54.2,29.8],[53.2,28.6],[51,27.9],[50.2,29.4],[49.5,30.1]],
ecbatana:[[48.6,33.9],[47.2,34.4],[46.2,35.1],[46.2,35.8],[47.6,35.9],[49.6,35.6],[50.2,34.4],[50.9,32.3],[49.4,33]],
rhagae:[[49.6,35.6],[50,36.4],[52.5,35.9],[54,35.3],[53,34],[50.2,34.4]],
isfahan:[[50.2,34.4],[53,34],[53.6,32.6],[53,31.3],[50.9,32.3]],
musasir:[[44.3,37],[44.6,37.4],[45.2,37],[45.4,36.3],[44.7,36.3]],
mannea:[[45.4,36.3],[45.2,37],[45.9,37.5],[47.2,37.2],[47.6,35.9],[46.2,35.8]],
urmia:[[44.6,37.4],[44.6,38.3],[44.4,39.2],[45.2,39.4],[45.4,38.9],[45.5,38.2],[45.9,37.5],[45.2,37]],
azerb:[[45.5,38.2],[45.4,38.9],[46.6,38.9],[48,39.4],[49.1,38.4],[48.6,37.6],[47.2,37.2],[45.9,37.5]],
gilan:[[48.6,37.6],[49.1,38.4],[50.2,37.7],[52,37],[54,37.1],[54,36.5],[52.5,35.9],[50,36.4],[49.6,35.6],[47.6,35.9],[47.2,37.2]],
van:[[42.3,38.4],[42.8,37.6],[43.4,37.3],[44.3,37],[44.6,37.4],[44.6,38.3],[44.4,39.2],[43.6,39.4],[42.3,39.2],[41.4,38.7]],
ararat:[[44.4,39.2],[43.6,39.4],[42.9,40.2],[43.3,40.9],[44.7,41],[45.4,40],[45.2,39.4]],
syunik:[[45.4,40],[44.7,41],[46.2,40.6],[47.2,39.8],[48,39.4],[46.6,38.9],[45.4,38.9],[45.2,39.4]],
erzurum:[[40.4,39],[40.3,39.9],[40.6,40.6],[42.3,40.9],[43.3,40.9],[42.9,40.2],[43.6,39.4],[42.3,39.2],[41.4,38.7]],
erzincan:[[39,39.2],[38.4,39.6],[38.3,40.3],[40.6,40.6],[40.3,39.9],[40.4,39]],
kartli:[[42.3,40.9],[42.4,41.6],[43.2,42.5],[45,42.6],[46.3,41.8],[46.2,40.6],[44.7,41],[43.3,40.9]],
colchis:[[41.3,41.6],[41.4,42.5],[43.2,42.5],[42.4,41.6],[42.3,40.9]],
albania:[[46.2,40.6],[46.3,41.8],[47.5,41.5],[48.8,41.9],[50.5,40.4],[49.6,39],[49.1,38.4],[48,39.4],[47.2,39.8]],
que:[[36.1,36.75],[35.6,36.4],[34.5,36.5],[34.5,37.1],[35.3,37.6],[36.3,37.5],[36.6,36.75]],
hilakku:[[34.5,36.5],[33.6,35.9],[32.3,36.1],[32.4,36.9],[33.4,37.1],[34.5,37.1]],
tuwana:[[34.5,37.1],[33.4,37.1],[33.7,38.1],[34.4,38.5],[35.4,38.2],[35.3,37.6]],
kanesh:[[34.4,38.5],[34.4,39.2],[35.8,39.3],[37.3,38.8],[36.8,38],[36.3,37.5],[35.3,37.6],[35.4,38.2]],
aksaray:[[33.7,38.1],[33.3,38.9],[33.5,39.4],[34.4,39.2],[34.4,38.5]],
sivas:[[35.8,39.3],[36,40],[37.2,40.3],[38.3,40.3],[38.4,39.6],[39,39.2],[38.6,39],[37.3,38.8]],
hatti:[[34.4,39.2],[33.5,39.4],[33.5,40.3],[34.2,40.6],[35.4,40.5],[36,40],[35.8,39.3]],
amaseia:[[36,40],[35.4,40.5],[34.2,40.6],[34.6,41.1],[36.2,41.2],[37.2,40.9],[37.2,40.3]],
amisos:[[34.6,41.1],[33.9,41.4],[33.9,42.2],[35.4,42.3],[37,41.5],[38.5,41.3],[38.5,40.7],[37.2,40.9],[36.2,41.2]],
trebizond:[[38.5,40.7],[38.5,41.3],[40.5,41.3],[41.3,41.6],[42.3,40.9],[40.6,40.6],[38.3,40.3],[37.2,40.3],[37.2,40.9]],
paphlag:[[34.2,40.6],[33.5,40.3],[32.5,40.6],[31.6,41],[31.4,41.6],[33,42.2],[33.9,42.2],[33.9,41.4],[34.6,41.1]],
bithynia:[[31.6,41],[31.4,41.6],[29.2,41.4],[29.05,40.8],[28.7,40.4],[29.3,39.9],[30.6,40.1],[31.6,40.4]],
gordion:[[33.5,40.3],[33.5,39.4],[33.3,38.9],[31.9,38.9],[30.7,39.3],[30.6,40.1],[31.6,40.4],[31.6,41],[32.5,40.6]],
phrygia:[[29.3,39.4],[29.3,39.9],[30.6,40.1],[30.7,39.3],[31.9,38.9],[31.4,38.1],[30.5,37.6],[29.4,37.9],[29.2,38.9]],
konya:[[31.9,38.9],[33.3,38.9],[33.7,38.1],[33.4,37.1],[32.4,36.9],[31.6,37.5],[31.4,38.1]],
pamphylia:[[30.5,37.6],[31.4,38.1],[31.6,37.5],[32.4,36.9],[32.3,36.1],[31,36.5],[30.5,36.6],[30.3,37]],
lycia:[[30.5,36.6],[30.6,36.1],[29,36.1],[28.7,36.7],[29.4,37.2],[30.3,37]],
caria:[[28.7,36.7],[27.2,36.6],[27,37.3],[27.5,37.4],[27.7,37.85],[28.8,37.95],[29.4,37.9],[30.5,37.6],[30.3,37],[29.4,37.2]],
ionia:[[27,37.3],[27.5,37.4],[27.7,37.85],[27.5,38.3],[27.5,38.7],[26.9,38.9],[26.2,38.7],[26.2,38.1]],
lydia:[[27.7,37.85],[28.8,37.95],[29.4,37.9],[29.2,38.9],[28.3,39.1],[27.5,38.7],[27.5,38.3]],
mysia:[[26.9,38.9],[27.5,38.7],[28.3,39.1],[29.2,38.9],[29.3,39.4],[29.3,39.9],[28.3,39.8],[26.9,39.6],[26.5,39.2]],
troad:[[26.5,39.2],[25.9,39.4],[26,40.2],[27.2,40.5],[26.9,39.6]],
dascyl:[[27.2,40.5],[28.2,40.7],[28.7,40.4],[29.3,39.9],[28.3,39.8],[26.9,39.6]],
cyprus:[[32.1,34.4],[34.8,34.8],[34.8,35.8],[32.2,35.3]],
madyan:[[34.95,29.5],[35.5,29.3],[36.4,30],[37.5,29.5],[37.2,28.2],[35.4,27.8],[34.4,27.6]],
tayma:[[37.5,29.5],[39.6,28.6],[39.6,27.2],[38.2,27],[37.2,28.2]],
dedan:[[38.2,27],[37.2,28.2],[35.4,27.8],[36.6,25.4],[38.4,25.8],[39.6,27.2]],
yathrib:[[38.4,25.8],[36.6,25.4],[38.2,23.6],[40.2,23.6],[40.8,24.8],[39.6,27.2]],
mecca:[[40.2,23.6],[38.2,23.6],[38.8,21.6],[40.3,19.7],[41.6,20.4],[41.4,22.6]],
asir:[[40.3,19.7],[42.2,17.2],[43.5,17],[43.6,18.2],[41.6,20.4]],
najran:[[43.6,18.2],[43.5,17],[44.2,16.8],[45.2,16.9],[45.2,18.2]],
main:[[43.9,16.5],[44.2,16.8],[45.2,16.9],[45.3,16.4],[45,15.9],[44.4,15.9]],
saba:[[44.4,15.9],[45,15.9],[45.3,16.4],[46.1,15.9],[46,15.2],[45.1,14.9],[44.3,15.2]],
sanaa:[[42.2,17.2],[42.4,15],[44.2,14.7],[44.3,15.2],[44.4,15.9],[43.9,16.5],[44.2,16.8],[43.5,17]],
himyar:[[44.2,14.7],[42.4,15],[43.2,12.6],[44.3,12.5],[45,13.5],[45.2,14.3],[45.1,14.9],[44.3,15.2]],
awsan:[[44.3,12.5],[45.3,12.6],[47,13.1],[47,14],[45.2,14.3],[45,13.5]],
qataban:[[45.1,14.9],[46,15.2],[46.5,14.9],[47,14],[45.2,14.3]],
hadramaut:[[46,15.2],[46.1,15.9],[47.5,16.6],[50.5,16.9],[52.5,16.5],[52.4,15.4],[49.2,14.2],[47,13.1],[47,14],[46.5,14.9]],
dhofar:[[52.5,16.5],[54.9,17.8],[55.2,16.9],[52.4,15.4]],
gerrha:[[48,28.9],[48.9,27.7],[50.4,26.8],[50.4,25.4],[50,24.6],[48.9,25.2],[48.2,26.9],[47.4,28.6]],
magan:[[56.3,26.4],[57.4,23.9],[60,22.6],[58.9,20.4],[57.3,21.5],[55.9,23],[55.2,24],[54.5,24.5],[55.4,25.7]],
carmania:[[53,31.3],[54.2,29.8],[53.2,28.6],[51,27.9],[54.5,26.3],[57.2,26.6],[57.6,25.4],[59.3,29.5],[58.3,31.6],[55.5,32.2],[53.6,32.6]],
gedrosia:[[57.6,25.4],[61.6,24.8],[66.3,25],[66.6,27],[64.5,28.8],[61,29.3],[59.3,29.5]],
kavir:[[53.6,32.6],[55.5,32.2],[58.3,31.6],[60.4,32.9],[58.5,34.8],[54,35.3],[53,34]],
drangiana:[[58.3,31.6],[59.3,29.5],[61,29.3],[64.5,28.8],[63.8,30.3],[63.5,32.8],[60.4,32.9]],
arachosia:[[63.8,30.3],[64.5,28.8],[66.6,27],[67.2,28.8],[68.8,31],[68.6,33.6],[65.5,33.8],[63.5,32.8]],
areia:[[60.4,32.9],[63.5,32.8],[65.5,33.8],[64.3,35.6],[61.6,35.7],[58.5,34.8]],
hyrcania:[[54,37.1],[53.7,37.9],[55.8,38.2],[56.4,37.2],[55.5,36.5],[54,36.5]],
parthia:[[52.5,35.9],[54,36.5],[55.5,36.5],[56.4,37.2],[55.8,38.2],[58.3,38.6],[60.6,37.3],[61.2,36.4],[61.6,35.7],[58.5,34.8],[54,35.3]],
margiana:[[60.6,37.3],[60.5,38.8],[63.5,39],[64.6,37.2],[64.3,35.6],[61.6,35.7],[61.2,36.4]],
bactria:[[64.6,37.2],[65.8,38.4],[68.5,38.6],[71.3,38.3],[71.4,36.8],[69.6,35.7],[67.4,35.2],[65.5,33.8],[64.3,35.6]],
sogdiana:[[63.5,39],[62.8,40.6],[66,41],[69.9,41.1],[70.9,39.6],[71.3,38.3],[68.5,38.6],[65.8,38.4],[64.6,37.2]],
chorasmia:[[58,43.2],[61.5,43.5],[62,41.5],[61.6,40.8],[58.3,41]],
karakum:[[58.3,41],[61.6,40.8],[62.8,40.6],[63.5,39],[60.5,38.8],[60.6,37.3],[58.3,38.6]],
kabul:[[68.6,33.6],[70.2,33.9],[71.2,35.2],[69.6,35.7],[67.4,35.2],[65.5,33.8]],
gandhara:[[70.2,33.9],[70.6,32.8],[73.6,32.6],[74,34.4],[72.2,35.4],[71.2,35.2]],
indus:[[66.3,25],[67.3,23.7],[69.5,24.2],[71.3,27.9],[71.5,30],[70.6,32.8],[70.2,33.9],[68.6,33.6],[68.8,31],[67.2,28.8],[66.6,27]],
ferghana:[[69.9,41.1],[71.5,41.6],[73.3,40.9],[73,40],[70.9,39.6]],
thrace:[[29.2,41.4],[28.3,41.9],[27.9,42.6],[25,42.3],[23.4,41.7],[23.8,40.4],[26,40.2],[27.2,40.5],[28.2,40.7],[29.05,40.8]],
macedon:[[23.8,40.4],[23.4,41.7],[21.3,41.3],[21,40.3],[22.4,39.9],[23,39.8]],
cyrenaica:[[25,31.9],[25,29.3],[22.5,30.4],[20,30.7],[19.8,32.4],[21.8,33.2],[23.3,32.6]]
};
window.UNITS=window.UNITS||{};
for(var k in D) UNITS['an_'+k]=[D[k]];
// groups of districts; w('babylonia -sealand') gives the unit names, a leading "-" takes one out again
var G={
  delta:'delta_w delta_e', valley:'hermop asyut thinis thebes eleph', egypt:'delta memphis valley', deserts:'eastdes oases sinai',
  canaan:'philistia judah negev samaria galilee gilead', transjordan:'ammon moab edom', phoenicia:'phoen_s phoen_n', damascene:'damascus bashan',
  orontes:'homs hama', nsyria:'ugarit amuq ebla aleppo', sumer:'nippur isin umma lagash uruk larsa ur', akkad:'kish sippar', south:'sumer akkad',
  babylonia:'south sealand rapiqum', assur3:'assur nineveh arbela', jazira:'harran khabur turabdin', tigris:'arrapha eshnunna der',
  hatti3:'hatti kanesh aksaray', cilicia:'que hilakku', westanat:'troad dascyl mysia lydia ionia caria', centralanat:'phrygia gordion konya hatti3 tuwana',
  northanat:'paphlag amisos amaseia sivas', taurus:'gurgum kummuh melid', anatolia:'westanat centralanat northanat bithynia lycia pamphylia hilakku trebizond',
  armenia:'van ararat syunik erzurum', media:'ecbatana rhagae isfahan luristan', nwiran:'mannea urmia azerb musasir gilan',
  eastiran:'carmania kavir drangiana areia', centralasia:'margiana bactria sogdiana', syria:'nsyria orontes damascene phoenicia palmyra carchem',
  mesopotamia:'jazira adini mari suhu hatra assur3 tigris babylonia amida', yemen:'main saba sanaa himyar awsan qataban hadramaut'
};
function w(s){
  var out=[];
  s.split(' ').forEach(function(k){
    if(k[0]==='-'){ var off=w(k.slice(1)); out=out.filter(function(x){ return off.indexOf(x)<0; }); }
    else if(G[k]) out=out.concat(w(G[k])); else if(UNITS['an_'+k]) out.push('an_'+k); else throw Error('no district '+k);
  });
  return out.filter(function(x,i){ return out.indexOf(x)===i; });
}
// one border shape: from, to, grade, sources, districts, note, anything else (ps, ov, cut)
function F(f,t,g,srcs,u,note,x){ var o={f:f,t:t,g:g,srcs:srcs}; if(u) o.u=w(u); if(note) o.note=note; return Object.assign(o,x); }
var CUL='Unknown (an archaeological culture)', SITES='Searched: Wikipedia articles, Wikidata coordinates of the sites. The outline is drawn around the sites.';

// ---------- first farmers ----------
A({id:'gobekli',c:'#3f8d56',n:'Göbekli Tepe and the Stone Hills',abbr:'Göbekli Tepe',tp:'p',f:-9500,t:-8000,cap:'Göbekli Tepe, Karahan Tepe and other hill sites near Şanlıurfa',fdr:CUL,lr:'The hill sites were given up as herding and farming villages of the Pre-Pottery Neolithic B spread, about 8000 BCE',note:'People who still lived mainly by hunting and gathering raised rings of carved T-shaped pillars here, among the oldest large stone structures known. Several similar sites lie within a day or two on foot.',srcs:[100],
 frames:[F(-9500,-8000,'D',[100],0,SITES,{ps:[[[38.2,37.5],[39,37.75],[40,37.6],[40.2,37.1],[39.6,36.8],[38.7,36.85],[38.2,37.1]]]})]});
A({id:'ppna',c:'#8c56b3',n:'Pre-Pottery Neolithic A',abbr:'PPNA',tp:'p',f:-9500,t:-8800,cap:'Jericho, Netiv HaGdud, Mureybet',fdr:'Grew out of the Natufian culture of the Levant',lr:'Passed into the Pre-Pottery Neolithic B about 8800 BCE',note:'The first villages to sow wild and early cultivated cereals, in small round mud-brick houses. Jericho already had a stone wall and an 8 metre tower. Nobody yet made pottery.',srcs:[100],
 frames:[F(-9500,-8800,'D',[100],'samaria galilee judah gilead ammon moab phoen_s damascus','Searched: Wikipedia articles on the PPNA and Jericho. The Euphrates sites (Mureybet, Jerf el-Ahmar) are shown as a second area.',{ps:[[[37.6,36.9],[38.4,36.9],[38.7,36.2],[38.6,35.8],[37.9,35.8],[37.8,36.4]]]})]});
A({id:'ppnb',c:'#786f36',n:'Pre-Pottery Neolithic B',abbr:'PPNB',tp:'p',f:-8800,t:-6400,cap:'Ain Ghazal, Jericho, Abu Hureyra, Nevalı Çori',fdr:'Developed from the Pre-Pottery Neolithic A',lr:'Large villages broke up in the 7th millennium BCE; pottery-making cultures followed',note:'Wheat, barley, sheep and goats spread through the Levant and upper Mesopotamia in this period. Villages of rectangular houses grew to several hundred people or more. Plastered skulls and the statues of Ain Ghazal come from it.',srcs:[100],
 frames:[
  F(-8800,-8000,'D',[100],'canaan ammon moab edom damascene phoenicia orontes nsyria carchem adini melid kummuh','Searched: Wikipedia articles on the PPNB and its sites'),
  F(-8000,-6400,'D',[100],'canaan ammon moab edom damascene phoenicia orontes nsyria carchem adini melid kummuh harran khabur turabdin palmyra','Searched: Wikipedia articles on the PPNB and its sites')]});
A({id:'jarmo',c:'#4993a2',n:'Jarmo and the Zagros farmers',abbr:'Jarmo',tp:'p',f:-7100,t:-5000,cap:'Jarmo',fdr:CUL,lr:'Later layers belong to the Hassuna and Halaf periods',note:'Villages in the foothills of the Zagros that grew wheat and barley and kept goats and sheep. Jarmo, occupied from about 7100 BCE, had some twenty mud-walled houses at a time.',srcs:[100],
 frames:[F(-7100,-5000,'D',[100],'arrapha zamua luristan','Searched: Wikipedia articles on Jarmo and Ganj Dareh')]});
A({id:'catalhoyuk',c:'#632c4a',n:'Çatalhöyük',abbr:'Çatalhöyük',tp:'p',f:-7500,t:-5600,cap:'Çatalhöyük',fdr:CUL,lr:'The mound was gradually left; the last settlement ended about 5600 BCE',note:'A town of tightly packed mud-brick houses entered through the roof, with no streets, palaces or temples. The dead were buried under the floors and the walls carried paintings and bull horns.',srcs:[100],
 frames:[F(-7500,-5600,'D',[100],'konya','Searched: Wikipedia article. The Konya plain stands for the land used by the town and its neighbours.')]});
A({id:'khirokitia',c:'#538d3f',n:'Khirokitia culture (Cyprus)',abbr:'Khirokitia',tp:'p',f:-7000,t:-4000,cap:'Khirokitia',fdr:'Farmers who had come to the island by boat',lr:'The village was abandoned in the 6th millennium, briefly resettled, and left for good about 4000 BCE',note:'Cyprus was settled from the mainland by people who brought their crops and animals with them. Khirokitia, a walled village of round houses, is the best preserved site.',srcs:[100],
 frames:[F(-7000,-4000,'D',[100],'cyprus','Searched: Wikipedia article on Khirokitia. The island as a whole is shown.')]});
A({id:'yarmukian',c:'#5a56b3',n:'Yarmukian culture',abbr:'Yarmukian',tp:'p',f:-6400,t:-6000,cap:"Sha'ar HaGolan",fdr:'Followed the Pre-Pottery Neolithic B',lr:'Replaced by other pottery-making cultures about 6000 BCE',note:"One of the first cultures of the Levant to make pottery, decorated with bands of herringbone cuts. Its main site, Sha'ar HaGolan, has courtyard houses along paved streets and many clay figurines.",srcs:[100],
 frames:[F(-6400,-6000,'D',[100],'samaria galilee gilead judah ammon','Searched: Wikipedia article')]});
A({id:'hassuna',c:'#784c36',n:'Hassuna culture',abbr:'Hassuna',tp:'p',f:-6400,t:-5800,cap:'Tell Hassuna, Umm Dabaghiyah',fdr:CUL,lr:'Followed by the Halaf and Samarra cultures',note:'Farming villages in the rain-fed foothills of northern Mesopotamia, with adobe houses around open courtyards and painted pottery in place of earlier plain wares.',srcs:[100],
 frames:[F(-6400,-6100,'D',[100],'assur3 hatra khabur','Searched: Wikipedia article. It is dated only to "about 6000 BCE", so start and end are estimates.'),F(-6100,-5800,'D',[100],'assur3 hatra','Searched: Wikipedia article')]});
A({id:'halaf',c:'#49a280',n:'Halaf culture',abbr:'Halaf',tp:'p',f:-6100,t:-5100,cap:'Tell Halaf, Tell Brak, Arpachiyah',fdr:'Grew out of the pottery Neolithic of upper Mesopotamia',lr:'Merged into the Ubaid culture between about 5500 and 5100 BCE',note:'Known for thin, finely painted pottery that was traded across the region, round houses and stamp seals. Villages grew cereals without irrigation.',srcs:[100],
 frames:[F(-6100,-5800,'D',[100],'jazira adini carchem','Searched: Wikipedia article'),F(-5800,-5100,'D',[100],'jazira adini carchem amida kummuh assur3 hatra aleppo','Searched: Wikipedia article')]});
A({id:'samarra',c:'#5e2c63',n:'Samarra culture',abbr:'Samarra',tp:'p',f:-6000,t:-4800,cap:'Samarra, Tell es-Sawwan, Choga Mami',fdr:CUL,lr:'Merged into the Ubaid culture',note:'Farmers on the middle Tigris who dug some of the earliest known irrigation canals and so could live beyond the reach of reliable rain. Tell es-Sawwan was surrounded by a ditch.',srcs:[100],
 frames:[F(-6000,-4800,'D',[100],'eshnunna rapiqum','Searched: Wikipedia article, which dates it to about 5500 to 4800 BCE; the early start follows the overlap with Hassuna')]});
A({id:'ubaid',c:'#7d8d3f',n:'Ubaid culture',abbr:'Ubaid',tp:'p',f:-6500,t:-4000,cap:"Eridu, Tell el-'Oueili, Tepe Gawra",fdr:'The first known farmers of the southern plain',lr:'Passed into the Uruk period about 4000 BCE',note:'The first settlers of the southern Mesopotamian plain lived by irrigation, fishing and herding. At Eridu a small shrine was rebuilt again and again until it had become a large temple. The culture later spread north to the foothills.',srcs:[100],
 frames:[F(-6500,-5300,'D',[100],'ur uruk larsa lagash','Searched: Wikipedia articles on the Ubaid period and Eridu'),F(-5300,-4800,'D',[100],'south sealand','Searched: Wikipedia articles on the Ubaid period and Eridu'),F(-4800,-4000,'D',[100],'south sealand eshnunna der assur3 hatra khabur arrapha','Searched: Wikipedia article; northern Ubaid included')]});
A({id:'susiana',c:'#5685b3',n:'Susiana (early Susa)',abbr:'Susiana',tp:'p',f:-6000,t:-3700,cap:'Chogha Mish, then Susa',fdr:CUL,lr:'Drawn into the Uruk culture about 3700 BCE',note:'Farming plain at the foot of the Zagros. Chogha Mish was its largest place until Susa was founded, about 4200 BCE, with a high mud-brick platform and very fine painted beakers.',srcs:[106],
 frames:[F(-6000,-3700,'D',[106],'susa','Searched: Wikipedia articles on Elam and Susa; the start date is an estimate')]});
A({id:'uruk-period',c:'#783643',n:'Uruk culture',abbr:'Uruk',tp:'p',f:-4000,t:-3100,cap:'Uruk',fdr:'Followed the Ubaid culture',lr:'Its trading colonies were given up about 3100 BCE',note:'Villages turned into cities, and Uruk became the largest settlement in the world of its time. Officials began to keep accounts on clay tablets about 3300 BCE, the earliest writing known.',srcs:[100],
 frames:[F(-4000,-3700,'D',[100],'south sealand der','Searched: Wikipedia article on the Uruk period'),F(-3700,-3100,'D',[100],'south sealand der eshnunna susa adini','The area on the upper Euphrates stands for colonies such as Habuba Kabira. Searched: Wikipedia article on the Uruk period')]});
A({id:'tellbrak',c:'#49a250',n:'Tell Brak and Tepe Gawra',abbr:'Tell Brak',tp:'p',f:-4000,t:-3100,cap:'Tell Brak, Hamoukar, Tepe Gawra',fdr:CUL,lr:'Came under the influence of the Uruk colonies in the late 4th millennium BCE',note:'Northern Mesopotamia had towns of its own as early as the south. Tell Brak grew to a large settlement before 3500 BCE and is known for a temple full of small stone figures with staring eyes.',srcs:[105],
 frames:[F(-4000,-3100,'D',[105],'khabur assur3 hatra','Searched: Wikipedia article on Tell Brak')]});
A({id:'ghassulian',c:'#412c63',n:'Ghassulian culture',abbr:'Ghassulian',tp:'p',f:-4400,t:-3500,cap:'Teleilat el-Ghassul',fdr:CUL,lr:'Villages were abandoned between 3800 and 3500 BCE',note:'Copper Age farmers of the Jordan valley and the northern Negev. They cast copper with a skill unknown before in the region; the hoard of Nahal Mishmar holds more than 400 pieces.',srcs:[100],
 frames:[F(-4400,-3500,'D',[100],'canaan ammon moab','Searched: Wikipedia article')]});
A({id:'canaan-eb',c:'#8d733f',n:'Early Bronze Age Canaan',abbr:'Canaan',tp:'p',f:-3500,t:-2000,cap:'Many towns: Arad, Megiddo, Jericho, Bet Yerah',fdr:CUL,lr:'Most walled towns were abandoned about 2300 BCE; town life returned about 2000 BCE',note:'The first walled towns of the southern Levant traded oil and wine with Egypt. No state united them. After about 2300 BCE people lived mainly in villages and camps.',srcs:[116],
 frames:[F(-3500,-2000,'D',[116],'canaan ammon moab bashan','Searched: Wikipedia article on Canaan')]});
A({id:'shulaveri',c:'#56b3af',n:'Shulaveri-Shomu culture',abbr:'Shulaveri',tp:'p',f:-6000,t:-5000,cap:'Shulaveri, Shomu-Tepe, Aratashen',fdr:'The first farmers of the south Caucasus',lr:'Ended about 5000 BCE',note:'Villages of small round mud-brick houses on the middle Kura and in the plain of Ararat, with wheat, cattle and pigs. Traces of wine found at two of its sites are among the oldest known.',srcs:[117],
 frames:[F(-6000,-5000,'D',[117],'ararat',"Searched: Wikipedia article",{ps:[[[43.9,41],[44.7,41],[46.2,40.6],[46.6,41.3],[45.4,41.9],[44.2,41.9]]]})]});
A({id:'kura-araxes',c:'#783667',n:'Kura-Araxes culture',abbr:'Kura-Araxes',tp:'p',f:-3400,t:-2200,cap:'Shengavit, Kvatskhelebi',fdr:CUL,lr:'Followed by the Trialeti culture and others',note:'Herders and farmers of the south Caucasus with black burnished pottery and early bronze work. Their way of life spread to eastern Anatolia, north-west Iran and as far as the Jordan valley.',srcs:[117],
 frames:[F(-3400,-3000,'D',[117],'ararat kartli syunik erzurum','Searched: Wikipedia article'),F(-3000,-2200,'D',[117],'ararat kartli syunik erzurum van urmia azerb albania sophene erzincan','Searched: Wikipedia article; only the continuous area is shown')]});
A({id:'trialeti',c:'#72a249',n:'Trialeti-Vanadzor culture',abbr:'Trialeti',tp:'p',f:-2200,t:-1600,cap:'Known from burial mounds at Trialeti and Vanadzor',fdr:'Followed the Kura-Araxes culture',lr:'Replaced by the Lchashen-Metsamor culture',note:'Rich chiefs were buried under large mounds with four-wheeled wagons, gold and silver cups and painted pottery. Few settlements of these people have been found.',srcs:[117],
 frames:[F(-2200,-1600,'D',[117],'ararat kartli syunik','Searched: Wikipedia article')]});
A({id:'lchashen',c:'#2c3563',n:'Lchashen-Metsamor culture',abbr:'Lchashen',tp:'p',f:-1500,t:-900,cap:'Lchashen, Metsamor',fdr:CUL,lr:'Its lands were conquered by Urartu from the 9th century BCE on',note:'Hill forts with walls of great stones around Lake Sevan and in the plain of Ararat. The graves at Lchashen held wooden carts and chariots preserved in wet ground.',srcs:[117],
 frames:[F(-1500,-900,'D',[117],'ararat syunik','Searched: Wikipedia article on Kura-Araxes and its successors; extent from the two sites it is named after')]});
A({id:'jeitun',c:'#8d493f',n:'Jeitun culture',abbr:'Jeitun',tp:'p',f:-7200,t:-4500,cap:'Jeitun',fdr:'The first farmers of Central Asia',lr:'Followed by the culture of Anau and Namazga',note:'Small villages at the northern foot of the Kopet Dag, where streams from the mountains watered fields of wheat and barley at the edge of the desert.',srcs:[106],
 frames:[F(-7200,-4500,'D',[106],0,SITES,{ps:[[[56.2,38.6],[57.6,38.7],[59.4,38.1],[61,37.3],[61,36.7],[59.4,37.3],[57.8,37.9],[56.2,38.1]]]})]});
A({id:'proto-elamite',c:'#56b37d',n:'Proto-Elamite culture',abbr:'Proto-Elam',tp:'p',f:-3100,t:-2700,cap:'Susa, Anshan',fdr:'Formed when the Uruk network broke up',lr:'Susa turned back to Mesopotamia about 2700 BCE',note:'Tablets in a script that is still mostly unread have been found from Susa to the Helmand, more than 1,000 km to the east. The places shared accounts and seals; whether they had one ruler is unknown.',srcs:[106],
 frames:[F(-3100,-2700,'D',[106],'susa anshan isfahan','Searched: Wikipedia article on the Proto-Elamite period; eastern outposts are left out')]});
A({id:'helmand',c:'#643678',n:'Helmand civilisation',abbr:'Helmand',tp:'p',f:-3300,t:-2350,cap:'Shahr-e Sukhteh, Mundigak',fdr:CUL,lr:'Shahr-e Sukhteh burned about 2350 BCE; the region declined afterwards',note:'Two large towns, Shahr-e Sukhteh and Mundigak, led the lands along the Helmand river. Craftsmen worked lapis lazuli from Badakhshan for buyers farther west.',srcs:[106],
 frames:[F(-3300,-2350,'D',[106],'drangiana arachosia','Searched: Wikipedia article')]});
A({id:'jiroft',c:'#a2a249',n:'Jiroft culture',abbr:'Jiroft',tp:'p',f:-2900,t:-2200,cap:'Konar Sandal, near Jiroft',fdr:CUL,lr:'Declined towards the end of the 3rd millennium BCE',note:'Carved green stone vessels from the Halil valley were traded as far as Mesopotamia and the Gulf. Some scholars identify the area with Marhashi, a land that fought against the kings of Akkad.',srcs:[106],
 frames:[F(-2900,-2200,'D',[106],'carmania','Searched: Wikipedia article; start and end are estimates within the 3rd millennium BCE')]});
A({id:'bmac',c:'#2c5363',n:'Oxus civilisation (Bactria-Margiana)',abbr:'Oxus',tp:'p',f:-2250,t:-1700,cap:'Gonur Depe, Dashly, Sapalli',fdr:CUL,lr:'The large forts were given up about 1700 BCE',note:'Oasis towns with thick-walled, planned forts on the Murghab and the upper Oxus. Their seals, metalwork and small stone figures travelled to Iran, the Gulf and the Indus.',srcs:[106],
 frames:[F(-2250,-1700,'D',[106],'margiana bactria','Searched: Wikipedia article')]});
A({id:'hafit',c:'#8d3f60',n:'Hafit culture',abbr:'Hafit',tp:'p',f:-3200,t:-2600,cap:'Known from tombs on Jebel Hafit',fdr:CUL,lr:'Followed by the Umm an-Nar culture',note:'Beehive-shaped stone tombs on hill ridges mark the early Bronze Age of Oman and the Emirates. Mesopotamian pots found in them show trade across the Gulf.',srcs:[107],
 frames:[F(-3200,-2600,'D',[107],'magan','Searched: Wikipedia article')]});
A({id:'magan',c:'#62b356',n:'Magan (Umm an-Nar culture)',abbr:'Magan',f:-2600,t:-2000,cap:'Unknown; large sites at Umm an-Nar, Hili and Bat',fdr:'Unknown',lr:'Towns and long-distance trade declined about 2000 BCE',note:'The land of copper in Mesopotamian texts. Its people built round towers and large round tombs and shipped copper and hard dark stone to Sumer. Two kings of Akkad claimed to have defeated it.',srcs:[107],
 frames:[F(-2600,-2000,'D',[107],'magan','Searched: Wikipedia articles on Magan and Umm an-Nar')]});
A({id:'wadi-suq',c:'#413678',n:'Wadi Suq culture',abbr:'Wadi Suq',tp:'p',f:-2000,t:-1300,cap:'Known from graves and small settlements',fdr:'Followed the Umm an-Nar culture',lr:'Followed by the Iron Age villages with underground canals',note:'After the towers of Umm an-Nar were given up, settlements in Oman and the Emirates became fewer and simpler, but copper was still mined and goods still came by sea.',srcs:[107],
 frames:[F(-2000,-1300,'D',[107],'magan','Searched: Wikipedia article')]});

// ---------- Egypt before the pharaohs ----------
A({id:'fayum-a',c:'#a27249',n:'Faiyum A culture',abbr:'Faiyum A',tp:'p',f:-5200,t:-4300,cap:'Camps on the shore of Lake Moeris',fdr:'The first known farmers of Egypt',lr:'The lake camps were given up; later sites lie in the Delta',note:'People who fished in the Faiyum lake and stored wheat and barley in basket-lined pits, the earliest sure sign of farming in Egypt.',srcs:[101],
 frames:[F(-5200,-4300,'D',[101],0,'Searched: Wikipedia article on prehistoric Egypt; the end date is an estimate',{ps:[[[29.9,29.7],[30.9,29.7],[31.1,29.2],[30.6,29],[30,29.2]]]})]});
A({id:'merimde',c:'#2c6355',n:'Merimde culture',abbr:'Merimde',tp:'p',f:-4800,t:-4300,cap:'Merimde Beni Salama',fdr:CUL,lr:'Followed by the Buto-Maadi culture',note:'A large village on the western edge of the Delta with small huts, granaries and plain pottery. The dead were buried without rich goods, in contrast to Upper Egypt.',srcs:[101],
 frames:[F(-4800,-4300,'D',[101],'delta_w','Searched: Wikipedia article')]});
A({id:'badarian',c:'#8d3f8a',n:'Badarian culture',abbr:'Badarian',tp:'p',f:-4400,t:-4000,cap:'El-Badari',fdr:CUL,lr:'Passed into the Naqada culture about 4000 BCE',note:'The first farmers known in Upper Egypt. They are remembered for very thin black-topped red pots and for graves with ivory combs, slate palettes and a little copper.',srcs:[101],
 frames:[F(-4400,-4000,'D',[101],'asyut thinis','Searched: Wikipedia article. Badarian finds south of Thebes are left out.')]});
A({id:'naqada',c:'#94b356',n:'Naqada culture',abbr:'Naqada',tp:'p',f:-4000,t:-3200,cap:'Naqada, Hierakonpolis, Abydos',fdr:'Followed the Badarian culture',lr:'Grew into the first kingdoms of Upper Egypt, about 3200 BCE',note:'Villages along the Nile grew into towns with craftsmen and chiefs. Boats, hunts and battles appear on painted pots. By about 3300 BCE the culture had spread north to the Delta.',srcs:[101],
 frames:[F(-4000,-3500,'D',[101],'thinis thebes','Naqada I. Searched: Wikipedia articles on Naqada and the Amratian culture'),F(-3500,-3200,'D',[101],'asyut thinis thebes eleph hermop','Naqada II. Searched: Wikipedia articles on Naqada and the Gerzeh culture')]});
A({id:'buto-maadi',c:'#364e78',n:'Buto-Maadi culture',abbr:'Maadi',tp:'p',f:-4000,t:-3200,cap:'Maadi, Buto',fdr:CUL,lr:'Replaced by the Naqada culture from the south',note:'Villages of the Delta and the Cairo area that traded with Canaan. Maadi stored imported oil and wine and copper ore, and used donkeys for transport.',srcs:[101],
 frames:[F(-4000,-3200,'D',[101],'delta memphis','Searched: Wikipedia article on prehistoric Egypt')]});
A({id:'a-group',c:'#a24950',n:'A-Group (Lower Nubia)',abbr:'A-Group',tp:'p',f:-3800,t:-3000,cap:'Qustul, Sayala',fdr:CUL,lr:'Vanished about 3000 BCE after attacks by the first kings of Egypt',note:'Farmers and traders between the first and second cataracts, who passed gold, ivory and ebony from Africa to Egypt. Large tombs at Qustul belonged to powerful chiefs.',srcs:[101],
 frames:[F(-3800,-3000,'D',[101],'nubia1','Searched: Wikipedia article')]});
A({id:'c-group',c:'#2c6338',n:'C-Group (Lower Nubia)',abbr:'C-Group',tp:'p',f:-2400,t:-1550,cap:'Unknown',fdr:CUL,lr:'Became part of New Kingdom Egypt after about 1550 BCE',note:'Cattle herders who settled Lower Nubia when Old Kingdom Egypt withdrew. They stayed on under the forts of the Middle Kingdom and later under the kings of Kerma.',srcs:[101],
 frames:[F(-2400,-1953,'D',[101],'nubia1','Searched: Wikipedia article'),F(-1953,-1650,'D',[101],'nubia1','Under Egyptian garrisons. Searched: Wikipedia article',{ov:1}),F(-1650,-1550,'D',[101],'nubia1','Partly under Kerma. Searched: Wikipedia article')]});
A({id:'upper-egypt-early',c:'#663f8d',n:'Upper Egypt before unification',abbr:'Upper Egypt',f:-3200,t:-3100,cap:'Thinis (Abydos), Hierakonpolis',fdr:'Unknown; early kings include Iry-Hor and Ka',lr:'King Narmer ruled both parts of Egypt about 3100 BCE',note:'The first kings known by name were buried at Abydos. Their small ivory and bone labels carry the oldest Egyptian writing. Scholars call this time Dynasty 0 or Naqada III.',srcs:[101,108],
 frames:[F(-3200,-3100,'D',[101],'valley','Searched: Wikipedia articles on Naqada III and Upper Egypt')]});
A({id:'lower-egypt-early',c:'#b3a056',n:'Lower Egypt before unification',abbr:'Lower Egypt',f:-3200,t:-3100,cap:'Buto',fdr:'Unknown',lr:'United with Upper Egypt by King Narmer or his predecessors about 3100 BCE',note:'Later tradition spoke of a kingdom of the Delta with its seat at Buto and the red crown. Digging has found towns there, but no sure trace of one kingdom.',srcs:[101,108],
 frames:[F(-3200,-3100,'D',[101],'delta memphis','Searched: Wikipedia articles on Lower Egypt and prehistoric Egypt')]});

// ---------- Mesopotamia, 3rd millennium (Middle Chronology) ----------
A({id:'sumerian-city-states',drop:1});      // one block for two thousand years: replaced by the states below
A({id:'jemdet-nasr',c:'#367278',n:'Jemdet Nasr culture',abbr:'Jemdet Nasr',tp:'p',f:-3100,t:-2900,cap:'Uruk, Jemdet Nasr',fdr:'Followed the Uruk culture',lr:'Passed into the Early Dynastic period of city-states',note:'After the wide Uruk network broke up, southern Mesopotamia kept its towns, its temples and its writing. Sealings with the names of many cities show that they supported common shrines.',srcs:[100],
 frames:[F(-3100,-2900,'D',[100],'south sealand eshnunna','Searched: Wikipedia article on the Jemdet Nasr period')]});
A({id:'kish',c:'#a24980',n:'Kish',abbr:'Kish',f:-2900,t:-2334,cap:'Kish',fdr:'Etana in the Sumerian King List; Enmebaragesi, about 2700 BCE, is the first king known from his own inscriptions',lr:'Ur-Zababa; Sargon, said to have been his cup-bearer, founded Akkad about 2334 BCE',note:'The leading city of northern Babylonia. "King of Kish" became a title for rulers who claimed power over the whole land. King Mesilim drew the border between Lagash and Umma.',srcs:[102],
 frames:[F(-2900,-2334,'D',[102],'kish sippar','Akshak, a rival city on the Tigris, is included. Searched: Wikipedia articles on Kish and Akshak')]});
A({id:'uruk',c:'#3e632c',n:'Uruk',abbr:'Uruk',f:-2900,t:-2334,cap:'Uruk',fdr:'Legendary kings: Enmerkar, Lugalbanda, Gilgamesh',lr:'Lugalzagesi, defeated by Sargon of Akkad about 2334 BCE',note:'Uruk was still among the largest cities of Sumer. About 2400 BCE one king ruled both Uruk and Ur. Lugalzagesi of Umma, who made Uruk his seat, was the first to unite nearly all of Sumer.',srcs:[102],
 frames:[F(-2900,-2400,'D',[102],'uruk larsa','Searched: Wikipedia articles on Uruk and Larsa'),F(-2400,-2355,'D',[102],'uruk larsa ur','Lugalkiginedudu was king of Uruk and Ur. Searched: Wikipedia article on Uruk'),F(-2355,-2334,'C',[102],'sumer','Lugalzagesi, about 2355 to 2334 BCE, ruled the cities of Sumer')]});
A({id:'ur',c:'#3f428d',n:'Ur (First Dynasty)',abbr:'Ur',f:-2900,t:-2400,cap:'Ur',fdr:'Mesannepada, first king of the dynasty in the Sumerian King List',lr:'Came under the kings of Uruk about 2400 BCE',note:'A port near the head of the Gulf, on the trade route to Dilmun. Its royal graves, from about 2600 BCE, held gold, lapis lazuli and harps, and servants buried with their masters.',srcs:[102],
 frames:[F(-2900,-2400,'D',[102],'ur','With Eridu. Searched: Wikipedia articles on Ur and Eridu')]});
A({id:'lagash',c:'#b36d56',n:'Lagash',abbr:'Lagash',f:-2900,t:-2340,cap:'Lagash, then Girsu',fdr:'Ur-Nanshe, about 2500 BCE, founded its known dynasty',lr:'Urukagina, defeated by Lugalzagesi about 2340 BCE',note:'Fought neighbouring Umma for generations over the fields between them. King Eannatum, about 2450 BCE, claimed victories from Elam to Mari. Urukagina left one of the oldest known texts on legal and social reform.',srcs:[102],
 frames:[F(-2900,-2340,'C',[102],'lagash','Eannatum also held Ur, Uruk and Larsa for a time, which is not drawn')]});
A({id:'umma',c:'#367859',n:'Umma',abbr:'Umma',f:-2900,t:-2355,cap:'Umma',fdr:'Unknown; Ush and Enakalle are among its first known rulers',lr:'Lugalzagesi made Uruk his capital about 2355 BCE',note:'Rival of Lagash over water and the fields of the Gu\'edena. The border between the two is the earliest known to have been fixed by treaty and marked with stones.',srcs:[102],
 frames:[F(-2900,-2355,'C',[102],'umma','With Adab and Zabalam')]});
A({id:'nippur',c:'#9349a2',n:'Nippur',abbr:'Nippur',f:-2900,t:-2355,cap:'Nippur',fdr:'Unknown',lr:'Taken into the realm of Lugalzagesi about 2355 BCE',note:'The city of Enlil, chief god of Sumer. It never led an empire, but kings of other cities wanted its priests to confirm their rule. Shuruppak and Isin lay near by.',srcs:[102],
 frames:[F(-2900,-2355,'D',[102],'nippur isin','Searched: Wikipedia articles on Nippur, Isin and Shuruppak')]});
A({id:'diyala',c:'#5c632c',n:'Towns of the Diyala (Eshnunna, Tutub)',abbr:'Diyala',f:-2900,t:-2334,cap:'Eshnunna, Tutub (Khafajah)',fdr:'Unknown',lr:'Conquered by Akkad about 2334 BCE',note:'Several towns shared the valley of the Diyala east of the Tigris. A hoard of stone worshippers with large inlaid eyes was found under a temple floor at Eshnunna.',srcs:[104],
 frames:[F(-2900,-2334,'D',[104],'eshnunna','Searched: Wikipedia article on Eshnunna')]});
A({id:'mari',c:'#3f6c8d',n:'Mari',abbr:'Mari',f:-2900,t:-1759,cap:'Mari',fdr:'Founded as a planned round city about 2900 BCE',lr:'Zimri-Lim; Hammurabi of Babylon took the city in 1761 BCE and pulled down its walls about 1759 BCE',note:'Mari lived from the river trade between Syria and Babylonia and fought long wars with Ebla. The palace of its last king, with some 300 rooms, kept an archive of more than 20,000 tablets.',srcs:[105],
 frames:[F(-2900,-2300,'C',[105],'mari suhu'),
  F(-2300,-2190,'C',[105],'mari','Part of the Akkadian Empire, under governors',{ov:1}),
  F(-2190,-1830,'C',[105],'mari suhu','Ruled by military governors (shakkanakku) who acted as kings'),
  F(-1830,-1796,'C',[105],'mari','The Lim dynasty'),
  F(-1796,-1776,'C',[105],'mari','Under Shamshi-Adad I and his son Yasmah-Adad',{ov:1}),
  F(-1776,-1759,'C',[105],'mari suhu','Zimri-Lim, allied with Yamhad and Babylon')]});
A({id:'ebla',c:'#b35671',n:'Ebla',abbr:'Ebla',f:-2900,t:-1600,cap:'Ebla',fdr:'Unknown; its king list begins about 3000 BCE',lr:'Destroyed by the Hittite king Mursili I about 1600 BCE',note:'About 2400 BCE Ebla ruled much of northern Syria. Its palace burned down soon after and baked some 17,000 clay tablets, the oldest large archive known. The city was rebuilt twice but never regained that power.',srcs:[105],
 frames:[F(-2900,-2500,'D',[105],'ebla','Searched: Wikipedia article on Ebla'),F(-2500,-2300,'C',[105],'ebla aleppo hama amuq carchem adini','Greatest extent, with vassals'),
  F(-2300,-1600,'C',[105],'ebla','Second and third kingdoms; vassal of Yamhad from about 1800 BCE')]});
A({id:'nagar',c:'#367836',n:'Nagar',abbr:'Nagar',f:-2600,t:-2300,cap:'Nagar (Tell Brak)',fdr:'Unknown',lr:'Destroyed about 2300 BCE; Akkad then built a fort there',note:'The chief city of the Khabur plains, allied with Ebla by marriage. It bred costly donkey hybrids that pulled the wagons of kings before horses came into use.',srcs:[105],
 frames:[F(-2600,-2300,'D',[105],'khabur turabdin','Searched: Wikipedia article on Tell Brak')]});
A({id:'elam',c:'#6349a2',n:'Elam',abbr:'Elam',f:-2700,t:-539,cap:'Susa and Anshan',fdr:'The kings of Awan are the first dynasty known, before 2300 BCE',lr:'Susa was sacked by Ashurbanipal of Assyria about 646 BCE; small kingdoms lasted until the Persians took over in 539 BCE',note:'Elam joined the plain of Susa to the highlands of Fars and had its own language. Its armies helped destroy Ur in 2004 BCE and carried off the stele of Hammurabi in the 12th century BCE.',srcs:[106],
 frames:[F(-2700,-2300,'D',[106],'susa luristan anshan','Awan; its seat has not been found. Searched: Wikipedia article on Elam'),
  F(-2300,-2150,'C',[106],'luristan anshan','Susa was held by Akkad'),
  F(-2150,-2095,'C',[106],'susa luristan anshan','Puzur-Inshushinak'),
  F(-2095,-2028,'C',[106],'luristan anshan','Shimashki; Susa was held by the kings of Ur'),
  F(-2028,-1158,'C',[106],'susa luristan anshan','Rule of the sukkalmah, later the Middle Elamite kings'),
  F(-1158,-1120,'C',[106],'susa luristan anshan der eshnunna','Conquests of Shutruk-Nahhunte and his sons in Babylonia'),
  F(-1120,-1000,'C',[106],'susa anshan','After the defeat by Nebuchadnezzar I of Babylon'),
  F(-1000,-760,'D',[106],'susa anshan','Hardly any written sources. Searched: Wikipedia article on Elam'),
  F(-760,-646,'C',[106],'susa luristan','Neo-Elamite kings; Anshan passed to the Persians in the 7th century BCE'),
  F(-646,-539,'C',[106],'susa','Local kings after the Assyrian sack of Susa')]});
A({id:'akkadian-empire',c:'#634c2c',n:'Akkadian Empire',abbr:'Akkad',f:-2334,t:-2154,cap:'Akkad (site unknown, on the Tigris near Baghdad)',fdr:'Sargon',lr:'Shu-turul; the empire had broken up after the death of Shar-Kali-Sharri about 2193 BCE',note:'The first state to unite Sumer with lands far beyond it. Sargon put his daughter Enheduanna in charge of the moon temple at Ur; she is the first author known by name. Naram-Sin was the first king of Mesopotamia to call himself a god.',srcs:[103],
 frames:[F(-2334,-2300,'C',[103],'south sealand rapiqum eshnunna','Sargon after the defeat of Lugalzagesi'),
  F(-2300,-2254,'C',[103],'south sealand rapiqum tigris assur susa mari suhu','Conquests of Sargon and his sons'),
  F(-2254,-2193,'C',[103],'south sealand rapiqum tigris assur3 susa mari suhu khabur turabdin hatra','Greatest extent, under Naram-Sin'),
  F(-2193,-2154,'C',[103],'akkad rapiqum eshnunna nippur','The last kings held little more than the land around Akkad')]});
A({id:'gutian-dynasty',c:'#3f8d83',n:'Gutian dynasty',abbr:'Gutians',f:-2193,t:-2119,cap:'Adab',fdr:'Unknown; mountain people from the Zagros',lr:'Tirigan, defeated by Utu-hengal of Uruk about 2119 BCE',note:'Sumerian texts call them wild people who ruined the land. They had in fact lived in Mesopotamia for generations before they held parts of it after the fall of Akkad.',srcs:[103],
 frames:[F(-2193,-2154,'D',[103],'zamua arrapha umma','Searched: Wikipedia articles on the Gutians and Adab'),F(-2154,-2119,'D',[103],'zamua arrapha umma nippur isin akkad eshnunna','Searched: Wikipedia articles on the Gutians and Adab. How far they really ruled is unknown.')]});
A({id:'lagash-2',c:'#b356a4',n:'Lagash (Second Dynasty)',abbr:'Lagash',f:-2193,t:-2110,cap:'Girsu',fdr:'Lugal-ushumgal and Ur-Ningirsu I are among its first rulers',lr:'Nam-mahani; Lagash came under Ur-Nammu of Ur about 2110 BCE',note:'Independent and rich while the rest of the land was divided. Many dark stone statues of its ruler Gudea survive; his inscriptions name timber, copper and stone brought from distant lands for his temples.',srcs:[102],
 frames:[F(-2193,-2110,'C',[102],'lagash')]});
A({id:'uruk-5',c:'#597836',n:'Uruk (Fourth and Fifth Dynasties)',abbr:'Uruk',f:-2193,t:-2112,cap:'Uruk',fdr:'Ur-nigin',lr:'Utu-hengal, about 2112 BCE; his governor Ur-Nammu became king at Ur',note:'Uruk became independent as Akkad fell. Utu-hengal drove out the Gutian king Tirigan and claimed the kingship of Sumer, but his reign lasted only a few years.',srcs:[102,103],
 frames:[F(-2193,-2119,'D',[103],'uruk larsa ur','Searched: Wikipedia articles on Uruk and the Gutian dynasty'),F(-2119,-2112,'C',[103],'uruk larsa ur umma nippur isin akkad','Utu-hengal')]});
A({id:'ur-iii',c:'#495fa2',n:'Third Dynasty of Ur',abbr:'Ur III',f:-2112,t:-2004,cap:'Ur',fdr:'Ur-Nammu',lr:'Ibbi-Sin, carried off when Elam and its allies took Ur in 2004 BCE',note:'A tightly run state that left more than 100,000 clay records of rations, herds and labour. Ur-Nammu issued the oldest law collection that survives and began the great stepped temple tower of Ur.',srcs:[103],
 frames:[F(-2112,-2095,'C',[103],'south sealand','Ur-Nammu'),
  F(-2095,-2028,'C',[103],'babylonia tigris susa assur arbela','Greatest extent, under Shulgi and his sons'),
  F(-2028,-2017,'C',[103],'south sealand assur','Susa and Eshnunna broke away under Ibbi-Sin'),
  F(-2017,-2004,'C',[103],'ur uruk lagash sealand umma','Ishbi-Erra had made himself king at Isin')]});

// ---------- Mesopotamia and Syria, 2nd millennium ----------
var NIPPUR='Nippur passed back and forth between Isin and Larsa: Gungunum took it by about 1914 BCE, his 19th year, and Rim-Sin I for good about 1802 BCE';
A({id:'isin',c:'#c9902f',n:'Isin',abbr:'Isin',f:-2017,t:-1794,cap:'Isin',fdr:'Ishbi-Erra, a former official of Ur',lr:'Damiq-ilishu, defeated by Rim-Sin I of Larsa in 1794 BCE',note:'Its kings saw themselves as heirs of Ur, kept its titles and sponsored scribes at Nippur. King Lipit-Ishtar issued a law code about 1930 BCE. The loss of Ur to Larsa broke its power.',srcs:[104],
 frames:[F(-2017,-2004,'C',[104],'isin nippur akkad'),F(-2004,-1924,'C',[104],'isin nippur akkad ur uruk umma sealand','After Ishbi-Erra drove the Elamites from Ur'),F(-1924,-1914,'C',[104],'isin nippur akkad uruk','Larsa had taken Ur'),
  F(-1914,-1894,'C',[104],'isin nippur akkad uruk',NIPPUR,{ov:1}),F(-1894,-1860,'C',[104],'isin nippur uruk',NIPPUR,{ov:1}),F(-1860,-1802,'C',[104],'isin nippur',NIPPUR,{ov:1}),
  F(-1802,-1794,'C',[104],'isin','After the final loss of Nippur')]});
A({id:'larsa',c:'#3f8d59',n:'Larsa',abbr:'Larsa',f:-2025,t:-1763,cap:'Larsa',fdr:'Naplanum; Gungunum (from 1932 BCE) made it a great power',lr:'Rim-Sin I, defeated by Hammurabi in 1763 BCE',note:'A dynasty of Amorite origin that grew rich on canals and the Gulf trade. Rim-Sin I ruled for about 60 years, the longest reign known from Mesopotamia, and ended the kingdom of Isin.',srcs:[104],
 frames:[F(-2025,-2004,'C',[104],'larsa'),F(-2004,-1924,'C',[104],'larsa lagash','At first under the kings of Isin'),F(-1924,-1914,'C',[104],'larsa ur lagash umma sealand','Gungunum took Ur about 1924 BCE'),
  F(-1914,-1802,'C',[104],'larsa ur lagash umma sealand nippur',NIPPUR),F(-1802,-1794,'C',[104],'larsa ur lagash umma uruk sealand nippur','Rim-Sin I took Uruk and Nippur'),F(-1794,-1763,'C',[104],'larsa ur lagash umma uruk isin nippur sealand','Greatest extent, under Rim-Sin I')]});
A({id:'uruk-6',c:'#9056b3',n:"Uruk (Sin-kashid's dynasty)",abbr:'Uruk',f:-1860,t:-1802,cap:'Uruk',fdr:'Sin-kashid',lr:'Taken by Rim-Sin I of Larsa about 1802 BCE',note:'While Isin and Larsa fought, Uruk had its own kings again. Sin-kashid built a large palace there and married a daughter of the king of Babylon.',srcs:[102,104],
 frames:[F(-1860,-1802,'C',[102],'uruk')]});
A({id:'eshnunna',c:'#787236',n:'Eshnunna',abbr:'Eshnunna',f:-2028,t:-1762,cap:'Eshnunna',fdr:'Shu-iliya, son of the last governor for Ur',lr:'Silli-Sin; taken by Hammurabi of Babylon in 1762 BCE',note:'Controlled the Diyala valley and the road to Iran. It was one of the strongest states of its time and left a law code older than that of Hammurabi.',srcs:[104],
 frames:[F(-2028,-1850,'C',[104],'eshnunna der'),F(-1850,-1762,'C',[104],'eshnunna der arrapha rapiqum','Expansion under Ipiq-Adad II and his successors')]});
A({id:'upper-mesopotamia',c:'#498fa2',n:'Kingdom of Upper Mesopotamia',abbr:'Shamshi-Adad',f:-1809,t:-1762,cap:'Ekallatum, then Shubat-Enlil (Tell Leilan)',fdr:'Shamshi-Adad I',lr:'Broke up after his death about 1776 BCE; his son Ishme-Dagan kept Ekallatum and Assur for a while',note:'Shamshi-Adad, an Amorite, took Assur and then all the land between the Tigris and the Euphrates. He set one son over Ekallatum and the other over Mari; many of his letters to them survive.',srcs:[105,113],
 frames:[F(-1809,-1796,'C',[105],'assur3 hatra khabur turabdin'),F(-1796,-1776,'C',[105],'assur3 hatra khabur turabdin mari suhu','With Mari, under his son Yasmah-Adad'),F(-1776,-1762,'C',[105],'assur hatra nineveh','Ishme-Dagan')]});
A({id:'hana',c:'#632c47',n:'Khana (Terqa)',abbr:'Khana',f:-1700,t:-1500,cap:'Terqa',fdr:'Unknown',lr:'Came under Mitanni about 1500 BCE',note:'After Babylon lost the middle Euphrates, Terqa became the seat of small local kings who ruled the old land of Mari. Their dates and order are uncertain.',srcs:[105],
 frames:[F(-1700,-1500,'D',[105],'mari suhu','Searched: Wikipedia articles on Mari and Yamhad')]});
A({id:'yamhad',c:'#4f8d3f',n:'Yamhad',abbr:'Yamhad',f:-1810,t:-1524,cap:'Halab (Aleppo)',fdr:'Sumu-Epuh',lr:'Weakened by the Hittites, who destroyed Halab about 1600 BCE; Mitanni ended the restored kingdom about 1524 BCE',note:'The strongest kingdom of Syria in the 18th century BCE. An official wrote that twenty kings followed Yarim-Lim of Yamhad, more than followed Hammurabi of Babylon.',srcs:[105],
 frames:[F(-1810,-1780,'C',[105],'aleppo amuq carchem'),F(-1780,-1595,'C',[105],'aleppo amuq carchem adini harran','With vassal kingdoms; Ebla, Ugarit and Alalakh also followed its king'),F(-1595,-1524,'C',[105],'aleppo amuq','Restored after the Hittite raids')]});
A({id:'qatna',c:'#5e56b3',n:'Qatna',abbr:'Qatna',f:-2000,t:-1340,cap:'Qatna',fdr:'Unknown; Amut-pi\'el I, late 19th century BCE, is the first known king',lr:'Idanda is the last king known from its archive; the Hittites destroyed the city about 1340 BCE',note:'Lay on the road from Mesopotamia to the coast and ruled the middle Orontes. Its palace was the largest of its time in the Levant; a royal tomb below it was found untouched in 2002.',srcs:[105],
 frames:[F(-2000,-1500,'C',[105],'homs hama palmyra','At its height Qatna also led parts of the southern Levant'),F(-1500,-1340,'C',[105],'homs hama','Under Mitanni, at times under Egypt')]});
A({id:'ugarit',c:'#784e36',n:'Ugarit',abbr:'Ugarit',f:-1900,t:-1185,cap:'Ugarit',fdr:'Yaqarum, by later royal tradition',lr:'Ammurapi; the city was destroyed about 1185 BCE and never rebuilt',note:'A trading port that dealt with Egypt, Cyprus, the Hittites and the Aegean. Its scribes wrote in an alphabet of 30 wedge-shaped signs. From about 1350 BCE its kings paid tribute to the Hittites.',srcs:[105],
 frames:[F(-1900,-1185,'C',[105],'ugarit')]});
A({id:'canaan-mb',c:'#49a284',n:'City-states of Canaan',abbr:'Canaan',f:-2000,t:-1457,cap:'Many: Hazor, Megiddo, Shechem, Jerusalem, Ashkelon',fdr:'Unknown',lr:'Thutmose III of Egypt won the battle of Megiddo about 1457 BCE and made the cities vassals',note:'Each walled city had its own king. Hazor was by far the largest. Migrants and merchants from here settled in the eastern Nile Delta, where some became the Hyksos kings of Egypt.',srcs:[116],
 frames:[F(-2000,-1457,'C',[116],'canaan ammon moab damascene')]});
A({id:'byblos',c:'#602c63',n:'Byblos and the coastal cities',abbr:'Byblos',f:-3000,t:-1457,cap:'Byblos',fdr:'Unknown',lr:'Became vassals of Egypt under Thutmose III, about 1457 BCE',note:'Byblos shipped cedar wood to Egypt from the time of the first pharaohs. Its rulers in the 19th and 18th centuries BCE used Egyptian titles and were buried with Egyptian gifts.',srcs:[116],
 frames:[F(-3000,-1457,'C',[116],'phoenicia')]});
A({id:'dilmun',c:'#798d3f',n:'Dilmun',abbr:'Dilmun',f:-3000,t:-1300,cap:"Qal'at al-Bahrain",fdr:'Unknown',lr:'Ruled by governors of the Kassite kings of Babylon by the 14th century BCE',note:'The trading land of the Gulf, between Mesopotamia, Magan and the Indus. Sumerian poems describe it as pure and free of sickness. Bahrain has thousands of burial mounds from its best time, after 2050 BCE.',srcs:[107],
 frames:[F(-3000,-2050,'D',[107],'gerrha','Centred on the Arabian mainland. Searched: Wikipedia article on Dilmun'),F(-2050,-1300,'C',[107],'gerrha','Centred on Bahrain')]});
A({id:'first-sealand-dynasty',c:'#5681b3',n:'First Sealand Dynasty',abbr:'Sealand',f:-1732,t:-1475,cap:'Unknown',fdr:'Ilum-ma-ili',lr:'Ea-gamil, defeated by the Kassite Ulamburiash about 1475 BCE',note:'Rebels who held the marshes and old cities of the south after Babylon lost control of them. Most of its kings are little more than names in lists.',srcs:[104],
 frames:[F(-1732,-1475,'C',[104],'sealand ur lagash larsa uruk umma')]});
A({id:'babylonia',c:'#783641',n:'Babylonia',abbr:'Babylon',f:-1894,t:-729,cap:'Babylon; Dur-Kurigalzu under some Kassite kings',fdr:'Sumu-abum',lr:'Nabu-mukin-zeri; Tiglath-Pileser III of Assyria took the throne of Babylon in 729 BCE',note:'Hammurabi (1792 to 1750 BCE) turned a small city-state into the main power of Mesopotamia and had his laws cut in stone. Kassite kings, from the Zagros region, later ruled for more than 400 years.',srcs:[104],
 frames:[F(-1894,-1830,'C',[104],'kish'),F(-1830,-1762,'C',[104],'kish sippar'),
  F(-1762,-1759,'C',[104],'babylonia eshnunna der','Hammurabi defeated Larsa in 1763 and Eshnunna in 1762 BCE'),
  F(-1759,-1732,'C',[104],'babylonia eshnunna der mari suhu','Greatest extent, under Hammurabi and Samsu-iluna; Assur was also subject for some years'),
  F(-1732,-1700,'C',[104],'akkad nippur isin rapiqum eshnunna der mari suhu','The south was lost to the Sealand'),
  F(-1700,-1595,'C',[104],'akkad nippur isin rapiqum eshnunna der'),
  F(-1595,-1475,'C',[104],'akkad nippur isin rapiqum eshnunna der','The Hittites sacked Babylon in 1595 BCE; Kassite kings took over, at first poorly known'),
  F(-1475,-1225,'C',[104],'babylonia eshnunna der','Kassite Babylonia'),
  F(-1225,-1216,'C',[104,113],'babylonia eshnunna der','Conquered by Tukulti-Ninurta I of Assyria',{ov:1}),
  F(-1216,-1158,'C',[104],'babylonia eshnunna der'),
  F(-1158,-1120,'C',[104],'babylonia','The Kassite dynasty fell to Elam about 1155 BCE; the kings of Isin followed'),
  F(-1120,-1020,'C',[104],'babylonia eshnunna der','After the victory of Nebuchadnezzar I over Elam'),
  F(-1020,-729,'C',[104],'babylonia der','Weak kings; Aramaean and Chaldaean tribes held much of the land')]});
A({id:'assyria',c:'#49a254',n:'Assyria (Old and Middle)',abbr:'Assyria',f:-2025,t:-911,cap:'Assur; Kar-Tukulti-Ninurta for a few years',fdr:'Puzur-Ashur I',lr:'Continued as the Neo-Assyrian Empire from the reign of Adad-nirari II, 911 BCE',note:'Began as the trading city of Assur, whose merchants took tin and cloth to Anatolia by donkey. After two centuries in the shadow of larger states, Ashur-uballit I (about 1363 BCE) made it a great power.',srcs:[113],
 frames:[F(-2025,-1809,'C',[113],'assur','The city of Assur'),
  F(-1809,-1762,'C',[113],'assur','Part of the kingdom of Shamshi-Adad I and his son, whom the king list counts as kings of Assyria',{ov:1}),
  F(-1762,-1450,'C',[113],'assur','Poorly known local kings; at first under Babylon'),
  F(-1450,-1363,'C',[112,113],'assur','Subject to Mitanni',{ov:1}),
  F(-1363,-1300,'C',[113],'assur3 arrapha','Ashur-uballit I and his successors'),
  F(-1300,-1263,'C',[113],'assur3 arrapha hatra khabur turabdin','Conquests of Adad-nirari I'),
  F(-1263,-1225,'C',[113],'assur3 arrapha hatra jazira amida adini','Shalmaneser I and Tukulti-Ninurta I ended Mitanni'),
  F(-1225,-1216,'C',[113],'assur3 arrapha hatra jazira amida adini babylonia eshnunna der','Tukulti-Ninurta I held Babylon'),
  F(-1216,-1115,'C',[113],'assur3 arrapha hatra khabur turabdin'),
  F(-1115,-1050,'C',[113],'assur3 arrapha hatra jazira amida shubria mari','Tiglath-Pileser I reached the Mediterranean on campaign'),
  F(-1050,-935,'C',[113],'assur3','Loss of the west to the Aramaeans'),
  F(-935,-911,'C',[113],'assur3 arrapha','First reconquests under Ashur-dan II')]});

// ---------- Egypt (conventional chronology) ----------
A({id:'early-dynastic-period-of-egypt',c:'#432c63',n:'Egypt (Early Dynastic Period)',abbr:'Egypt',f:-3100,t:-2686,cap:'Memphis; royal tombs also at Abydos',fdr:'Narmer or Aha, identified with the Menes of later lists',lr:"Khasekhemwy, last king of the Second Dynasty; his successor Djoser belongs to the Third",note:'The First and Second Dynasties. One king ruled the Nile from the Delta to the first cataract, wine and oil jars were stamped with his name, and writing spread among officials.',srcs:[108],
 frames:[F(-3100,-2686,'C',[108],'egypt')]});
A({id:'old-kingdom-of-egypt',c:'#8d763f',n:'Egypt (Old Kingdom)',abbr:'Egypt',f:-2686,t:-2160,cap:'Memphis',fdr:'Djoser, Third Dynasty',lr:'Royal power faded after the very long reign of Pepi II; the short-lived kings of the Seventh and Eighth Dynasties lost the provinces about 2160 BCE',note:'The age of the great pyramids. Djoser had the first one built in steps at Saqqara; Khufu, Khafre and Menkaure followed at Giza. Expeditions fetched copper from Sinai, cedar from Byblos and gold from Nubia.',srcs:[108],
 frames:[F(-2686,-2160,'C',[108],'egypt sinai eastdes','Sinai and the eastern desert were visited for copper and stone rather than settled')]});
A({id:'lower-egypt',c:'#56b3b3',n:'Egypt under Herakleopolis (Ninth and Tenth Dynasties)',abbr:'Herakleopolis',f:-2160,t:-2040,cap:'Herakleopolis',fdr:'Khety I (Meryibre)',lr:'Unknown successor of Merikare, defeated by Mentuhotep II of Thebes about 2040 BCE',note:'When the Old Kingdom broke up, the governors of Herakleopolis took the title of king and held the north. They fought Thebes for about a century, mostly around Abydos and Asyut.',srcs:[108,109],
 frames:[F(-2160,-2130,'D',[109],'egypt','Control of the south was thin. Searched: Wikipedia articles on the First Intermediate Period and the Tenth Dynasty'),F(-2130,-2040,'C',[109],'delta memphis hermop asyut')]});
A({id:'upper-egypt',c:'#783664',n:'Theban Kingdom (Eleventh Dynasty)',abbr:'Thebes',f:-2130,t:-2040,cap:'Thebes',fdr:'Intef I (Sehertawy), son of the governor Mentuhotep',lr:'Reunited Egypt under Mentuhotep II about 2040 BCE',note:'Governors of Thebes who made themselves kings of the south. Intef II ruled for almost fifty years and pushed the border north past Abydos.',srcs:[108,109],
 frames:[F(-2130,-2040,'C',[109],'thinis thebes eleph')]});
A({id:'middle-kingdom-of-egypt',c:'#6ea249',n:'Egypt (Middle Kingdom)',abbr:'Egypt',f:-2040,t:-1650,cap:'Thebes, then Itjtawy near the Faiyum',fdr:'Mentuhotep II',lr:'The Thirteenth Dynasty lost the Delta about 1725 BCE and the rest of the north about 1650 BCE',note:'Reunited Egypt drained part of the Faiyum for fields, and later Egyptians regarded its literature as classic. Senusret III built a chain of mud-brick forts at the second cataract to control Nubia.',srcs:[108],
 frames:[F(-2040,-1953,'C',[108],'egypt sinai eastdes'),F(-1953,-1725,'C',[108],'egypt sinai eastdes nubia1','Lower Nubia was held by forts from the reign of Senusret I'),F(-1725,-1650,'C',[108,109],'memphis valley eastdes nubia1','Thirteenth Dynasty; the Delta had its own kings')]});
A({id:'hyksos',drop:1});                     // the Hyksos kings are the Fifteenth Dynasty below
A({id:'fourteenth-dynasty-of-egypt',c:'#2c3363',n:'Fourteenth Dynasty of Egypt',abbr:'14th Dynasty',f:-1725,t:-1650,cap:'Xois or Avaris',fdr:'Yakbim Sekhaenre or Nehesy',lr:'Replaced by the Hyksos about 1650 BCE',note:'Kings of the Delta at the time of the Thirteenth Dynasty. Many of their names are not Egyptian but from the Levant. The start is debated and may be as early as about 1805 BCE.',srcs:[109],
 frames:[F(-1725,-1650,'C',[109],'delta')]});
A({id:'fifteenth-dynasty-of-egypt',c:'#8d4c3f',n:'Hyksos (Fifteenth Dynasty)',abbr:'Hyksos',f:-1650,t:-1540,cap:'Avaris',fdr:'Salitis',lr:'Khamudi; Ahmose I of Thebes took Avaris about 1540 BCE',note:'"Rulers of foreign lands", from families that had come from Canaan. They held the Delta and Middle Egypt and exchanged letters with Kush. Horse and chariot came into use in Egypt in their time.',srcs:[109],
 frames:[F(-1650,-1550,'C',[109],'delta memphis hermop asyut','South to Cusae; before about 1580 BCE they may have held Thebes for a short time'),F(-1550,-1540,'C',[109],'delta memphis','Last years, during the war with Kamose and Ahmose I')]});
A({id:'sixteenth-dynasty-of-egypt',c:'#56b381',n:'Sixteenth Dynasty of Egypt',abbr:'16th Dynasty',f:-1650,t:-1580,cap:'Thebes',fdr:'Unknown; its first name is lost in the Turin king list',lr:'Fell about 1580 BCE, perhaps to a Hyksos attack',note:'Native kings who held only the region of Thebes. They were at war with the Hyksos, and one stela speaks of famine in the city.',srcs:[109],
 frames:[F(-1650,-1580,'C',[109],'thebes eleph')]});
A({id:'abydos-dynasty',c:'#673678',n:'Abydos Dynasty',abbr:'Abydos',f:-1650,t:-1600,cap:'Abydos',fdr:'Unknown',lr:'Disappeared about 1600 BCE',note:'A line of local kings whose existence was only suggested in 1997. In 2014 the tomb of one of them, Senebkay, was found at Abydos; he had died in battle.',srcs:[109],
 frames:[F(-1650,-1600,'D',[109],'thinis','Whether this dynasty existed is debated. Searched: Wikipedia article')]});
A({id:'seventeenth-dynasty-of-egypt',c:'#9ea249',n:'Seventeenth Dynasty of Egypt',abbr:'17th Dynasty',f:-1600,t:-1550,cap:'Thebes',fdr:'Rahotep',lr:'Kamose; his brother Ahmose I reunited Egypt and is counted as the first king of the Eighteenth Dynasty',note:'Theban kings who began the war against the Hyksos. The skull of Seqenenre Tao shows axe wounds that he probably received in it.',srcs:[109],
 frames:[F(-1600,-1580,'C',[109],'thinis','The date of the start is uncertain by about twenty years'),F(-1580,-1550,'C',[109],'thinis thebes eleph')]});
A({id:'new-kingdom-of-egypt',c:'#2c5063',n:'Egypt (New Kingdom)',abbr:'Egypt',f:-1550,t:-1077,cap:'Thebes, Memphis; Akhetaten under Akhenaten; Pi-Ramesses from about 1280 BCE',fdr:'Ahmose I',lr:'Ramesses XI, died about 1077 BCE; by then the high priests of Amun ruled the south',note:'Egypt at its widest, from the fourth cataract to Syria. Hatshepsut, Thutmose III, Akhenaten, Tutankhamun and Ramesses II all belong to this time. The peace with the Hittites (about 1259 BCE) is the oldest treaty with both versions preserved.',srcs:[108],
 frames:[F(-1550,-1540,'C',[108],'valley eastdes oases','Ahmose I, before the capture of Avaris'),
  F(-1540,-1500,'C',[108],'egypt deserts nubia1'),
  F(-1500,-1457,'C',[108],'egypt deserts nubia1 nubia2 nubia3','Thutmose I destroyed Kerma and reached Kurgus'),
  F(-1457,-1420,'C',[108],'egypt deserts nubia1 nubia2 nubia3 canaan transjordan damascene phoenicia homs','Conquests of Thutmose III after the battle of Megiddo; he also crossed the Euphrates',{cut:['qatna']}),
  F(-1420,-1340,'C',[108],'egypt deserts nubia1 nubia2 nubia3 canaan transjordan damascene phoenicia'),
  F(-1340,-1150,'C',[108],'egypt deserts nubia1 nubia2 nubia3 canaan transjordan damascene phoenicia','Qadesh and Amurru were lost to the Hittites',{cut:['amurru']}),
  F(-1150,-1077,'C',[108],'egypt deserts nubia1 nubia2 nubia3','Canaan was given up in the time of Ramesses VI')]});
A({id:'amun-priests',c:'#8d3f5c',n:'High Priests of Amun at Thebes',abbr:'Thebes',f:-1077,t:-943,cap:'Thebes',fdr:'Herihor and Piankh',lr:'Psusennes III, or Iuput, son of King Shoshenq I, who was put in the office about 943 BCE',note:'Generals who were also chief priests ran the south while kings sat at Tanis; the two families married each other. The priests hid the mummies of the great pharaohs in one tomb, found in 1881.',srcs:[109],
 frames:[F(-1077,-943,'C',[109],'valley eastdes oases')]});
A({id:'twenty-first-dynasty-of-egypt',c:'#5eb356',n:'Twenty-first Dynasty of Egypt',abbr:'21st Dynasty',f:-1077,t:-943,cap:'Tanis',fdr:'Smendes',lr:'Psusennes II',note:'Kings at Tanis in the Delta who were recognised in the whole country but ruled little beyond the north. The untouched tomb of Psusennes I held a silver coffin and a gold mask.',srcs:[108,109],
 frames:[F(-1077,-943,'C',[109],'delta memphis sinai')]});
A({id:'twenty-second-dynasty-of-egypt',c:'#433678',n:'Twenty-second Dynasty of Egypt',abbr:'22nd Dynasty',f:-943,t:-716,cap:'Bubastis, Tanis',fdr:'Shoshenq I',lr:'Osorkon IV, who sent horses to Sargon II of Assyria in 716 BCE',note:'A family of Libyan chiefs settled in the Delta. Shoshenq I campaigned in Israel and Judah about 925 BCE and is probably the Shishak of the Bible. Egypt later split among several kings.',srcs:[108,109],
 frames:[F(-943,-837,'C',[109],'egypt deserts'),F(-837,-754,'C',[109],'delta memphis hermop sinai','Thebes had its own line of kings'),F(-754,-732,'C',[109],'delta memphis hermop sinai'),F(-732,-716,'C',[109],'delta_e sinai','Tanis and Bubastis only')]});
A({id:'twenty-third-dynasty-of-egypt',c:'#a27549',n:'Twenty-third Dynasty of Egypt',abbr:'23rd Dynasty',f:-837,t:-754,cap:'Thebes, Herakleopolis',fdr:'Takelot II, or Pedubast I',lr:'Rudamun; Kush took over Thebes about 754 BCE',note:'Kings of Libyan descent in Upper Egypt, related to the Twenty-second Dynasty. Scholars do not agree on who belongs to it or where each king ruled.',srcs:[109],
 frames:[F(-837,-754,'C',[109],'asyut thinis thebes eleph eastdes oases')]});
A({id:'twenty-fourth-dynasty-of-egypt',c:'#2c6357',n:'Twenty-fourth Dynasty of Egypt (Sais)',abbr:'Sais',f:-732,t:-720,cap:'Sais',fdr:'Tefnakht',lr:'Bakenranef, killed by Shabaka of Kush about 720 BCE according to Manetho',note:'Tefnakht of Sais united the western Delta and took Memphis, but was beaten by Piye of Kush about 728 BCE. He kept his city and later called himself king.',srcs:[109],
 frames:[F(-732,-720,'C',[109],'delta_w memphis')]});
A({id:'twenty-fifth-dynasty-of-egypt',c:'#8d3f86',n:'Twenty-fifth Dynasty of Egypt (Kushites)',abbr:'25th Dynasty',f:-754,t:-656,cap:'Napata, Memphis',fdr:'Kashta; Piye conquered Egypt about 728 BCE',lr:'Tantamani withdrew to Nubia after the Assyrians sacked Thebes in 663 BCE; Thebes accepted Psamtik I in 656 BCE',note:'Kings of Kush who ruled Egypt as pharaohs, restored old temples and built the first pyramids in Nubia. Taharqa fought off one Assyrian attack in 674 BCE and lost Memphis in the next.',srcs:[108,109],
 frames:[F(-754,-728,'C',[109],'asyut thinis thebes eleph eastdes oases nubia1 nubia2','The homeland around Napata is shown with Kush'),F(-728,-720,'C',[109],'hermop asyut thinis thebes eleph eastdes oases nubia1 nubia2','After the campaign of Piye'),F(-720,-716,'C',[109],'delta_w memphis valley eastdes oases nubia1 nubia2','Shabaka'),F(-716,-671,'C',[109],'egypt deserts nubia1 nubia2'),F(-671,-664,'C',[109],'valley eastdes oases nubia1 nubia2','Assyria held Memphis and the Delta, with interruptions'),F(-664,-656,'C',[109],'thinis thebes eleph nubia1 nubia2','Tantamani')]});
A({id:'assyrian-egypt',drop:1});             // part of the Neo-Assyrian Empire
A({id:'twenty-sixth-dynasty-of-egypt',c:'#90b356',n:'Twenty-sixth Dynasty of Egypt (Saite)',abbr:'26th Dynasty',f:-664,t:-525,cap:'Sais',fdr:'Psamtik I, son of Necho I',lr:'Psamtik III, defeated by Cambyses II of Persia in 525 BCE',note:'Set up by Assyria, the kings of Sais soon ruled all Egypt on their own. They hired Greek soldiers and let Greek merchants settle at Naukratis. Necho II began a canal from the Nile to the Red Sea.',srcs:[108,110],
 frames:[F(-664,-656,'C',[110],'delta memphis hermop','At first under Assyrian protection'),F(-656,-609,'C',[110],'egypt deserts siwa'),F(-609,-605,'C',[110],'egypt deserts siwa canaan -negev phoenicia damascene orontes','Necho II held the Levant until the battle of Carchemish',{cut:['kingdom-of-judah','edom','ammon']}),F(-605,-570,'C',[110],'egypt deserts siwa'),F(-570,-545,'C',[110],'egypt deserts siwa cyprus','Amasis held Cyprus'),F(-545,-525,'C',[110],'egypt deserts siwa')]});
A({id:'twenty-eighth-dynasty-of-egypt',c:'#364c78',n:'Twenty-eighth Dynasty of Egypt',abbr:'28th Dynasty',f:-404,t:-398,cap:'Sais',fdr:'Amyrtaeus',lr:'Amyrtaeus was overthrown by Nepherites I in 398 BCE',note:'Amyrtaeus, its only king, led the revolt that ended the first period of Persian rule. Garrisons in the far south still dated by the Persian king until about 401 BCE.',srcs:[110],
 frames:[F(-404,-398,'C',[110],'egypt deserts siwa')]});
A({id:'twenty-ninth-dynasty-of-egypt',c:'#a2494c',n:'Twenty-ninth Dynasty of Egypt',abbr:'29th Dynasty',f:-398,t:-380,cap:'Mendes',fdr:'Nepherites I',lr:'Nepherites II, overthrown by Nectanebo I in 380 BCE',note:'Four kings from Mendes in the Delta. Hakor allied himself with Athens and Cyprus and beat back a Persian attack in the 380s BCE.',srcs:[110],
 frames:[F(-398,-380,'C',[110],'egypt deserts siwa')]});
A({id:'thirtieth-dynasty-of-egypt',c:'#2c633a',n:'Thirtieth Dynasty of Egypt',abbr:'30th Dynasty',f:-380,t:-343,cap:'Sebennytos',fdr:'Nectanebo I',lr:'Nectanebo II fled south when Artaxerxes III retook Egypt about 343 BCE',note:'The last native dynasty. Nectanebo I defeated a large Persian army in 374 BCE and both he and Nectanebo II built temples all over the country, among them the oldest one still standing at Philae.',srcs:[110],
 frames:[F(-380,-343,'B',[25,110],'egypt deserts siwa')]});

// ---------- Bronze Age Anatolia and Mitanni ----------
A({id:'troy',c:'#693f8d',n:'Troy (Wilusa)',abbr:'Troy',f:-3000,t:-1180,cap:'Troy',fdr:'Unknown',lr:'Burned about 1180 BCE; a smaller town lived on until about 950 BCE',note:'A fortified town at the entrance to the Dardanelles. The gold that Schliemann called the treasure of Priam is from about 2400 BCE. Hittite texts call the place Wilusa and mention its king Alaksandu.',srcs:[111],
 frames:[F(-3000,-1180,'D',[111],'troad','Searched: Wikipedia articles on Troy and Wilusa')]});
A({id:'hattians',c:'#b3a456',n:'Hattians',abbr:'Hattians',f:-2500,t:-1700,cap:'Hattush',fdr:'Unknown',lr:'Absorbed by the Hittites about 1700 BCE',note:'The people of central Anatolia before the Hittites, who took over the name of their land, many of their gods and their words for them. Rich graves at Alaca Höyük belong to their time.',srcs:[111],
 frames:[F(-2500,-1700,'D',[111],'hatti amaseia gordion','Searched: Wikipedia articles on the Hattians and Alaca Höyük')]});
A({id:'kanesh',c:'#366f78',n:'Kanesh',abbr:'Kanesh',f:-2000,t:-1700,cap:'Kanesh (Kültepe)',fdr:'Unknown',lr:'Seat of Pithana and Anitta, who conquered Hattush; abandoned about 1700 BCE',note:'Merchants from Assur lived in a quarter below the city and paid taxes to its king. More than 20,000 of their letters and contracts on clay have been found, with the first written words of Hittite in them.',srcs:[111],
 frames:[F(-2000,-1700,'C',[111],'kanesh aksaray tuwana')]});
A({id:'hittites',c:'#a2497d',n:'Hittite Empire',abbr:'Hittites',f:-1650,t:-1180,cap:'Hattusa; Tarhuntassa under Muwatalli II',fdr:'Hattusili I, or Labarna before him',lr:'Suppiluliuma II; Hattusa was abandoned about 1180 BCE',note:'Hittite is the oldest Indo-European language known from texts. Mursili I took Aleppo and sacked Babylon in 1595 BCE. Suppiluliuma I conquered Syria about 1340 BCE, and in 1274 BCE the empire stopped Ramesses II at Qadesh.',srcs:[111],
 frames:[F(-1650,-1595,'C',[111],'hatti3 tuwana konya sivas'),F(-1595,-1530,'C',[111],'hatti3 tuwana konya sivas cilicia','After the campaigns of Hattusili I and Mursili I'),
  F(-1530,-1400,'C',[111],'hatti3 tuwana konya sivas'),F(-1400,-1340,'C',[111],'hatti3 tuwana konya sivas cilicia gordion amaseia','Kizzuwatna was annexed about 1400 BCE. In the time of Tudhaliya III enemies overran much of the land for some years.'),
  F(-1340,-1316,'C',[111],'hatti3 tuwana konya sivas cilicia gordion amaseia taurus carchem aleppo amuq ebla orontes erzincan','Suppiluliuma I took northern Syria; viceroys sat at Carchemish and Aleppo'),
  F(-1316,-1180,'C',[111],'hatti3 tuwana konya sivas cilicia gordion amaseia taurus carchem aleppo amuq ebla orontes erzincan phrygia pamphylia','Mursili II broke up Arzawa')]});
A({id:'arzawa',c:'#3c632c',n:'Arzawa',abbr:'Arzawa',f:-1650,t:-1316,cap:'Apasa (Ephesus)',fdr:'Unknown; Kupanta-Kurunta is its first well-known king',lr:'Uhha-ziti, driven out by the Hittite king Mursili II about 1316 BCE',note:'The strongest state of western Anatolia. About 1370 BCE its king Tarhundaradu was important enough for the pharaoh Amenhotep III to ask for a daughter in marriage.',srcs:[111],
 frames:[F(-1650,-1316,'C',[111],'lydia ionia caria phrygia pamphylia')]});
A({id:'mira',c:'#3f3f8d',n:'Mira and the Seha River Land',abbr:'Mira',f:-1316,t:-1180,cap:'Apasa (Ephesus)',fdr:'Mashuiluwa, set up by Mursili II',lr:'Disappears from the record with the Hittite Empire about 1180 BCE',note:'Successor states of Arzawa and vassals of the Hittites. The rock carving of King Tarkasnawa at Karabel still marks the pass between them.',srcs:[111],
 frames:[F(-1316,-1180,'C',[111],'lydia ionia caria mysia')]});
A({id:'lukka',c:'#b37156',n:'Lukka lands',abbr:'Lukka',f:-1450,t:-1180,cap:'None known',fdr:'Unknown',lr:'Their name lived on in Lycia',note:'Coastal communities in the south-west of Anatolia without a king of their own. Hittites and Egyptians knew them as raiders at sea and as allies in the battle of Qadesh.',srcs:[111],
 frames:[F(-1450,-1180,'D',[111],'lycia','Searched: Wikipedia article on the Lukka lands')]});
A({id:'kaska',c:'#36785c',n:'Kaska',abbr:'Kaska',f:-1500,t:-1180,cap:'None',fdr:'Unknown',lr:'Moved south after the fall of Hattusa; last mentioned in the 8th century BCE',note:'Mountain people of the Black Sea coast who raided the Hittite heartland for three centuries and more than once burned Hattusa. Hittite kings signed treaties with their chiefs.',srcs:[111],
 frames:[F(-1500,-1180,'C',[111],'amisos paphlag')]});
A({id:'kizzuwatna',c:'#9749a2',n:'Kizzuwatna',abbr:'Kizzuwatna',f:-1530,t:-1400,cap:'Kummanni',fdr:'Ishputahshu is the first known king',lr:'Shunashshura; annexed by the Hittites about 1400 BCE',note:'Lay between the Hittites and Mitanni and changed sides by treaty. Its Hurrian gods and rituals later spread to the Hittite court; Queen Puduhepa came from here.',srcs:[111],
 frames:[F(-1530,-1400,'C',[111],'cilicia')]});
A({id:'alashiya',c:'#59632c',n:'Alashiya (Cyprus)',abbr:'Alashiya',f:-1800,t:-1050,cap:'Unknown; Enkomi and Alassa have been proposed',fdr:'Unknown',lr:'Last mentioned about 1050 BCE',note:'The copper island. Its king wrote to the pharaoh as an equal and apologised for sending only 500 talents of copper, because a plague had killed his miners.',srcs:[118],
 frames:[F(-1800,-1050,'C',[118],'cyprus','The island as a whole is shown; how much of it the king ruled is unknown')]});
A({id:'mitanni',c:'#3f698d',n:'Mitanni',abbr:'Mitanni',cut:['hana'],f:-1600,t:-1263,cap:'Washukanni (probably Tell Fekheriye)',fdr:'Kirta',lr:'Shattuara II, defeated by Shalmaneser I of Assyria about 1260 BCE',note:'A Hurrian kingdom famous for its chariots and horses. Its kings swore by Mitra, Varuna and Indra, gods also known from India. Three of its princesses married pharaohs.',srcs:[112],
 frames:[F(-1600,-1524,'C',[112],'khabur turabdin'),F(-1524,-1450,'C',[112],'jazira adini aleppo amuq carchem ebla nineveh mari'),
  F(-1450,-1363,'C',[112],'jazira adini aleppo amuq carchem ebla assur3 arrapha hatra mari amida','Greatest extent, under Shaushtatar'),F(-1363,-1340,'C',[112],'jazira adini aleppo amuq carchem ebla hatra mari amida','Tushratta'),
  F(-1340,-1300,'C',[112],'jazira adini amida','After the conquests of Suppiluliuma I'),F(-1300,-1263,'C',[112],'harran adini amida','Vassal of Assyria, with revolts')]});
A({id:'amurru',c:'#b3566d',n:'Amurru',abbr:'Amurru',f:-1360,t:-1190,cap:'Sumur',fdr:'Abdi-Ashirta',lr:'Destroyed by the Sea Peoples in the time of Ramesses III, according to his inscriptions',note:'Its rulers used the rivalry between Egypt and the Hittites. Aziru swore loyalty to Suppiluliuma I about 1340 BCE; his heirs stayed with the Hittites except for a short time before the battle of Qadesh.',srcs:[105,116],
 frames:[F(-1360,-1190,'C',[105],0,'Vassal of the Hittites from about 1340 BCE',{ps:[[[35.4,34.5],[35.95,34.4],[36.2,34.9],[36.15,35.1],[35.6,35.1]]]})]});
A({id:'nairi',c:'#367838',n:'Nairi lands',abbr:'Nairi',f:-1240,t:-860,cap:'None; many chiefs',fdr:'Unknown',lr:'United in the kingdom of Urartu about 860 BCE',note:'Assyrian name for the many small tribal kingdoms around Lake Van and the upper Tigris. Tukulti-Ninurta I and Tiglath-Pileser I each claimed to have beaten dozens of their kings.',srcs:[113,117],
 frames:[F(-1240,-860,'D',[117],'van shubria','Searched: Wikipedia articles on Urartu and the Middle Assyrian Empire')]});

// ---------- Iron Age Syria and Anatolia ----------
A({id:'neo-hittite-states',drop:1});         // one block for about ten states: replaced by the ones below
A({id:'carchemish',c:'#6649a2',n:'Carchemish',abbr:'Carchemish',f:-1180,t:-717,cap:'Carchemish',fdr:'Kuzi-Teshub, descendant of the Hittite viceroys',lr:'Pisiri, deposed by Sargon II of Assyria in 717 BCE',note:'The viceroys of Carchemish outlived the empire and at first called themselves great kings. Later rulers lined the processional way with carved slabs that are now in London and Ankara.',srcs:[115],
 frames:[F(-1180,-1000,'C',[115],'carchem taurus -melid adini'),F(-1000,-717,'C',[115],'carchem')]});
A({id:'melid',c:'#634e2c',n:'Melid',abbr:'Melid',f:-1180,t:-712,cap:'Melid (Arslantepe)',fdr:'A branch of the house of Carchemish',lr:'Tarhunazi, deported by Sargon II of Assyria in 712 BCE',note:'A Syro-Hittite kingdom on the upper Euphrates, by turns subject to Urartu and Assyria. Its Lion Gate shows a king pouring offerings to the storm god.',srcs:[115],
 frames:[F(-1180,-712,'C',[115],'melid')]});
A({id:'kummuh',c:'#3f8d86',n:'Kummuh',abbr:'Kummuh',f:-1000,t:-708,cap:'Kummuh (Samsat)',fdr:'Unknown',lr:'Mutallu; annexed by Assyria in 708 BCE',note:'A small Luwian-speaking kingdom on the Euphrates and mostly a loyal vassal of Assyria. The later kingdom of Commagene took its name.',srcs:[115],
 frames:[F(-1000,-708,'C',[115],'kummuh')]});
A({id:'gurgum',c:'#b356a0',n:"Gurgum and Sam'al",abbr:'Gurgum',f:-1000,t:-711,cap:"Marqas (Kahramanmaraş); Sam'al (Zincirli)",fdr:'Unknown',lr:"Sargon II of Assyria annexed Gurgum in 711 BCE; Sam'al had become a province a few years before",note:"Two neighbours shown as one area. Gurgum kept the Luwian language and hieroglyphs of the Hittites, while the kings of Sam'al wrote in Phoenician and Aramaic.",srcs:[115],
 frames:[F(-1000,-711,'C',[115],'gurgum')]});
A({id:'pattin',c:'#577836',n:'Pattin (Palistin, Unqi)',abbr:'Pattin',f:-1100,t:-738,cap:'Kinalua (Tell Tayinat)',fdr:'Taita is its first known king, 11th century BCE',lr:'Tutammu, removed by Tiglath-Pileser III of Assyria in 738 BCE',note:'Its early name Palistin has led some scholars to link it with the Philistines. King Taita is known from the temple of the storm god on the citadel of Aleppo.',srcs:[115],
 frames:[F(-1100,-890,'C',[115],'amuq aleppo ebla','The large early kingdom of Taita'),F(-890,-738,'C',[115],'amuq')]});
A({id:'arpad',c:'#495ba2',n:'Bit Agusi (Arpad)',abbr:'Arpad',f:-890,t:-740,cap:'Arpad (Tell Rifaat)',fdr:'Gusi',lr:"Mati'ilu; taken by Tiglath-Pileser III after a siege of three years, 740 BCE",note:'An Aramaean state that also held Aleppo. Treaties carved on the stones of Sefire list the curses that would fall on its king if he broke his word.',srcs:[115],
 frames:[F(-890,-740,'C',[115],'aleppo ebla')]});
A({id:'hamath',c:'#63312c',n:'Hamath',abbr:'Hamath',f:-1100,t:-720,cap:'Hamath (Hama)',fdr:"To'i is the first king named, in the Hebrew Bible",lr:"Yau-bi'di, executed by Sargon II of Assyria in 720 BCE",note:'A kingdom on the Orontes with Luwian and later Aramaean kings. Irhuleni of Hamath fought beside Damascus and Israel against Assyria at Qarqar in 853 BCE. Zakkur later added the land of Luash.',srcs:[115],
 frames:[F(-1100,-720,'C',[115],'orontes ugarit')]});
A({id:'bit-adini',c:'#3f8d5c',n:'Bit Adini',abbr:'Bit Adini',f:-1000,t:-856,cap:'Til Barsip',fdr:'Unknown',lr:'Ahuni, taken captive by Shalmaneser III of Assyria in 855 BCE',note:'An Aramaean state on both sides of the Euphrates bend. After its conquest the capital was renamed Kar-Shalmaneser and guarded the river crossing.',srcs:[115],
 frames:[F(-1000,-856,'C',[115],'adini harran')]});
A({id:'guzana',c:'#9456b3',n:'Bit Bahiani (Guzana)',abbr:'Guzana',f:-1000,t:-894,cap:'Guzana (Tell Halaf)',fdr:'Bahianu',lr:'Paid tribute to Assyria from 894 BCE and later became a province',note:'An Aramaean state at the source of the Khabur. Its king Kapara built a palace whose entrance rested on giant stone gods standing on animals.',srcs:[115],
 frames:[F(-1000,-894,'C',[115],'khabur')]});
A({id:'bit-zamani',c:'#787536',n:'Bit Zamani',abbr:'Bit Zamani',f:-1000,t:-866,cap:'Amida (Diyarbakır)',fdr:'Unknown',lr:'Subdued by Ashurnasirpal II of Assyria by 866 BCE',note:'An Aramaean tribal state on the upper Tigris. Its chief Ammi-Baal was killed by his own nobles in 879 BCE because he had submitted to Assyria.',srcs:[113],
 frames:[F(-1000,-866,'C',[113],'amida')]});
A({id:'que',c:'#498ca2',n:'Que (Hiyawa)',abbr:'Que',f:-1000,t:-720,cap:'Adana',fdr:'Unknown',lr:'Became an Assyrian province about 720 BCE',note:'A kingdom in the Cilician plain. The long inscription of Karatepe, in Phoenician and Luwian side by side, made it possible to read the Luwian hieroglyphs.',srcs:[115],
 frames:[F(-1000,-720,'C',[115],'que')]});
A({id:'tabal-kingdom',c:'#632c45',n:'Tabal and its neighbours',abbr:'Tabal',f:-1000,t:-713,cap:'Artulu; Tuwana in the south',fdr:'Unknown',lr:'Ambaris, deported by Sargon II of Assyria in 713 BCE',note:'A group of Luwian kingdoms on the Anatolian plateau. An Assyrian king met twenty of their rulers in 837 BCE. King Warpalawa of Tuwana had himself carved beside a fountain at Ivriz.',srcs:[115],
 frames:[F(-1000,-713,'C',[115],'kanesh tuwana aksaray hilakku')]});
A({id:'phrygia',c:'#4c8d3f',n:'Phrygia',abbr:'Phrygia',f:-1180,t:-675,cap:'Gordion',fdr:'Gordias in Greek legend',lr:'Fell to the Cimmerians about 675 BCE; Greek writers say that King Midas took his own life',note:'King Midas of legend was a real ruler, called Mita by the Assyrians. A burial mound at Gordion, about 740 BCE, held the oldest standing wooden building in the world and the remains of a feast.',srcs:[118],
 frames:[F(-1180,-800,'D',[118],'gordion','Searched: Wikipedia articles on Phrygia and Gordion'),F(-800,-675,'C',[118],'gordion phrygia hatti','Greatest extent, under Midas')]});
A({id:'cyprus-kingdoms',c:'#6256b3',n:'City-kingdoms of Cyprus',abbr:'Cyprus',f:-1050,t:-545,cap:'Salamis, Paphos, Kition and about seven others',fdr:'Greek and Phoenician settlers beside the older population',lr:'Submitted to Persia about 545 BCE; the last kings were removed by Ptolemy I about 310 BCE',note:'Each city had its own king. They paid tribute to Assyria from 707 BCE, came under Egypt about 570 BCE, and later sent ships to the Persian fleet. Kition was Phoenician, most others Greek.',srcs:[118],
 frames:[F(-1050,-570,'C',[118],'cyprus'),F(-570,-545,'C',[118],'cyprus','Subject to Egypt',{ov:1})]});

// ---------- Iron Age Levant ----------
A({id:'philistia',c:'#785136',n:'Philistine cities',abbr:'Philistia',f:-1175,t:-604,cap:'Gaza, Ashkelon, Ashdod, Ekron, Gath',fdr:'Settlers from the Aegean area who came with the Sea Peoples about 1175 BCE',lr:'Destroyed by Nebuchadnezzar II of Babylon in 604 BCE',note:'Five cities on the southern coast, each with its own lord. DNA from Ashkelon confirms that newcomers arrived from southern Europe. The name of Palestine comes from theirs.',srcs:[116],
 frames:[F(-1175,-1150,'C',[116],'philistia','At first under Egypt',{ov:1}),F(-1150,-604,'C',[116],'philistia','Vassals of Assyria from 734 BCE')]});
A({id:'early-israel',c:'#49a288',n:'Highland villages (early Israel)',abbr:'Early Israel',f:-1150,t:-1000,cap:'None',fdr:'Unknown',lr:'Became kingdoms about 1000 BCE',note:'Hundreds of small villages appeared in the hills west of the Jordan after 1200 BCE. A stela of Pharaoh Merneptah, about 1208 BCE, is the first text to name Israel.',srcs:[116],
 frames:[F(-1150,-1000,'D',[116],'samaria galilee judah gilead','Searched: Wikipedia articles on Israel and Canaan; Canaanite towns in the plains are not separated')]});
A({id:'israel-united',c:'#632c63',n:'United Monarchy of Israel',abbr:'Israel',f:-1000,t:-930,cap:'Hebron, then Jerusalem',fdr:'Saul and David, according to the Hebrew Bible',lr:'Divided after the death of Solomon about 930 BCE',note:'The realm of David and Solomon is known almost only from the Bible. Whether it was a large kingdom or a small chiefdom around Jerusalem is debated. An inscription from Tel Dan names the "House of David".',srcs:[116],
 frames:[F(-1000,-930,'D',[116],'samaria galilee judah gilead','Historicity and extent are debated. Searched: Wikipedia article on the united monarchy')]});
A({id:'kingdom-of-israel',c:'#768d3f',n:'Kingdom of Israel (Samaria)',abbr:'Israel',f:-930,t:-722,cap:'Shechem, Tirzah, then Samaria',fdr:'Jeroboam I',lr:'Hoshea; Samaria fell to Assyria about 722 BCE',note:'The larger and richer of the two Hebrew kingdoms. King Omri, about 880 BCE, founded Samaria, and Assyrians called the country after him long afterwards. Many people were deported after its fall.',srcs:[116],
 frames:[F(-930,-732,'C',[116],'samaria galilee gilead','Moab was subject until about 840 BCE'),F(-732,-722,'C',[116],'samaria','Galilee and Gilead were lost to Tiglath-Pileser III')]});
A({id:'kingdom-of-judah',c:'#567db3',n:'Kingdom of Judah',abbr:'Judah',f:-930,t:-587,cap:'Jerusalem',fdr:'Rehoboam, of the house of David',lr:'Zedekiah; Nebuchadnezzar II of Babylon destroyed Jerusalem and its temple in 587 BCE',note:'A small hill kingdom that outlived Israel by more than a century. Sennacherib of Assyria besieged Jerusalem in 701 BCE without taking it. Much of the Hebrew Bible took shape here and in the exile in Babylon.',srcs:[116],
 frames:[F(-930,-587,'C',[116],'judah negev','Vassal of Assyria from about 734 BCE, then of Egypt and Babylon')]});
A({id:'ammon',c:'#78363e',n:'Ammon',abbr:'Ammon',f:-1000,t:-582,cap:'Rabbath Ammon (Amman)',fdr:'Unknown',lr:'Conquered by Babylon about 582 BCE',note:'A kingdom around the springs of present-day Amman. It prospered under Assyrian rule from trade along the road from Arabia to Damascus.',srcs:[116],
 frames:[F(-1000,-582,'C',[116],'ammon')]});
A({id:'moab',c:'#49a258',n:'Moab',abbr:'Moab',f:-1150,t:-582,cap:'Dibon',fdr:'Unknown',lr:'Conquered by Babylon about 582 BCE',note:'A kingdom east of the Dead Sea. The stone of King Mesha, about 840 BCE, tells how he shook off the rule of Israel; it is the longest inscription known from the region at that time.',srcs:[116],
 frames:[F(-1150,-582,'C',[116],'moab','The part north of the Arnon was held by Israel for some decades of the 9th century BCE')]});
A({id:'edom',c:'#452c63',n:'Edom',abbr:'Edom',f:-1150,t:-553,cap:'Bozrah',fdr:'Unknown',lr:'Conquered by Nabonidus of Babylon in 553 BCE',note:'Lay on the caravan road from Arabia and mined copper in the Arabah. Its people later moved west into southern Judah, where they were known as Idumaeans.',srcs:[116],
 frames:[F(-1150,-553,'C',[116],'edom')]});
A({id:'aram-damascus',c:'#8d793f',n:'Aram-Damascus',abbr:'Damascus',f:-1000,t:-732,cap:'Damascus',fdr:'Rezon, according to the Hebrew Bible',lr:'Rezin, killed when Tiglath-Pileser III of Assyria took Damascus in 732 BCE',note:'The strongest Aramaean state. Hadadezer led the alliance that met Assyria at Qarqar in 853 BCE. Hazael, who took the throne about 842 BCE, raided as far as the Philistine coast.',srcs:[116],
 frames:[F(-1000,-732,'C',[116],'damascene')]});
A({id:'phoenicia',c:'#56afb3',n:'Phoenician cities',abbr:'Phoenicia',f:-1150,t:-573,cap:'Tyre, Sidon, Byblos, Arwad',fdr:'Heirs of the Bronze Age ports of the coast',lr:'Tyre gave in to Nebuchadnezzar II about 573 BCE after a siege of 13 years; the cities kept local kings under Babylon and Persia',note:'Seafarers and dealers in purple cloth, glass and cedar. Colonists from Tyre founded Carthage and other towns across the Mediterranean. The Greek alphabet, and through it our own, comes from theirs.',srcs:[116],
 frames:[F(-1150,-738,'C',[116],'phoenicia'),F(-738,-573,'C',[116],'phoen_s','Tyre and Sidon, tributary to Assyria for most of the time; Sidon was destroyed in 677 BCE')]});
A({id:'qedar',c:'#783662',n:'Qedar',abbr:'Qedar',f:-850,t:-400,cap:'Dumat al-Jandal',fdr:'Unknown; Gindibu, who sent camels to Qarqar in 853 BCE, is the first Arab named in a text',lr:'Lost its lands to the Nabataeans and others after the 5th century BCE',note:'A league of Arab tribes with camel herds and a share in the incense trade. Several of its leaders were queens. It paid tribute to Assyria and later helped the Persian army across Sinai.',srcs:[128],
 frames:[F(-850,-400,'D',[128],0,'Searched: Wikipedia articles on the Qedarites and Dumat al-Jandal. Grazing lands without fixed borders.',{ps:[[[37.6,31.6],[39.2,32.6],[41.8,32],[42.4,30.6],[41.2,29.2],[39.8,29],[38,29.6]]]})]});

// ---------- the empires of the Iron Age ----------
A({id:'neo-assyrian-empire',c:'#6aa249',n:'Neo-Assyrian Empire',abbr:'Assyria',f:-911,t:-609,cap:'Assur, Kalhu (Nimrud), Dur-Sharrukin, Nineveh',fdr:'Adad-nirari II',lr:'Ashur-uballit II lost Harran in 609 BCE; Nineveh had fallen to Babylonians and Medes in 612 BCE',note:'The largest empire the world had seen until then. It moved whole populations, built roads with relay stations and recorded its wars on palace walls. The library of Ashurbanipal preserved the epic of Gilgamesh.',srcs:[113],
 frames:[F(-911,-894,'C',[113],'assur3 arrapha hatra turabdin','Adad-nirari II'),F(-894,-866,'C',[113],'assur3 arrapha hatra khabur turabdin'),
  F(-866,-856,'C',[113],'assur3 arrapha zamua hatra khabur turabdin amida mari','Conquests of Ashurnasirpal II'),
  F(-856,-740,'C',[113],'assur3 arrapha zamua hatra jazira amida mari adini','Shalmaneser III; expansion stopped for eighty years after his death'),
  F(-740,-732,'C',[113],'assur3 arrapha zamua hatra jazira amida mari adini aleppo ebla amuq phoen_n suhu','Tiglath-Pileser III took Arpad in 740 and Pattin in 738 BCE'),
  F(-732,-729,'C',[113],'assur3 arrapha zamua hatra jazira amida mari adini aleppo ebla amuq phoen_n suhu damascene galilee gilead','Damascus fell in 732 BCE'),
  F(-729,-721,'C',[113],'assur3 arrapha zamua hatra jazira amida mari adini aleppo ebla amuq phoen_n suhu damascene galilee gilead babylonia der eshnunna','Kings of Assyria were also kings of Babylon'),
  F(-721,-720,'C',[113],'assur3 arrapha zamua hatra jazira amida mari adini aleppo ebla amuq phoen_n suhu damascene galilee gilead eshnunna','Babylon was independent again'),
  F(-720,-710,'C',[113],'assur3 arrapha zamua hatra jazira amida mari adini nsyria orontes palmyra phoen_n suhu damascene galilee gilead samaria eshnunna carchem que','Samaria fell about 722, Hamath in 720 and Carchemish in 717 BCE; Babylon was independent'),
  F(-710,-705,'C',[113],'assur3 arrapha zamua hatra jazira amida mari adini nsyria orontes palmyra phoen_n suhu damascene galilee gilead samaria eshnunna carchem que taurus kanesh tuwana aksaray babylonia der','Sargon II'),
  F(-705,-677,'C',[113],'assur3 arrapha zamua hatra jazira amida mari adini nsyria orontes palmyra phoen_n suhu damascene galilee gilead samaria eshnunna carchem que taurus babylonia der','Tabal was lost at the death of Sargon II; Babylon rebelled several times and was destroyed in 689 BCE'),
  F(-677,-671,'C',[113],'assur3 arrapha zamua hatra jazira amida shubria mari adini nsyria orontes palmyra phoen_n suhu damascene galilee gilead samaria eshnunna carchem que taurus babylonia der','Esarhaddon'),
  F(-671,-664,'C',[113],'assur3 arrapha zamua hatra jazira amida shubria mari adini nsyria orontes palmyra phoen_n suhu damascene galilee gilead samaria eshnunna carchem que taurus babylonia der delta memphis sinai','With Lower Egypt, taken in 671, lost and retaken by 667 BCE'),
  F(-664,-626,'C',[113],'assur3 arrapha zamua hatra jazira amida shubria mari adini nsyria orontes palmyra phoen_n suhu damascene galilee gilead samaria eshnunna carchem que taurus babylonia der','Ashurbanipal; from 652 to 648 BCE his brother in Babylon was at war with him'),
  F(-626,-614,'C',[113],'assur3 arrapha hatra jazira amida shubria mari adini nsyria orontes palmyra phoen_n damascene galilee gilead samaria carchem que taurus','Babylon was lost to Nabopolassar'),
  F(-614,-612,'C',[113],'nineveh hatra jazira amida adini carchem aleppo','Assur fell to the Medes in 614 BCE'),
  F(-612,-609,'C',[113],'harran adini carchem khabur','Last stand at Harran, with Egyptian help')]});
A({id:'babylon-chaldean',c:'#2c3163',n:'Babylon under Marduk-apla-iddina II',abbr:'Babylon',f:-721,t:-710,cap:'Babylon',fdr:'Marduk-apla-iddina II, the biblical Merodach-Baladan',lr:'Fled when Sargon II of Assyria entered Babylon in 710 BCE; he returned for some months in 703 BCE',note:'A Chaldaean chief from the southern marshes who took the throne of Babylon with help from Elam and held it for eleven years against Assyria.',srcs:[104],
 frames:[F(-721,-710,'C',[104],'babylonia der')]});
var ASSYRIA='North of Assyria striped: the sources do not settle whether Nineveh and Arbela fell to the Medes or to Babylon in 612 BCE';
A({id:'neo-babylonian-empire',c:'#8d4f3f',n:'Neo-Babylonian Empire',abbr:'Babylon',f:-626,t:-538.2,cap:'Babylon',fdr:'Nabopolassar',lr:'Nabonidus; Cyrus II of Persia took Babylon in October 539 BCE',note:'With the Medes it destroyed Assyria and took over most of its lands. Nebuchadnezzar II rebuilt Babylon with the Ishtar Gate and deported the elite of Judah. Nabonidus spent ten years at the Arabian oasis of Tayma.',srcs:[114],
 frames:[F(-626,-612,'C',[114],'babylonia der suhu eshnunna','War with Assyria'),
  F(-612,-609,'C',[114],'babylonia der suhu eshnunna assur3 arrapha hatra mari turabdin',ASSYRIA,{ov:1}),
  F(-609,-605,'C',[114],'babylonia der suhu eshnunna assur3 arrapha hatra mari jazira','Egypt held Syria west of the Euphrates. '+ASSYRIA,{ov:1}),
  F(-605,-587,'C',[114],'babylonia der suhu eshnunna assur3 arrapha hatra mari jazira adini nsyria orontes palmyra phoen_n damascene galilee gilead samaria philistia carchem','After the battle of Carchemish. '+ASSYRIA,{ov:1,cut:['philistia']}),
  F(-587,-573,'C',[114],'babylonia der suhu eshnunna assur3 arrapha hatra mari jazira adini nsyria orontes palmyra phoen_n damascene galilee gilead samaria philistia carchem judah negev ammon moab','Jerusalem was destroyed in 587 BCE. '+ASSYRIA,{ov:1,cut:['ammon','moab']}),
  F(-573,-553,'C',[114],'babylonia der suhu eshnunna assur3 arrapha hatra mari jazira adini nsyria orontes palmyra phoenicia damascene galilee gilead samaria philistia carchem judah negev ammon moab',ASSYRIA,{ov:1}),
  F(-553,-538.2,'C',[114],'babylonia der suhu eshnunna assur3 arrapha hatra mari jazira adini nsyria orontes palmyra phoenicia damascene galilee gilead samaria philistia carchem judah negev ammon moab edom madyan tayma dedan yathrib','Nabonidus conquered Edom and the oases from Tayma to Yathrib. '+ASSYRIA,{ov:1})]});
A({id:'kingdom-of-urartu',c:'#56b385',n:'Urartu',abbr:'Urartu',f:-860,t:-590,cap:'Arzashkun, then Tushpa (Van)',fdr:'Arame',lr:'Rusa III or Rusa IV; destroyed in the early 6th century BCE, probably by the Medes',note:'A kingdom of mountain fortresses, canals and bronze workers around Lake Van. In 782 BCE Argishti I founded Erebuni, now Yerevan. The biblical name Ararat is the same word as Urartu.',srcs:[117],
 frames:[F(-860,-820,'C',[117],'van'),F(-820,-785,'C',[117],'van urmia musasir shubria'),F(-785,-743,'C',[117],'van urmia musasir shubria ararat erzurum erzincan sophene','Greatest extent, under Argishti I and Sarduri II'),
  F(-743,-677,'C',[117],'van urmia musasir shubria ararat syunik erzurum erzincan sophene','Defeats by Assyria in 743 and 714 BCE'),F(-677,-640,'C',[117],'van urmia musasir ararat syunik erzurum erzincan sophene','Rusa II'),F(-640,-590,'C',[117],'van ararat syunik erzurum')]});
A({id:'mannaea',c:'#6a3678',n:'Mannaea',abbr:'Mannaea',f:-850,t:-616,cap:'Izirtu',fdr:'Unknown',lr:'Absorbed by the Medes after 616 BCE, when its troops last helped Assyria',note:'A kingdom south of Lake Urmia, squeezed between Assyria and Urartu. The gold bowl of Hasanlu comes from a fortress burned in its lands about 800 BCE.',srcs:[117],
 frames:[F(-850,-616,'C',[117],'mannea')]});
A({id:'median-kingdom',c:'#9aa249',n:'Median Kingdom',abbr:'Medes',f:-678,t:-550,cap:'Ecbatana (Hamadan)',fdr:'Deioces in Herodotus; Cyaxares (about 625 to 585 BCE) made it a great power',lr:'Astyages, defeated by Cyrus II of Persia in 550 BCE',note:'The Medes helped to destroy Assyria and fought Lydia until a battle was broken off by the solar eclipse of 585 BCE. They left no texts; how firmly they ruled their wide area is much debated.',srcs:[117],
 frames:[F(-678,-616,'D',[117],'ecbatana rhagae','Searched: Wikipedia article on the Medes'),F(-616,-612,'C',[117],'ecbatana rhagae isfahan luristan mannea azerb gilan zamua musasir urmia','After the union under Cyaxares'),
  F(-612,-590,'C',[114,117],'ecbatana rhagae isfahan luristan mannea azerb gilan zamua musasir urmia nineveh arbela','After the union under Cyaxares. '+ASSYRIA),
  F(-590,-550,'C',[114,117],'nineveh arbela ecbatana rhagae isfahan luristan nwiran zamua armenia erzincan sophene shubria amida sivas kanesh hyrcania parthia kavir','To the Halys in the west; the extent in the east is unknown and left out. '+ASSYRIA)]});
A({id:'persis-anshan',c:'#2c4e63',n:'Persians of Anshan',abbr:'Persians',f:-650,t:-550,cap:'Anshan',fdr:'Teispes',lr:'Cyrus II defeated the Medes in 550 BCE and founded the Achaemenid Empire',note:'Iranian settlers who took over the old Elamite highland around Anshan. The kings before Cyrus are known mainly from his clay cylinder in Babylon. They are said to have been subject to the Medes.',srcs:[119],
 frames:[F(-650,-550,'C',[119],'anshan')]});
A({id:'lydia',c:'#8d3f59',n:'Lydia',abbr:'Lydia',f:-680,t:-546,cap:'Sardis',fdr:'Gyges, first king of the Mermnad dynasty',lr:'Croesus, defeated by Cyrus II of Persia about 546 BCE',note:'Rich from the gold of the river Pactolus, Lydia struck the first coins about 630 BCE. Croesus ruled the Greek cities of the coast and asked the oracle of Delphi before he attacked Persia.',srcs:[118],
 frames:[F(-680,-645,'C',[118],'lydia mysia','Gyges; the Cimmerians took Sardis about 644 BCE'),F(-645,-600,'C',[118],'lydia mysia troad dascyl phrygia'),F(-600,-560,'C',[118],'lydia mysia troad dascyl phrygia gordion bithynia caria','Alyattes; the river Halys became the border with the Medes in 585 BCE'),F(-560,-546,'C',[118],'lydia mysia troad dascyl phrygia gordion bithynia caria ionia paphlag pamphylia aksaray konya','Croesus')]});
A({id:'ionia',c:'#5ab356',n:'Greek cities of Ionia and Aeolis',abbr:'Ionia',f:-1000,t:-560,cap:'Miletus, Ephesus, Smyrna and others',fdr:'Greek settlers, according to tradition from Athens and other places',lr:'Subject to Croesus of Lydia about 560 BCE, then to Persia',note:'Independent cities that met at a common shrine of Poseidon. Miletus founded dozens of colonies around the Black Sea and was home to Thales, the first known philosopher of Greece.',srcs:[118],
 frames:[F(-1000,-560,'C',[118],'ionia')]});
A({id:'caria',c:'#463678',n:'Caria',abbr:'Caria',f:-1000,t:-600,cap:'Mylasa',fdr:'Unknown',lr:'Taken by Alyattes of Lydia in the early 6th century BCE',note:'A hill country of villages around shared temples. Carian soldiers served the kings of Egypt from the 7th century BCE and left their names there in their own alphabet.',srcs:[118],
 frames:[F(-1000,-600,'D',[118],'caria','Searched: Wikipedia article on Caria')]});
A({id:'lycia',c:'#a27949',n:'Lycia',abbr:'Lycia',f:-1000,t:-540,cap:'Xanthos',fdr:'Heirs of the Lukka people of the Bronze Age',lr:'Conquered by the Persian general Harpagus about 540 BCE',note:'A mountainous coast with its own language and rock-cut tombs shaped like wooden houses. Croesus never ruled it. The people of Xanthos chose death rather than surrender to the Persians.',srcs:[118],
 frames:[F(-1000,-540,'D',[118],'lycia','Searched: Wikipedia article on Lycia')]});
A({id:'cilicia-kingdom',c:'#2c6359',n:'Cilicia (Syennesis kings)',abbr:'Cilicia',f:-612,t:-546,cap:'Tarsus',fdr:'Unknown; rulers bore the title Syennesis',lr:'Became a vassal of Persia about 546 BCE and a satrapy after 401 BCE',note:'Independent after the fall of Assyria. Its king helped to arrange the peace between Lydia and the Medes in 585 BCE. Babylonian armies raided it in 557 BCE.',srcs:[118],
 frames:[F(-612,-546,'C',[118],'cilicia tuwana')]});
A({id:'hecatomnids',c:'#8d3f83',n:'Caria under the Hecatomnids',abbr:'Caria',f:-392,t:-334,cap:'Mylasa, then Halicarnassus',fdr:'Hecatomnus',lr:'Ada handed the land to Alexander, who left her in office, in 334 BCE',note:'Satraps for Persia who ruled like kings. The tomb of Mausolus at Halicarnassus was one of the Seven Wonders and gave us the word mausoleum. His sister and wife Artemisia completed it.',srcs:[118],
 frames:[F(-392,-334,'C',[118],'caria lycia','Governors under Persia with much freedom of action; Lycia was added about 360 BCE',{ov:1})]});

// ---------- Persia and Alexander ----------
Object.assign(G,{
  iran:'media nwiran anshan susa hyrcania parthia eastiran arachosia gedrosia', turan:'centralasia chorasmia karakum kabul gandhara',
  eastanat:'kanesh aksaray tuwana sivas hatti amaseia amisos trebizond', halys:'westanat phrygia gordion konya paphlag bithynia pamphylia lycia',
  meso2:'mesopotamia zamua', levant:'syria canaan transjordan'
});
var HELLAS=[[[23,39.8],[21,40.3],[20.3,39.6],[21,37.8],[21.7,36.7],[23.2,36.3],[24.1,37.6],[24.3,38.3],[23.3,39.3]]];      // the Greek allies of Macedon, roughly
A({id:'achaemenid-empire',n:'Achaemenid Empire (Persia)',abbr:'Persia',c:'#6e81cb',cut:['greek-city-states','macedonian-empire','peloponnesian-league','lihyan','qedar','kingdom-of-armenia'],f:-550,t:-329.5,cap:'Pasargadae, Persepolis, Susa, Ecbatana, Babylon',fdr:'Cyrus II the Great',lr:'Darius III, murdered in July 330 BCE while fleeing from Alexander',note:'The first empire to join three continents. Darius I divided it into satrapies with fixed taxes, struck gold coins and linked Sardis to Susa by a royal road. Its two great attacks on Greece failed in 490 and 479 BCE.',srcs:[119],
 frames:[F(-550,-546,'C',[114,119],'nineveh arbela media nwiran zamua anshan hyrcania parthia kavir armenia erzincan sophene shubria amida sivas kanesh','Lands of the Medes. The north of Assyria is striped: it is not settled whether it had been Median or Babylonian'),
  F(-546,-540,'C',[114,119],'nineveh arbela media nwiran zamua anshan hyrcania parthia eastiran armenia erzincan sophene shubria amida taurus eastanat halys cilicia','Conquest of Lydia and the Greek cities of Asia. The north of Assyria is striped: it is not settled whether it had been Median or Babylonian'),
  F(-540,-538.2,'B',[25,114,119],'nineveh arbela iran -susa turan zamua armenia erzincan sophene shubria amida taurus eastanat halys cilicia cyprus','Conquests of Cyrus II in the east; their dates are not recorded. The north of Assyria is striped: it is not settled whether it had been Median or Babylonian'),
  F(-538.2,-525,'C',[119],'iran turan meso2 levant armenia erzincan sophene shubria taurus eastanat halys cilicia cyprus','Babylon and its lands were taken in October 539 BCE'),
  F(-525,-512,'B',[25,119],'iran turan meso2 levant armenia erzincan sophene shubria taurus eastanat halys cilicia cyprus egypt deserts siwa cyrenaica','Cambyses II conquered Egypt'),
  F(-512,-478,'B',[25,119],'iran turan indus meso2 levant armenia erzincan sophene shubria taurus eastanat halys cilicia cyprus egypt deserts siwa cyrenaica thrace macedon','Greatest extent, under Darius I and Xerxes I. Babylon, Egypt and Ionia rebelled at times.'),
  F(-478,-404,'B',[25,119],'iran turan indus meso2 levant armenia erzincan sophene shubria taurus eastanat halys -ionia cilicia cyprus egypt deserts siwa','The Greek cities of the coast had joined Athens'),
  F(-404,-387,'B',[25,119],'iran turan meso2 levant armenia erzincan sophene shubria taurus eastanat halys -ionia cilicia cyprus','Egypt was independent; the Indus lands had been lost by about this time'),
  F(-387,-343,'B',[25,119],'iran turan meso2 levant armenia erzincan sophene shubria taurus eastanat halys cilicia cyprus','The King\'s Peace of 387 BCE returned the Greek cities of Asia'),
  F(-343,-333.5,'B',[25,119],'iran turan meso2 levant armenia erzincan sophene shubria taurus eastanat halys cilicia cyprus egypt deserts siwa','Artaxerxes III retook Egypt'),
  F(-333.5,-332.6,'B',[25,120],'iran turan meso2 levant armenia erzincan sophene shubria taurus eastanat paphlag bithynia gordion phrygia konya cilicia cyprus egypt deserts siwa','After the battle of the Granicus, May 334 BCE'),
  F(-332.6,-332.15,'B',[25,120],'iran turan meso2 levant armenia erzincan sophene shubria taurus eastanat cilicia cyprus egypt deserts siwa','Alexander in central Anatolia, 333 BCE'),
  F(-332.15,-331.1,'B',[25,120],'iran turan meso2 armenia erzincan sophene shubria egypt deserts siwa','After the battle of Issus, November 333 BCE'),
  F(-331.1,-330.25,'B',[25,120],'iran turan meso2 armenia erzincan sophene shubria','Egypt surrendered in late 332 BCE'),
  F(-330.25,-329.5,'C',[120],'media -luristan nwiran hyrcania parthia eastiran arachosia gedrosia turan','After the battle of Gaugamela, 1 October 331 BCE')]});
A({id:'macedonian-empire',n:"Macedon and Alexander's Empire",abbr:'Macedon',c:'#9bab53',cut:['nanda-empire','maurya-empire','greek-city-states','polyperchon','cyrenaica','kingdom-of-armenia','atropatene','kingdom-of-cappadocia'],f:-675,t:-294,cap:'Aigai, Pella; Babylon was Alexander\'s last residence',fdr:'Perdiccas I in Greek tradition; Alexander III founded the empire',lr:'The empire was divided among his generals after his death in June 323 BCE; Macedon itself went to Demetrius in 294 BCE',note:'A kingdom at the edge of the Greek world until Philip II made it the strongest. In eleven years his son Alexander conquered Persia as far as the Indus. He died at Babylon, aged 32, and left no heir able to rule.',srcs:[120],
 frames:[F(-333.5,-332.6,'C',[120],'macedon thrace westanat lycia pamphylia','After the battle of the Granicus, May 334 BCE',{ps:HELLAS}),
  F(-332.6,-332.15,'C',[120],'macedon thrace halys -bithynia','Alexander in Gordion, spring 333 BCE',{ps:HELLAS}),
  F(-332.15,-331.1,'C',[120],'macedon thrace halys -bithynia cilicia taurus levant cyprus','After Issus; Tyre fell after a siege of seven months in 332 BCE',{ps:HELLAS}),
  F(-331.1,-330.25,'C',[120],'macedon thrace halys -bithynia cilicia taurus levant cyprus egypt deserts siwa cyrenaica','Alexandria was founded in early 331 BCE',{ps:HELLAS}),
  F(-330.25,-329.5,'C',[120],'macedon thrace halys -bithynia cilicia taurus levant cyprus egypt deserts siwa cyrenaica meso2 sophene shubria susa luristan anshan','After Gaugamela, October 331 BCE',{ps:HELLAS}),
  F(-329.5,-326.5,'C',[120],'macedon thrace halys -bithynia cilicia taurus levant cyprus egypt deserts siwa cyrenaica meso2 sophene shubria iran centralasia kabul','Persia and Central Asia',{ps:HELLAS}),
  F(-326.5,-322.55,'C',[120],'macedon thrace halys -bithynia cilicia taurus levant cyprus egypt deserts siwa cyrenaica meso2 sophene shubria iran centralasia kabul gandhara indus','Greatest extent, with the Indus valley',{ps:HELLAS}),
  F(-322.55,-320,'B',[25,120],'macedon halys -bithynia cilicia taurus kanesh aksaray tuwana levant cyprus meso2 sophene shubria iran centralasia kabul gandhara indus','The regent Perdiccas ruled for two kings who could not; Ptolemy held Egypt and Lysimachus Thrace',{ps:HELLAS}),
  F(-320,-316,'C',[120],'macedon cilicia taurus meso2 sophene shubria iran centralasia kabul gandhara indus nsyria orontes','After the partition of Triparadisus; governors in the east ruled in the name of the kings',{ps:HELLAS}),
  F(-316,-294,'C',[120],'macedon','Cassander and his sons in Macedon, with garrisons in Greece',{ps:HELLAS})]});
A({id:'laomedon',drop:1});                   // a satrap of Syria, 323 to about 319: part of the empire above
A({id:'perdiccas',drop:1});                  // the regent, likewise
A({id:'antigonus',c:'#8cb356',n:'Realm of Antigonus I',abbr:'Antigonus',cut:['kingdom-of-armenia','ptolemaic-kingdom','atropatene','kingdom-of-cappadocia','greek-city-states'],f:-320,t:-301,cap:'Kelainai, then Antigonia on the Orontes',fdr:'Antigonus I Monophthalmus, satrap of Phrygia',lr:'Killed at the battle of Ipsus in 301 BCE; his rivals shared his lands',note:'The general who came closest to reuniting the empire of Alexander. In 306 BCE he and his son Demetrius were the first of the successors to take the title of king.',srcs:[120],
 frames:[F(-320,-316,'C',[120],'halys -bithynia kanesh aksaray tuwana'),F(-316,-311.5,'C',[120],'halys -bithynia kanesh aksaray tuwana cilicia taurus levant meso2 susa media anshan nwiran','After the defeat of Eumenes; Ptolemy lost Syria in 315 BCE'),
  F(-311.5,-306,'C',[120],'halys -bithynia kanesh aksaray tuwana cilicia taurus levant jazira adini amida','Seleucus had returned to Babylon'),F(-306,-301,'C',[120],'halys -bithynia kanesh aksaray tuwana cilicia taurus levant jazira adini amida cyprus','Demetrius took Cyprus in 306 BCE')]});
A({id:'kingdom-of-lysimachus',c:'#364978',n:'Kingdom of Lysimachus',abbr:'Lysimachus',f:-322.55,t:-281,cap:'Lysimachia',fdr:'Lysimachus, bodyguard of Alexander',lr:'Killed in battle against Seleucus I at Corupedium in 281 BCE',note:'Lysimachus received Thrace in 323 BCE and fought for years to hold it. After the victory of Ipsus he added western Anatolia, and from 285 BCE he ruled Macedon too.',srcs:[120],
 frames:[F(-322.55,-301,'C',[120],'thrace'),F(-301,-285,'C',[120],'thrace westanat phrygia gordion'),F(-285,-281,'C',[120],'thrace westanat phrygia gordion macedon','Macedon was added in 285 BCE',{cut:['antigonid-dynasty']})]});

// ---------- the Hellenistic kingdoms ----------
A({id:'ptolemaic-kingdom',n:'Ptolemaic Kingdom',abbr:'Ptolemies',c:'#7d3460',cut:['cyrenaica','nabataeans'],f:-322.55,t:-29.4,cap:'Alexandria',fdr:'Ptolemy I Soter, satrap from 323 and king from 305 BCE',lr:'Cleopatra VII took her own life in August 30 BCE; Octavian made Egypt a Roman province',note:'A Macedonian dynasty that ruled Egypt for almost 300 years, as kings for the Greeks and as pharaohs for the Egyptians. Its capital Alexandria, with the Library and the lighthouse, was the largest Greek city.',srcs:[122],
 frames:[F(-322.55,-319,'C',[120,122],'egypt deserts siwa cyrenaica','Ptolemy as satrap'),F(-319,-315,'C',[120,122],'egypt deserts siwa cyrenaica canaan phoenicia damascene transjordan','Ptolemy took Syria from the satrap Laomedon'),F(-315,-301,'C',[120,122],'egypt deserts siwa cyrenaica','Cyprus was held from about 310 to 306 BCE'),
  F(-301,-294,'C',[122],'egypt deserts siwa cyrenaica canaan transjordan bashan','Occupied Coele-Syria after Ipsus'),F(-294,-276,'B',[25,122],'egypt deserts siwa cyrenaica cyprus canaan transjordan bashan phoenicia damascus'),
  F(-276,-249,'C',[122],'egypt deserts siwa cyprus canaan transjordan bashan phoenicia damascus lycia pamphylia hilakku','Cyrene was independent under Magas; bases in southern Anatolia'),
  F(-249,-219,'B',[25,122],'egypt deserts siwa cyrenaica cyprus canaan transjordan bashan phoenicia damascus lycia hilakku','After the Third Syrian War, with the port of Antioch'),
  F(-219,-217,'B',[25,122],'egypt deserts siwa cyrenaica cyprus judah philistia negev edom moab lycia hilakku','Antiochus III invaded in the Fourth Syrian War'),
  F(-217,-205,'B',[25,122],'egypt deserts siwa cyrenaica cyprus canaan transjordan bashan phoenicia damascus lycia hilakku','After the battle of Raphia, 217 BCE'),
  F(-205,-200,'C',[122],'delta memphis hermop asyut deserts siwa cyrenaica cyprus canaan transjordan bashan phoenicia damascus lycia hilakku','Upper Egypt was in revolt'),
  F(-200,-186,'C',[122],'delta memphis hermop asyut deserts siwa cyrenaica cyprus','Lost Syria after the battle of Panium'),
  F(-186,-96,'B',[25,122],'egypt deserts siwa cyrenaica cyprus','Cyrene and Cyprus were at times ruled by separate members of the family'),
  F(-96,-58,'B',[25,122],'egypt deserts siwa cyprus','Cyrene was left to Rome'),F(-58,-47,'B',[25,122],'egypt deserts siwa','Rome annexed Cyprus'),F(-47,-29.4,'B',[25,122],'egypt deserts siwa cyprus','Cyprus was given back by Caesar; Mark Antony granted further lands in 37 and 34 BCE')]});
A({id:'ankhwennefer',c:'#a24949',n:'Theban revolt (Horwennefer and Ankhwennefer)',abbr:'Thebes',f:-205,t:-186,cap:'Thebes',fdr:'Horwennefer',lr:'Ankhwennefer was captured by the general Komanos in August 186 BCE and later pardoned',note:'For almost twenty years Upper Egypt had pharaohs of its own again, the last Egyptians to use the title. The names were long read as Harmachis and Anchmachis.',srcs:[122],
 frames:[F(-205,-186,'C',[122],'thinis thebes eleph')]});
A({id:'seleucid-empire',n:'Seleucid Empire',abbr:'Seleucids',c:'#a96cab',cut:['ptolemaic-kingdom','nabataeans','kingdom-of-adiabene','kingdom-of-gordyene','maurya-empire','greco-bactrian-kingdom','greek-city-states','atropatene','kingdom-of-armenia','parthian-empire','kings-of-persis','galatia','kingdom-of-cappadocia','kingdom-of-pergamon'],f:-311.5,t:-63,cap:'Babylon, Seleucia on the Tigris, then Antioch',fdr:'Seleucus I Nicator',lr:'Philip II and Antiochus XIII; Pompey made Syria a Roman province in 64 to 63 BCE',note:'The largest of the successor states, from the Aegean to Central Asia at first. It founded many Greek cities. Its count of years from 312 BCE was used in the Middle East for more than a thousand years.',srcs:[121],
 frames:[F(-311.5,-308,'C',[120,121],'babylonia tigris suhu mari hatra assur3 zamua susa media','Seleucus returned to Babylon'),
  F(-308,-303,'C',[121],'babylonia tigris suhu mari hatra assur3 zamua iran -azerb -musasir -mannea centralasia kabul gandhara indus','Campaign in the east'),
  F(-303,-301,'B',[25,121],'babylonia tigris suhu mari hatra assur3 zamua iran -azerb -musasir -mannea centralasia -gedrosia -arachosia','The Indus lands, Arachosia and Gedrosia were ceded to Chandragupta Maurya for 500 elephants'),
  F(-301,-281,'B',[25,121],'meso2 iran -azerb -musasir -mannea centralasia -gedrosia -arachosia nsyria orontes palmyra carchem taurus cilicia sophene','After the battle of Ipsus'),
  F(-281,-261,'B',[25,121],'meso2 iran -azerb -musasir -mannea centralasia -gedrosia -arachosia nsyria orontes palmyra carchem taurus cilicia sophene westanat phrygia konya pamphylia','After the defeat of Lysimachus',{cut:['kingdom-of-pergamon']}),
  F(-261,-246,'C',[121],'meso2 iran -azerb -musasir -mannea -gedrosia -arachosia nsyria orontes palmyra carchem taurus que sophene westanat -mysia phrygia konya','Bactria broke away about 250 BCE'),
  F(-246,-223,'B',[25,121],'meso2 iran -azerb -musasir -mannea -gedrosia -arachosia -hyrcania -parthia nsyria orontes palmyra carchem taurus que westanat -mysia phrygia konya','Civil wars; Parthia was lost'),
  F(-223,-200,'B',[25,121],'meso2 iran -azerb -musasir -mannea -gedrosia -arachosia -hyrcania -parthia nsyria orontes palmyra carchem taurus que westanat -mysia phrygia konya sophene','Antiochus III; his march to India (212 to 205 BCE) made Parthia and Bactria vassals for some years'),
  F(-200,-188,'B',[25,121],'meso2 iran -azerb -musasir -mannea -gedrosia -arachosia -hyrcania -parthia levant taurus cilicia westanat -mysia lycia pamphylia phrygia konya','After the victory at Panium'),
  F(-188,-166,'B',[25,121],'meso2 iran -azerb -musasir -mannea -gedrosia -arachosia -hyrcania -parthia -drangiana levant taurus -melid cilicia','The peace of Apamea took everything beyond the Taurus'),
  F(-166,-147,'C',[121],'meso2 media susa anshan carmania levant -judah -edom -moab gurgum cilicia','Judaea and Commagene broke away'),
  F(-147,-141,'C',[121],'meso2 levant -judah -edom -moab gurgum cilicia','Media was lost to the Parthians'),
  F(-141,-129,'C',[121],'jazira adini mari levant -judah -edom -moab -negev gurgum cilicia','Babylonia was lost; Antiochus VII regained it for a year in 130 BCE'),
  F(-129,-83,'C',[121],'adini syria galilee -bashan gurgum cilicia','Rival branches of the dynasty fought over Syria',{cut:['judea']}),
  F(-83,-69,'D',[121],'phoen_s','Hardly any land left while Tigranes of Armenia held Syria. Searched: Wikipedia articles on the Seleucid Empire and Cleopatra Selene'),
  F(-69,-63,'C',[121],'nsyria orontes damascus phoenicia','Restored in Syria by Lucullus')]});

// ---------- Hellenistic Anatolia and Armenia ----------
A({id:'kingdom-of-pergamon',n:'Kingdom of Pergamon',abbr:'Pergamon',c:'#a79bbc',f:-282,t:-133,cap:'Pergamon',fdr:'Philetaerus, keeper of a royal treasury in the fortress',lr:'Attalus III left the kingdom to Rome in his will, 133 BCE',note:'The Attalid kings grew from lords of one fortress to rulers of western Anatolia as allies of Rome. Pergamon had a library second only to that of Alexandria and an altar that now stands in Berlin.',srcs:[123],
 frames:[F(-282,-241,'C',[123],'mysia','Philetaerus and Eumenes I; formally Seleucid until about 263 BCE'),F(-241,-188,'C',[123],'mysia dascyl','Attalus I took the title of king after beating the Galatians'),F(-188,-133,'B',[25,123],'mysia dascyl troad lydia ionia phrygia konya pamphylia','After the peace of Apamea')]});
A({id:'rhodes',c:'#2c633c',n:'Rhodes (mainland territory)',abbr:'Rhodes',f:-188,t:-167,cap:'Rhodes',fdr:'The city of Rhodes, founded in 408 BCE',lr:'Rome declared Caria and Lycia free in 167 BCE; Rhodes itself kept its independence longer',note:'For its help against Antiochus III Rome gave the island republic Lycia and most of Caria.',srcs:[121],
 frames:[F(-188,-167,'C',[121],'caria lycia')]});
A({id:'kingdom-of-bithynia',n:'Kingdom of Bithynia',abbr:'Bithynia',c:'#4969ae',f:-328,t:-74,cap:'Nicomedia',fdr:'Zipoetes I, king from 297 BCE; his father Bas had kept Alexander\'s general out',lr:'Nicomedes IV left the kingdom to Rome in 74 BCE',note:'A Thracian people under their own kings. Nicomedes I founded Nicomedia in 264 BCE and brought the Galatians across the straits as soldiers. Hannibal ended his life here about 183 BCE.',srcs:[123],
 frames:[F(-328,-74,'C',[123],'bithynia')]});
A({id:'kingdom-of-pontus',n:'Kingdom of Pontus',abbr:'Pontus',c:'#80b268',f:-281,t:62,cap:'Amaseia, later Sinope',fdr:'Mithridates I Ktistes',lr:'Mithridates VI was driven out by Pompey and died in 63 BCE; Roman client kings held the east until Nero annexed it in 62 CE',note:'A dynasty of Persian descent on the Black Sea. Mithridates VI fought Rome in three wars over a quarter of a century and for a short time held Asia Minor and Athens.',srcs:[123],
 frames:[F(-281,-183,'C',[123],'amaseia'),F(-183,-115,'C',[123],'amaseia amisos','Sinope was taken in 183 BCE'),F(-115,-108,'C',[123],'amaseia amisos trebizond sivas'),F(-108,-89,'C',[123],'amaseia amisos trebizond sivas paphlag','Mithridates VI also ruled Colchis and the Crimea'),
  F(-89,-85,'C',[123],'amaseia amisos trebizond sivas paphlag bithynia gordion phrygia mysia lydia ionia dascyl troad kanesh','First war with Rome',{cut:['kingdom-of-bithynia','galatia']}),F(-85,-63,'C',[123],'amaseia amisos trebizond sivas paphlag','After the peace of Dardanus')]});
A({id:'kingdom-of-cappadocia',n:'Kingdom of Cappadocia',abbr:'Cappadocia',c:'#8a7340',f:-331,t:17,cap:'Mazaca (Caesarea, now Kayseri)',fdr:'Ariarathes I, the last Persian satrap',lr:'Archelaus died in Rome in 17 CE and Tiberius made the country a province',note:'Three royal houses ruled the high plateau for more than 300 years. From the 2nd century BCE on they were allies of Rome, pressed by Pontus and Armenia. The country was known for horses.',srcs:[123],
 frames:[F(-331,-322,'C',[123],'kanesh tuwana aksaray sivas'),F(-322,-301,'C',[123],'kanesh tuwana aksaray','Under Eumenes and Antigonus after the execution of Ariarathes I',{ov:1}),F(-301,-89,'C',[123],'kanesh tuwana aksaray sivas','Ariarathes II regained his land about 301 BCE',{cut:['kingdom-of-pontus']}),F(-89,-85,'C',[123],'tuwana aksaray'),F(-85,17,'C',[123],'kanesh tuwana aksaray')]});
A({id:'galatia',n:'Galatia',abbr:'Galatia',c:'#ba723b',f:-278,t:-25,cap:'Ancyra (Ankara), Pessinus, Tavium',fdr:'Leaders of the Celtic bands who crossed into Asia in 278 BCE',lr:'King Amyntas died in 25 BCE and Augustus made the country a province',note:'Celts from the Danube who settled around Ankara as three tribes and long lived by raids and paid military service. A Celtic language was still spoken here in the 4th century CE.',srcs:[123],
 frames:[F(-278,-63,'C',[123],'gordion hatti'),F(-63,-36,'C',[123],'gordion hatti','Deiotarus, friend of Rome'),F(-36,-25,'C',[123],'gordion hatti konya','Amyntas, with Lycaonia and Pisidia')]});
A({id:'paphlagonia',n:'Paphlagonia',abbr:'Paphlagonia',c:'#bd8bd2',f:-279,t:-108,cap:'Gangra',fdr:'Unknown; native princes, among them several named Pylaemenes',lr:'Divided between Mithridates VI of Pontus and Nicomedes III of Bithynia about 108 BCE',note:'A wooded land on the Black Sea that kept its own chiefs between larger neighbours. Its box wood and horsemen are mentioned by many Greek authors.',srcs:[123],
 frames:[F(-279,-108,'C',[123],'paphlag','The coast belonged to Greek cities and, from 183 BCE, to Pontus')]});
A({id:'kingdom-of-commagene',n:'Kingdom of Commagene',abbr:'Commagene',c:'#c59a44',f:-163,t:72,cap:'Samosata',fdr:'Ptolemaeus, a Seleucid governor who made himself independent',lr:'Antiochus IV was removed by Vespasian in 72 CE',note:'A small buffer state on the Euphrates. Antiochus I built his tomb on top of Mount Nemrut with giant seated statues of gods who carry both Greek and Persian names.',srcs:[123],
 frames:[F(-163,17,'C',[123],'kummuh'),F(17,38,'C',[123],'kummuh','Roman province under Tiberius',{ov:1}),F(38,72,'C',[123],'kummuh')]});
A({id:'kingdom-of-sophene',n:'Kingdom of Sophene',abbr:'Sophene',c:'#5da9e4',f:-188,t:-95,cap:'Arsamosata, Carcathiocerta',fdr:'Zariadres, a general of Antiochus III',lr:'Conquered by Tigranes II of Armenia about 95 BCE',note:'The south-western part of Armenia, on the upper Euphrates and Tigris. It became independent when Rome defeated Antiochus III; Armenian and Aramaic were both spoken here.',srcs:[124],
 frames:[F(-188,-95,'C',[124],'sophene')]});
A({id:'kingdom-of-armenia',n:'Kingdom of Armenia',abbr:'Armenia',c:'#215290',f:-331,t:428,cap:'Armavir, Artaxata, Tigranocerta, Vagharshapat, Dvin',fdr:'The Orontid satraps; Artaxias I founded the kingdom again in 189 BCE',lr:'Artaxias IV, deposed by Bahram V of Persia in 428',note:'Tigranes II ruled for a short time from the Caspian to Syria. Later Rome and Parthia fought over the crown until 63 CE, when a Parthian prince became king with Roman consent. Armenia made Christianity its state religion about 301 to 314.',srcs:[124],
 frames:[F(-331,-200,'C',[124],'van ararat syunik erzurum','Orontid kings, at times vassals of the Seleucids'),F(-200,-189,'C',[124],'van ararat syunik erzurum','Governed for Antiochus III by Artaxias and Zariadres',{ov:1}),
  F(-189,-95,'C',[124],'van ararat syunik erzurum','Artaxiad kings'),F(-95,-83,'C',[124],'van ararat syunik erzurum sophene shubria urmia'),
  F(-83,-69,'C',[124],'van ararat syunik erzurum sophene shubria urmia amida turabdin khabur nineveh arbela nsyria orontes phoen_n que harran adini carchem','Greatest extent, under Tigranes II; Damascus submitted about 72 BCE',{cut:['kingdom-of-osroene','kingdom-of-commagene','seleucid-empire','kingdom-of-adiabene','kingdom-of-gordyene']}),
  F(-69,-63,'C',[124],'van ararat syunik erzurum shubria urmia sophene'),
  F(-63,114.4,'C',[124],'van ararat syunik erzurum shubria urmia','Buffer between Rome and Parthia; the throne changed hands many times'),
  F(114.4,117.6,'C',[124],'van ararat syunik erzurum shubria urmia','Roman province under Trajan for these three years'),
  F(117.6,252,'B',[25,124],'van ararat syunik erzurum shubria urmia','Arsacid dynasty'),F(252,298,'C',[124],'van ararat syunik erzurum shubria urmia','Under Persian princes for much of this time',{ov:1}),
  F(298,387,'C',[124],'van ararat syunik erzurum urmia','Restored by the peace of 298 to 299'),F(387,428,'C',[124],'van ararat syunik','The part under Persian overlordship after the partition of 387',{ov:1})]});
A({id:'persian-armenia',c:'#6c3f8d',n:'Persian Armenia',abbr:'Persarmenia',f:428,t:591.8,cap:'Dvin',fdr:'Set up when Bahram V of Persia removed the last Arsacid king',lr:'Khosrow II gave the larger part to the emperor Maurice in 591',note:'Governed by a marzpan for the kings of Persia, with much power left to the Armenian nobles. An attempt to force Zoroastrian religion on them led to the battle of Avarayr in 451.',srcs:[124,126],
 frames:[F(428,591.8,'C',[124],'van ararat syunik','Province of the Sasanian Empire',{ov:1})]});
A({id:'atropatene',c:'#b3a756',n:'Atropatene',abbr:'Atropatene',f:-323,t:226,cap:'Ganzak',fdr:'Atropates, satrap under Darius III and Alexander',lr:'Became a province of the Sasanian Empire about 226',note:'The north of Media kept its own rulers after Alexander, and its name lives on as Azerbaijan. It was later a kingdom under Parthian princes. Mark Antony failed to take its fortress Phraaspa in 36 BCE.',srcs:[124],
 frames:[F(-323,226,'C',[124],'azerb mannea musasir','Vassal of Parthia from about 148 BCE')]});
A({id:'caucasian-albania',n:'Caucasian Albania',abbr:'Albania',c:'#85371b',f:-90,t:510,cap:'Kabalaka, later Partav',fdr:'Unknown; Oroeses, who fought Pompey in 65 BCE, is the first king known',lr:'The royal title was abolished about 510 and a Persian governor put in its place',note:'A land on the lower Kura, in today\'s Azerbaijan and southern Dagestan, unrelated to Albania in the Balkans. Strabo wrote that it once had 26 languages. It had its own alphabet from the 5th century.',srcs:[124],
 frames:[F(-90,252,'C',[124],'albania'),F(252,510,'C',[124],'albania','Vassal of the Sasanian Empire; without a king between 461 and 485')]});

// ---------- Parthia, Persia and their vassals ----------
A({id:'parthian-empire',n:'Parthian Empire',abbr:'Parthia',c:'#af7a29',cut:['kingdom-of-adiabene','kingdom-of-gordyene','kingdom-of-osroene','atropatene','characene','elymais','kings-of-persis','hatra','sasanian-empire','greco-bactrian-kingdom','kingdom-of-armenia','eastern-kushans','kushan-empire','indo-parthians','indo-scythians','nabataeans'],f:-247,t:224.3,cap:'Nisa, Hecatompylos, Ctesiphon',fdr:'Arsaces I, chief of the Parni',lr:'Artabanus IV, killed in battle against Ardashir I in April 224',note:'Horsemen from the steppe who took Iran from the Seleucids and stopped Rome at the Euphrates. At Carrhae in 53 BCE they destroyed the army of Crassus. Local kings kept their thrones under the king of kings.',srcs:[125],
 frames:[F(-247,-166,'C',[125],'parthia hyrcania','Arsaces I seized Parthia about 238 BCE; the era of the dynasty counts from 247'),F(-166,-147,'C',[125],'parthia hyrcania margiana areia kavir rhagae'),
  F(-147,-141,'C',[125],'parthia hyrcania margiana areia kavir media nwiran -azerb -mannea -musasir -urmia','Mithridates I conquered Media'),
  F(-141,-129,'B',[25,125],'parthia hyrcania margiana areia kavir media nwiran -azerb -mannea -musasir -urmia zamua susa anshan carmania babylonia tigris assur3 hatra suhu','Babylonia was taken in 141 BCE'),
  F(-129,-95,'B',[25,125],'parthia hyrcania margiana areia kavir media nwiran -azerb -mannea -musasir -urmia zamua susa anshan carmania drangiana babylonia tigris assur3 hatra suhu mari','Mithridates II restored the empire after wars with the Sakas'),
  F(-95,-83,'C',[125],'parthia hyrcania margiana areia kavir media nwiran -azerb -mannea -musasir -urmia zamua susa anshan carmania drangiana babylonia tigris assur3 hatra suhu mari jazira'),
  F(-83,-63,'C',[125],'parthia hyrcania margiana areia kavir media nwiran -azerb -mannea -musasir -urmia zamua susa anshan carmania drangiana babylonia tigris assur hatra suhu mari','Tigranes II of Armenia had taken the north of Mesopotamia'),
  F(-63,116.2,'C',[125],'parthia hyrcania margiana areia kavir media nwiran -azerb -mannea -musasir -urmia zamua susa anshan carmania drangiana babylonia tigris assur hatra suhu mari khabur turabdin','The Euphrates was the border with Rome'),
  F(116.2,117.65,'C',[125],'parthia hyrcania margiana areia kavir media nwiran -azerb -mannea -musasir -urmia susa anshan carmania drangiana zamua','Trajan held Mesopotamia and Ctesiphon'),
  F(117.65,165,'C',[125],'parthia hyrcania margiana areia kavir media nwiran -azerb -mannea -musasir -urmia zamua susa anshan carmania drangiana babylonia tigris assur hatra suhu mari khabur turabdin','Hadrian gave up the conquests of Trajan'),
  F(165,197,'C',[125],'parthia hyrcania margiana areia kavir media nwiran -azerb -mannea -musasir -urmia zamua susa anshan carmania drangiana babylonia tigris assur hatra suhu turabdin -mari','Rome held Dura and the lower Khabur after the war of 161 to 166'),
  F(197,224.3,'C',[125],'parthia hyrcania margiana areia kavir media nwiran -azerb -mannea -musasir -urmia zamua susa anshan carmania drangiana babylonia tigris assur hatra suhu -mari','Septimius Severus made northern Mesopotamia a Roman province')]});
A({id:'characene',c:'#366d78',n:'Characene',abbr:'Characene',f:-141,t:222,cap:'Charax Spasinu',fdr:'Hyspaosines, a Seleucid governor',lr:'Conquered by Ardashir I about 222',note:'A small kingdom at the head of the Gulf whose port served ships from India and caravans to Palmyra. It was mostly a vassal of the Parthians and struck its own coins.',srcs:[125],
 frames:[F(-141,222,'C',[125],'sealand')]});
A({id:'elymais',c:'#a24979',n:'Elymais',abbr:'Elymais',f:-147,t:222,cap:'Seleucia on the Hedyphon, Susa at times',fdr:'Kamnaskires I Soter',lr:'Conquered by Ardashir I about 222',note:'A kingdom in the mountains of old Elam. Two Seleucid kings tried to plunder its temples, and one of them, Antiochus III, was killed there in 187 BCE.',srcs:[125],
 frames:[F(-147,222,'C',[125],0,'Mostly a vassal of Parthia',{ps:[[[48.6,32.6],[49.4,33],[50.9,32.3],[50.6,30.9],[49.6,31],[49,31.6]]]})]});
A({id:'kings-of-persis',c:'#3a632c',n:'Kings of Persis',abbr:'Persis',cut:['elymais'],f:-200,t:224.3,cap:'Istakhr',fdr:'Baydad (Bagadates I)',lr:'Ardashir I of Persis overthrew the Parthians and became king of kings in 224',note:'Local rulers of Fars who struck their own coins with fire altars, first under the Seleucids and then under the Parthians. The Sasanian dynasty rose from here.',srcs:[125],
 frames:[F(-200,205,'C',[125],'anshan','Vassals of the Seleucids until about 140 BCE, then of Parthia'),F(205,224.3,'C',[125,126],'anshan carmania','Papak and his son Ardashir conquered their neighbours')]});
A({id:'hatra',c:'#423f8d',n:'Kingdom of Hatra',abbr:'Hatra',f:100,t:240.9,cap:'Hatra',fdr:'Nasru and Worod are among its first known lords; the title king appears about 176',lr:'Taken by the Sasanians in 240 to 241 and abandoned',note:'A round caravan city with a great temple of the sun, ruled by Arab lords under Parthia. Its walls withstood sieges by Trajan in 117 and by Septimius Severus in 198 and 199.',srcs:[125],
 frames:[F(100,240.9,'C',[125],'hatra')]});
A({id:'kingdom-of-adiabene',n:'Kingdom of Adiabene',abbr:'Adiabene',c:'#873335',f:-164,t:379,cap:'Arbela (Erbil)',fdr:'Abdissares is the first king known, 2nd century BCE',lr:'Became a Sasanian province about 379',note:'A vassal of Parthia around Arbela. Queen Helena and her son Izates II adopted Judaism about 30 CE; she sent grain to Jerusalem in a famine and was buried there.',srcs:[125],
 frames:[F(-164,36,'C',[125],'arbela nineveh'),F(36,62,'C',[125],'arbela nineveh turabdin','Artabanus II gave Nisibis to Izates II'),F(62,226,'C',[125],'arbela nineveh'),F(226,379,'C',[125,126],'arbela','Under Sasanian princes')]});
A({id:'kingdom-of-gordyene',n:'Gordyene (Corduene)',abbr:'Gordyene',c:'#875597',f:-150,t:298,cap:'Pinaka',fdr:'Unknown; Zarbienus, killed by Tigranes II, is the only king known for certain',lr:'Ceded to Rome in the peace of 298 to 299 and later to Persia, in 363',note:'A mountain country on the upper Tigris, home of the Karduchoi who fought Xenophon in 401 BCE. It was a vassal of Armenia, Parthia or Rome by turns.',srcs:[124],
 frames:[F(-150,298,'C',[124],0,'Limits after Wikipedia: south of Lake Van, on both sides of the Botan and the upper Tigris',{ps:[[[41.6,37.6],[42.1,37.25],[43.4,37.3],[43.6,37.8],[42.9,38.1],[41.6,38]]]})]});
A({id:'kingdom-of-osroene',n:'Kingdom of Osroene',abbr:'Osroene',c:'#309c73',f:-132,t:214,cap:'Edessa (Şanlıurfa)',fdr:'Aryu, an Arab chief',lr:'Abgar IX was deposed by the emperor Caracalla about 213 and the land became Roman',note:'A small kingdom between Rome and Parthia where Syriac became a written language. Legend tells of letters between King Abgar V and Jesus, and Edessa was an early centre of Christianity.',srcs:[125],
 frames:[F(-132,114,'C',[125],'harran'),F(114,118,'C',[125],'harran','Occupied by Trajan',{ov:1}),F(118,214,'C',[125],'harran','Client of Rome from about 165')]});

// ---------- the Sasanian Empire and late antiquity ----------
G.sasan='media nwiran zamua susa anshan carmania kavir drangiana gedrosia hyrcania parthia margiana areia babylonia tigris assur hatra suhu';
var CHALCEDON=[[[28.95,41.12],[29.4,41.12],[29.45,40.82],[28.95,40.82]]];   // Persian camp across from Constantinople
var NISIBIS=[[[41.12,37.3],[42.1,37.25],[42.3,36.9],[41.5,36.8],[41.1,36.95]]];   // the strip between Dara and the Tigris
A({id:'sasanian-empire',n:'Sasanian Empire (Persia)',abbr:'Sasanians',c:'#3d5e05',cut:['indo-sasanian-empire','indo-scythians','tujue','xitujue','turk-shahis','dabuyid-dynasty','palmyrene-empire','kingdom-of-adiabene','kingdom-of-gordyene','caucasian-albania','caucasian-iberia','lakhmid-kingdom','hatra','characene','elymais','atropatene','kushan-empire','western-kushans','eastern-kushans','kidarites','hephthalites','medina-state','rashidun-caliphate','gerrha'],f:224.3,t:651.7,cap:'Istakhr, then Ctesiphon',fdr:'Ardashir I, a local king of Persis',lr:'Yazdegerd III was killed near Merv in 651 while fleeing from the Arab armies',note:'The last Persian empire before Islam and the great rival of Rome for 400 years. Zoroastrianism was its state religion, but it had many Christians and Jews. Chess and Indian science reached the West through it.',srcs:[126],
 frames:[F(224.3,226.5,'C',[126],'anshan carmania susa sealand isfahan ecbatana luristan rhagae','Ardashir I after his victory over Artabanus IV'),F(226.5,240.9,'C',[126],'sasan -hatra -urmia','Ctesiphon was taken in 226'),
  F(240.9,252,'C',[126],'sasan -urmia gerrha bactria kabul arachosia magan','Shapur I took cities in Mesopotamia and Syria for short times'),
  F(252,298,'B',[25,126],'sasan gerrha bactria kabul arachosia magan van ararat syunik erzurum shubria urmia','Shapur I also claimed the Kushan lands, and Armenia was given to Persian princes; the east was ruled by princes with the title Kushanshah'),
  F(298,363.5,'B',[25,126],'sasan -urmia gerrha bactria kabul arachosia magan','Nisibis was given up in the peace of 298 to 299'),
  F(363.5,387,'B',[25,126],'sasan -urmia gerrha arachosia magan shubria','Nisibis and lands beyond the Tigris came back in the peace with Jovian, 363',{ps:NISIBIS}),
  F(387,441,'B',[25,126],'sasan gerrha arachosia magan shubria van ararat syunik','Eastern Armenia became a vassal',{ps:NISIBIS}),
  F(441,484,'B',[25,126],'sasan gerrha magan shubria van ararat syunik kartli','Wars with the Kidarites and Hephthalites in the east',{ps:NISIBIS}),
  F(484,560,'C',[126],'sasan -areia gerrha magan shubria van ararat syunik kartli','King Peroz died in battle against the Hephthalites in 484; Herat was lost for a time',{ps:NISIBIS}),
  F(560,570.5,'B',[25,126],'sasan gerrha magan shubria van ararat syunik kartli bactria arachosia','Khosrow I and the Turks destroyed the Hephthalite state',{ps:NISIBIS}),
  F(570.5,591.8,'B',[25,126],'sasan gerrha magan shubria van ararat syunik kartli yemen -najran arachosia','Yemen was conquered about 570; the Turks held Bactria',{cut:['qedar'],ps:NISIBIS}),
  F(591.8,604,'B',[25,126],'sasan gerrha magan urmia syunik yemen -najran arachosia','Khosrow II gave most of Armenia and part of Iberia to the emperor Maurice',{ps:NISIBIS}),
  F(604,611,'B',[25,126],'sasan gerrha turabdin magan shubria van ararat syunik kartli yemen -najran arachosia amida','War with Rome: Dara fell in 604'),
  F(611,614,'B',[25,126],'sasan gerrha turabdin khabur mari harran adini magan shubria van ararat syunik kartli yemen -najran arachosia amida sophene erzurum syria','Antioch and Damascus were taken between 611 and 613'),
  F(614,616,'B',[25,126],'sasan gerrha turabdin khabur mari harran adini magan shubria van ararat syunik kartli yemen -najran arachosia amida sophene erzurum syria phoenicia canaan transjordan','Jerusalem was taken in 614'),
  F(616,619,'B',[25,126],'sasan gerrha turabdin khabur mari harran adini magan shubria van ararat syunik kartli yemen -najran arachosia amida sophene erzurum syria phoenicia canaan transjordan','Jerusalem was taken in 614. Stripes: from 616 Persian troops camped at Chalcedon, across from Constantinople',{ov:1,ps:CHALCEDON}),
  F(619,626.7,'B',[25,126],'sasan gerrha turabdin khabur mari harran adini magan shubria van ararat syunik kartli yemen -najran arachosia amida sophene syria phoenicia canaan transjordan egypt deserts','Alexandria was taken in 619. Stripes: the Persian camp at Chalcedon',{ov:1,ps:CHALCEDON}),
  F(626.7,628.3,'B',[25,126],'sasan gerrha turabdin khabur mari harran adini magan shubria van ararat syunik kartli yemen -najran arachosia amida sophene syria phoenicia canaan transjordan egypt deserts','The siege of Constantinople had failed in 626'),
  F(628.3,632.4,'C',[126],'sasan gerrha magan van ararat syunik','Peace with Heraclius; the conquered lands were cleared by 629 to 630',{ps:NISIBIS}),
  F(632.4,636.9,'B',[25,126],'sasan -sealand ararat syunik','Yazdegerd III became king in 632; Arab armies entered Iraq in 633',{ps:NISIBIS}),F(636.9,642.3,'C',[126],'media nwiran zamua susa anshan carmania kavir drangiana hyrcania parthia margiana areia','Lost Iraq after the battle of al-Qadisiyya'),
  F(642.3,651.7,'C',[126],'anshan carmania kavir drangiana hyrcania parthia margiana areia','After the battle of Nahavand, 642; Fars and Khorasan fell one after the other')]});
A({id:'palmyrene-empire',n:'Palmyrene Empire',abbr:'Palmyra',c:'#a34c5a',f:270.2,t:273,cap:'Palmyra',fdr:'Queen Zenobia, for her young son Vaballathus',lr:'Defeated by the emperor Aurelian in 272; a revolt in 273 ended in the sack of the city',note:'A caravan city in the Syrian desert that defended the Roman east against Persia and then ruled it. For two years Zenobia held the lands from Egypt to Ancyra, at first still in the name of Rome.',srcs:[128],
 frames:[F(270.2,270.8,'C',[128],'syria phoenicia canaan transjordan taurus cilicia harran adini'),F(270.8,272.4,'C',[128],'syria phoenicia canaan transjordan taurus cilicia harran adini egypt deserts tuwana kanesh aksaray gordion','Egypt was taken in late 270'),F(272.4,273,'C',[128],'palmyra','After the defeat at Emesa')]});
A({id:'lakhmid-kingdom',n:'Lakhmid Kingdom',abbr:'Lakhmids',c:'#2671aa',f:300,t:602,cap:'al-Hira',fdr:'Amr ibn Adi, in Arab tradition; dates uncertain',lr:'Khosrow II had King al-Nu\'man III killed about 602 and appointed a governor',note:'Arab kings on the edge of the desert who guarded the border for Persia and fought the Ghassanids on the Roman side. Their court at al-Hira was known for poets and for its Christian churches.',srcs:[128],
 frames:[F(300,602,'C',[128],0,'Lands west of the lower Euphrates; tribes far into Arabia at times accepted their rule',{ps:[[[41.8,33.6],[43.4,32.9],[44.35,32.25],[45.3,31.2],[46.6,30.5],[47.2,29.6],[45.8,28.8],[43.5,29.4],[41.3,31.2]]]})]});
A({id:'ghassanids',n:'Ghassanid Kingdom',abbr:'Ghassanids',c:'#97662f',cut:['rashidun-caliphate'],f:529,t:636.65,cap:'Jabiyah',fdr:'Al-Harith V ibn Jabalah, made king by Justinian in 529',lr:'Lost Syria with the Romans at the Yarmouk in August 636',note:'Christian Arab allies of the Roman Empire who held the desert border of Syria. They followed the Miaphysite form of Christianity, which led to quarrels with the emperors.',srcs:[128],
 frames:[F(529,611,'C',[128],0,'Without a common king for some years after about 582',{ps:[[[35.95,32.95],[36.3,33.35],[37.4,34.2],[38.6,34.6],[39.5,33.4],[38.2,31.9],[36.7,31.2],[36.2,32.2]]]}),
  F(611,629,'C',[128],0,'Under Persian occupation',{ov:1,ps:[[[35.95,32.95],[36.3,33.35],[37.4,34.2],[38.6,34.6],[39.5,33.4],[38.2,31.9],[36.7,31.2],[36.2,32.2]]]}),
  F(629,636.65,'C',[128],0,'',{ps:[[[35.95,32.95],[36.3,33.35],[37.4,34.2],[38.6,34.6],[39.5,33.4],[38.2,31.9],[36.7,31.2],[36.2,32.2]]]})]});
A({id:'medina-state',c:'#b37556',n:'Muhammad\'s state in Medina',abbr:'Medina',f:622.7,t:632.43,cap:'Medina',fdr:'Muhammad, after his migration from Mecca in September 622',lr:'Muhammad died in June 632; Abu Bakr followed as the first caliph',note:'The first Muslim community with a government of its own. An agreement known as the Constitution of Medina bound the Muslim and Jewish clans of the oasis. Mecca opened its gates in January 630.',srcs:[131],
 frames:[F(622.7,628.4,'C',[131],0,'The oasis and its surroundings',{ps:[[[38.9,24.9],[39.6,25.1],[40.3,24.7],[40.1,23.9],[39.3,23.8],[38.7,24.3]]]}),F(628.4,630.05,'C',[131],'yathrib','After the treaty of Hudaybiyya and the capture of Khaybar, 628'),
  F(630.05,631,'C',[131],'yathrib mecca','Mecca and Taif'),F(631,632.43,'C',[131],'yathrib mecca asir najran tayma main saba sanaa himyar awsan hadramaut magan gerrha','Most tribes and rulers of Arabia had sent envoys; how firmly they were ruled is debated')]});

// ---------- Judaea, the Nabataeans and the desert ----------
A({id:'judea',n:'Judaea (Hasmoneans and Herod)',abbr:'Judaea',c:'#00807c',f:-142,t:6,cap:'Jerusalem',fdr:'Simon Thassi, brother of Judas Maccabeus',lr:'Augustus deposed Herod Archelaus in 6 CE and sent a Roman prefect',note:'Independent after the Maccabean revolt against the Seleucids. Pompey took Jerusalem in 63 BCE. Herod the Great, king under Rome from 37 BCE, rebuilt the Temple; his sons divided the land.',srcs:[128],
 frames:[F(-142,-110,'C',[128],'judah'),F(-110,-103,'C',[128],'judah samaria','John Hyrcanus conquered Idumaea and Samaria'),F(-103,-63,'C',[128],'judah samaria galilee philistia gilead','Alexander Jannaeus and Salome Alexandra'),
  F(-63,-37,'C',[128],'judah galilee','Reduced by Pompey'),F(-37,-30,'C',[128],'judah samaria galilee','Herod the Great'),F(-30,-4,'C',[128],'judah samaria galilee philistia','With lands east of the Jordan and in the Hauran'),F(-4,6,'C',[128],'judah samaria','Archelaus as ethnarch; Antipas held Galilee')]});
A({id:'nabataeans',n:'Nabataean Kingdom',abbr:'Nabataeans',c:'#555700',f:-168,t:106,cap:'Petra',fdr:'Aretas I is the first king known, about 168 BCE',lr:'Rabbel II died in 106 and Trajan made the kingdom the province of Arabia',note:'Arab traders who controlled the incense road and collected every drop of rain in the desert. They cut the tombs and temples of Petra and Hegra into the rock. The Arabic script goes back to theirs.',srcs:[128],
 frames:[F(-168,-84,'C',[128],'edom negev madyan','Nabataeans near Petra are first mentioned in 312 BCE'),F(-84,-72,'C',[128],'edom negev madyan moab bashan damascus dedan sinai tayma','Aretas III held Damascus'),F(-72,106,'C',[128],'edom negev madyan moab bashan dedan sinai tayma')]});
A({id:'emesa',c:'#36785f',n:'Kingdom of Emesa',abbr:'Emesa',f:-64,t:73,cap:'Emesa (Homs), Arethusa',fdr:'Sampsiceramus I',lr:'Joined to the province of Syria under Vespasian, soon after 72',note:'Arab priest-kings of the sun god Elagabal, allied with Rome. The emperor Elagabalus (218 to 222) came from the family of the priests of this temple.',srcs:[128],
 frames:[F(-64,73,'C',[128],'homs')]});
A({id:'lihyan',c:'#9a49a2',n:'Lihyan (Dadan)',abbr:'Lihyan',f:-450,t:-84,cap:'Dadan (al-Ula)',fdr:'Unknown',lr:'Unknown; the Nabataeans held the region by the 1st century BCE',note:'An oasis kingdom on the incense road, known from hundreds of inscriptions in its own script and from the lion tombs of al-Ula. Its dates are debated.',srcs:[128],
 frames:[F(-450,-84,'C',[128],'dedan')]});
A({id:'gerrha',c:'#57632c',n:'Gerrha',abbr:'Gerrha',f:-650,t:240,cap:'Gerrha (Thaj or Hofuf)',fdr:'Unknown',lr:'The region came under the Sasanians in the 3rd century',note:'A trading city of eastern Arabia, famous among the Greeks for its wealth. Antiochus III came with a fleet in 205 BCE and left with a gift of silver and incense. Its exact site is not certain.',srcs:[107],
 frames:[F(-650,240,'C',[107],'gerrha')]});

// ---------- South Arabia and Aksum ----------
A({id:'sabaeans',n:'Kingdom of Saba (Sheba)',abbr:'Saba',c:'#497b35',cut:['minaeans','qataban','hadhramaut'],f:-800,t:275,cap:'Marib',fdr:'Unknown; Assyrian texts name rulers of Saba in the 8th century BCE',lr:'Annexed by Himyar about 275',note:'The Sheba of the Bible, grown rich by frankincense and myrrh. Its great dam at Marib watered fields for more than a thousand years. The visit of the queen to Solomon has no support outside scripture.',srcs:[127],
 frames:[F(-800,-685,'C',[127],'saba sanaa'),F(-685,-400,'C',[127],'saba sanaa main najran himyar awsan','Conquests of Karib\'il Watar; Qataban and Hadhramaut were allies'),F(-400,-110,'C',[127],'saba sanaa','Ma\'in and Qataban became independent'),
  F(-110,-25,'C',[127],'saba sanaa main najran'),F(-25,100,'C',[127],'saba sanaa main najran','United with Himyar',{ov:1}),F(100,275,'C',[127],'saba sanaa main najran','Independent again')]});
A({id:'awsan',c:'#3f668d',n:'Awsan',abbr:'Awsan',f:-800,t:-685,cap:'Hagar Yahirr',fdr:'Unknown',lr:'Destroyed by Karib\'il Watar of Saba in the early 7th century BCE; its king Murattaʿ is named in his inscription',note:'One of the oldest kingdoms of South Arabia, in the Wadi Markha. It returned as a small kingdom in the 1st century BCE.',srcs:[127],
 frames:[F(-800,-685,'C',[127],'awsan')]});
A({id:'minaeans',n:'Kingdom of Ma\'in (Minaeans)',abbr:'Ma\'in',c:'#9399e8',f:-600,t:-110,cap:'Qarnaw, Yathill (Baraqish)',fdr:'Unknown',lr:'Its cities fell to Saba in the late 2nd or the 1st century BCE',note:'A trading people of the Jawf whose merchants left inscriptions in the oasis of Dadan, in Egypt and on the Greek island of Delos.',srcs:[127],
 frames:[F(-600,-400,'C',[127],'main','Under Saba',{ov:1}),F(-400,-110,'C',[127],'main najran')]});
A({id:'qataban',n:'Qataban',abbr:'Qataban',c:'#a44f43',f:-700,t:200,cap:'Timna',fdr:'Unknown',lr:'Absorbed by Hadhramaut in the 2nd century, about 200 at the latest',note:'A kingdom of the Wadi Bayhan on the incense road. For about three centuries it controlled the coast at the Bab al-Mandab.',srcs:[127],
 frames:[F(-700,-400,'C',[127],'qataban','Ally of Saba'),F(-400,-110,'C',[127],'qataban awsan himyar','Greatest extent'),F(-110,200,'C',[127],'qataban')]});
A({id:'hadhramaut',n:'Kingdom of Hadhramaut',abbr:'Hadhramaut',c:'#b99b82',f:-700,t:300,cap:'Shabwa',fdr:'Unknown',lr:'Annexed by Himyar about 300',note:'The country of frankincense. From the port of Qana and the colony of Sumhuram in Dhofar its incense went to India, Egypt and Rome.',srcs:[127],
 frames:[F(-700,-330,'C',[127],'hadramaut','At times under Saba'),F(-330,200,'C',[127],'hadramaut dhofar'),F(200,300,'C',[127],'hadramaut dhofar qataban')]});
A({id:'himyarite-kingdom',n:'Himyarite Kingdom',abbr:'Himyar',c:'#765ba4',f:-110,t:570.5,cap:'Zafar, later Sanaa',fdr:'Unknown; its era counts from 110 BCE',lr:'Conquered by the Sasanians about 570; Aksum had already placed its own kings here from 525',note:'It united South Arabia about 300. Its kings turned to Judaism in the late 4th century. After Dhu Nuwas had Christians killed at Najran, Aksum invaded and ended the old line in 525.',srcs:[127],
 frames:[F(-110,-25,'C',[127],'himyar awsan'),F(-25,100,'C',[127],'himyar awsan sanaa saba main najran','United with Saba'),F(100,275,'C',[127],'himyar awsan'),F(275,300,'C',[127],'himyar awsan sanaa saba main najran'),
  F(300,440,'B',[25,127],'yemen -asir'),F(440,525.5,'B',[25,127],'yemen','Overlord of the tribes of central Arabia',{cut:['kinda']}),F(525.5,570.5,'C',[127],'yemen -dhofar -asir','Under Aksum; Abraha ruled as king from about 535',{ov:1})]});
A({id:'kinda',c:'#b35669',n:'Kinda',abbr:'Kinda',f:450,t:540,cap:'Unknown',fdr:'Hujr Akil al-Murar',lr:'Broke apart after the death of al-Harith ibn Amr in 528',note:'A tribe from the south whose chiefs led a federation of the tribes of central Arabia for the kings of Himyar. The poet Imru al-Qais belonged to the family.',srcs:[128],
 frames:[F(450,540,'D',[128],0,'Tribes, not a territory with borders. Searched: Wikipedia articles Kinda and Himyarite Kingdom',{ps:[[[42.2,26.4],[44.5,27],[46.5,26.2],[47.3,24.5],[46.4,22],[44.8,20.5],[43.2,21.5],[42.2,24]]]})]});
var AKSUM=[[[37,15.6],[37.9,17.2],[38.7,17.9],[39.1,16],[39.8,15.1],[41.2,14.6],[42.7,12.9],[41.6,12.4],[40,12.2],[38.6,12.3],[37.3,13.1],[36.6,14.3]]];
A({id:'kingdom-of-axum',n:'Kingdom of Aksum',abbr:'Aksum',c:'#a0542a',f:50,t:960,cap:'Aksum',fdr:'Unknown; Zoskales, named in a Greek guide for merchants, is often seen as its first known king',lr:'Declined after the 7th century; the end about 960 is known only from later tradition',note:'A trading power on the Red Sea that struck its own gold coins and raised stone pillars up to 33 metres high. King Ezana became a Christian in the 4th century.',srcs:[129],
 frames:[F(50,525.5,'C',[129],0,'Aksumites also held parts of the Arabian coast in the 3rd century',{ps:AKSUM}),F(525.5,570.5,'C',[129],'yemen -dhofar -asir','King Kaleb conquered Himyar in 525; Abraha soon ruled there on his own',{ps:AKSUM}),F(570.5,960,'C',[129],0,'',{ps:AKSUM})]});

// ---------- Central Asia ----------
A({id:'wusun',n:'Wusun',abbr:'Wusun',c:'#cd86bf',cut:['xiongnu','xionites','kidarites','hephthalites'],f:-160,t:437,cap:'Chigu',fdr:'Unknown; Liejiaomi led them to the Ili valley',lr:'Last mentioned in Chinese sources in 436',note:'A people of mounted herders between the Tian Shan and Lake Balkhash. The Han court gave them princesses to win them as allies against the Xiongnu.',srcs:[130],
 frames:[F(-160,437,'C',[130],0,'Ili valley and Lake Issyk Kul; borders not known',{ps:[[[72.5,42.9],[75,41.4],[78,41.6],[81,42.6],[84,43.6],[83,45.4],[79,46.3],[75,45.6],[73,44.6]]]})]});
A({id:'dayuan',n:'Dayuan (Ferghana)',abbr:'Dayuan',c:'#28b8b1',f:-130,cap:'Ershi',fdr:'Unknown; perhaps descendants of Greek settlers',lr:'Fades from Chinese sources after the 1st century',note:'The Chinese name for the Ferghana valley, with walled towns, wine and the "heavenly horses". The Han emperor Wu sent two armies to get such horses, from 104 to 101 BCE.',srcs:[130]});
var TARIM=[[[73.9,38.2],[75,40.2],[80,41.9],[87.5,42.9],[92.5,42.9],[94.3,40.5],[90,38.6],[82.5,36.2],[77.5,36.6]]];
A({id:'protectorate-of-the-western-regions',n:'Protectorate of the Western Regions',abbr:'W. Regions',c:'#26b5c7',f:-60,t:439,cap:'Wulei, later Tuoqian',fdr:'Zheng Ji, first protector general of the Han',lr:'The office ended with the last of the Sixteen Kingdoms in 439',note:'Chinese supervision of the oasis kingdoms of the Tarim Basin, set up in 60 BCE and lost and renewed several times. The local kings stayed on their thrones.',srcs:[130],
 frames:[F(-60,9,'C',[130],0,'',{ps:TARIM}),F(9,74,'C',[130],0,'Given up under Wang Mang',{ov:1,ps:TARIM}),F(74,107,'C',[130],0,'Restored by the campaigns of Dou Gu and Ban Chao',{ps:TARIM}),
  F(107,335,'C',[130],0,'Given up after a revolt of the Qiang and restored for short times only, as in 123 to 124',{ov:1,ps:TARIM}),F(335,439,'C',[130],0,'Renewed by Former Liang, with its seat at Gaochang',{ps:TARIM})]});

// ---------- states of other maps: only who yields where both claim land ----------
A({id:'roman-republic',cut:['kingdom-of-pontus','kingdom-of-armenia','nabataeans','ptolemaic-kingdom','kingdom-of-cappadocia','judea']});
A({id:'roman-empire',cut:['palmyrene-empire','parthian-empire','sasanian-empire','hatra','kingdom-of-armenia','kingdom-of-adiabene','kingdom-of-gordyene','kingdom-of-osroene','kingdom-of-commagene','kingdom-of-cappadocia','kingdom-of-pontus','atropatene','nabataeans','judea','emesa','himyarite-kingdom','kingdom-of-axum']});
A({id:'byzantine-empire',cut:['ghassanids']});
A({id:'hunnic-empire',cut:['sasanian-empire','kingdom-of-armenia','caucasian-albania','caucasian-iberia']});
A({id:'yuezhi',cut:['dayuan','wusun']});
A({id:'kingdom-of-kush',cut:['twenty-fifth-dynasty-of-egypt','twenty-sixth-dynasty-of-egypt']});
// Grades. The outlines above are drawn by hand from towns, rivers, ranges and old provinces; the articles named give names and dates, not lines.
// So they count as D, except where Cliopatria's shape of the same state agrees by 65% or more (area in common by area of both; measured in
// December 2026): these are C, with Cliopatria as the source. Between 50 and 65% a shape keeps the grade of the one before it, so that a
// state does not turn pale and back from one date to the next. Listed: the years in which the C shapes begin.
var AGREE={
'achaemenid-empire':[-538.2,-330.25], 'himyarite-kingdom':[-110,100,275], 'hittites':[-1316], 'kingdom-of-armenia':[252,298,387],
'kingdom-of-axum':[525.5], 'lower-egypt':[-2130], 'lydia':[-560], 'macedonian-empire':[-320], 'parthian-empire':[-95,-83,-63,116.2,117.65,165,197],
'ptolemaic-kingdom':[-276,-205,-200], 'sasanian-empire':[240.9,484,628.3,636.9,642.3], 'seleucid-empire':[-261],
'twenty-sixth-dynasty-of-egypt':[-656,-609,-605,-570,-545]};
STATES.slice(FIRST).forEach(function(s){ (s.frames||[]).forEach(function(f){
  if(f.g!=='C'||f.srcs.indexOf(25)>=0) return;
  if((AGREE[s.id]||[]).indexOf(f.f)>=0) f.srcs=[25].concat(f.srcs);
  else { f.g='D'; f.note=f.note||'Drawn by hand from towns, rivers and ranges. Compared with Cliopatria; no source at hand shows this line'; }
}); });
})();
