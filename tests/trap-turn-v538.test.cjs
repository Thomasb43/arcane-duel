// Test real inline handlers without a browser or external assets.
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const html=fs.readFileSync(require('node:path').join(__dirname,'..','index.html'),'utf8');
function section(first,last){const a=html.indexOf(first);assert.ok(a>=0,first);const b=html.indexOf(last,a);assert.ok(b>a,last);return html.slice(a,b)}
const gate=html.includes('let playerTrapWaitForOwnTurn538=false;')?
 section('let playerTrapWaitForOwnTurn538=false;','// Kaels Starthand'):'';
const offers=section('function offerCrystalShield205(){','// v3.89: Give players');
const end=section('let arcaneEndActionBusy491=false;','\n};\n\n')+'\n};';
const activate=section('$("activate").onclick=()=>{','$("set").onclick=');
const forest=section('(function(){const b=document.getElementById("activate"),previous=b.onclick;b.onclick=function(...args){const i=chosenSpell,c=mySpell[i];if(!c?.forestTribute)','</script>');
const resonanceJs=fs.readFileSync(require('node:path').join(__dirname,'..','resonance-starter-v436.js'),'utf8');
const resonance=resonanceJs.slice(resonanceJs.indexOf(' function playEffect(c,slot){'),resonanceJs.indexOf(' const oldArt=renderCardArt;'));
assert.ok(resonance.includes('activateButton.onclick'));
const kael=section('const eligibleKaelTrapZones=','for(const {card,i} of eligibleKaelTrapZones)');
function makeCard(name,setTurn=3,more={}){return {name,kind:'trap',faceDown:true,setTurn,...more}}
function setup(card){
 const events=[],nodes=new Map(),grave=[];
 const $=id=>{
  if(!nodes.has(id)){const handlers=new Map();nodes.set(id,{hidden:true,disabled:false,remove(){},
   addEventListener:(type,fn)=>handlers.set(type,fn),removeEventListener:(type,fn)=>{if(handlers.get(type)===fn)handlers.delete(type)},
   click(){(handlers.get('click')||this.onclick)?.()}})}
  return nodes.get(id)
 };
 const ctx=vm.createContext({
  $,document:{querySelector:()=>({classList:{add(){},remove(){}}}),getElementById:$},
  turn:3,phase:'main1',normalSummonUsed:false,myMon:[null,null,null,null],
  mySpell:[card,null,null,null],myLP:4000,oppLP:4000,aiTurn:2,hand:[],drawPile:[{name:'Test draw'}],
  chosenSpell:0,crystalShield:false,arcaneOpponentAttackBusy492:false,arcaneCoinTossActive485:false,
  trapDecisionPending205:false,arcanePlayChoice493:null,pendingTribute:null,pendingSwipeSummon:null,
  log(m){events.push(m)},render(){},arcaneTurnSplash489:async()=>{},opponentTurn:async()=>{},
  isMainPhase:()=>ctx.phase==='main1'||ctx.phase==='main2',ad533Snapshot:()=>({}),ad533Center:()=>null,ad525Zone:()=>null,
  ad525OwnTrap(){},sendToGraveyard:c=>grave.push(c),effectiveAtk:c=>c.atk,
  syncDuelOutcome(){},console:{error(){}},forestContext496:()=>({}),
  window:{ARCANE_WURZELHERZ_496:{spellEffect:()=>true}}
 });
 vm.runInContext(gate+'\n'+offers+'\n'+end+'\n'+activate+'\n'+resonance+'\n'+forest+
  '\nfunction eligibleKael(){const target={m:{faceDown:false}};'+kael+'return eligibleKaelTrapZones.length;}',
  ctx);
 return {ctx,$,events,grave,run:s=>vm.runInContext(s,ctx),end:()=>$('end').onclick(),manual:()=>$('activate').onclick()};
}
const reactions=[
 ['Kristallschild','offerCrystalShield205()','trapChoice205','trapNo205','trapYes205'],
 ['Arkaner Rückschlag','offerArcaneRecoil206({name:"AI",atk:1000})','recoilChoice206','recoilNo206','recoilYes206'],
 ['Schattenfessel','offerShadowFetter212({name:"AI",atk:1000})','shadowChoice212','shadowNo212','shadowYes212']
];
for(const [name,call,overlay,no,yes] of reactions){
 test(name+': newly set trap cannot be offered in immediately following CPU turn',async()=>{
  const t=setup(makeCard(name));let shown;
  t.ctx.opponentTurn=async()=>{const p=t.run(call);shown=!t.$(overlay).hidden;if(shown)t.$(no).click();await p;};
  await t.end();assert.equal(shown,false);assert.equal(t.ctx.turn,4);assert.equal(t.ctx.hand.length,1);assert.equal(t.ctx.mySpell[0].name,name);
 });
 test(name+': older trap offers explicit choice; decline leaves card, accept consumes it once',async()=>{
  const t=setup(makeCard(name,2));let shown,accepted;
  t.ctx.opponentTurn=async()=>{let p=t.run(call);shown=!t.$(overlay).hidden;if(shown)t.$(no).click();assert.equal(await p,false);assert.equal(t.ctx.mySpell[0].name,name);
   p=t.run(call);if(!t.$(overlay).hidden)t.$(yes).click();accepted=await p;};
  await t.end();assert.equal(shown,true);assert.equal(accepted,true);assert.equal(t.ctx.mySpell[0],null);assert.equal(t.grave.length,1);
 });
}
for(const name of ['Siegelgegenstoß','Lichtreflexion','Runenbarriere']){
 test(name+': Kael list waits until next actual player turn',async()=>{
  const t=setup(makeCard(name));let during;
  t.ctx.opponentTurn=async()=>{during=t.run('eligibleKael()')};
  assert.equal(t.run('eligibleKael()'),0);await t.end();
  assert.equal(during,0);assert.equal(t.run('eligibleKael()'),1);assert.equal(t.ctx.mySpell[0].name,name);
 });
}
test('manual Kristallschild: set turn blocked, next own turn available',async()=>{
 const t=setup(makeCard('Kristallschild'));t.manual();assert.equal(t.grave.length,0);await t.end();
 t.manual();assert.equal(t.grave.length,1);assert.equal(t.ctx.mySpell[0],null);
});
test('manual activation cannot bypass the actual CPU turn (even for mature traps)',async()=>{
 const t=setup(makeCard('Kristallschild',2));let count;
 t.ctx.opponentTurn=async()=>{t.manual();count=t.grave.length};await t.end();
 assert.equal(count,0);assert.equal(t.ctx.mySpell[0].name,'Kristallschild');
});
test('forest activation wrapper respects set-turn and CPU lock',async()=>{
 const t=setup(makeCard('Test forest trap',3,{forestTribute:true}));let during;
 t.manual();assert.equal(t.grave.length,0);
 t.ctx.opponentTurn=async()=>{t.manual();during=t.grave.length};await t.end();assert.equal(during,0);
 t.manual();assert.equal(t.grave.length,1);
});
test('after CPU error the clock and busy flag release without an extra draw',async()=>{
 const t=setup(makeCard('Kristallschild'));t.ctx.opponentTurn=async()=>{throw Error('CPU failure')};await t.end();
 assert.equal(t.ctx.hand.length,0);assert.equal(t.run('arcaneEndActionBusy491'),false);t.manual();assert.equal(t.grave.length,1);
});
test('initial own-turn hand: unknown setTurn is not eligible',()=>{
 const t=setup(makeCard('Kristallschild'));delete t.ctx.mySpell[0].setTurn;t.manual();assert.equal(t.grave.length,0);
});
test('both display paths use the same readiness rule as trap offers and manual activation',()=>{
 assert.match(html,/spellReady=type==='mySpell'&&c&&\(c.kind==='spell'\|\|playerTrapReady538\(c\)\)/);
 assert.match(html,/\(card.kind==='spell'\|\|playerTrapReady538\(card\)\)/);
 assert.match(html,/if\(!playerTrapReady538\(c\)\)\{log\('Eine Falle/);
 assert.match(html,/c.kind==="trap"&&!playerTrapReady538\(c\)/);
});

test('resonance Gegenhall wrapper: same maturity and manual CPU lock',async()=>{
 const t=setup(makeCard('Gegenhall',3,{resonanceShop:true,fx:'stop'}));let during;
 t.manual();assert.equal(t.grave.length,0);
 t.ctx.opponentTurn=async()=>{t.manual();during=t.grave.length};await t.end();
 assert.equal(during,0);t.manual();assert.equal(t.grave.length,1);assert.equal(t.ctx.kaelNegateAttack367,true);
});
test('resonance older trap remains manually locked during the CPU turn',async()=>{
 const t=setup(makeCard('Gegenhall',2,{resonanceShop:true,fx:'stop'}));let during;
 t.ctx.opponentTurn=async()=>{t.manual();during=t.grave.length};await t.end();
 assert.equal(during,0);t.manual();assert.equal(t.grave.length,1);
});
test('the return-to-player splash does not mature a new trap early',async()=>{
 const t=setup(makeCard('Siegelgegenstoß'));let duringSplash;
 t.ctx.arcaneTurnSplash489=async title=>{if(title==='DU BIST AM ZUG')duringSplash=t.run('eligibleKael()')};
 await t.end();assert.equal(duringSplash,0);assert.equal(t.run('eligibleKael()'),1);
});
