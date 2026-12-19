import {readFileSync} from 'node:fs';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {spawnSync} from 'node:child_process';

// Execute the actual game lifecycle functions in a deterministic simulated scene.
// No external models, WebGL, user saves or online services are loaded.
const html=readFileSync(process.env.ELDORIA_TEST_HTML || new URL('../index.html',import.meta.url),'utf8');
const parts=html.match(/<script type="module">([\s\S]*?)<\/script>/);
assert.ok(parts);
const module=parts[1];
const remove=module.slice(module.indexOf('function removeLiveModel(){'),module.indexOf('function fitRaceBody('));
const start=module.includes('function prepareHeroFallback(){')?'function prepareHeroFallback(){':'async function loadModel(gender){';
const lifecycle=module.slice(module.indexOf(start),module.indexOf('let profileSequence=0;'));
assert.ok(remove.includes('uncacheRoot')&&lifecycle.includes('async function loadModel'));

function deferred(){let resolve,reject;const promise=new Promise((res,rej)=>{resolve=res;reject=rej});return {promise,resolve,reject}}
const asset={scene:{},animations:[{name:'idle'}]};
function fixture(){
 const c={
  state:{race:'human',gender:'Male',hairStyle:0,job:'warrior',equipment:{}},fallback:{visible:true,race:'human'},
  model:null,mixer:null,actions:[],current:null,loadedGender:null,loadedVariant:null,loadedLook:'',
  loadToken:0,requestedVariant:'',gearSignature:'',running:true,
  faults:new Set(),disposed:[],mixers:[],clones:[],requests:[],fetches:new Map(),notices:[],warnings:[],refreshes:[],
  raceData:{leonari:{}},eyeColors:[],renderer:{shadowMap:{needsUpdate:false}},
  console:{warn:(...x)=>c.warnings.push(x)},message:s=>c.notices.push(s),
  armorVariant:()=>c.state.race==='human'?'Adventurer':'King',
  characterLook:(gender=c.state.gender)=>[c.state.race,gender,c.state.hairStyle,c.state.job].join('/'),
  visual:{children:new Set(),add(o){this.children.add(o)},remove(o){this.children.delete(o)}},
  clearGear(){c.gearSignature=''},
  ensureRaceFallback(){c.fallback.race=c.state.race},
  refreshGear(){
   c.refreshes.push({model:c.model,visible:c.fallback.visible,race:c.fallback.race});
   c.gearSignature='attempt';
   if(c.model&&c.faults.has('modelGear')||!c.model&&c.faults.has('fallbackGear'))throw Error('gear failed');
  },
  cachedHeroAsset(url){c.requests.push(url);return c.fetches.get(url)??Promise.resolve(asset)},
  cloneRig(){let actor={scale:{multiplyScalar(){}},position:{y:0},updateMatrixWorld(){},traverse(fn){fn({isMesh:true})}};c.clones.push(actor);return actor},
  stripEmbeddedHeroGear(){},
  dressLeonari(){if(c.faults.has('dress'))throw Error('dress failed')},
  tintSculpt(){if(c.faults.has('tint'))throw Error('tint failed')},
  cleanDwarfPalm(){},cleanSculptForearm(){},fitRaceBody(){},
  disposeCharacterModel(o){c.disposed.push(o)},
  fantasyMotionClips(){if(c.faults.has('clips'))throw Error('clip failed');return asset.animations},
  animation(){if(c.faults.has('idle'))throw Error('idle failed')},
 };
 c.T={
  Box3:class{min={y:0};setFromObject(){return this}getSize(){return {y:c.faults.has('bounds')?NaN:2}}},
  Vector3:class{},
  AnimationMixer:class{
   constructor(root){if(c.faults.has('mixer'))throw Error('mixer failed');this.root=root;this.stopped=0;this.uncached=0;c.mixers.push(this)}
   clipAction(clip){return {clip}}
   update(){if(c.faults.has('update'))throw Error('update failed')}
   stopAllAction(){this.stopped++}
   uncacheRoot(root){assert.equal(root,this.root);assert.equal(this.stopped,1);this.uncached++}
  },
 };
 vm.createContext(c);vm.runInContext(remove+lifecycle,c);
 return c;
}
async function load(c){await c.loadModel(c.state.gender)}
function assertFallback(c){
 assert.equal(c.fallback.visible,true);assert.equal(c.fallback.race,c.state.race);
 assert.equal(c.model,null);assert.equal(c.mixer,null);assert.equal(c.actions.length,0);
 assert.equal(c.loadedLook,'');assert.equal(c.requestedVariant,'');assert.equal(c.visual.children.size,0);
}
function assertReady(c){
 assert.ok(c.model);assert.equal(c.fallback.visible,false);assert.equal(c.loadedLook,c.characterLook());
 assert.equal(c.visual.children.size,1);assert.ok(c.visual.children.has(c.model));assert.equal(c.requestedVariant,'');
}

