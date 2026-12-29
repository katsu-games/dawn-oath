// Chapter 5–8 map definitions. Local routes and two additional regional world maps.
const CENTRAL_WORLD_KEYS=["capital","deadgarden","blackpalace","blueport","tidalcoast","bluelight"];
const NORTH_WORLD_KEYS=["snowtown","frostwood","icearchive","duskcamp","voidmoor","riftgate"];
const WORLD_REGIONS={
 world:{name:"アルヴェル西部",keys:WORLD_KEYS,unlock:null},
 eastworld:{name:"東部山脈・砂の地方",keys:EAST_WORLD_KEYS,unlock:"ending2Seen"},
 centralworld:{name:"王都・海の地方",keys:CENTRAL_WORLD_KEYS,unlock:"ending4Seen"},
 northworld:{name:"北雪原・境界の地方",keys:NORTH_WORLD_KEYS,unlock:"ending6Seen"}
};
function regionForZone(zone){return Object.keys(WORLD_REGIONS).find(k=>WORLD_REGIONS[k].keys.includes(zone))||"world"}
const NORTH_ROADS={};
const normalStart=[50,82];
function addMap58(id,art,kind,encounter){
 let spots,routes;
 if(kind==="hub"){
  spots=[[34,32],[65,36],[32,61],[68,61],[50,17],[50,82]];
  routes=[[13,[[50,82],[50,61],[50,43],[50,17]]],[10,[[34,32],[50,43],[65,36]]],[9,[[32,61],[50,61],[68,61]]]];
 }else if(kind==="field"){
  spots=[[50,54],[50,25],[67,60],[50,82],[67,24]];
  routes=[[12,[[50,82],[50,54],[50,25],[67,24]]],[10,[[50,54],[67,60]]]];
 }else if(kind==="dungeon-trial"){
  spots=[[50,54],[34,39],[66,39],[50,19],[37,79],[64,79]];
  routes=[[13,[[50,82],[50,54],[50,19]]],[10,[[34,39],[50,39],[66,39]]],[9,[[37,79],[50,82],[64,79]]]];
 }else if(kind==="dungeon-end"){
  spots=[[50,54],[34,39],[66,39],[50,19],[50,82]];
  routes=[[13,[[50,82],[50,54],[50,19]]],[10,[[34,39],[50,39],[66,39]]]];
 }else{
  spots=[[50,54],[34,39],[50,19],[37,79],[64,79]];
  routes=[[13,[[50,82],[50,54],[50,19]]],[10,[[34,39],[50,39]]],[9,[[37,79],[50,82],[64,79]]]];
 }
 let r={art,start:normalStart.slice(),spots,routes,bounds:[10,10,90,90],blocks:[]};if(encounter)r.encounter=encounter;
 NORTH_ROADS[id]=r;MAPS[id]=r;
}
addMap58("capital",16,"hub");addMap58("deadgarden",17,"field",132);addMap58("blackpalace",18,"dungeon",145);
addMap58("blueport",19,"hub");addMap58("tidalcoast",20,"field",138);addMap58("bluelight",21,"dungeon-trial",145);
addMap58("snowtown",22,"hub");addMap58("frostwood",23,"field",140);addMap58("icearchive",24,"dungeon-trial",150);
addMap58("duskcamp",25,"hub");addMap58("voidmoor",26,"field",145);addMap58("riftgate",27,"dungeon-end",155);
for(const [id,art] of [["centralworld",28],["northworld",29]]){
 let r={art,start:[48,45],bounds:[8,8,92,92],spots:[[21,25],[49,25],[77,25],[21,74],[50,75],[78,70]],routes:[[8,[[21,25],[49,25],[77,25]]],[8,[[49,25],[48,45],[21,74],[50,75],[78,70]]]],blocks:[]};NORTH_ROADS[id]=r;MAPS[id]=r;
}
// Align the marker positions with the painted landmarks and central walkways.
function tuneMap58(id,spots,routes){MAPS[id].spots=spots;MAPS[id].routes=routes}
tuneMap58("capital",[[45,29],[65,48],[26,48],[75,60],[50,18],[50,82]],[[11,[[50,82],[50,58],[62,48],[50,37],[50,18]]],[9,[[26,48],[38,48],[50,58],[65,48],[75,56]]]]);
tuneMap58("deadgarden",[[50,62],[50,30],[72,49],[50,82],[50,18]],[[10,[[50,82],[50,62],[60,49],[50,35],[50,18]]],[7,[[60,49],[72,49]]]]);
tuneMap58("blackpalace",[[50,57],[33,43],[50,17],[50,82],[62,72]],[[12,[[50,82],[50,57],[50,17]]],[9,[[33,43],[50,43]]],[8,[[50,72],[62,72]]]]);
tuneMap58("blueport",[[38,35],[64,46],[28,52],[71,58],[50,23],[50,82]],[[12,[[50,82],[50,57],[50,35],[50,23]]],[8,[[38,35],[50,39],[64,46]]],[9,[[28,52],[50,57],[71,55]]]]);
tuneMap58("tidalcoast",[[50,65],[50,31],[70,46],[50,82],[50,17]],[[10,[[50,82],[50,65],[50,46],[50,17]]],[7,[[50,46],[70,46]]]]);
tuneMap58("bluelight",[[50,58],[33,43],[67,43],[50,26],[50,83],[65,77]],[[11,[[50,83],[50,58],[50,26]]],[9,[[33,43],[50,43],[67,43]]],[8,[[50,77],[61,77]]]]);
tuneMap58("snowtown",[[35,36],[63,43],[26,71],[74,71],[50,30],[50,82]],[[12,[[50,82],[50,45],[50,30]]],[10,[[26,71],[50,67],[74,71]]],[10,[[35,36],[50,45],[63,43]]]]);
tuneMap58("frostwood",[[50,60],[50,30],[67,48],[50,82],[35,48]],[[11,[[50,82],[50,60],[50,30]]],[8,[[35,48],[50,52],[67,48]]]]);
tuneMap58("icearchive",[[50,60],[36,49],[66,49],[50,24],[38,79],[63,79]],[[13,[[50,82],[50,60],[50,24]]],[10,[[36,49],[50,49],[66,49]]],[9,[[38,79],[50,82],[63,79]]]]);
tuneMap58("duskcamp",[[36,32],[64,40],[34,57],[66,57],[50,23],[50,82]],[[12,[[50,82],[50,45],[50,23]]],[10,[[36,32],[50,40],[64,40]]],[10,[[34,57],[50,57],[66,57]]]]);
tuneMap58("voidmoor",[[50,60],[50,29],[65,45],[50,82],[35,43]],[[11,[[50,82],[50,60],[50,29]]],[9,[[35,43],[50,48],[65,45]]]]);
tuneMap58("riftgate",[[50,61],[36,52],[65,52],[50,33],[50,82]],[[13,[[50,82],[50,61],[50,33]]],[9,[[36,52],[50,52],[65,52]]]]);
tuneMap58("centralworld",[[22,30],[54,35],[84,27],[38,62],[54,63],[83,76]],[[7,[[22,30],[25,39],[31,44],[52,44],[54,35],[84,27]]],[7,[[84,27],[82,36],[67,41],[52,44],[46,58],[38,62],[47,68],[54,63],[83,76]]]]);
tuneMap58("northworld",[[22,32],[50,34],[81,29],[24,61],[53,73],[82,59]],[[8,[[22,32],[29,43],[50,46],[50,34],[57,35],[81,29]]],[8,[[50,46],[46,55],[35,61],[24,61],[39,65],[47,72],[53,73],[68,74],[82,59]]]]);
MAPS.suntemple.spots.push([60,70]);
