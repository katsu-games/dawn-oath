// Device preferences and original audio. All settings are independent of the save slots.
function pref(k,fallback){try{return localStorage.getItem("dawn-oath-"+k)||fallback}catch{return fallback}}
function setPref(k,v){try{localStorage.setItem("dawn-oath-"+k,String(v))}catch{}}
let musicVolume=Math.min(100,Math.max(0,Number(pref("music-volume","34"))||0)),effectVolume=Math.min(100,Math.max(0,Number(pref("effect-volume","34"))||0));
function volumeMenu(){modal("音量設定",'<label class="form-label">BGM <input type="range" min="0" max="100" value="'+musicVolume+'" oninput="setVolume(\'music\',this.value)"></label><label class="form-label">効果音 <input type="range" min="0" max="100" value="'+effectVolume+'" oninput="setVolume(\'effect\',this.value)"></label>',btn("戻る","help()"))}
function setVolume(kind,v){let n=Number(v);if(!Number.isFinite(n))return;n=Math.min(100,Math.max(0,n));if(kind==="music"){musicVolume=n;if(music)music.volume=n/100}else{effectVolume=n;soundEffect("confirm")}setPref(kind+"-volume",n)}
let audioOn=pref("sound","off")==="on",autoPolicy=pref("auto-policy","attack"),music=null,musicName="",retryType=null;
if(!["attack","economy","heal"].includes(autoPolicy))autoPolicy="attack";
const encounterNames={many:"多い",normal:"普通",few:"少ない"},encounterScale={many:.6,normal:1,few:1.8};let encounterRate=pref("encounter","normal");if(!Object.hasOwn(encounterNames,encounterRate))encounterRate="normal";
function cycleEncounter(){encounterRate={many:"normal",normal:"few",few:"many"}[encounterRate];setPref("encounter",encounterRate);help()}
function encounterLimit(id){return (MAPS[id]?.encounter||0)*encounterScale[encounterRate]}
const policyNames={attack:"攻撃優先",economy:"MP節約",heal:"回復優先"};
function cyclePolicy(){autoPolicy=["attack","economy","heal"][(["attack","economy","heal"].indexOf(autoPolicy)+1)%3];setPref("auto-policy",autoPolicy);help()}
function changeSpeed(){speed=speed%3+1;setPref("speed",speed);render()}
function toggleSound(){audioOn=!audioOn;setPref("sound",audioOn?"on":"off");syncAudio();help()}
function syncAudio(){if(typeof Audio==="undefined")return;if(!audioOn||(typeof document!=="undefined"&&document.hidden)){music?.pause();return}let target=finaleMusic?"ending":B?.type?.startsWith("echo-")?"corridor":(B?.type==="dawnboss"||B?.type==="replay-dawnboss")?"final":B?"battle":"explore";if(!music||target!==musicName){music?.pause();music=new Audio("assets/audio/"+target+".mp3");music.loop=target!=="ending";music.volume=musicVolume/100;musicName=target}if(music.paused)music.play()?.catch(()=>{})}
function soundEffect(k){if(!audioOn||typeof Audio==="undefined")return;try{let a=new Audio("assets/audio/"+k+".mp3");a.volume=effectVolume/100;a.play()?.catch(()=>{})}catch{}}
if(typeof window!=="undefined"){window.addEventListener("pointerdown",()=>{if(audioOn)syncAudio()});document.addEventListener("visibilitychange",()=>{if(document.hidden)music?.pause();else if(audioOn)syncAudio()})}
function retryBoss(){if(!retryType||B)return;let type=retryType;retryType=null;let chapter=chapterForBoss(type);S.zone=chapter?.dungeon||(type==="riverboss"?"aqueduct":"ruin");ensureProgress();let spots=MAPS[S.zone].spots;let idx=chapter?DB.zones[S.zone].nodes.findIndex(n=>n[2]===chapter.bossEvent):type==="riverboss"?2:type==="rematch"?3:0;let xy=spots[Math.max(0,idx)];S.mapPos[S.zone]={x:xy[0],y:canWalk(S.zone,xy[0],xy[1]+4)?xy[1]+4:xy[1]};closeModal();save(0,true);render();notice("再挑戦","祭壇の近くに戻りました。道具や装備を整えて再挑戦できます。")}
