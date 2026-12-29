// Expanded local save manager; keep the legacy keys 0–3 unchanged.
const SAVE_MANUAL=Array.from({length:20},(_,i)=>i+1);
const SAVE_AUTO=[0,"auto-1","auto-2","auto-3","auto-4"];
const SAVE_SPECIAL=[...Array.from({length:Math.max(4,...DB.laterChapters.map(c=>c.n))},(_,i)=>"chapter-"+(i+1)),"boss","before-admin","before-import"];
// Admin adventures rotate through their own slots so they never push out normal progress.
const SAVE_ADMIN=[0,"auto-1","auto-2","auto-3","auto-4",...SAVE_SPECIAL.filter(id=>id.startsWith("chapter-")),"boss"].map(id=>"admin-"+id);
const SAVE_ALL=[...SAVE_MANUAL,...SAVE_AUTO,...SAVE_SPECIAL,...SAVE_ADMIN];
const ownSlot=id=>S?.admin?"admin-"+id:id;
const saveSlotOK=id=>SAVE_ALL.includes(id);
const saveKey=id=>"dawn-oath-"+id;
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let saveWarning=false,playClock=0,saveTab="manual",savePage=0,lastAutoRotation=0,recordCounter=0,pendingAdminEntry=null;
function newRecordId(){return globalThis.crypto?.randomUUID?.()||"oath-"+Date.now()+"-"+(++recordCounter)}
function saveDefaults(){S.playedSeconds??=0;S.recordId??=newRecordId()}
function startPlayClock(){playClock=Date.now();lastAutoRotation=0}
function syncPlaytime(){if(!S||!started||!playClock)return;let now=Date.now(),dt=Math.max(0,now-playClock);if(typeof document==="undefined"||!document.hidden)S.playedSeconds=(S.playedSeconds||0)+Math.floor(dt/1000);if(dt>=1000)playClock=now}
function stopPlayClock(){syncPlaytime();playClock=0}
function makeRecord(label=""){syncPlaytime();return {state:clone(S),date:new Date().toLocaleString("ja-JP"),time:Date.now(),label:String(label).slice(0,60)}}
function writeRecord(id,r){if(!saveSlotOK(id))return false;try{localStorage.setItem(saveKey(id),JSON.stringify(r));return true}catch{return false}}
function read(slot){if(!saveSlotOK(slot))return null;try{let x=JSON.parse(localStorage.getItem(saveKey(slot)));return x?.state?.version===DB.version&&Object.hasOwn(DB.zones,x.state.zone)&&Array.isArray(x.state.party)?x:null}catch{return null}}
function setSaveWarning(v){saveWarning=v;let el=$("#save-warning");if(el&&typeof el.hidden==="boolean")el.hidden=!v}
function save(slot=0,quiet=false,label){if(!S||B||!saveSlotOK(slot))return false;const auto=slot===0;if(auto)slot=ownSlot(0);let r=makeRecord(label===undefined?read(slot)?.label||"":label);if(auto){let old=read(slot),now=Date.now();if(old&&(!lastAutoRotation||old.state.recordId!==S.recordId||now-lastAutoRotation>=60000)){for(let i=4;i>=2;i--){let prev=read(ownSlot("auto-"+(i-1)));if(prev)writeRecord(ownSlot("auto-"+i),prev)}writeRecord(ownSlot("auto-1"),old);lastAutoRotation=now}}
 if(!writeRecord(slot,r)){setSaveWarning(true);if(!quiet)notice("保存エラー","保存領域を利用できません。空き容量を確認してください。");return false}
 setSaveWarning(false);if(auto){let c=ownSlot("chapter-"+currentChapterNumber());if(!read(c)||read(c).state.recordId!==S.recordId)writeRecord(c,r)}
 if(!quiet)notice("セーブ完了","冒険の記録を保存しました。");return true}
