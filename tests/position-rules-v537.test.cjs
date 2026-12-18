// Run from the repository root: node --test tests/position-rules-v537.test.cjs
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const html=fs.readFileSync(require('node:path').join(__dirname,'..','index.html'),'utf8');
const start=html.indexOf('function monsterPositionBlocked537(');
const end=html.indexOf('\n$("effect").onclick=',start);
assert.ok(start>=0&&end>start,'position handlers in original game');
const code=html.slice(start,end);
function setup(overrides={}){
 const c={kind:'monster',name:'Runenwächter',position:'defense',faceDown:true,summonedTurn:1};
 const button={};
 const events=[],logs=[];
 const state={turn:2,phase:'main1',myMon:[c,null,null,null],myLP:4000,oppLP:4000,
 arcaneEndActionBusy491:false,arcaneCoinTossActive485:false,arcaneOpponentAttackBusy492:false,trapDecisionPending205:false,
 arcanePlayChoice493:null,pendingTribute:null,pendingSwipeSummon:null,pendingPlacement:null,pendingBlessingZone:-1,pendingDestructionZone:-1,
 chosenMonster:0,log:x=>logs.push(x),render:()=>events.push('render'),triggerMonsterEvent:(card,e,owner,index)=>events.push([card.name,e,owner,index]),$:()=>button,...overrides};
 vm.createContext(state);vm.runInContext(code,state);
 return {c,button,events,logs,state,change:(mode,opened=state.turn,card=c)=>state.changeMonsterPosition537(0,card,mode,opened)};
}
test('all inline classic scripts still parse',()=>{
 let count=0;
 for(const [,attrs,body] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)){
  if(/\bsrc\s*=|type\s*=\s*["'](?:application\/json|module)/i.test(attrs))continue;
  if(!body.trim())continue;new vm.Script(body);count++;
 }
 assert.ok(count>0);
});
test('newly set monster cannot flip via tap or legacy control',()=>{
 const t=setup({turn:1});assert.equal(t.change('attack'),false);assert.equal(t.change('defense'),false);t.button.onclick();
 assert.equal(t.c.faceDown,true);assert.equal(t.events.length,0);
});
test('next main phase: flip to open attack and trigger real flip event once',()=>{
 const t=setup();assert.equal(t.change('attack'),true);assert.equal(t.c.faceDown,false);assert.equal(t.c.position,'attack');assert.deepEqual(t.events,[['Runenwächter','flip','player',0],'render']);assert.equal(t.change('attack'),false);assert.equal(t.events.length,2);
});
test('next own turn: flip to open defense, then change open position without another flip',()=>{
 const t=setup();assert.equal(t.change('defense'),true);assert.equal(t.c.faceDown,false);assert.equal(t.c.position,'defense');
 assert.equal(t.change('attack'),true);assert.equal(t.events.filter(Array.isArray).length,1);
});
test('legacy position button uses the guarded path and flip event',()=>{
 const t=setup();t.button.onclick();assert.equal(t.c.position,'attack');assert.deepEqual(t.events,[['Runenwächter','flip','player',0],'render']);
});
for(const [label,overrides] of [
 ['battle phase',{phase:'battle'}],['CPU turn',{arcaneEndActionBusy491:true}],['coin toss',{arcaneCoinTossActive485:true}],
 ['attack animation',{arcaneOpponentAttackBusy492:true}],['trap decision',{trapDecisionPending205:true}],['duel over',{oppLP:0}],
 ['placement',{pendingPlacement:'monster'}],['tribute',{pendingTribute:{}}],['spell target',{pendingBlessingZone:0}]
])test('no change during '+label,()=>{const t=setup(overrides);assert.equal(t.change('attack'),false);assert.equal(t.c.faceDown,true);assert.equal(t.events.length,0)});
test('stale picker after turn change or slot replacement cannot change either card',()=>{
 const t=setup();assert.equal(t.change('attack',1),false);
 const replacement={kind:'monster',position:'defense',faceDown:false,summonedTurn:1};t.state.myMon[0]=replacement;
 assert.equal(t.change('attack'),false);assert.equal(t.c.faceDown,true);assert.equal(replacement.position,'defense');
});
test('resonance summons carry summon turn; UI shares the guard and action',()=>{
 assert.match(html,/const boss=\{\.\.\.resonanceExtraDeck\.splice\(index,1\)\[0\],position:"attack",faceDown:false,summonedTurn:turn\}/);
 assert.match(html,/button\.disabled=!!monsterPositionBlocked537\(i,monster,mode,openedTurn\)/);
 assert.match(html,/close\(\);changeMonsterPosition537\(i,monster,mode,openedTurn\)/);
});
