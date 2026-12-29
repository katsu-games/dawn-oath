// Map navigation module. Uses normalized map positions, independent of story and combat data.
let walkWorld=false,walkGoal=null,walkKeys=new Set(),walkPads=new Set(),walkLast=0,walkDistance=0,walkSaveTime=0,walkDirection=0,walkFrame=0,walkStuck=0;
const walkBrowser=()=>typeof window!=="undefined"&&typeof requestAnimationFrame==="function";
function ensureProgress(){
 saveDefaults();releaseDefaults();S.reserve??=[];S.mapPos??={};S.visited??={};S.visited[S.zone]=true;
 S.walkMode??=true;S.forestWins??=0;S.waterWins??=0;S.flags??={};S.flags.ending2Seen??=false;for(const c of DB.laterChapters){S[c.fieldWins]??=0;S[c.dungeonWins]??=0;S.flags[c.endingSeen]??=false}
}
function resetWalk(){walkWorld=false;walkGoal=null;walkKeys.clear();walkPads.clear();walkDistance=0;walkFrame=0;walkStuck=0}
function mapId(){return walkWorld||S.zone}
function walkPosition(id=mapId()){ensureProgress();if(!S.mapPos[id]||(MAPS[id]&&!canWalk(id,S.mapPos[id].x,S.mapPos[id].y))){const m=MAPS[id]||MAPS.castle;S.mapPos[id]={x:m.start[0],y:m.start[1]}}return S.mapPos[id]}
function canWalk(id,x,y){let m=MAPS[id];if(!m)return false;let [a,b,c,d]=m.bounds;return x>=a&&x<=c&&y>=b&&y<=d&&easternRoadContains(id,x,y)&&!(m.blocks||[]).some(([l,t,r,j])=>x>l&&x<r&&y>t&&y<j)}
function worldAvailable(id){const gate=laterTravelGate(id);if(gate!==null)return !gate;switch(id){
 case "echohall":return mainStoryCleared();case "castle":return true;case "town":return !!S.flags.order;case "field":return !!((S.visited?.town||S.flags.liseJoin||S.flags.rowanJoin)&&!travelGate("field"));
 case "cave":return !!(S.flags.miraJoin&&S.fieldWins>=1&&S.party.length===5);
 case "ruin":return !!(S.flags.seal&&S.caveWins>=2);
 case "frontier":return !!(S.complete&&S.flags.endingSeen);
 case "forest":return !!(S.complete&&S.flags.senaJoin&&S.flags.klausJoin);
 case "aqueduct":return !!(S.complete&&S.flags.stagPact&&S.forestWins>=2);
 default:return false}}
