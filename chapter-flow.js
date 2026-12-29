// Shared progression helpers for chapter 3 onward. Keep chapter-specific story in content34.js.
function chapterForZone(z){return DB.laterChapters.find(c=>[c.hub,c.field,c.dungeon].includes(z))}
function chapterForBattle(type){return DB.laterChapters.find(c=>[c.field,c.dungeon,c.bossBattle].includes(type))}
function chapterForBoss(type){return DB.laterChapters.find(c=>c.bossBattle===type)}
function currentLaterChapter(){return DB.laterChapters.slice().reverse().find(c=>flags()[c.unlock])}
function currentChapterNumber(){return currentLaterChapter()?.n||(S?.complete&&flags().endingSeen?2:1)}
function laterTravelGate(key){
 let c=chapterForZone(key);if(!c)return null;
 if(!flags()[c.unlock])return "前の章の結末を確認してから向かおう。";
 if(key!==c.hub&&(!Object.keys(c.joins).every(k=>flags()[k])||(c.preEvent&&!flags()[c.preEvent])||(c.hubEvent&&!flags()[c.hubEvent])))return DB.zones[c.hub].name+"の仲間と会話を済ませよう。";
 if(key===c.dungeon&&((S[c.fieldWins]||0)<c.fieldNeed||!flags()[c.pact]))return DB.zones[c.field].name+"の魔物を"+c.fieldNeed+"組倒し、守護霊と契約しよう。";
 return "";
}
function laterObjective(){
 let c=currentLaterChapter();if(!c)return null;
 if(flags()[c.complete])return flags()[c.endingSeen]?c.next:DB.zones[c.dungeon].name+"で第"+c.n+"章の結末を確認しよう。";
 if(!Object.keys(c.joins).every(k=>flags()[k]))return DB.zones[c.hub].name+"で新しい仲間を迎えよう。";
 if(c.preEvent&&!flags()[c.preEvent])return DB.zones[c.hub].name+"で仲間たちと誓いを交わそう。";
 if(c.hubEvent&&!flags()[c.hubEvent])return DB.zones[c.hub].name+"で人々の話を聞こう。";
 if((S[c.fieldWins]||0)<c.fieldNeed)return DB.zones[c.field].name+"で魔物を"+c.fieldNeed+"組倒そう（"+(S[c.fieldWins]||0)+"/"+c.fieldNeed+"）。";
 if(!flags()[c.pact])return DB.zones[c.field].name+"の祠で守護霊と契約しよう。";
 if((S[c.dungeonWins]||0)<c.dungeonNeed)return DB.zones[c.dungeon].name+"で魔物を"+c.dungeonNeed+"組倒そう（"+(S[c.dungeonWins]||0)+"/"+c.dungeonNeed+"）。";
 if(!flags()[c.archive])return DB.zones[c.dungeon].name+"で古い記録を調べよう。";
 if(c.trial&&!flags()[c.trial])return DB.zones[c.dungeon].name+"の"+DB.trials[c.trial].name+"を解こう。";
 return DB.zones[c.dungeon].name+"の祭壇で守護者に挑もう。";
}
function playLaterEnding(n){
 let c=DB.laterChapters.find(x=>x.n===n);if(!c||!flags()[c.complete])return;
 if(c.final){finaleMusic=true;syncAudio()}
 say(c.ending,()=>{flags()[c.endingSeen]=true;save(0,true);render();if(c.final)showFinale();else notice("第"+c.n+"章 完",c.next)});
}
function laterEvent(k){
 let c=DB.laterChapters.find(c=>Object.hasOwn(c.joins,k)||[c.preEvent,c.hubEvent,c.pact,c.archive,c.bossEvent,c.trial].includes(k));if(!c)return false;
 if(!flags()[c.unlock]){notice("行き先","前の章の結末を確認しよう。");return true}
 if(k===c.hubEvent&&c.preEvent&&!flags()[c.preEvent]){notice("誓い","先に仲間たちと誓いを交わそう。");return true}
 if(k===c.bossEvent){
  if(flags()[c.complete])playLaterEnding(c.n);
  else if(!flags()[c.archive]||(S[c.dungeonWins]||0)<c.dungeonNeed)notice("守護者","先に魔物を倒し、古い記録を調べよう。");
  else if(c.trial&&!flags()[c.trial])notice("守護者","先に"+DB.trials[c.trial].name+"を解こう。");else say(k,()=>startBattle(c.bossBattle));return true
 }
 if(flags()[k]){notice("会話","すでにこの場所での調査は終わっている。");return true}
 if(k===c.trial){if(!flags()[c.archive])notice("仕掛け","先に古い記録を調べよう。");else showChapterTrial(k);return true}
 if(k===c.pact&&(S[c.fieldWins]||0)<c.fieldNeed){notice("守護霊","先に魔物を"+c.fieldNeed+"組倒そう。");return true}
 if(k===c.archive&&(S[c.dungeonWins]||0)<c.dungeonNeed){notice("古い記録","先に魔物を"+c.dungeonNeed+"組倒そう。");return true}
 say(k,()=>{
  flags()[k]=true;
  if(c.joins[k])recruit(c.joins[k]);
  if(k===c.pact)notice("召喚解放",DB.skills[c.pactSkill].name+"を使えるようになった。");
  save(0,true);render()
 });return true
}
function laterVictory(b,xp,g,levels){
 let c=chapterForBoss(b.type);if(!c)return false;
 flags()[c.complete]=true;save(0,true);render();
 modal(c.bossTitle,"<p>EXP +"+xp+" / "+g+" G</p><p>"+levels.join("・")+"</p>"+fullLog(b),btn("物語を進める","closeModal();playLaterEnding("+c.n+")","primary"));modalType="endingPending";return true
}
function laterCounter(type){let c=chapterForBattle(type);return c?(type===c.field?c.fieldWins:type===c.dungeon?c.dungeonWins:null):null}
function chapterShopItem(k){return !!I[k]&&!I[k].craft&&(!I[k].chapter||currentChapterNumber()>=I[k].chapter)}

function showChapterTrial(k){let t=DB.trials?.[k];if(!t)return;modal(t.name,"<p>"+t.prompt+"</p>",t.options.map((o,i)=>btn(o,"answerChapterTrial('"+k+"',"+i+")")).join("")+btn("戻る","closeModal()"))}
function answerChapterTrial(k,i){let c=DB.laterChapters.find(c=>c.trial===k),t=DB.trials?.[k];if(!c||!t||B||!flags()[c.archive]||S.zone!==c.dungeon)return;if(i!==t.answer)return modal(t.name,"<p>反応がない。記録の言葉を思い出そう。</p>",btn("もう一度","showChapterTrial('"+k+"')","primary")+btn("記録を読む","closeModal();say('"+c.archive+"',()=>{})")+btn("戻る","closeModal()"));flags()[k]=true;save(0,true);render();notice(t.name,t.success)}
