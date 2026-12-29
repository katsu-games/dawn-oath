const DB={
version:1,title:"黎明の誓約",chapter:"第1章　沈黙する鐘",
heroes:{
 alen:{name:"アレン",job:"誓剣士",row:"前衛",hp:132,mp:24,atk:23,def:10,mag:7,spd:12,art:0,skills:["blade","guard"],branches:[["暁の騎士","聖光撃",8,8,4,{kind:"hit",power:2.35,cost:8,element:"光"}],["魔紋剣士","魔炎剣",11,0,8,{kind:"hit",power:2.6,cost:9,element:"火"}],["鉄壁将","重盾撃",4,14,0,{kind:"hit",power:2.2,cost:7}]]},
 lise:{name:"リゼ",job:"祈紡師",row:"後衛",hp:88,mp:52,atk:10,def:6,mag:25,spd:10,art:1,skills:["heal","light"],branches:[["星祈導師","星の祝福",0,6,12,{kind:"heal",power:2.55,cost:9}],["聖杖士","聖裁",6,0,10,{kind:"magic",power:2.4,cost:9,element:"光"}],["結界守","守護結界",0,12,6,{kind:"barrier",power:1,cost:10}]]},
 mira:{name:"ミラ",job:"燐火術師",row:"後衛",hp:83,mp:56,atk:9,def:5,mag:29,spd:13,art:2,skills:["flame","frost"],branches:[["炎紋卿","紅蓮嵐",0,0,16,{kind:"magic",power:2.55,cost:10,element:"火"}],["霜紡師","氷晶嵐",0,7,9,{kind:"magic",power:2.55,cost:9,element:"氷"}],["雷詠師","天雷",3,0,13,{kind:"magic",power:2.6,cost:10,element:"雷"}]]},
 rowan:{name:"ロウ",job:"森弓士",row:"後衛",hp:103,mp:30,atk:22,def:7,mag:8,spd:17,art:3,skills:["arrow","volley"],branches:[["鷹眼士","穿空射",12,0,0,{kind:"hit",power:2.55,cost:8}],["風猟師","疾風矢",9,2,5,{kind:"hit",power:2.3,cost:7}],["獣衛士","獣牙撃",8,8,0,{kind:"hit",power:2.4,cost:8}]]},
 garr:{name:"ガルド",job:"城盾兵",row:"前衛",hp:160,mp:22,atk:19,def:15,mag:5,spd:7,art:4,skills:["bash","guard"],branches:[["大盾将","城砕撃",7,12,0,{kind:"hit",power:2.35,cost:8}],["護印士","護印撃",5,8,7,{kind:"hit",power:2.35,cost:8,element:"光"}],["戦斧公","断岩撃",15,3,0,{kind:"hit",power:2.7,cost:10}]]}
},
skills:{
 attack:{name:"通常攻撃",cost:0,kind:"hit",power:1},blade:{name:"誓剣・閃",cost:5,kind:"hit",power:1.85},guard:{name:"守護の構え",cost:3,kind:"cover",power:1},heal:{name:"癒しの祈り",cost:6,kind:"heal",power:1.7},light:{name:"光の矢",cost:4,kind:"magic",power:1.35,element:"光"},flame:{name:"燐火",cost:6,kind:"magic",power:1.6,element:"火"},frost:{name:"霜晶",cost:6,kind:"magic",power:1.6,element:"氷"},arrow:{name:"穿ち矢",cost:4,kind:"hit",power:1.7},volley:{name:"風裂連射",cost:7,kind:"all",power:1.15},bash:{name:"盾砕き",cost:5,kind:"hit",power:1.75},defend:{name:"防御",cost:0,kind:"shield",power:1},potion:{name:"治癒薬",cost:0,kind:"item",power:65},ether:{name:"霊水",cost:0,kind:"mp",power:25}
},
enemies:{
 wolf:{name:"苔牙獣",hp:170,atk:21,def:5,spd:12,art:5,xp:24,gold:19,weak:"火"},
 wraith:{name:"晶霊",hp:210,atk:25,def:7,spd:11,art:6,xp:32,gold:24,weak:"光"},
 brute:{name:"岩殻獣",hp:275,atk:28,def:12,spd:6,art:5,xp:40,gold:30,weak:"氷"},
 thunderbat:{name:"晶雷蝠",hp:90,atk:19,def:6,spd:15,art:8,xp:36,gold:26,weak:"雷"},
 boss:{name:"封鐘の巨像",hp:2400,atk:75,def:13,spd:8,art:7,xp:250,gold:180,weak:"氷",boss:true}
},
items:{potion:{name:"治癒薬",price:18,desc:"HPを65回復"},ether:{name:"霊水",price:30,desc:"MPを25回復"},iron:{name:"鋼の武具",price:70,slot:"weapon",atk:6,mag:5,desc:"攻撃+6 魔力+5"},silk:{name:"護紋の外套",price:65,slot:"armor",def:5,desc:"防御+5"},silver:{name:"銀の武具",price:150,slot:"weapon",atk:11,mag:9,desc:"攻撃+11 魔力+9"},charm:{name:"守護の護符",price:95,slot:"accessory",def:3,desc:"防御+3"}},
zones:{
 castle:{name:"アルヴェル王城",art:0,desc:"王城の鐘が、今朝から鳴らない。",nodes:[["謁見の間","event","order"],["練兵場","event","guardJoin"],["城門","travel","town"]]},
 town:{name:"リンデの街",art:1,desc:"街道に面した交易の街。",nodes:[["街の広場","event","liseJoin"],["酒場","event","rowanJoin"],["道具・武具店","shop"],["宿屋","inn"],["王城へ","travel","castle"],["風渡りの街道へ","travel","field"]]},
 field:{name:"風渡りの街道",art:2,desc:"王国北部へ続く丘陵。異変が広がっている。",nodes:[["街道を探索","fight","field"],["見張り台","event","miraJoin"],["旅人の荷箱","chest","fieldChest"],["リンデの街へ","travel","town"],["蒼晶の坑道へ","travel","cave"]]},
 cave:{name:"蒼晶の坑道",art:3,desc:"古代の鐘が沈む、青い鉱石の迷宮。",nodes:[["坑道を探索","fight","cave"],["石扉の紋章","event","seal"],["古い宝箱","chest","caveChest"],["街道へ","travel","field"],["封鐘の間へ","travel","ruin"]]},
 ruin:{name:"封鐘の間",art:4,desc:"王国の歴史から消された聖堂。",nodes:[["鐘の祭壇","event","boss"],["坑道へ","travel","cave"]]}
},
events:{
 order:[["国王 ヴァレイン","北の鐘が沈黙した。鐘は王国を護る契約の証だ。誓剣士アレン、原因を調べてくれ。"],["アレン","鐘の守り手たちは、どうなったのです？"],["国王 ヴァレイン","……連絡が途絶えた。だが、鐘そのものには決して剣を向けるな。"]],
 guardJoin:[["ガルド","剣だけでは守れぬものもある。私も同行しよう。"],["アレン","頼りにしています。帰還したら、鐘のことを王に問います。"]],
 liseJoin:[["リゼ","鐘の音が消えた夜、北から祈りの声が聞こえたの。私も連れていって。"],["アレン","危険な旅になる。それでも？"],["リゼ","だからこそ、ひとりにはできない。"]],
 rowanJoin:[["ロウ","北の森で獣が変異している。俺はあの森で育った。案内するぜ。"]],
 miraJoin:[["ミラ","この結晶は鐘の力を吸っている。放っておくと、街まで飲み込むわ。"],["アレン","君なら、封鐘の仕掛けがわかるか？"],["ミラ","もちろん。貸しひとつね。"]],
 seal:[["ミラ","古い文字ね……『誓いを失った王は、鐘の魂を奪う』。"],["ガルド","我が王家の紋章だ。なぜ、ここに……。"],["リゼ","奥からまだ声がする。行こう。"]],
 boss:[["封鐘の巨像","契約者の血を感知。破棄された盟約を、再執行する。"],["アレン","君を壊すために来たんじゃない。だが、これ以上犠牲は出させない！"]],
 ending:[["リゼ","鐘が……泣いている。"],["ミラ","契約を破ったのは巨像じゃない。王国側よ。"],["ガルド","陛下はこの場所を知っていた。私たちに隠していたのだ。"],["アレン","帰ろう。真実がどんなものでも、今度は自分の目で確かめる。"]]
}
};
