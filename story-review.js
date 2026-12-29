// Replay conversations the player has already seen. Reads flags only; never changes progress.
const STORY_NAMES={capitalVoices:"王都の人々",harborVoices:"船頭の話",scholarVoices:"学都の人々",duskVoices:"陣地の人々",havenVoices:"避難所の記録",campVoices:"遠い鐘の音",refugees:"避難民の話",dawnCouncil:"仲間たちの誓い"};
const STORY_REVIEW=[
 ["第1章",[["order","王の命令"],["guardJoin","ガルドの加入"],["liseJoin","リゼの加入"],["rowanJoin","ロウの加入"],["miraJoin","ミラの加入"],["seal","石扉の紋章"],["boss","巨像との対峙","complete"],["ending","第1章の結末","endingSeen"]]],
 ["第2章",[["senaJoin","セナの加入"],["klausJoin","カイルの加入"],["stagPact","白角の守護霊"],["waterSeal","水碑の記憶"],["riverBoss","番人との対峙","chapter2Complete"],["ending2","第2章の結末","ending2Seen"]]],
 ...DB.laterChapters.map(c=>{const node=k=>DB.zones[c.dungeon].nodes.find(n=>n[2]===k)?.[0]||"記録";return [c.final?"最終章":"第"+c.n+"章",[
  ...Object.entries(c.joins).map(([k,id])=>[k,DB.heroes[id].name+"の加入"]),
  ...[c.preEvent,c.hubEvent].filter(Boolean).map(k=>[k,STORY_NAMES[k]||"人々の話"]),
  [c.pact,DB.skills[c.pactSkill].name],[c.archive,node(c.archive)],
  [c.bossEvent,DB.enemies[DB.encounters[c.bossBattle][0][0]].name+"との対峙",c.complete],
  [c.ending,(c.final?"最終章":"第"+c.n+"章")+"の結末",c.endingSeen]
 ]]})
];
function storySeen([key,,flag]){if(S.journal?.includes(key))return true;return flag==="complete"?S.complete===true:flags()[flag||key]===true}
function storyMenu(){
 if(B||!started||!S)return;
 const groups=[...STORY_REVIEW,["仲間の話",COMPANION_TALKS.map(t=>[t.key,t.title])]];const body=groups.map(([title,items])=>{const seen=items.filter(storySeen);return seen.length?"<h3 class='story-head'>"+title+"　"+seen.length+"/"+items.length+"</h3><div class='save-tabs'>"+seen.map(([key,label])=>btn(label,"replayStory('"+key+"')")).join("")+"</div>":""}).join("");
 modal("会話の記録",body||"<p>まだ見返せる会話がありません。</p>",btn("戻る","activities()"))
}
function replayStory(key){if(B||![...STORY_REVIEW,["仲間の話",COMPANION_TALKS.map(t=>[t.key,t.title])]].some(([,items])=>items.some(i=>i[0]===key&&storySeen(i))))return;say(key,storyMenu)}
