// The fittings are placed in the sculpt's bind coordinates, then attached to its joints.
export function dressLeonari(T, actor, headAsset, profile, palette, eyeColors) {
 const ivory = profile.hairTone ? palette.hair[profile.hairTone] : 0xf3ebdc;
 const tawny = palette.skins[profile.skinTone] || palette.skins[0];
 const metal = (color, shine = 0) => new T.MeshStandardMaterial({color, metalness:shine, roughness:shine ? .37 : .83});
 const gold=metal(0xbd873b,.65), edge=metal(0xf3cd82,.60), enamel=metal(0x07545d,.42);
 const turquoise=metal(0x46c9bd,.30), fur=metal(new T.Color(tawny).multiplyScalar(.69)), mane=metal(ivory), claws=metal(0x53402f);
 const bones=new Map(); actor.traverse(o=>{if(o.isBone)bones.set(o.name,o)});
 function fitting(bone){
  const piece=new T.Group();bones.get(bone).add(piece);
  const pivot=bones.get(bone).getWorldPosition(new T.Vector3());piece.position.copy(pivot).negate();
  return piece;
 }
 function mesh(parent,geo,mat,x=0,y=0,z=0){
  const part=new T.Mesh(geo,mat);part.position.set(x,y,z);parent.add(part);
  part.userData.eldoriaRaceDetail=true;part.castShadow=true;return part;
 }
 function oval(parent,mat,x,y,z,w,h,d){
  const obj=mesh(parent,new T.SphereGeometry(1,16,12),mat,x,y,z);obj.scale.set(w,h,d);return obj;
 }
 function plate(parent,points,mat,x,y,z,depth=.014){
  const shape=new T.Shape(points.map(([a,b])=>new T.Vector2(a,b)));
  const geo=new T.ExtrudeGeometry(shape,{depth,bevelEnabled:true,bevelSegments:3,bevelSize:.009,bevelThickness:.009});
  const pos=geo.attributes.position,colors=[],tone=new T.Color();
  // Subtle variations at the bevel keep enamel, worn rims and recessed faces distinct.
  for(let i=0;i<pos.count;i++){
   const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i);
   const v=.85+.10*Math.sin(x*22+y*16)+.035*Math.sin(x*87-y*51);
   tone.setRGB(v*1.04,v,v*.95).toArray(colors,3*i);
   pos.setZ(i,z-1.6*x*x+.020*y);
  }
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.computeVertexNormals();
  const finish=mat.clone();finish.vertexColors=true;return mesh(parent,geo,finish,x,y,z);
 }
 function sweep(parent,mat,points,r){
  const line=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)));
  return mesh(parent,new T.TubeGeometry(line,16,r,8,false),mat);
 }
 function diamond(parent,mat,x,y,z,w,h){
  const gem=mesh(parent,new T.OctahedronGeometry(1),mat,x,y,z);gem.scale.set(w,h,w*.55);return gem;
 }
 const female=profile.gender==='Female',head=fitting('head'),face=headAsset.scene.clone(true);
 const sculpt=new T.Group();head.add(sculpt);sculpt.add(face);
 const box=new T.Box3().setFromObject(face),center=box.getCenter(new T.Vector3());
 face.position.sub(center);sculpt.position.set(0,.747,.068);sculpt.scale.set(.84,female?.69:.76,.73);
 face.traverse(o=>{if(!o.isMesh)return;o.geometry=o.geometry.clone();o.material=o.material.clone();o.userData.eldoriaRaceDetail=true;
  const pos=o.geometry.attributes.position,colors=new Float32Array(pos.count*3),tone=new T.Color(tawny),white=new T.Color(ivory);
  for(let i=0;i<pos.count;i++){
   const x=Math.abs(pos.getX(i)),y=pos.getY(i),z=pos.getZ(i);
   const hairMix=T.MathUtils.smoothstep(.86-z,.02,.17);
   const c=new T.Color().copy(white).multiplyScalar(profile.hairTone?1.08:1.75);
   const coat=new T.Color().setRGB(.83+.42*tone.r,.80+.35*tone.g,.76+.31*tone.b);
   c.lerp(coat,1-hairMix);
   if(x>.078&&x<.127&&y>.46&&y<.51&&z>.78)c.lerp(new T.Color(eyeColors[profile.eyeTone]),.35);
   c.toArray(colors,3*i);
  }
  o.geometry.setAttribute('color',new T.BufferAttribute(colors,3));o.material.vertexColors=true;
 });
 // Swept, ridged mane locks form overlapping layers down the back and around the jaw.
 function lock(x,y,z,dx,dy,dz,width,length){
  const base=new T.Vector3(x,y,z),axis=new T.Vector3(dx,dy,dz).normalize(),side=new T.Vector3(1,0,0);
  side.addScaledVector(axis,-axis.x).normalize();const outward=new T.Vector3().crossVectors(side,axis).normalize();
  const vertices=[],indices=[],rings=6,segments=8;
  for(let k=0;k<rings;k++){const t=k/(rings-1),r=width*[.42,.88,1,.78,.42,.015][k];
   const p=base.clone().addScaledVector(axis,t*length);p.z-=t*t*.039;
   for(let a=0;a<segments;a++){const rad=2*Math.PI*a/segments;
    const v=p.clone().addScaledVector(side,Math.cos(rad)*r).addScaledVector(outward,Math.sin(rad)*r*.60);
    vertices.push(v.x,v.y,v.z);if(k){const n=k*segments+a,m=k*segments+(a+1)%segments;indices.push(n-segments,n,m,m-segments,n-segments,m);}
   }
  }
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3));geo.setIndex(indices);geo.computeVertexNormals();mane.side=T.DoubleSide;mesh(head,geo,mane);
 }
 const locks=female?13:17;
 for(let i=0;i<locks;i++){
  const a=i/(locks-1)*Math.PI*1.52-Math.PI*.76,s=Math.sin(a),c=Math.cos(a);
  lock(s*.207,.78+c*.145,-.079,s*.92,c*.34-.76,-.28,.070,.18+Math.abs(s)*.047);
 }
 for(const s of [-1,1])for(let i=0;i<3;i++)lock(s*(.19+i*.008),.79-i*.060,.054-i*.004,s*.30,-1,-.12,.047,.165);
 const chest=fitting('chest'),hip=fitting('pelvis');
 const shield=[[-.235,.12],[-.13,.14],[0,.099],[.13,.14],[.235,.12],[.19,-.032],[.095,-.090],[0,-.153],[-.095,-.09],[-.19,-.032]];
 plate(chest,shield,gold,0,.355,.175,.038);
 plate(chest,shield.map(([x,y])=>[x*.87,y*.83]),enamel,0,.355,.219);
 for(const sign of [-1,1]){
  sweep(chest,edge,[[sign*.027,.426,.238],[sign*.105,.452,.220],[sign*.190,.456,.185]],.006);
  sweep(chest,edge,[[sign*.045,.262,.241],[sign*.122,.316,.218],[sign*.157,.356,.203]],.005);
  for(let i=0;i<3;i++)oval(chest,edge,sign*(.092+.042*i),.427+.008*i,.229-.015*i,.009,.009,.007);
 }
 const rays=[];for(let i=0;i<24;i++){let a=Math.PI*i/12,r=i%2?.054:(i%4?.091:.109);rays.push([r*Math.sin(a),r*Math.cos(a)])}
 plate(chest,rays,edge,0,.362,.244,.010);diamond(chest,turquoise,0,.362,.272,.045,.059);
 const sash=[[-.099,.02],[.099,.02],[.085,-.20],[.057,-.267],[0,-.319],[-.066,-.264],[-.090,-.17]];
 plate(hip,sash,gold,0,-.098,.214);plate(hip,sash.map(([x,y])=>[x*.81,y*.90]),enamel,0,-.103,.237);
 diamond(hip,edge,0,-.233,.267,.026,.067);diamond(hip,turquoise,0,-.094,.262,.061,.05);
 for(const sign of [-1,1]){
  const side=sign<0?'r':'l',shoulder=fitting('shoulder'+side);
  for(let i=0;i<3;i++){
   const panel=plate(shoulder,[[-.137,.015],[-.080,.087],[.032,.105],[.146,.035],[.127,-.043],[.055,-.074],[-.100,-.065]],i===1?enamel:gold,sign*(.375+i*.021),.635-i*.055,.090+i*.014,.038);
   panel.rotation.z=-sign*.23;panel.rotation.y=sign*.47;
   for(const k of [-1,1])oval(shoulder,edge,sign*(.375+i*.021)+k*.084,.630-i*.055,.124+i*.014-k*sign*.038,.012,.012,.008);
  }
  diamond(shoulder,turquoise,sign*.402,.64,.159,.039,.049);
  sweep(shoulder,edge,[[sign*.298,.646,.144],[sign*.369,.685,.156],[sign*.431,.655,.131],[sign*.470,.615,.101]],.006);
  const foot=fitting('foot'+side),x=sign*.29;
  oval(foot,fur,x,-.70,-.027,.121,.121,.129);
  oval(foot,fur,x,-.755,.056,.139,.084,.162);
  for(let i=-1;i<=1;i++){const z=.164-.025*Math.abs(i);
   oval(foot,fur,x+i*.074,-.777,z,.055,.055,.075);
   const claw=mesh(foot,new T.ConeGeometry(.016,.052,9),claws,x+i*.074,-.785,z+.066);claw.rotation.x=Math.PI*.58;
  }
  const cuff=mesh(foot,new T.CylinderGeometry(.113,.122,.057,16),gold,x,-.664,-.029);cuff.scale.z=1.07;
 }
 const tail=[[0,-.086,-.19],[.04,-.23,-.33],[.22,-.43,-.45],[.42,-.45,-.47],[.62,-.30,-.46],[.68,-.21,-.415]];
 sweep(hip,fur,tail,.035);const tuft=oval(hip,mane,.684,-.180,-.395,.056,.099,.058);tuft.rotation.x=.43;
 const body=actor.getObjectByProperty('isSkinnedMesh',true);
 if(body&&profile.skinTone){body.material=body.material.clone();body.userData.eldoriaTint=true;body.material.color.set(0xffffff).lerp(new T.Color(tawny),.24);}
 actor.scale.set(female?.91:1,1,female?.94:1);
 actor.updateMatrixWorld(true);
}
