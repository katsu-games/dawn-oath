// v1.0 optional systems. Main story data and save schema version remain intact.
const DIFFICULTIES={story:{name:"物語",hp:.78,atk:.72,def:.85},normal:{name:"標準",hp:1,atk:1,def:1},hard:{name:"強敵",hp:1.28,atk:1.18,def:1.1}};
const RELEASE_ITEMS={
 highpotion:{name:"大治癒薬",price:85,desc:"HPを300回復",chapter:3,kind:"item",power:300},
 highether:{name:"大霊水",price:115,desc:"MPを100回復",chapter:4,kind:"mp",power:100},
 elixir:{name:"星の雫",price:340,desc:"HPを900回復",chapter:8,kind:"item",power:900},
 revive:{name:"蘇生の羽",price:180,desc:"戦闘不能を最大HPの40%で回復",chapter:3,kind:"revive",power:.4}
};
for(const [k,v] of Object.entries(RELEASE_ITEMS)){DB.items[k]={name:v.name,price:v.price,desc:v.desc,chapter:v.chapter};DB.skills[k]={name:v.name,cost:0,kind:v.kind,power:v.power}}
DB.items.oathblade={name:"誓晶の武具",price:2400,slot:"weapon",atk:160,mag:150,desc:"攻撃+160 魔力+150（誓晶で製作）",craft:true};
DB.items.oatharmor={name:"誓晶の法衣",price:2100,slot:"armor",def:112,desc:"防御+112（誓晶で製作）",craft:true};
DB.items.oathcharm={name:"誓晶の指輪",price:1800,slot:"accessory",atk:38,mag:55,def:65,desc:"攻撃+38 魔力+55 防御+65（誓晶で製作）",craft:true};
const CONSUMABLES=["potion","ether","highpotion","highether","elixir","revive"];
const OPTIONAL_QUESTS=[
 {title:"街道の護衛",who:"リンデの商人",zone:"field",counter:"fieldWins",need:3,gold:160,text:"旅人が安全に街道を通れるよう、魔物をさらに3組倒してほしい。"},
 {title:"森の道しるべ",who:"北の宿場の子供",zone:"forest",counter:"forestWins",need:3,gold:350,text:"安心して森へ花を摘みに行きたい。魔物を3組追い払って。"},
 ...DB.laterChapters.map((c,i)=>({title:["山路の救援","砂漠の隊商","王都への便り","海辺の灯","凍原の旅人","境界の調査","空の巡回","星骸の残響"][i],who:DB.zones[c.hub].name+"の使者",zone:c.field,counter:c.fieldWins,need:3,gold:600+i*240,text:"この地の安全を守るため、"+DB.zones[c.field].name+"で魔物を3組討伐してほしい。"}))
];
// Optional requests use three distinct completion types; visit/supply tasks can be completed without extra combat.
Object.assign(OPTIONAL_QUESTS[2],{kind:"visit",visits:["ridge","observatory"],need:2,text:"白嶺峠と天儀の城塞を調べ、安全な道を知らせてほしい。訪れたことがある場所も報告できる。"});
Object.assign(OPTIONAL_QUESTS[3],{kind:"supply",items:{potion:3,ether:2},need:5,text:"旅の隊商が薬を使い果たした。治癒薬3個と霊水2個を分けてほしい。報告時に納品する。"});
Object.assign(OPTIONAL_QUESTS[5],{kind:"supply",items:{highpotion:2,highether:1},need:3,text:"海辺の診療所に薬が足りない。大治癒薬2個と大霊水1個を届けてほしい。"});
Object.assign(OPTIONAL_QUESTS[8],{kind:"visit",visits:["skybridge","skycourt"],need:2,text:"天輪回廊と黒天の聖院へ足を運び、空の道が通れることを確かめてほしい。"});
function questCount(q,p){if(!p)return 0;if(p.claimed)return q.need;if(q.kind==="visit")return q.visits.filter(z=>S.visited[z]).length;if(q.kind==="supply")return Object.entries(q.items).reduce((n,[k,v])=>n+Math.min(v,S.bag[k]||0),0);return Math.max(0,(S[q.counter]||0)-p.baseline)}
const REPLAY_BOSSES=[{type:"boss",chapter:1,done:()=>S.complete&&flags().endingSeen},{type:"riverboss",chapter:2,done:()=>flags().ending2Seen},...DB.laterChapters.map(c=>({type:c.bossBattle,chapter:c.n,done:()=>flags()[c.endingSeen]}))];
const CORRIDOR=[
 {name:"残響の門",type:"echo-1",text:"過去の守護者が再び立ちはだかる。"},
 {name:"誓晶の深層",type:"echo-2",text:"二体の幻影を同時に相手取る。"},
 {name:"無明の核",type:"echo-3",text:"誓いの結晶が生んだ、最後の試練。"}
];
DB.zones.echohall={name:"記憶の回廊",art:33,desc:"本編の先に開かれた誓晶の聖域。三つの祭壇を順に巡ろう。",nodes:[["残響の門","challenge","echo-1"],["誓晶の深層","challenge","echo-2"],["無明の核","challenge","echo-3"],["休息の泉","inn"],["王都へ帰る","travel","capital"]]};
MAPS.echohall={art:37,start:[50,89],bounds:[12,8,88,95],spots:[[50,56],[50,36],[50,14],[19,73],[50,90]],routes:[[7,[[50,90],[50,56],[50,36],[50,14]]],[5,[[19,73],[50,74]]]],blocks:[]};
const echoBase=DB.encounters.dawnboss[0][0], echoBaseEnemy=DB.enemies[echoBase];
DB.enemies.echoSentinel={...echoBaseEnemy,name:"誓晶の守門者",art:54,hp:50000,atk:340,def:185,spd:48,xp:3800,gold:1800,weak:"氷",phases:undefined,phaseWeak:"火",chargeName:"結晶崩落",chargePower:1.45};
DB.enemies.echoShade={...echoBaseEnemy,name:"無明の影",art:55,hp:36000,atk:330,def:170,spd:53,xp:2300,gold:1200,weak:"雷",phases:undefined,phaseWeak:undefined,chargeName:"影の奔流",chargeEvery:4,chargePower:1.25};
DB.enemies.echoHeart={...echoBaseEnemy,name:"無明の誓皇",art:56,chargeName:"無明の波動",hp:82000,atk:380,def:220,spd:58,xp:6500,gold:3500,weak:"光",phases:[{at:.65,title:"夜の紋章",weak:"火",atk:400,chargeName:"黒炎の輪",chargePower:1.5},{at:.3,title:"終焉の誓い",weak:"雷",atk:420,chargeName:"無明の裁き",chargePower:1.65}],chargeEvery:3};
Object.assign(DB.encounters,{"echo-1":[["echoSentinel"]],"echo-2":[["echoShade","echoShade"]],"echo-3":[["echoHeart"]]});
for(const b of REPLAY_BOSSES)DB.encounters["replay-"+b.type]=DB.encounters[b.type];
function releaseDefaults(s=S){s.difficulty??="normal";s.questProgress??={};s.crystals??=0;s.defeated??={};s.journal??=[];s.challengeRecords??={};s.corridorStage??=0}
function releaseValidation(s,out,n){
 if(s.difficulty!==undefined&&!Object.hasOwn(DIFFICULTIES,s.difficulty))throw Error("difficulty");out.difficulty=s.difficulty??"normal";
 out.crystals=n(s.crystals??0);out.corridorStage=n(s.corridorStage??0,3);out.questProgress={};out.defeated={};out.journal=[];out.challengeRecords={};
 for(let [k,v] of Object.entries(s.questProgress??{})){if(!/^([0-9])$/.test(k)||!OPTIONAL_QUESTS[Number(k)]||!v||typeof v.claimed!=="boolean")throw Error("quest");out.questProgress[k]={baseline:n(v.baseline),claimed:v.claimed}}
 for(let [k,v] of Object.entries(s.defeated??{})){if(!Object.hasOwn(DB.enemies,k))throw Error("enemy");out.defeated[k]=n(v)}
 if(s.journal!==undefined&&!Array.isArray(s.journal))throw Error("journal");for(let k of s.journal??[]){if(typeof k!=="string"||!Object.hasOwn(DB.events,k))throw Error("event");if(!out.journal.includes(k))out.journal.push(k)}
 for(let [k,v] of Object.entries(s.challengeRecords??{})){if(!challengeType(k)||!v||!Object.hasOwn(DIFFICULTIES,v.difficulty))throw Error("challenge");out.challengeRecords[k]={turns:n(v.turns,100000),difficulty:v.difficulty}}
}
function challengeBackground(type){if(type.startsWith("echo-"))return 33;let original=type.slice(7),zone=chapterForBoss(original)?.dungeon||(original==="riverboss"?"aqueduct":"ruin");return DB.zones[zone].art}
function challengeType(type){return CORRIDOR.some(c=>c.type===type)||REPLAY_BOSSES.some(b=>"replay-"+b.type===type)}
function scaleEnemy(e,type){let d=DIFFICULTIES[S.difficulty]||DIFFICULTIES.normal,m=type.startsWith("replay-")?1.12:1;let x={...e,hp:Math.round(e.hp*d.hp*m),atk:Math.round(e.atk*d.atk*m),def:Math.round(e.def*d.def*m)};if(e.phases)x.phases=e.phases.map(p=>({...p,...(p.atk!==undefined?{atk:Math.round(p.atk*d.atk*m)}:{})}));return x}
function difficultyMenu(){if(B||!S)return;modal("難易度",'<p>戦闘前ならいつでも変更できます。標準はv0.6と同じ敵能力です。経験値と報酬は変わりません。</p>'+Object.entries(DIFFICULTIES).map(([k,d])=>'<div class="listrow"><div><b>'+d.name+(S.difficulty===k?"（選択中）":"")+'</b><p>敵HP '+Math.round(d.hp*100)+'%／攻撃 '+Math.round(d.atk*100)+'%／防御 '+Math.round(d.def*100)+'%</p></div>'+btn("選択","setDifficulty('"+k+"')","",S.difficulty===k)+'</div>').join(""),btn("戻る","help()"))}
function setDifficulty(k){if(B||!Object.hasOwn(DIFFICULTIES,k))return;S.difficulty=k;save(0,true);render();difficultyMenu()}
// Short camp conversations use the existing journal and require the named companion.
const COMPANION_TALKS=[
 {key:"campKyle1",id:"klaus",chapter:2,title:"カイル：守りたい人",lines:[["カイル","宿場に幼い子を連れた姉がいる。あの人たちが安心して橋を渡れる日まで、戦うと決めたんだ。"],["アレン","君が帰る場所を、一緒に守ろう。"]]},
 {key:"campRow1",id:"rowan",chapter:2,title:"ロウ：森の約束",lines:[["ロウ","森で弓を教えてくれたのは、名前も知らない旅人だった。今度は俺が、迷った子どもを助けたい。"],["リゼ","その約束なら、きっと森も覚えていてくれます。"]]},
 {key:"campKyle2",id:"klaus",chapter:7,title:"カイル：帰り道",lines:[["カイル","あの橋は嵐で傷んだままだ。帰ったら、宿場のみんなと直すよ。"],["アレン","帰る道を守ることも、この旅の目的だな。"]]},
 {key:"campRow2",id:"rowan",chapter:7,title:"ロウ：教える者",lines:[["ロウ","弓を引かずに済む日が来たら、子どもたちに森の歩き方を教えるつもりだ。"],["アレン","その日を迎えよう。"]]}
];
for(const t of COMPANION_TALKS)DB.events[t.key]=t.lines;
function companionMenu(){if(B||!S)return;let available=COMPANION_TALKS.filter(t=>currentChapterNumber()>=t.chapter&&allRoster().some(p=>p.id===t.id));modal("仲間と話す",available.map(t=>'<div class="listrow"><b>'+t.title+(S.journal.includes(t.key)?" ✓":"")+'</b>'+btn("話す","companionTalk('"+t.key+"')")+'</div>').join("")||"<p>今は話せる仲間がいません。</p>",btn("戻る","activities()"))}
function companionTalk(key){if(B||!S||!COMPANION_TALKS.some(t=>t.key===key&&currentChapterNumber()>=t.chapter&&allRoster().some(p=>p.id===t.id)))return;say(key,()=>{save(0,true);companionMenu()})}
function activities(){if(B||!S)return;releaseDefaults();modal("冒険の記録",'<div class="release-grid">'+btn("依頼一覧","questBoard()","primary")+btn("魔物図鑑","bestiary()")+btn("会話の記録","storyMenu()")+btn("仲間と話す","companionMenu()")+btn("誓晶工房","craftMenu()")+btn("章別ボス再戦","replayMenu()")+btn("記憶の回廊","corridorMenu()","",!mainStoryCleared())+'</div><p class="note">記憶の回廊は本編クリア後に解放。誓晶 '+S.crystals+' 個</p>')}
function questBoard(){if(B)return;releaseDefaults();modal("各地からの依頼",OPTIONAL_QUESTS.map((q,i)=>{if(currentChapterNumber()<i+1)return "";let p=S.questProgress[i],count=questCount(q,p);return '<div class="listrow"><div><b>'+q.title+'</b><p>'+q.who+'：'+q.text+'</p>'+(p?.claimed?'<p class="note">「'+(q.kind==="supply"?"助かりました。この薬を必要な人へ届けます。":q.kind==="visit"?"道の状況が分かりました。これで旅人に案内できます。":"ありがとう。これで安心して外へ出られます。")+'」</p>':"")+'<p>報酬 '+q.gold+' G・誓晶 '+(i+1)+'個'+(p?' ／ '+Math.min(q.need,count)+'/'+q.need:'')+'</p></div>'+btn(p?.claimed?"達成済":p?"報告":"受注",p?"claimQuest("+i+")":"acceptQuest("+i+")","",!!p&&(p.claimed||count<q.need))+'</div>'}).join(""),btn("戻る","activities()"))}
function acceptQuest(i){if(B||!OPTIONAL_QUESTS[i]||currentChapterNumber()<i+1||S.questProgress[i])return;let q=OPTIONAL_QUESTS[i];S.questProgress[i]={baseline:S[q.counter]||0,claimed:false};save(0,true);questBoard()}
function claimQuest(i){let q=OPTIONAL_QUESTS[i],p=S.questProgress[i];if(B||!q||!p||p.claimed||questCount(q,p)<q.need)return;if(q.kind==="supply")for(const [k,v] of Object.entries(q.items))S.bag[k]-=v;p.claimed=true;addGold(q.gold);S.crystals=Math.min(100000000,S.crystals+i+1);save(0,true);render();questBoard();}
function craftMenu(){if(B)return;modal("誓晶工房",'<p>所持誓晶：'+S.crystals+'個　本編クリア後に誓晶装備を製作できます。</p>'+["oathblade","oatharmor","oathcharm"].map((k,i)=>'<div class="listrow"><div><b>'+I[k].name+'</b><p>'+I[k].desc+'／誓晶 '+[12,10,8][i]+'個</p></div>'+btn("製作","craftItem('"+k+"')","",!mainStoryCleared()||S.crystals<[12,10,8][i])+'</div>').join(""),btn("戻る","activities()"))}
function craftItem(k){let cost={oathblade:12,oatharmor:10,oathcharm:8}[k];if(B||!cost||!mainStoryCleared()||S.crystals<cost)return;S.crystals-=cost;S.bag[k]=(S.bag[k]||0)+1;save(0,true);craftMenu()}
function bestiary(){if(B)return;modal("魔物図鑑",'<p>討伐済み '+Object.keys(S.defeated).length+' / '+Object.keys(DB.enemies).length+'種</p>'+Object.entries(DB.enemies).map(([k,e])=>S.defeated[k]?'<div class="listrow"><div class="bestiary-art">'+art(e.art,"portrait")+'<div><b>'+e.name+'</b><p>弱点 '+(e.weak||"なし")+' ／ 討伐 '+S.defeated[k]+'体</p></div></div></div>':'').join("")+'<p class="note">v1.0以降の討伐から記録します。</p>',btn("戻る","activities()"))}
function journalMenu(){if(B)return;let keys=[...new Set([...Object.keys(DB.events).filter(k=>flags()[k]),...(flags().endingSeen?["ending"]:[]),...(flags().ending2Seen?["ending2"]:[]),...DB.laterChapters.filter(c=>flags()[c.endingSeen]).flatMap(c=>[c.ending,c.bossEvent]),...S.journal])];modal("会話の記録",keys.map(k=>'<div class="listrow"><div><b>'+DB.events[k][0][0]+'</b><p>'+esc(DB.events[k][0][1].slice(0,42))+'…</p></div>'+btn("読む","readJournal('"+k+"')")+'</div>').join("")||"<p>会話の記録はまだありません。</p>",btn("戻る","activities()"))}
function readJournal(k){if(B||!Object.hasOwn(DB.events,k)||(!S.journal.includes(k)&&!flags()[k]&&!(k==="ending"&&flags().endingSeen)&&!(k==="ending2"&&flags().ending2Seen)&&!DB.laterChapters.some(c=>flags()[c.endingSeen]&&[c.ending,c.bossEvent].includes(k))))return;closeModal();say(k,journalMenu)}
function recordDialogue(k){if(S&&Object.hasOwn(DB.events,k)&&!S.journal.includes(k)){S.journal.push(k)}}
function replayMenu(){if(B)return;modal("章別ボス再戦",'<p>クリアした章の強化版ボスへ挑戦。物語の進行は変わりません。初回勝利で誓晶を獲得（管理者記録は再戦の記録と誓晶報酬の対象外）。</p>'+REPLAY_BOSSES.filter(b=>b.done()).map(b=>{let k="replay-"+b.type,e=DB.enemies[DB.encounters[b.type][0][0]],r=S.challengeRecords[k];return '<div class="listrow"><div><b>第'+b.chapter+'章 '+e.name+'</b><p>'+(r?'記録 '+r.turns+'ターン／'+DIFFICULTIES[r.difficulty].name:'未撃破')+'</p></div>'+btn("挑戦","startChallenge('"+k+"')")+'</div>'}).join(""),btn("戻る","activities()"))}
function corridorMenu(){if(B||!mainStoryCleared())return;modal("記憶の回廊",'<div class="corridor"><h3>誓いの残響</h3><p>世界に朝が戻った後、封じられた結晶に三つの試練が現れた。無明の誓皇は、かつて時を止めようとした者たちの恐れと誓いが残響となって生まれた存在。回廊へ移動して祭壇を巡るか、この一覧から直接挑戦できます。</p></div>'+CORRIDOR.map((c,i)=>'<div class="listrow"><div><b>'+c.name+(S.corridorStage>i?" ✓":"")+'</b><p>'+c.text+'</p></div>'+btn("挑戦","startChallenge('"+c.type+"')","",S.corridorStage<i)+'</div>').join(""),btn("回廊へ移動","closeModal();travelTo('echohall')","primary",S.zone==="echohall")+btn("戻る","activities()"))}
function corridorObjective(){return S.corridorStage>=3?"記憶の回廊を制覇した。自由に探索しよう。":CORRIDOR[S.corridorStage].name+"へ向かおう。"}
function startChallenge(k){if(B)return;let i=CORRIDOR.findIndex(c=>c.type===k),r=REPLAY_BOSSES.find(b=>"replay-"+b.type===k);if(i>=0?(!mainStoryCleared()||S.corridorStage<i):!r?.done())return;closeModal();startBattle(k)}
function recordBattle(b){for(const e of b.enemies){S.defeated[e.id]=Math.min(100000000,(S.defeated[e.id]||0)+1)}}
function challengeVictory(b,xp,g,levels){if(!challengeType(b.type))return false;let i=CORRIDOR.findIndex(c=>c.type===b.type);let first=i>=0?S.corridorStage===i:!S.challengeRecords[b.type];if(i>=0&&first)S.corridorStage=i+1;let r=S.challengeRecords[b.type];if(!r||(!S.admin&&(r.difficulty===S.difficulty?b.round<r.turns:Object.keys(DIFFICULTIES).indexOf(S.difficulty)>Object.keys(DIFFICULTIES).indexOf(r.difficulty))))if(!S.admin)S.challengeRecords[b.type]={turns:b.round,difficulty:S.difficulty};
 // Admin replays do not earn repeatable first-clear rewards or competitive records.
 let prize=first&&(!S.admin||i>=0)?(i>=0?8+i*4:2):0;S.crystals=Math.min(100000000,S.crystals+prize);save(0,true);render();modal(i===2?"記憶の回廊・制覇！":"試練突破",'<p>EXP +'+xp+' ／ '+g+' G ／ 誓晶 +'+prize+'</p><p>'+levels.join("・")+'</p>'+fullLog(b),btn("試練一覧",i>=0?"corridorMenu()":"replayMenu()","primary")+btn("戻る","closeModal()"));return true}
function challengeDefeat(b){if(!challengeType(b?.type))return false;B=null;S.gold=Math.floor(S.gold*.8);allRoster().forEach(p=>{let t=stat(p);p.hp=Math.max(1,Math.floor(t.hp*.5));p.mp=Math.floor(t.mp*.5)});save(0,true);render();modal("試練敗北","<p>試練から離脱。所持金の20%を失い、HP・MPが50%に回復しました。</p>"+fullLog(b),btn("冒険に戻る","closeModal()","primary"));return true}
