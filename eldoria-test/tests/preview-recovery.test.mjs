import {readFileSync} from 'node:fs';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';

// Execute the actual render/update/recovery code with isolated test scene,
// renderer and mixer doubles. No WebGL, assets, player data or network.
const html=readFileSync(process.env.ELDORIA_TEST_HTML || new URL('../index.html',import.meta.url),'utf8');
const module=html.match(/<script type="module">([\s\S]*?)<\/script>/)[1];
const stateAndRelease=module.slice(module.indexOf('let eldoriaPreviewActor=null'),module.indexOf('function posedPreviewBounds('));
const start=module.includes('function eldoriaPreviewRecover(')?'function eldoriaPreviewRecover(':'// Use the original world WebGL context.';
const render=module.slice(module.indexOf(start),module.indexOf('function blocked(x,z)'));
assert.ok(stateAndRelease.includes('eldoriaPreviewRelease')&&render.includes('function renderCharacterPreview'));
function fixture(){
 const c={warnings:[],faults:new Set(),built:[],rendered:[],restored:[],disposed:[],updates:0,cleanup:[],now:100,
   loadedGender:'Male',loadedVariant:'Adventurer',loadedLook:'loaded',profileDraft:false,
   state:{race:'human',gender:'Male',job:'warrior',skinTone:0,hairTone:0,eyeTone:0,hairStyle:0,equipment:{}},
   previewYaw:.35,previewZoom:1,previewScene:{name:'preview'},liveHero:{visible:true,name:'live'}};
 const stage={children:[],rotation:{set(){},y:0},add(a){this.children.push(a);a.parent=this},clear(){for(const a of [...this.children])a.removeFromParent()}};
 c.previewStage=stage;
 const rect={left:0,top:0,bottom:400,width:300,height:400};
 c.element={getBoundingClientRect:()=>rect};
 c.performance={now:()=>c.now+=16};
 c.console={warn:(...args)=>c.warnings.push(args)};
 c.previewCamera={fov:36,position:{set(){}},lookAt(){},updateProjectionMatrix(){}};
 c.T={Box3:class{min={y:0};max={y:2};setFromObject(){return this}},Vector2:class{},Vector4:class{},MathUtils:{degToRad:v=>v*Math.PI/180}};
 c.renderer={domElement:c.element,autoClear:false,shadowMap:{enabled:true},getSize:()=>({x:300,y:400}),
   getViewport:()=>({name:'worldViewport'}),getScissor:()=>({name:'worldScissor'}),getScissorTest:()=>false,
   setViewport(){},setScissor(){},setScissorTest(){},clear(){},render(){c.rendered.push(stage.children.map(a=>a.kind))}};
 c.disposeOwnedGeometry=g=>c.disposed.push(g);
 c.restoreHeroArms=actor=>{c.restored.push(actor);if(c.faults.has('restore'))throw Error('restore')};
 c.poseHeroArms=()=>{if(c.faults.has('pose'))throw Error('pose')};
 c.makeActor=(kind,race)=>{
  let a={kind,race,visible:true,userData:{previewHeight:2},position:{y:0},updateMatrixWorld(){},
    traverse(fn){fn({isMesh:true,geometry:kind+' geom',material:{dispose(){c.disposed.push(kind+' material')}},parent:{userData:{}}})},
    removeFromParent(){if(this.parent){this.parent.children=this.parent.children.filter(x=>x!==this);this.parent=null}}};
  if(kind==='fallback')a.userData.rig={arms:[{rotation:{}},{rotation:{}}],legs:[{rotation:{}},{rotation:{}}],weaponHands:0};
  stage.add(a);c.built.push(a);return a;
 };
 c.raceMesh=(state)=>{const a=c.makeActor('fallback',state.race);if(c.faults.has('fallback'))throw Error('partial fallback');return a};
 vm.createContext(c);
 vm.runInContext(stateAndRelease+render+`
 function eldoriaPreviewRebuild(){
  const key=state.race+'|'+profileDraft;
  if(eldoriaPreviewSignature===key&&eldoriaPreviewActor)return;
  eldoriaPreviewRelease();
  let actor=makeActor('model',state.race);eldoriaPreviewActor=actor;eldoriaPreviewOwned=false;
  eldoriaPreviewMixer={update(){updates++;if(faults.has('tick'))throw Error('tick')},
    stopAllAction(){cleanup.push('stop');if(faults.has('stop'))throw Error('stop')},
    uncacheRoot(a){if(a!==actor)throw Error('wrong root');cleanup.push('uncache')}};
  if(faults.has('rebuild'))throw Error('rebuild');
  eldoriaPreviewSignature=key;
 }
 `,c);
 c.frame=()=>vm.runInContext('renderCharacterPreview(element,.016)',c);
 c.inspect=()=>vm.runInContext('({actor:eldoriaPreviewActor,mixer:eldoriaPreviewMixer,signature:eldoriaPreviewSignature})',c);
 return c;
}
function assertFallback(c,race='human'){
 assert.equal(c.inspect().actor.kind,'fallback');
 assert.equal(c.inspect().actor.race,race);
 assert.equal(c.inspect().mixer,null);
 assert.equal(c.previewStage.children.length,1);
 assert.equal(c.liveHero.visible,true);
 assert.deepEqual(c.rendered.at(-1),['fallback']);
}
test('healthy preview keeps its actor and advances mixer without replacing the live hero',()=>{
 const c=fixture();c.frame();c.frame();
 assert.equal(c.built.length,1);assert.equal(c.updates,2);assert.equal(c.rendered.length,2);
 assert.equal(c.inspect().actor.kind,'model');assert.equal(c.liveHero.visible,true);
});
for(const fault of ['tick','pose','restore']){
 test('later '+fault+' failure switches to the correct visible fallback and does not retry each frame',()=>{
  const c=fixture();c.frame();const old=c.inspect().actor;c.faults.add(fault);
  assert.doesNotThrow(()=>c.frame());assertFallback(c);
  assert.equal(old.visible,false);assert.equal(old.parent,null);assert.deepEqual(c.cleanup,['stop','uncache']);
  assert.ok(c.disposed.includes('model material'));assert.ok(!c.disposed.includes('model geom'),'shared model geometry retained');
  const count=c.built.length,updates=c.updates,warnings=c.warnings.length;
  c.frame();c.frame();assertFallback(c);assert.equal(c.built.length,count);assert.equal(c.updates,updates);assert.equal(c.warnings.length,warnings);
  c.faults.clear();c.state.race='orc';c.frame();assert.equal(c.inspect().actor.kind,'model');assert.equal(c.inspect().actor.race,'orc');
  assert.equal(c.previewStage.children.length,1);
 });
}
test('initial rebuild fault still uses the emergency preview',()=>{
 const c=fixture();c.faults.add('rebuild');assert.doesNotThrow(()=>c.frame());assertFallback(c);
});
test('mixer cleanup fault cannot leave a broken preview visible or prevent recovery',()=>{
 const c=fixture();c.frame();const old=c.inspect().actor;c.faults.add('tick');c.faults.add('stop');
 assert.doesNotThrow(()=>c.frame());assertFallback(c);assert.equal(old.parent,null);
 assert.ok(c.disposed.includes('model material'));
});
test('partial fallback failure removes orphan and does not spin; changing character and returning can retry',()=>{
 const c=fixture();c.faults.add('rebuild');c.faults.add('fallback');c.frame();
 assert.equal(c.previewStage.children.length,0);assert.equal(c.inspect().actor,null);
 const n=c.built.length;c.frame();assert.equal(c.built.length,n);
 c.faults.clear();c.state.race='dwarf';c.frame();assert.equal(c.inspect().actor.race,'dwarf');
 c.state.race='human';c.frame();assert.equal(c.inspect().actor.race,'human');assert.equal(c.previewStage.children.length,1);
});
test('draft-mode switch allows fresh rebuild even with same character and equipment',()=>{
 const c=fixture();c.faults.add('rebuild');c.frame();assertFallback(c);
 c.faults.clear();c.profileDraft=true;c.frame();assert.equal(c.inspect().actor.kind,'model');assert.equal(c.previewStage.children.length,1);
});
