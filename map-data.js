// Coordinates are percentages of a square overhead illustration. Each zone has a walkable central area.
// Maps and interaction positions can be replaced independently of the story and combat engine.
const MAPS={
 world:{art:0,start:[50,50],bounds:[9,11,91,89],spots:[[22,34],[42,57],[59,42],[68,25],[83,36],[23,74],[47,81],[54,67]],blocks:[[62,64,91,87]]},
 castle:{art:1,start:[50,78],bounds:[13,15,87,88],spots:[[50,26],[73,53],[50,83]],blocks:[[15,19,26,36],[73,19,86,34]]},
 town:{art:2,start:[50,76],bounds:[12,15,88,88],spots:[[50,33],[25,48],[75,32],[75,67],[25,77],[50,82],[35,22]],blocks:[[14,18,23,34],[78,40,87,55]]},
 field:{art:3,start:[24,78],bounds:[10,12,90,88],spots:[[52,54],[65,25],[79,65],[24,80],[79,22]],encounter:115,blocks:[[13,14,29,34],[75,78,89,88]]},
 cave:{art:4,start:[30,80],bounds:[12,13,88,88],spots:[[50,48],[70,25],[27,32],[23,82],[75,78]],encounter:115,blocks:[[13,47,24,65],[76,43,88,59]]},
 ruin:{art:5,start:[50,78],bounds:[13,14,87,88],spots:[[50,25],[25,80],[75,80],[68,30]],blocks:[[15,15,26,35],[73,15,84,35]]},
 frontier:{art:6,start:[50,77],bounds:[12,15,88,88],spots:[[28,33],[72,34],[22,63],[75,62],[50,22],[50,82]],blocks:[[13,16,25,25],[76,15,87,25]]},
 forest:{art:7,start:[25,78],bounds:[12,14,88,88],spots:[[50,53],[51,25],[75,62],[24,80],[78,23]],encounter:120,blocks:[[12,15,25,30],[76,76,88,88]]},
 aqueduct:{art:8,start:[50,78],bounds:[13,15,87,88],spots:[[50,52],[28,32],[68,25],[50,82]],encounter:125,blocks:[[13,44,24,65],[76,44,87,65]]}
};
const WORLD_KEYS=["castle","town","field","cave","ruin","frontier","forest","aqueduct"];
// Eastern region; a separate view avoids crowding fourteen destinations on one map.
Object.assign(MAPS,{
 eastworld:{art:15,start:[48,48],bounds:[8,9,92,91],spots:[[22,30],[48,22],[76,31],[22,74],[50,69],[77,76]]},
 ridgecamp:{art:9,start:[50,78],bounds:[10,12,90,88],spots:[[28,31],[72,33],[23,65],[77,64],[50,23],[50,83]],blocks:[[12,16,24,25],[78,16,87,25]]},
 ridge:{art:10,start:[25,78],bounds:[10,12,90,88],spots:[[50,53],[50,26],[76,63],[24,80],[78,22]],encounter:125,blocks:[[12,15,23,29],[78,77,88,88]]},
 observatory:{art:11,start:[50,78],bounds:[10,12,90,88],spots:[[50,51],[26,33],[69,25],[25,82],[75,82]],encounter:135,blocks:[[13,45,22,62],[79,46,88,62]]},
 oasis:{art:12,start:[50,77],bounds:[10,12,90,88],spots:[[28,33],[50,40],[22,65],[77,65],[50,21],[50,84]],blocks:[[12,15,23,26],[78,15,88,27]]},
 canyon:{art:13,start:[25,78],bounds:[10,12,90,88],spots:[[50,53],[51,25],[76,62],[24,80],[78,22]],encounter:130,blocks:[[12,15,23,29],[77,76,89,88]]},
 suntemple:{art:14,start:[50,78],bounds:[10,12,90,88],spots:[[50,51],[28,32],[68,25],[50,82]],encounter:140,blocks:[[13,44,23,65],[77,44,88,65]]}
});
MAPS.aqueduct.spots.push([74,80]);
const EAST_WORLD_KEYS=["ridgecamp","ridge","observatory","oasis","canyon","suntemple"];
