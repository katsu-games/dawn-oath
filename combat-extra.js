// Transient chapter-two combat effects. No saved-state schema dependencies.
const areaKind=k=>["all","allmagic","summon"].includes(k);
const magicKind=k=>["magic","allmagic","summon"].includes(k);
function effectsFor(side,i){return B?.effects?.[side]?.[i]||{}}
function statusBadge(side,i){let e=effectsFor(side,i);return Object.keys(e).length?'<span class="status-badge">'+Object.entries(e).map(([k,n])=>DB.statuses[k].name+" "+n).join("・")+'</span>':""}
function applyStatus(side,i,key){if(!DB.statuses[key])return;let p=(side==="p"?S.party:B.enemies)[i];if(!p||p.hp<=0)return;B.effects[side][i]??={};B.effects[side][i][key]=DB.statuses[key].turns;log((side==="p"?name(p):p.name)+"は"+DB.statuses[key].name+"になった。")}
function clearStatus(side,i){let has=Object.keys(effectsFor(side,i)).length;if(has)delete B.effects[side][i];return !!has}
function effSpeed(side,i,value){return effectsFor(side,i).slow?Math.max(1,Math.floor(value*.6)):value}
function consumeStun(side,i){let fx=effectsFor(side,i);if(!fx.stun)return false;delete fx.stun;let p=(side==="p"?S.party:B.enemies)[i];log((side==="p"?name(p):p.name)+"は気絶して行動できない。");return true}
function tickEffects(){for(let side of ["p","e"]){let units=side==="p"?S.party:B.enemies;units.forEach((p,i)=>{let fx=effectsFor(side,i);if(p.hp<=0)return;for(let k of Object.keys(fx)){if(k==="stun")continue;if(k==="poison"){let n=Math.max(1,Math.floor((side==="p"?stat(p).hp:p.max)*.06));if(side==="p")n=hurtParty(p,n);else p.hp=Math.max(0,p.hp-n);log((side==="p"?name(p):p.name)+"は毒で"+n+"ダメージ。")}if(--fx[k]<=0)delete fx[k]}})}}
function summonFx(s){let f=document.querySelector(".battlefield");if(f)f.insertAdjacentHTML("beforeend",'<div class="summon-overlay"><img src="assets/char-'+(s?.summonArt||11)+'.webp" alt="'+(s?.name||"白角の守護霊")+'"><b>'+(s?.name||"白角の守護霊")+'</b></div>')}
