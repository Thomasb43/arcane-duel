export function createWorldAvatars({T,scene,raceMesh,label,zoneInfo,zoneHeight,getPlayer,disposeOwnedGeometry,previewClassWeapon,shieldModel,items,gearColors}){
 const actors=new Map();let rows=[],zone=null;
 function dispose(a){a.root.removeFromParent();let gs=new Set(),ms=new Set();a.root.traverse(o=>{if(o.isMesh){gs.add(o.geometry);for(let m of Array.isArray(o.material)?o.material:[o.material])ms.add(m)}else if(o.isSprite){o.material.map?.dispose();ms.add(o.material)}});gs.forEach(disposeOwnedGeometry);ms.forEach(m=>m.dispose());}
 function clear(){for(let a of actors.values())dispose(a);actors.clear();rows=[];zone=null;}
 function clean(r){
  if(!r||!zoneInfo[r.zone]||typeof r.user_id!=='string'||!Number.isFinite(r.x)||!Number.isFinite(r.z)||!Number.isFinite(r.yaw)||Math.abs(r.x)>55||Math.abs(r.z)>55)return null;
  let p=r.appearance||{},name=r.eldoria_players?.nickname;if(typeof name!=='string'||!(/^[A-Za-z0-9_]{3,20}$/).test(name))return null;
  const tone=x=>Math.max(0,Math.min(3,Number.isInteger(x)?x:0)),job=['warrior','guardian','mage','hunter','rogue','priest','shaman','berserker'].includes(p.job)?p.job:'warrior',race=['human','dwarf','orc','leonari'].includes(p.race)?p.race:'human';
  const equip=(id,slot)=>typeof id==='string'&&Object.hasOwn(items,id)&&items[id].slot===slot?id:null;
  return {id:r.user_id,name,zone:r.zone,x:r.x,z:r.z,yaw:r.yaw,moving:r.moving===true,appearance:{race,gender:p.gender==='Female'?'Female':'Male',job,skinTone:tone(p.skinTone),hairTone:tone(p.hairTone),eyeTone:tone(p.eyeTone),hairStyle:tone(p.hairStyle),level:Math.max(1,Math.min(60,Number.isInteger(p.level)?p.level:1)),weapon:equip(p.weapon,'weapon'),chest:equip(p.chest,'chest'),offhand:equip(p.offhand,'offhand')}};
 }
 function make(r,wx,y){let root=new T.Group();scene.add(root);root.position.set(wx,y,r.z);root.rotation.y=r.yaw;let model=raceMesh(r.appearance,root),rig=model.userData.rig,p=r.appearance;
 if(p.chest){let rarity=items[p.chest].rarity||0;rig.armorMat.color.lerp(new T.Color(gearColors[rarity]||gearColors[0]),rarity>=2?.4:.15);}
 const attach=(g,index,shield)=>{let arm=rig.arms[index];arm.add(g);g.position.set(0,-.60,.065);g.rotation.x=shield?0:-Math.PI*.65;};
 if(p.weapon){let w=items[p.weapon];attach(previewClassWeapon(p.job,w),p.job==='hunter'?0:1,false);if(['rogue','berserker'].includes(p.job))attach(previewClassWeapon(p.job,w),0,false);}
 if(p.offhand&&!['rogue','berserker'].includes(p.job))attach(shieldModel(items[p.offhand]),0,true);
 let l=label(r.name+' · St. '+p.level);l.position.y=p.race==='dwarf'?2.0:2.55;l.scale.set(3.1,.64,1);root.add(l);
 return {root,model,rig,l,signature:JSON.stringify([r.name,p]),r,gait:0};
 }
 function receive(data){rows=(Array.isArray(data)?data:[]).slice(0,32).map(clean).filter(Boolean);}
 function update(dt,activeZone,active,now){
  if(!active){if(actors.size||rows.length)clear();return;}
  if(zone!==activeZone){for(let a of actors.values())dispose(a);actors.clear();zone=activeZone;}
  const off=zoneInfo[activeZone].offset,player=getPlayer(),near=rows.filter(r=>r.zone===activeZone&&Math.hypot(off+r.x-player.x,r.z-player.z)<45).sort((a,b)=>Math.hypot(off+a.x-player.x,a.z-player.z)-Math.hypot(off+b.x-player.x,b.z-player.z)).slice(0,16),ids=new Set(near.map(r=>r.id));
  for(let [id,a] of actors)if(!ids.has(id)){dispose(a);actors.delete(id);}
  for(let r of near){let wx=off+r.x,y=zoneHeight(activeZone,wx,r.z);if(!Number.isFinite(y))continue;let a=actors.get(r.id),signature=JSON.stringify([r.name,r.appearance]);if(a&&a.signature!==signature){dispose(a);actors.delete(r.id);a=null;}if(!a){try{a=make(r,wx,y);actors.set(r.id,a);}catch(e){console.warn('Remote avatar',e);continue;}}a.r=r;let pos=a.root.position,dx=wx-pos.x,dz=r.z-pos.z,d=Math.hypot(dx,dz),alpha=1-Math.exp(-dt*5.5);if(d>14)pos.set(wx,y,r.z);else{pos.x+=dx*alpha;pos.z+=dz*alpha;pos.y=zoneHeight(activeZone,pos.x,pos.z);}a.root.rotation.y+=Math.atan2(Math.sin(r.yaw-a.root.rotation.y),Math.cos(r.yaw-a.root.rotation.y))*alpha;
  a.gait+=(Math.max(d>.13?1:0,r.moving?.45:0)-a.gait)*(1-Math.exp(-dt*10));let swing=Math.sin(now*.010)*.45*a.gait;for(let i=0;i<2;i++){let k=i?1:-1;a.rig.legs[i].rotation.x=swing*k;a.rig.arms[i].rotation.x=-swing*k;}if(a.rig.tail)a.rig.tail.rotation.y=Math.sin(now*.003)*.2;a.l.visible=Math.hypot(pos.x-player.x,pos.z-player.z)<24;}
 }
 function pick(ray){let player=getPlayer(),candidates=[...actors.values()].filter(a=>a.root.position.distanceTo(player)<22),hits=ray.intersectObjects(candidates.map(a=>a.model),true);if(!hits.length)return null;let obj=hits[0].object;while(obj&&!candidates.some(a=>a.model===obj))obj=obj.parent;let a=candidates.find(a=>a.model===obj);return a?{id:a.r.id,name:a.r.name}:null;}
 return {receive,update,clear,pick};
}