function enterState(s){stopPlayClock();S=s;S.flags??={};S.flags.endingSeen??=false;B=null;started=true;resetWalk();ensureProgress();startPlayClock();closeModal();render()}
function load(slot){let x=read(slot);if(!x)return;let validated;try{validated=validatedSave(JSON.stringify({format:"dawn-oath",state:x.state}))}catch{return notice("読み込み失敗","記録が破損しています。別のバックアップを選んでください。")}if(validated.admin)return askAdminEntry(validated,()=>enterState(validated));enterState(validated)}
function slotLabel(id){if(SAVE_ADMIN.includes(id)){const base=id.slice(6);return "管理者・"+slotLabel(base==="0"?0:base)}if(id===0)return "オートセーブ";if(typeof id==="number")return "記録 "+id;if(id.startsWith("auto-"))return "自動バックアップ "+id.slice(5);if(id.startsWith("chapter-"))return "第"+id.slice(8)+"章 開始時";return {boss:"ボス直前","before-admin":"管理者作成前","before-import":"引き継ぎ前"}[id]||id}
function slotArg(id){return typeof id==="number"?String(id):"'"+id+"'"}
function saveMeta(x){if(!x)return "空き枠";let s=x.state,sec=s.playedSeconds||0;return esc(DB.zones[s.zone]?.name)+" ／ "+esc(x.date)+"<br>"+Math.floor(sec/3600)+"時間"+Math.floor(sec%3600/60)+"分　"+s.party.filter(p=>p&&typeof p.id==="string").map(p=>esc(H[p.id]?.name||"仲間")+" Lv."+esc(p.lvl)).join("・")+' <span class="note">'+esc(DIFFICULTIES[s.difficulty]?.name||"標準")+'</span>'+(s.admin?' <span class="gold">［管理者］</span>':"")+(s.flags?.ending10Seen?' <span class="gold">［本編クリア］</span>':"")}
function saves(loading,tab=saveTab,page=savePage){saveTab=tab;savePage=page;let items=tab==="manual"?SAVE_MANUAL.slice(page*5,page*5+5):tab==="auto"?SAVE_AUTO:tab==="admin"?SAVE_ADMIN:SAVE_SPECIAL;
 modal(loading?"冒険を再開":"セーブ・ロード",'<div class="save-tabs">'+["manual","auto","special",...(S?.admin||SAVE_ADMIN.some(read)?["admin"]:[])].map((k,i)=>btn(["手動20枠","自動5枠","章・予備","管理者"][i],`saves(${loading},'${k}',0)`,tab===k?"primary":"")).join("")+'</div>'+items.map(i=>{let x=read(i),a=slotArg(i);return `<div class="listrow save-row"><div><b>${slotLabel(i)}${x?.label?"："+esc(x.label):""}</b><p>${saveMeta(x)}</p></div><div class="shop-actions">${!loading&&typeof i==="number"&&i>0?btn("保存",`askSave(${i})`):""}${btn("読込",`askLoad(${a},${loading})`,"",!x)}${x?btn("出力",`exportSlot(${a})`):""}${!loading&&typeof i==="number"&&i>0&&x?btn("削除",`askDeleteSave(${i})`):""}</div></div>`}).join("")+(tab==="manual"?'<div class="save-tabs">'+[0,1,2,3].map(i=>btn((i*5+1)+"〜"+(i*5+5),`saves(${loading},'manual',${i})`,i===page?"primary":"")).join("")+'</div>':""),
 (!loading?btn("現在の記録を書出し","exportSave()"):"")+btn("引き継ぎ・読込","importMenu()")+btn("全記録を出力","exportAllSaves()")+(!loading&&!S?.admin?btn("管理者用コピー","adminSetup('copy')"):"")+btn("閉じる","closeModal()"))}
