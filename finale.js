// Completion UI, replay and data-driven boss phases.
let finaleMusic=false;
function mainStoryCleared(){return !!S?.flags?.ending10Seen}
function applyBossPhase(e){
 if(e.hp<=0)return;
 if(e.phases){
  let next=e.phaseIndex||0;
  while(next<e.phases.length&&e.hp<=e.max*e.phases[next].at){
   const phase=e.phases[next++];
   for(const k of ["weak","chargeName","atk","chargePower","status"])if(phase[k]!==undefined)e[k]=phase[k];
   e.phaseIndex=next;e.phaseTitle=phase.title;
   log(e.name+"　"+phase.title+"！ 弱点が"+e.weak+"属性に変化。");
  }
 }else if(e.phaseWeak&&!e.phaseChanged&&e.hp<=e.max*.5){
  e.phaseChanged=true;e.weak=e.phaseWeak;log(e.name+"が姿勢を変えた！ 弱点が"+e.weak+"属性に変化。");
 }
}
function showFinale(){
 if(!mainStoryCleared()||B)return;
 finaleMusic=true;syncAudio();syncPlaytime();let seconds=S.playedSeconds||0;
 modal("本編クリア", '<section class="finale-card" style="background-image:linear-gradient(0deg,#090f18 0%,#10192c50 70%),url(assets/bg-32.webp)"><p class="finale-subtitle">OATH OF THE DAWN</p><h2>黎明の誓約</h2><p>すべての命に、新しい朝を。</p><p class="finale-end">THE END</p><div class="finale-stats"><span>仲間 '+allRoster().length+'人</span><span>戦闘勝利 '+S.wins+'回</span><span>旅の時間 '+Math.floor(seconds/3600)+'時間'+Math.floor(seconds%3600/60)+'分</span></div><p>本編クリア。これまでの世界を引き続き旅できます。セーブ画面から記録を保存・確認できます。</p></section>',btn("王都へ帰る","finishFinale('capital')","primary")+btn("エンディングをもう一度","closeModal();playLaterEnding(10)")+btn("タイトルへ","finishFinale('title')"));
}
function finishFinale(where){
 finaleMusic=false;closeModal();save(0,true);
 if(where==="title")titleScreen();else travelTo(where);
 syncAudio();
}
