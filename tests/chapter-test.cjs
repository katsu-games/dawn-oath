const fs=require('fs'),vm=require('vm'),assert=require('assert');
const nodes={};const ctx={console,setTimeout:fn=>{fn()},localStorage:{db:{},getItem(k){return this.db[k]||null},setItem(k,v){this.db[k]=v}},document:{querySelector(s){if(!nodes[s])nodes[s]={innerHTML:'',insertAdjacentHTML(){},classList:{add(){}}};return nodes[s]},addEventListener(){}},Math,Date,Promise,Set,JSON};vm.createContext(ctx);vm.runInContext(fs.readFileSync("data.js","utf8")+"\n"+fs.readFileSync("engine.js","utf8"),ctx);
const run=s=>vm.runInContext(s,ctx);
(async()=>{run("fresh();event('order');while(dialog)nextDialogue();event('guardJoin');while(dialog)nextDialogue();closeModal();node(2);event('liseJoin');while(dialog)nextDialogue();closeModal();event('rowanJoin');while(dialog)nextDialogue();closeModal();node(5);event('miraJoin');while(dialog)nextDialogue();closeModal()");
assert.equal(run("S.party.length"),5);assert.equal(run("S.zone"),"field");
async function fight(type){run("startBattle('"+type+"')");for(let n=0;n<35&&run("!!B");n++){run("autoSelect()");await run("resolveRound()")}assert.equal(run("!!B"),false);run("closeModal()")}
await fight("field");assert.equal(run("S.fieldWins"),1);
run("node(2);closeModal();node(4)");assert.equal(run("S.zone"),"cave");
await fight("cave");await fight("cave");assert.equal(run("S.caveWins"),2);run("event('seal');while(dialog)nextDialogue();closeModal();node(4)");assert.equal(run("S.zone"),"ruin");
console.log("preboss",run("JSON.stringify(S.party.map(p=>[p.id,p.lvl,p.hp,p.mp]))"));
run("S.party.forEach(p=>{p.hp=stat(p).hp;p.mp=stat(p).mp});S.party.filter(p=>p.lvl>=4).forEach(p=>{p.branch=0});save(1,true)");
await fight("boss");assert.equal(run("S.complete"),true);
run("load(1)");assert.equal(run("S.complete"),false);assert.equal(run("S.zone"),"ruin");console.log("PASS: chapter flow, party, battles, branch, save/load");
run("S.zone='town';S.gold=999;buy('iron');equip(0,'weapon','iron');closeModal()");assert.equal(run("S.party[0].equip.weapon"),"iron");assert.equal(run("S.bag.iron"),0);run("equip(0,'weapon',null);closeModal()");assert.equal(run("S.bag.iron"),1);console.log("PASS: shop, equip, inventory");
})().catch(e=>{console.error(e);process.exit(1)})
