// Chapter 2 extension: data-only definitions; loaded after data.js and before engine.js.
Object.assign(DB.heroes,{
 sena:{name:"セナ",job:"水紋術師",row:"後衛",hp:94,mp:65,atk:10,def:6,mag:31,spd:14,art:9,skills:["water","purify","tidal"],branches:[["潮導師","蒼潮嵐",0,4,15,{kind:"allmagic",power:2.0,cost:12,element:"水"}],["雪晶師","雪晶雨",0,8,12,{kind:"allmagic",power:1.9,cost:11,element:"氷",status:"slow"}],["星契師","星紋撃",2,5,14,{kind:"magic",power:2.6,cost:10,element:"光"}]]},
 klaus:{name:"カイル",job:"拳導士",row:"前衛",hp:145,mp:30,atk:28,def:11,mag:6,spd:16,art:10,skills:["fist","stunfist"],branches:[["剛拳士","崩山拳",14,3,0,{kind:"hit",power:2.65,cost:9}],["風拳士","瞬風連打",9,4,3,{kind:"all",power:1.8,cost:8}],["護心士","明心の陣",5,12,4,{kind:"barrier",power:1,cost:9}]]}
});
Object.assign(DB.skills,{
 water:{name:"水紋弾",cost:5,kind:"magic",power:1.65,element:"水"},purify:{name:"清流の祈り",cost:5,kind:"cleanse",power:1},tidal:{name:"潮の環",cost:8,kind:"allmagic",power:1.4,element:"水"},
 fist:{name:"裂石拳",cost:4,kind:"hit",power:1.85},stunfist:{name:"気脈断",cost:7,kind:"hit",power:1.45,status:"stun"},
 firestorm:{name:"緋炎嵐",cost:12,kind:"allmagic",power:1.9,element:"火"},icefield:{name:"白銀の霜域",cost:12,kind:"allmagic",power:1.85,element:"氷",status:"slow"},
 highheal:{name:"星脈の癒し",cost:11,kind:"heal",power:3.0},stag:{name:"白角の守護霊",cost:18,kind:"summon",power:2.4,element:"光"}
});
Object.assign(DB.enemies,{
 thornwolf:{name:"棘牙の森獣",hp:520,atk:36,def:11,spd:18,art:12,xp:85,gold:42,weak:"火",status:"poison"},
 tidewraith:{name:"水影の霊",hp:580,atk:37,def:10,spd:15,art:13,xp:100,gold:49,weak:"雷",status:"slow"},
 riverboss:{name:"水脈の番人",hp:4600,atk:105,def:18,spd:13,art:14,xp:480,gold:320,weak:"光",boss:true,status:"slow",chargeName:"蒼水の審判"}
});
Object.assign(DB.items,{
 antidote:{name:"清浄薬",price:25,desc:"戦闘中の状態異常を解除"},
 moonblade:{name:"月紋の武具",price:260,slot:"weapon",atk:17,mag:15,desc:"攻撃+17 魔力+15"},
 moonrobe:{name:"水晶の護衣",price:210,slot:"armor",def:10,desc:"防御+10"}
});
Object.assign(DB.zones,{
 frontier:{name:"翠樹の宿場",art:6,desc:"北の森の入り口にある小さな宿場。",nodes:[["水紋術師","event","senaJoin"],["旅の拳導士","event","klausJoin"],["道具・武具店","shop"],["宿屋","inn"],["北の森へ","travel","forest"],["リンデの街へ","travel","town"]]},
 forest:{name:"星影の森",art:7,desc:"星の光を隠すように深い森が続いている。",nodes:[["森の魔物","fight","forest"],["白角の泉","event","stagPact"],["古木の宝箱","chest","forestChest"],["宿場へ","travel","frontier"],["水脈の神殿へ","travel","aqueduct"]]},
 aqueduct:{name:"水脈の神殿",art:8,desc:"失われた盟約を記した古代の水路。",nodes:[["古代水路の魔物","fight","aqueduct"],["水碑の記憶","event","waterSeal"],["封印の間","event","riverBoss"],["森へ","travel","forest"]]}
});
DB.zones.ruin.nodes.push(["北の宿場へ","travel","frontier"]);
DB.zones.town.nodes.push(["北の宿場へ","travel","frontier"]);
Object.assign(DB.events,{
 senaJoin:[["セナ","水の流れが変わったの。北の神殿で、ずっと昔の盟約が目覚めようとしている。"],["アレン","鐘の契約と同じ力か？"],["セナ","そう。私も確かめたい。一緒に行かせて。"]],
 klausJoin:[["カイル","王家の密偵がこの宿場を探っている。俺にも守りたい人がいる。"],["ガルド","ならば共に行こう。剣が届かぬ時には、お前の拳を頼る。"]],
 stagPact:[["白角の守護霊","水の誓約を継ぐ者よ。力を求めるのではなく、生命を守る意志を示せ。"],["セナ","守りたい人たちがいます。どうか、力を貸してください。"],["白角の守護霊","その願いが真実なら、我はそなたと共に歩もう。"]],
 waterSeal:[["ミラ","碑文には、鐘と泉が同じ契約の一部だったと書かれている。"],["アレン","王は盟約を一つずつ断ち切っているのか……。"],["セナ","水の精霊が封じられている。これ以上の犠牲を出させない。"]],
 riverBoss:[["水脈の番人","古き契約を破る者、立ち去れ。泉の記憶を渡すことはできぬ。"],["アレン","契約を取り戻すために来た。俺たちの覚悟を見てくれ。"]],
 ending2:[["セナ","水の流れが戻った……。神殿が息を吹き返したみたい。"],["カイル","だが、碑文の先にはまだ別の契約がある。王国の秘密はこれで終わりじゃない。"],["アレン","次は東の山脈だ。誓いを奪う者を、必ず止める。"]]
});
DB.encounters={field:[["wolf","wolf"],["wolf","wraith"]],cave:[["wraith","brute"],["wraith","brute","thunderbat"]],forest:[["thornwolf","thornwolf"],["thornwolf","tidewraith"]],aqueduct:[["tidewraith","tidewraith"],["thornwolf","tidewraith","thunderbat"]],boss:[["boss"]],riverboss:[["riverboss"]]};
DB.chapter2="第2章　水脈の記憶";
DB.statuses={poison:{name:"毒",turns:3},slow:{name:"鈍足",turns:2},stun:{name:"気絶",turns:1}};
DB.skills.antidote={name:"清浄薬",cost:0,kind:"cureItem",power:1};

DB.enemies.rematch={...DB.enemies.boss,name:"封鐘の巨像・強化",hp:5000,atk:112,xp:350,gold:200};
DB.encounters.rematch=[["rematch"]];
DB.zones.ruin.nodes.push(["巨像・強化再戦","event","rematch"]);