function travelGate(key){if(key==="echohall")return mainStoryCleared()?"":"本編クリア後に解放されます。";const later=laterTravelGate(key);if(later!==null)return later;
 if(key==="town"&&!flags().order)return "先に国王の命令を受けよう。";
 if(key==="field"&&allRoster().length<2)return "ひとりで向かうのは危険だ。王城かリンデの街で仲間を加えよう。";
 if(key==="cave"&&(!flags().miraJoin||S.fieldWins<1||S.party.length<5))return "仲間5人を集め、街道で一度勝利しよう。";
 if(key==="ruin"&&(!flags().seal||S.caveWins<2))return "坑道で2回勝利し、石扉の紋章を調べよう。";
 if(key==="frontier"&&(!S.complete||!flags().endingSeen))return "封鐘の巨像を倒し、第1章の結末を見てから向かおう。";
 if(key==="forest"&&(!flags().senaJoin||!flags().klausJoin))return "宿場でセナとカイルを仲間にしよう。";
 if(key==="aqueduct"&&(!flags().stagPact||S.forestWins<2))return "森で2回勝ち、白角の泉で契約を結ぼう。";
 return "";
}
// Arrive at the exit that leads back to the previous area; world-map travel uses the default start.
function placeAtEntrance(key,from){const m=MAPS[key];if(!m)return;S.mapPos??={};const i=from?DB.zones[key].nodes.findIndex(n=>n[1]==="travel"&&n[2]===from):-1,[x,y]=m.spots[i]||m.start;S.mapPos[key]=canWalk(key,x,y)?{x,y}:{x:m.start[0],y:m.start[1]}}
function travelTo(key){if(B||!DB.zones[key])return;let msg=travelGate(key);if(msg)return notice("行き先",msg);const from=walkWorld?null:S.zone;resetWalk();S.zone=key;placeAtEntrance(key,from);ensureProgress();save(0,true);render()}
function openWorld(){if(B)return;ensureProgress();S.walkMode=true;walkWorld=walkWorld?false:(regionForZone(S.zone));walkGoal=null;walkDistance=0;walkKeys.clear();walkPads.clear();render()}
function changeWorldRegion(){if(!walkWorld)return;let regions=Object.keys(WORLD_REGIONS).filter(k=>!WORLD_REGIONS[k].unlock||flags()[WORLD_REGIONS[k].unlock]);walkWorld=regions[(regions.indexOf(walkWorld)+1)%regions.length];walkGoal=null;walkKeys.clear();walkPads.clear();render()}
function toggleWalkMode(){if(B)return;S.walkMode=!S.walkMode;resetWalk();save(0,true);render()}
function WorldRegionAvailable(id){return Object.hasOwn(WORLD_REGIONS,id)}
function mapSpots(id=mapId()){
 let m=MAPS[id];if(!m)return[];
 if(WorldRegionAvailable(id))return WORLD_REGIONS[id].keys.map((key,i)=>({i,label:DB.zones[key].name,type:"travel",key,xy:m.spots[i],locked:!worldAvailable(key)}));
 return DB.zones[id].nodes.map((n,i)=>({i,label:n[0],type:n[1],key:n[2],xy:m.spots[i]||[50,50],locked:n[1]==="challenge"?CORRIDOR.findIndex(c=>c.type===n[2])>S.corridorStage:n[1]==="travel"&&!!travelGate(n[2]),done:n[1]==="challenge"?CORRIDOR.findIndex(c=>c.type===n[2])<S.corridorStage:["event","chest"].includes(n[1])&&!!flags()[n[2]]}));
}
const mapIcons={challenge:"⚔",travel:"◆",event:"!",fight:"⚔",chest:"▣",shop:"G",inn:"⌂"};
function mapMarkup(){
 const id=mapId(),m=MAPS[id],p=walkPosition(id),z=walkWorld?{name:WORLD_REGIONS[id]?.name||"地方地図",desc:"まだ見ぬ道へ、仲間と歩みを進めよう。"}:DB.zones[id];
 return `<div class="explore-layout"><section class="walk-panel"><header class="walk-heading"><div><small>${currentChapterTitle()}</small><h2>${z.name}</h2></div>${walkWorld&&flags().ending2Seen?btn("地方切替","changeWorldRegion()"):""}${btn(walkWorld?"現在地へ":"世界地図","openWorld()")}</header><div id="walkStage" class="walk-stage" style="background-image:url('assets/map-${m.art}.webp')"><div class="walk-shade"></div><div class="walk-boundary" style="left:${m.bounds[0]}%;top:${m.bounds[1]}%;width:${m.bounds[2]-m.bounds[0]}%;height:${m.bounds[3]-m.bounds[1]}%"></div>${(m.blocks||[]).map(([a,b,c,d])=>`<div class="walk-block" style="left:${a}%;top:${b}%;width:${c-a}%;height:${d-b}%"></div>`).join("")}${mapSpots(id).map(q=>`<button class="map-spot ${q.locked?"locked":""} ${q.done?"completed":""}" data-spot="${q.i}" style="left:${q.xy[0]}%;top:${q.xy[1]}%" onclick="walkToSpot(${q.i})" aria-label="${q.label}"><span class="map-icon">${q.locked?"×":mapIcons[q.type]||"◆"}</span><span class="map-label">${q.label}${q.done?" ✓":""}</span></button>`).join("")}<div id="walkAvatar" class="walk-avatar" style="left:${p.x}%;top:${p.y}%;background-image:url('assets/walk-0.webp')"></div><div class="map-compass">N</div></div><div class="walk-caption"><span id="walkHint">${z.desc}</span><span id="walkEncounter"></span></div><div class="walk-controls"><div class="dpad"><button data-walkdir="up" aria-label="上">▲</button><button data-walkdir="left" aria-label="左">◀</button><button data-walkdir="down" aria-label="下">▼</button><button data-walkdir="right" aria-label="右">▶</button></div><div class="walk-actions">${btn("調べる","walkInteract()","primary")}${btn("地点一覧","walkList()")}${btn("従来表示","toggleWalkMode()")}<small>矢印・WASD／タップで移動。Enterで調べる。</small></div></div></section><aside class="walk-sidebar"><div class="quest"><b class="gold">次の目的</b><p>${objective()}</p></div><div class="panel"><h3>パーティー ${S.party.length}/5</h3>${party()}</div><div class="panel"><p>所持金 <b class="gold">${S.gold} G</b></p><p>勝利数 ${S.wins}　待機 ${S.reserve.length}人</p><p class="note">地図の印まで歩くと、会話や探索ができます。</p></div></aside></div>`
}
function renderExplore(){ensureProgress();app.classList?.add?.("explore-mode");app.innerHTML=topBar()+mapMarkup();let stage=document.querySelector("#walkStage");if(!stage)return;
 stage.addEventListener("pointerdown",e=>{if(e.target.closest("button"))return;let box=stage.getBoundingClientRect(),x=(e.clientX-box.left)*100/box.width,y=(e.clientY-box.top)*100/box.height;if(canWalk(mapId(),x,y)){if(setWalkGoal(x,y,null))walkHint("移動中…")}});
 document.querySelectorAll("[data-walkdir]").forEach(b=>{let dir=b.dataset.walkdir;b.addEventListener("pointerdown",e=>{e.preventDefault();b.setPointerCapture?.(e.pointerId);walkGoal=null;walkPads.add(dir)});["pointerup","pointercancel","lostpointercapture"].forEach(k=>b.addEventListener(k,()=>walkPads.delete(dir)))});
 updateWalkDOM(false);
}
function walkHint(t){let h=typeof document!=="undefined"?document.querySelector("#walkHint"):null;if(h)h.textContent=t}
function setWalkGoal(x,y,i){let p=walkPosition(),path=planEastRoute(mapId(),p,{x,y});if(path&&path.length===0){walkHint("その地点までは歩けません。道に戻ってから移動しよう。");return false}walkGoal={x,y,i,path};walkStuck=0;return true}
function walkToSpot(i){let q=mapSpots().find(x=>x.i===i);if(!q||B)return;if(q.locked){walkHint((q.type==="challenge"?"先の試練をクリアしよう。":travelGate(q.key))||"条件を満たすと移動できます： "+q.label);return}let [x,y]=q.xy,p=walkPosition();if(Math.hypot(x-p.x,y-p.y)<7)return activateSpot(i);if(setWalkGoal(x,y,i))walkHint(q.label+"へ移動中…")}
function walkInteract(){let p=walkPosition(),qs=mapSpots().filter(q=>!q.locked).map(q=>({...q,d:Math.hypot(p.x-q.xy[0],p.y-q.xy[1])})).sort((a,b)=>a.d-b.d);if(qs[0]?.d<=9)activateSpot(qs[0].i);else walkHint("近くの地点へ歩いてから調べよう。")}
function activateSpot(i){let q=mapSpots().find(q=>q.i===i);if(!q||q.locked||B)return;walkGoal=null;walkPads.clear();walkKeys.clear();walkDistance=0;save(0,true);if(walkWorld)travelTo(q.key);else node(i)}
function walkList(){modal("地点一覧",mapSpots().map(q=>`<div class="listrow"><span>${q.label}</span>${btn("向かう",`closeModal();walkToSpot(${q.i})`,"",!!q.locked)}</div>`).join(""))}
function walkStep(dx,dy,dt,encounters=true){
 let id=mapId(),p=walkPosition(id),ox=p.x,oy=p.y;let mag=Math.hypot(dx,dy);if(!mag)return false;let speed=walkWorld?28:31,d=dt*speed;dx=dx/mag*d;dy=dy/mag*d;
 if(canWalk(id,p.x+dx,p.y))p.x+=dx;if(canWalk(id,p.x,p.y+dy))p.y+=dy;
 let moved=Math.hypot(p.x-ox,p.y-oy);if(moved<.001)return false;
 walkDirection=Math.abs(dx)>Math.abs(dy)?dx<0?1:2:dy<0?3:0;walkFrame+=moved;walkDistance+=moved;
 if(encounters&&adminSettings().encounter&&!walkWorld&&MAPS[id]?.encounter&&walkDistance>=encounterLimit(id)&&(!B&&!overlay.innerHTML)){
  walkDistance=0;walkGoal=null;walkPads.clear();walkKeys.clear();save(0,true);startBattle(id);
 }
 return true
}
function updateWalkDOM(moving){if(!walkBrowser()||!started||B)return;let a=document.querySelector("#walkAvatar");if(!a)return;let p=walkPosition();a.style.left=p.x+"%";a.style.top=p.y+"%";a.style.backgroundImage="url('assets/walk-"+(walkDirection+(moving&&Math.floor(walkFrame/3)%2?4:0))+".webp')";let g=document.querySelector("#walkEncounter");if(g){let max=encounterLimit(mapId());g.textContent=max&&!adminSettings().encounter?"遭遇OFF":max?"気配 "+Math.min(100,Math.floor(walkDistance/max*100))+"%":""}}
function walkTick(ts){requestAnimationFrame(walkTick);if(typeof started==="undefined")return;let dt=Math.min(.05,Math.max(0,(ts-walkLast)/1000));walkLast=ts;if(!started||B||!S?.walkMode||overlay.innerHTML||!document.querySelector("#walkStage"))return;
 let dirs=new Set([...walkKeys,...walkPads]),dx=(dirs.has("right")?1:0)-(dirs.has("left")?1:0),dy=(dirs.has("down")?1:0)-(dirs.has("up")?1:0);
 if(dx||dy)walkGoal=null;
 if(walkGoal){let p=walkPosition(),aim=walkGoal.path?.[0]||walkGoal,distance=Math.hypot(aim.x-p.x,aim.y-p.y);if(distance<(walkGoal.path?.length>1?1.6:3.2)){if(walkGoal.path?.length>1){walkGoal.path.shift();aim=walkGoal.path[0]}else{let i=walkGoal.i;walkGoal=null;if(i!==null)activateSpot(i);updateWalkDOM(false);return}}dx=aim.x-p.x;dy=aim.y-p.y}
 let moving=walkStep(dx,dy,dt);if(B)return;if(walkGoal&&!moving){walkStuck+=dt;if(walkStuck>.5){walkGoal=null;walkHint("道がふさがっています。方向キーで回り道をしよう。")}}else walkStuck=0;
 updateWalkDOM(moving);if(moving&&ts-walkSaveTime>7000){walkSaveTime=ts;save(0,true)}
}
if(walkBrowser()){
 const keyDirs={ArrowUp:"up",w:"up",W:"up",ArrowDown:"down",s:"down",S:"down",ArrowLeft:"left",a:"left",A:"left",ArrowRight:"right",d:"right",D:"right"};
 window.addEventListener("keydown",e=>{if(e.defaultPrevented||e.ctrlKey||e.metaKey||e.altKey||typeof started==="undefined"||!started||B||!S?.walkMode||overlay.innerHTML||!document.querySelector("#walkStage"))return;if(keyDirs[e.key]){e.preventDefault();walkKeys.add(keyDirs[e.key])}else if(e.key==="Enter"&&!e.repeat){e.preventDefault();walkInteract()}});
 window.addEventListener("keyup",e=>{if(keyDirs[e.key])walkKeys.delete(keyDirs[e.key])});window.addEventListener("blur",()=>{walkKeys.clear();walkPads.clear()});
 if(typeof Image!=="undefined")for(let i=0;i<8;i++)new Image().src="assets/walk-"+i+".webp";
 requestAnimationFrame(walkTick);
}
