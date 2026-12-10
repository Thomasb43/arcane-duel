// Independent articulated, stylized 3D race models. No external asset downloads.
export function buildEldoriaRace(T,p,parent,rd,eyeColors){
 const dwarf=p.race==='dwarf',orc=p.race==='orc',lion=p.race==='leonari',female=p.gender==='Female';
 const root=new T.Group();parent.add(root);
 const skinTone=rd.skins[p.skinTone]??rd.skins[0],hairTone=rd.hair[p.hairTone]??rd.hair[0];
 const material=(color,roughness=.8,metalness=0)=>new T.MeshStandardMaterial({color,roughness,metalness});
 const skin=material(skinTone,.79),hair=material(hairTone,.91),armorMat=material(rd.metal,.37,.62),cloth=material(rd.cloth,.87),leather=material(0x392c28,.91),gold=material(lion?0xe4b958:dwarf?0xc99c62:0xa8a99a,.39,.68),dark=material(0x252a29,.82),ivory=material(0xece0c7,.61),eye=material(eyeColors[p.eyeTone]??0x83aee4,.32),fur=material(new T.Color(skinTone).multiplyScalar(.82),.92),highlight=material(new T.Color(skinTone).lerp(new T.Color(0xffffff),.15),.79);
 const sphere=new T.SphereGeometry(1,16,12),smallSphere=new T.SphereGeometry(1,10,8);
 function mesh(g,m,a,x,y,z){let v=new T.Mesh(g,m);v.position.set(x,y,z);v.castShadow=true;v.receiveShadow=true;a.add(v);return v;}
 function oval(a,m,x,y,z,sx,sy,sz){let v=mesh(Math.max(sx,sy,sz)>.12?sphere:smallSphere,m,a,x,y,z);v.scale.set(sx,sy,sz);return v;}
 function joint(a,x,y,z){let v=new T.Group();v.position.set(x,y,z);a.add(v);return v;}
 function tapered(a,m,x,y,z,r1,r2,h,n=12){return mesh(new T.CylinderGeometry(r1,r2,h,n),m,a,x,y,z);}
 function plate(a,m,x,y,z,w,h,depth,shape='shield'){let s=new T.Shape();if(shape==='shoulder'){s.moveTo(-w*.5,-h*.35);s.lineTo(-w*.38,h*.35);s.lineTo(0,h*.53);s.lineTo(w*.38,h*.35);s.lineTo(w*.5,-h*.35);s.lineTo(0,-h*.55);}else{s.moveTo(-w*.5,h*.35);s.lineTo(0,h*.5);s.lineTo(w*.5,h*.35);s.lineTo(w*.39,-h*.30);s.lineTo(0,-h*.5);s.lineTo(-w*.39,-h*.30);}s.closePath();let g=new T.ExtrudeGeometry(s,{depth,bevelEnabled:true,bevelSegments:1,bevelSize:.014,bevelThickness:.014,steps:1});g.translate(0,0,-depth*.5);return mesh(g,m,a,x,y,z);}
 function strand(a,m,pts,r1,r2){let curve=new T.CatmullRomCurve3(pts.map(v=>new T.Vector3(...v)));let path=curve.getPoints(8);for(let i=0;i<path.length-1;i++){let b=path[i],c=path[i+1],dir=c.clone().sub(b),mid=b.clone().add(c).multiplyScalar(.5),t=i/(path.length-1),r=r1+(r2-r1)*t,v=tapered(a,m,mid.x,mid.y,mid.z,r,r+(r1-r2)/path.length,dir.length()+.018,7);v.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),dir.normalize());}}
 const wide=dwarf?1.18:orc?1.24:1.04,ys=dwarf?.79:orc?1.15:1.12;root.scale.set(wide*(female?.91:1),ys,wide);
 // Sculpted torso, neck, layered chestplate and leather skirt.
 oval(root,cloth,0,1.14,0,.33,.41,.235);oval(root,skin,0,1.51,0,.13,.18,.13);
 oval(root,armorMat,0,1.27,.105,.32,.28,.16);plate(root,gold,0,1.27,.245,.35,.47,.045);plate(root,armorMat,0,1.27,.284,.29,.39,.04);
 let crest=mesh(new T.OctahedronGeometry(.075),gold,root,0,1.32,.32);crest.scale.set(.9,1.35,.35);
 for(let k of [-1,1]){let shoulder=oval(root,armorMat,k*.32,1.43,0,.20,.16,.22);shoulder.rotation.z=k*.18;let rib=plate(root,gold,k*.22,1.07,.20,.15,.25,.035);rib.rotation.z=k*.20;plate(root,leather,k*.18,.80,.13,.24,.31,.05);}
 tapered(root,leather,0,.83,0,.255,.27,.11);plate(root,gold,0,.83,.26,.16,.14,.035);
 let arms=[],legs=[];for(let k of [-1,1]){
  let a=joint(root,k*.39,1.40,0);arms.push(a);oval(a,skin,0,-.17,0,.125,.23,.13);oval(a,armorMat,0,-.015,0,.23,.17,.24);let ap=plate(a,gold,k*.025,.005,.208,.31,.27,.065,'shoulder');ap.rotation.z=-k*.20;plate(a,armorMat,k*.025,.005,.255,.25,.21,.03,'shoulder');
  oval(a,skin,0,-.36,0,.115,.16,.12);tapered(a,leather,0,-.43,0,.119,.10,.20);plate(a,armorMat,0,-.43,.105,.19,.20,.04);oval(a,skin,0,-.60,.025,.11,.105,.09);for(let j=0;j<3;j++)oval(a,skin,(j-1)*.055,-.635,.06,.035,.057,.032);oval(a,skin,-k*.078,-.57,.065,.05,.07,.045);
  let l=joint(root,k*.165,.79,0);legs.push(l);oval(l,cloth,0,-.20,0,.14,.28,.145);oval(l,armorMat,0,-.40,.035,.134,.15,.145);plate(l,gold,0,-.40,.16,.17,.17,.032);tapered(l,leather,0,-.55,0,.106,.12,.27);plate(l,armorMat,0,-.57,.10,.18,.23,.04);if(lion){oval(l,fur,0,-.68,.09,.16,.11,.22);for(let j=-1;j<=1;j++){oval(l,skin,j*.085,-.68,.22,.053,.064,.07);oval(l,ivory,j*.085,-.71,.283,.023,.023,.04);}}else{oval(l,leather,0,-.68,.095,.15,.11,.23);plate(l,armorMat,0,-.66,.25,.22,.13,.035);}
 }
 let head=joint(root,0,1.75,0),tail=null;
 if(lion){
  oval(head,fur,0,.02,-.025,.245,.29,.235);oval(head,skin,0,.045,.08,.23,.25,.19);oval(head,highlight,0,-.082,.238,.18,.13,.16);
  for(let k of [-1,1]){oval(head,skin,k*.19,.22,-.015,.092,.114,.072);oval(head,hair,k*.19,.22,.039,.049,.063,.022);oval(head,highlight,k*.087,-.09,.328,.105,.08,.075);oval(head,fur,k*.124,.085,.196,.087,.052,.065);oval(head,eye,k*.111,.050,.253,.045,.032,.026);oval(head,dark,k*.111,.05,.274,.012,.023,.009);for(let j=0;j<3;j++)oval(head,dark,k*(.058+j*.035),-.075-j*.009,.386-j*.012,.008,.008,.006);}
  oval(head,dark,0,-.043,.386,.073,.043,.045);oval(head,dark,0,-.16,.33,.080,.012,.023);
  let n=female?13:18;for(let i=0;i<n;i++){let ang=i/n*Math.PI*2;let x=Math.sin(ang)*.235,y=Math.cos(ang)*.24;let tuft=oval(head,hair,x,y-.02,-.145,female?.103:.155,female?.18:.24,.145);tuft.rotation.z=-ang;let tip=oval(head,hair,x*1.35,y*1.32-.09,-.18,.075,.15,.095);tip.rotation.z=-ang;}
  for(let k of [-1,1])for(let i=0;i<2+(p.hairStyle||0);i++){let tuft=oval(head,hair,k*(.16-i*.018),-.22-i*.043,-.055,.10,.17,.12);tuft.rotation.z=k*.16;}
  tail=joint(root,0,.82,-.22);strand(tail,skin,[[0,0,0],[0,-.18,-.22],[.06,-.31,-.48],[.10,-.27,-.63]],.064,.04);oval(tail,hair,.10,-.27,-.65,.085,.09,.15);
  for(let k of [-1,1]){let spike=tapered(arms[k===1?1:0],gold,k*.16,.18,-.01,0,.086,.20,6);spike.rotation.z=-k*.45;}
 }else{
  oval(head,skin,0,.015,-.025,orc?.245:.207,.257,.215);oval(head,skin,0,-.09,.055,orc?.221:.171,.143,.172);oval(head,highlight,0,-.028,.208,.055,.074,.054);
  for(let k of [-1,1]){let cheek=oval(head,highlight,k*.12,-.055,.13,.092,.085,.082);cheek.rotation.z=k*.24;let ear=oval(head,skin,k*(orc?.235:.20),.005,-.014,orc?.091:.056,.097,.054);ear.rotation.z=-k*.36;oval(head,fur,k*(orc?.25:.22),.008,.026,.037,.060,.018);oval(head,ivory,k*.086,.038,.193,.054,.032,.024);oval(head,eye,k*.086,.038,.217,.025,.026,.010);oval(head,dark,k*.086,.038,.225,.011,.016,.006);let brow=oval(head,hair,k*.085,.091,.202,.064,.018,.024);brow.rotation.z=k*(orc?.28:.12);}
  oval(head,dark,0,-.133,.203,.082,.014,.017);
  if(orc){for(let k of [-1,1])strand(head,ivory,[[k*.126,-.13,.205],[k*.14,-.07,.245],[k*.13,.015,.25]],.045,.009);if(p.hairStyle!==3){for(let i=0;i<6;i++)oval(head,hair,0,.22+i%2*.035,-.15+i*.045,.10,.10,.062);}if(p.hairStyle===2)strand(head,hair,[[0,.20,-.16],[0,.05,-.28],[0,-.19,-.25],[0,-.35,-.18]],.08,.04);for(let k of [-1,1]){let sp=tapered(arms[k===1?1:0],gold,k*.12,.17,0,0,.085,.28,6);sp.rotation.z=-k*.55;}}
  else {if(p.hairStyle!==3){oval(head,hair,0,.175,-.06,.22,.14,.21);for(let i=0;i<7;i++){let v=oval(head,hair,(i-3)*.056,.18,.11,.06,.095,.09);v.rotation.z=(i-3)*.12;}if(p.hairStyle>=1)for(let k of [-1,1])oval(head,hair,k*.17,-.05,-.07,.085,.19,.16);}if(!female){oval(head,hair,0,-.19,.13,.19,.15,.13);for(let k of [-1,1]){let braid=joint(head,k*.075,-.22,.16);for(let i=0;i<4;i++){let v=oval(braid,hair,(i%2-.5)*.045,-i*.071,.015,.059,.067,.062);v.rotation.z=(i%2-.5)*.55;}tapered(braid,gold,0,-.255,.02,.062,.054,.05,8);oval(braid,hair,0,-.32,.015,.05,.07,.05);}}else if(p.hairStyle>=1){for(let k of [-1,1])strand(head,hair,[[k*.17,.08,-.06],[k*.21,-.13,.01],[k*.19,-.30,.07]],.072,.035);}for(let k of [-1,1])plate(arms[k===1?1:0],gold,k*.08,.14,.08,.20,.18,.05,'shoulder');}
 }
 root.userData.rig={arms,legs,head,tail,armorMat,cloth,skin,hair};return root;
}
