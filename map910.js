// Final region: six new local maps, world map and chapter 8 connection.
const SKY_ROADS={};
for(const [id,art,kind,encounter] of [
 ["skyhaven",30,"hub",null],["skybridge",31,"field",155],["skycourt",32,"dungeon-trial",165],
 ["starcamp",33,"hub",null],["starfield",34,"field",165],["dawnthrone",35,"dungeon-end",175]
]){
 addMap58(id,art,kind,encounter);SKY_ROADS[id]=NORTH_ROADS[id];delete NORTH_ROADS[id];
}
tuneMap58("skyhaven",[[38,37],[63,44],[25,44],[75,44],[50,23],[50,82]],[[10,[[50,82],[50,45],[50,23]]],[9,[[25,44],[50,44],[75,44]]]]);
tuneMap58("skybridge",[[50,61],[50,29],[70,44],[50,82],[50,16]],[[9,[[50,82],[50,61],[50,16]]],[8,[[50,44],[70,44]]]]);
tuneMap58("skycourt",[[50,61],[35,43],[65,43],[50,22],[43,80],[58,80]],[[11,[[50,82],[50,61],[50,22]]],[9,[[35,43],[50,43],[65,43]]]]);
tuneMap58("starcamp",[[38,39],[63,44],[25,44],[75,44],[50,23],[50,82]],[[10,[[50,82],[50,45],[50,23]]],[9,[[25,44],[50,44],[75,44]]]]);
tuneMap58("starfield",[[50,62],[50,28],[70,43],[50,82],[50,16]],[[9,[[50,82],[50,62],[50,16]]],[8,[[50,43],[70,43]]]]);
tuneMap58("dawnthrone",[[50,61],[35,44],[65,44],[50,25],[50,82]],[[10,[[50,82],[50,61],[50,25]]],[9,[[35,44],[50,44],[65,44]]]]);
MAPS.riftgate.spots.push([66,76]);MAPS.riftgate.routes.push([8,[[50,76],[62,76]]]);
WORLD_REGIONS.skyworld={name:"天穹・黎明の地方",keys:["skyhaven","skybridge","skycourt","starcamp","starfield","dawnthrone"],unlock:"ending8Seen"};
MAPS.skyworld=SKY_ROADS.skyworld={art:36,start:[50,36],bounds:[8,8,92,92],spots:[[18,31],[50,29],[82,31],[18,71],[50,71],[82,71]],routes:[[5,[[18,31],[36,30],[50,29],[65,30],[82,31]]],[5,[[50,29],[50,57],[50,71]]],[5,[[18,71],[35,71],[50,71],[66,71],[82,71]]]],blocks:[]};