function askSave(i){if(!SAVE_MANUAL.includes(i)||B)return;modal(read(i)?"上書き確認":"セーブ保存",`<p>記録 ${i} ${read(i)?"を上書きします。":"に保存します。"}</p><label class="form-label">記録名（任意）<input id="saveLabel" maxlength="60" value="${esc(read(i)?.label)}"></label>`,btn("保存する",`saveNamed(${i})`,"primary")+btn("戻る","saves(false)"))}
function saveNamed(i){if(SAVE_MANUAL.includes(i))save(i,false,$("#saveLabel")?.value||"")}
function askLoad(i,loading){if(loading)return load(i);modal("読込確認","現在の冒険から、選んだ記録に戻りますか？",btn("読み込む",`load(${slotArg(i)})`,"primary")+btn("戻る","saves(false)"))}
function askDeleteSave(i){if(!SAVE_MANUAL.includes(i)||!read(i))return;modal("記録を削除","手動記録 "+i+" を削除します。",btn("削除する",`deleteSave(${i})`,"primary")+btn("戻る","saves(false)"))}
function deleteSave(i){if(!SAVE_MANUAL.includes(i))return;try{localStorage.removeItem(saveKey(i));saves(false)}catch{notice("削除失敗","保存領域を確認してください。")}}
function downloadJSON(filename,object){if(typeof document.createElement!=="function")return false;try{let blob=new Blob([JSON.stringify(object,null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=filename;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);return true}catch{return false}}
function exportSlot(i){let x=read(i);if(x&&!downloadJSON("dawn-oath-"+i+".json",{format:"dawn-oath",state:x.state}))notice("書出し失敗","ダウンロードできません。")}
function exportCurrentFile(){if(started&&S){syncPlaytime();if(!downloadJSON("dawn-oath-save.json",{format:"dawn-oath",state:S}))notice("書出し失敗","ダウンロードできません。")}}
function exportAllSaves(){let entries=SAVE_ALL.filter(i=>read(i)).map(i=>({slot:i,record:read(i)}));if(!entries.length)return notice("記録なし","保存済みのデータがありません。");if(!downloadJSON("dawn-oath-backup.json",{format:"dawn-oath-backup",entries}))notice("書出し失敗","ダウンロードできません。")}
function validatedBundle(raw){if(typeof raw!=="string"||raw.length>3500000)throw Error("size");let x=JSON.parse(raw);if(x.format!=="dawn-oath-backup"||!Array.isArray(x.entries)||x.entries.length>SAVE_ALL.length)throw Error("bundle");let seen=new Set(),bad=0,out=[];for(const {slot,record} of x.entries){try{if(!saveSlotOK(slot)||seen.has(slot)||!record)throw Error("slot");seen.add(slot);out.push({slot,record:{state:validatedSave(JSON.stringify({format:"dawn-oath",state:record.state})),label:typeof record.label==="string"?record.label.slice(0,60):"",date:typeof record.date==="string"?record.date.slice(0,80):"",time:Number.isFinite(record.time)?record.time:Date.now()}})}catch{bad++}}if(!out.length)throw Error("empty");out.bad=bad;return out}
function importBundle(raw){let entries;try{entries=validatedBundle(raw)}catch{return notice("読み込み失敗","バックアップが正しくありません。")}let restored=0,skipped=0,failed=0;for(let {slot,record} of entries){if(read(slot)){skipped++;continue}if(writeRecord(slot,record))restored++;else failed++}notice("一括復元","復元 "+restored+"件、既存記録を保護してスキップ "+skipped+"件、保存失敗 "+failed+"件"+(entries.bad?"、読めない記録 "+entries.bad+"件":"")+"。既存記録は上書きしていません。")}
async function importFile(input){let file=input?.files?.[0];if(!file)return;let original=S;try{if(file.size>3500000)throw Error("size");let raw=await file.text();if(S!==original||B||!input.isConnected&&typeof input.isConnected==="boolean")return;let obj=JSON.parse(raw);if(obj.format==="dawn-oath-backup")return importBundle(raw);let v=validatedSave(raw);importValidated(v)}catch{notice("読み込み失敗","有効なセーブファイルを選んでください。")}}
function importValidated(v){if(B)return;if(v.admin)return askAdminEntry(v,()=>finishImport(v));finishImport(v)}
function finishImport(v){if(B)return;let old=read(0);if(old&&!writeRecord("before-import",old))return notice("保存失敗","既存記録を保護できないため読み込みを中止しました。");enterState(v);if(save(0,true))notice("読み込み完了","冒険の記録を復元しました。");else notice("読み込み完了・未保存","ブラウザの保存領域へ書き込めませんでした。")}
function beforeBoss(type){if(["boss","riverboss","rematch"].includes(type)||chapterForBoss(type)||challengeType(type))writeRecord(ownSlot("boss"),makeRecord("ボス戦直前"))}

function askAdminEntry(v,after){pendingAdminEntry={state:v,after};modal("管理者記録の認証","<p>この冒険を開くには、作成時の管理者パスワードが必要です。</p>"+adminPassField(),btn("冒険を再開","unlockAdminEntry()","primary")+btn("戻る","pendingAdminEntry=null;closeModal()"))}
async function unlockAdminEntry(){let entry=pendingAdminEntry,field=$("#adminPW");if(!entry||!field)return;let ok=await checkAdminPassword(entry.state.admin,field.value);if(pendingAdminEntry!==entry||$("#adminPW")!==field||B)return;if(!ok){adminError("パスワードが違います。");return}pendingAdminEntry=null;entry.after()}

if(typeof window!=="undefined"&&typeof document.addEventListener==="function")document.addEventListener("visibilitychange",()=>{
 if(!started||!S)return;
 if(document.hidden){if(playClock)S.playedSeconds=(S.playedSeconds||0)+Math.floor(Math.max(0,Date.now()-playClock)/1000);playClock=0}
 else playClock=Date.now();
});