test('entire original inline module remains valid JavaScript',()=>{
 const checked=spawnSync(process.execPath,['--input-type=module','--check'],{input:module,encoding:'utf8'});
 assert.equal(checked.status,0,checked.stderr);
});
test('all four races still load, including the Leonari two-part model',async()=>{
 for(const race of ['human','dwarf','orc','leonari']){
  const c=fixture();c.state.race=race;await load(c);assertReady(c);
  assert.equal(c.requests.length,race==='leonari'?2:1);
  assert.equal(c.refreshes[0].race,race);
  assert.equal(c.refreshes.at(-1).visible,true,'fallback stays visible until gear is ready');
 }
});
for(const fault of ['mixer','clips','idle','update','modelGear']){
 test('incomplete actor rolls back after '+fault+' failure, retry succeeds',async()=>{
  const c=fixture();c.faults.add(fault);await load(c);assertFallback(c);
  assert.equal(c.disposed.length,1);assert.equal(c.disposed[0],c.clones[0]);assert.equal(c.notices.length,1);
  if(fault!=='mixer'){assert.equal(c.mixers[0].stopped,1);assert.equal(c.mixers[0].uncached,1)}
  c.faults.clear();await load(c);assertReady(c);assert.equal(c.clones.length,2);
 });
}
for(const [race,fault] of [['human','bounds'],['leonari','dress'],['dwarf','tint']]){
 test('unfinished clone is disposed before installation: '+fault,async()=>{
  const c=fixture();c.state.race=race;c.faults.add(fault);await load(c);assertFallback(c);
  assert.equal(c.disposed.length,1);assert.equal(c.mixers.length,0);
 });
}
test('network failure shows correct fallback before download settles; request can retry',async()=>{
 const c=fixture();c.state.race='orc';const d=deferred();c.fetches.set('./heroes/orc.glb',d.promise);
 const pending=load(c);assert.equal(c.fallback.race,'orc');assert.equal(c.fallback.visible,true);
 d.reject(Error('offline'));await pending;assertFallback(c);assert.equal(c.clones.length,0);
 c.fetches.clear();await load(c);assertReady(c);
});
test('fallback gear failure keeps base character and does not prevent GLTF retry',async()=>{
 const c=fixture();c.state.race='orc';c.faults.add('fallbackGear');
 const d=deferred();c.fetches.set('./heroes/orc.glb',d.promise);
 const pending=load(c);assert.equal(c.fallback.visible,true);assert.equal(c.fallback.race,'orc');
 d.reject(Error('offline'));await pending;assertFallback(c);assert.equal(c.gearSignature,'');
 c.fetches.clear();await load(c);assertReady(c);
});
test('older successful download cannot replace a newer character',async()=>{
 const c=fixture();c.state.race='dwarf';const d=deferred();c.fetches.set('./heroes/dwarf.glb',d.promise);
 const older=load(c);c.state.race='orc';await load(c);const newest=c.model;d.resolve(asset);await older;
 assertReady(c);assert.equal(c.model,newest);assert.equal(c.clones.length,1);
});
test('older rejected download cannot reset new in-flight request or notify',async()=>{
 const c=fixture();c.state.race='dwarf';const a=deferred(),b=deferred();
 c.fetches.set('./heroes/dwarf.glb',a.promise);c.fetches.set('./heroes/orc.glb',b.promise);
 const older=load(c);c.state.race='orc';const newer=load(c);a.reject(Error('old download'));await older;
 assert.equal(c.requestedVariant,c.characterLook());assert.equal(c.notices.length,0);
 b.resolve(asset);await newer;assertReady(c);
});
test('duplicate in-flight load for same look is deduplicated',async()=>{
 const c=fixture();c.state.race='dwarf';const d=deferred();c.fetches.set('./heroes/dwarf.glb',d.promise);
 const first=load(c);await load(c);assert.equal(c.requests.length,1);d.resolve(asset);await first;assertReady(c);
});
test('procedural hairstyle invalidates pending model and stays as before',async()=>{
 const c=fixture();c.state.race='dwarf';const d=deferred();c.fetches.set('./heroes/dwarf.glb',d.promise);
 const older=load(c);c.state.race='human';c.state.hairStyle=2;await load(c);d.resolve(asset);await older;
 assertFallback(c);assert.equal(c.clones.length,0);assert.equal(c.requests.length,1);
});
test('switch from a successfully loaded actor to failed different race',async()=>{
 const c=fixture();await load(c);const old=c.model;c.state.race='dwarf';c.faults.add('clips');await load(c);
 assertFallback(c);assert.equal(c.disposed.length,2);assert.equal(c.disposed[0],old);
 assert.ok(c.mixers.every(m=>m.uncached===1));
});
