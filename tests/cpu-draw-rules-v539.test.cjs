// Run the real opponentTurn handler; only visual/audio and unrelated effect modules are stubbed.
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const start=html.indexOf('async function opponentTurn(drawOnStart=true,showOpening=true){');
const end=html.indexOf('let arcaneEndActionBusy491=false;',start);
assert.ok(start>=0&&end>start,'real opponent turn handler exists');
const source=html.slice(start,end);
const ineligible=name=>({kind:'spell',name,forestTribute:true});
const trap=name=>({kind:'trap',name});
const spell=name=>({kind:'spell',name});
function setup({deck=[],hand=[],field=[null,null,null,null],opponent='Kael',boss=false}={}){
 const grave=[],logs=[],openingActions=[];
 const ctx=vm.createContext({
  aiDeck:deck.slice(),aiHand:hand.slice(),aiTurn:0,oppSpell:field.slice(),oppMon:[null,null,null,null],myMon:[null,null,null,null],mySpell:[null,null,null,null],hand:[],myLP:4000,oppLP:4000,oppGraveyard:grave,aiFxQueue:[],
  window:{arcaneStoryOpponentInfo362:{name:opponent}},
  ch3IsBoss:()=>boss,ch3EndTurn(){},forestAiSpells514:async()=>{},ch3AiSpells:async()=>{},ch3AiResonance:async()=>{},
  document:{querySelector:()=>null,getElementById:()=>null},
  render(){},syncDuelOutcome(){},log:t=>logs.push(t),
  sendToGraveyard(c,owner){assert.equal(owner,'opponent');grave.push(c)},
  arcaneOpeningCaption489(){},arcaneOpeningWait489:async()=>{},arcaneOpeningReduced489:()=>true,
  arcaneOpeningCard489:async(...args)=>openingActions.push(args),arcaneAiPlay491:async()=>{}
 });
 vm.runInContext(source,ctx);
 const initial=[...deck,...hand,...field.filter(Boolean)];
 return {ctx,grave,logs,openingActions,run:(draw=true,animate=false)=>ctx.opponentTurn(draw,animate),assertConserved(){
   const remaining=[...ctx.aiDeck,...ctx.aiHand,...ctx.oppSpell.filter(Boolean),...grave];
   assert.equal(remaining.length,initial.length);
   for(const c of initial)assert.equal(remaining.filter(x=>x===c).length,1,c.name);
 }};
}
test('CPU opening turn with no eligible hand card does not search the deck to set a trap',async()=>{
 const top=ineligible('top'),reserved=trap('not drawn');
 const t=setup({deck:[top,reserved],hand:[ineligible('held')]});
 await t.run(false);
 assert.deepEqual(t.ctx.aiDeck,[top,reserved]);assert.ok(t.ctx.oppSpell.every(c=>c===null));t.assertConserved();
});
test('regular turn draws exactly the top card, not an additional settable card from deeper in the deck',async()=>{
 const top=ineligible('top'),reserved=spell('not drawn');
 const t=setup({deck:[top,reserved]});await t.run();
 assert.deepEqual(t.ctx.aiDeck,[reserved]);assert.deepEqual(t.ctx.aiHand,[top]);
 assert.ok(t.ctx.oppSpell.every(c=>c===null));t.assertConserved();
});
test('a later legitimate turn draw may bring the trap into hand and allow it to be set',async()=>{
 const top=ineligible('top'),reserved=trap('later draw'),tail=ineligible('tail');
 const t=setup({deck:[top,reserved,tail]});await t.run();
 assert.ok(t.ctx.oppSpell.every(c=>c===null));assert.deepEqual(t.ctx.aiDeck,[reserved,tail]);
 await t.run();assert.equal(t.ctx.oppSpell[0],reserved);assert.equal(reserved.setTurn,2);assert.equal(reserved.faceDown,true);
 assert.deepEqual(t.ctx.aiDeck,[tail]);assert.deepEqual(t.ctx.aiHand,[top]);t.assertConserved();
});
test('animation path has no fake set announcement when no card is in hand',async()=>{
 const reserved=trap('not drawn');const t=setup({deck:[reserved]});
 await t.run(false,true);assert.equal(t.openingActions.length,0);
 assert.ok(!t.logs.some(x=>x.includes('verdeckt')));assert.deepEqual(t.ctx.aiDeck,[reserved]);t.assertConserved();
});
test('opening turn may set a trap already in hand without drawing a card',async()=>{
 const held=trap('held'),top=ineligible('top');const t=setup({deck:[top],hand:[held]});
 await t.run(false,true);assert.equal(t.ctx.oppSpell[0],held);assert.equal(held.setTurn,1);assert.equal(held.faceDown,true);
 assert.deepEqual(t.ctx.aiDeck,[top]);assert.equal(t.ctx.aiHand.length,0);assert.equal(t.openingActions.length,1);t.assertConserved();
});
test('generic spell in hand is set even if a different trap is hidden in the deck',async()=>{
 const held=spell('held spell'),reserved=trap('not drawn');const t=setup({deck:[reserved],hand:[held]});
 await t.run(false);assert.equal(t.ctx.oppSpell[0],held);assert.deepEqual(t.ctx.aiDeck,[reserved]);t.assertConserved();
});
test('a trap drawn normally can be set immediately but does not deplete the rest of the deck',async()=>{
 const held=trap('top'),reserved=trap('second');const t=setup({deck:[held,reserved]});
 await t.run();assert.equal(t.ctx.oppSpell[0],held);assert.deepEqual(t.ctx.aiDeck,[reserved]);t.assertConserved();
});
test('full spell/trap field never consumes an otherwise eligible hand card',async()=>{
 const held=trap('held'),field=Array.from({length:4},(_,i)=>trap('field'+i));const t=setup({deck:[ineligible('top')],hand:[held],field});
 await t.run(false);assert.deepEqual(t.ctx.oppSpell,field);assert.deepEqual(t.ctx.aiHand,[held]);t.assertConserved();
});
test('explicit Elara draw-two effect may still draw cards outside the normal draw and set a drawn trap',async()=>{
 const effect={kind:'spell',name:'Elara draw',elaraOriginal:true,elaraEffect:'draw2'};
 const top=trap('effect draw'),second=ineligible('second draw'),tail=trap('not drawn');
 const t=setup({deck:[top,second,tail],hand:[effect],opponent:'Elara'});await t.run(false);
 assert.deepEqual(t.ctx.aiDeck,[tail]);assert.equal(t.ctx.oppSpell[0],top);assert.deepEqual(t.ctx.aiHand,[second]);
 assert.deepEqual(t.grave,[effect]);t.assertConserved();
});
test('chapter boss without eligible hand card also keeps its deck intact',async()=>{
 const top=trap('not drawn');const t=setup({deck:[top],boss:true});
 await t.run(false);assert.deepEqual(t.ctx.aiDeck,[top]);assert.ok(t.ctx.oppSpell.every(x=>x===null));t.assertConserved();
});
test('empty deck does not create an undefined hand card or set action',async()=>{
 const t=setup();await t.run();assert.equal(t.ctx.aiHand.length,0);assert.ok(t.ctx.oppSpell.every(c=>c===null));t.assertConserved();
});
