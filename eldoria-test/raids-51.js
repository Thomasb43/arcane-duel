// Alpha 5.1: four additional level-60 raids.
export const newRaids=[
 {
  "key": "dragonthrone",
  "zone": "dragon",
  "name": "Thron des Drachenkönigs",
  "theme": "Himmel",
  "base": 5722742,
  "glow": 12299263,
  "bossNames": [
   "Klippenwächter Arvok",
   "Himmelspriesterin Lyxara",
   "Zwillingswyrm Thalor",
   "Drachenmarschall Veyron",
   "Drachenkönig Vaelthar"
  ],
  "models": [
   "wolf",
   "bandit",
   "wolf",
   "guardian",
   "wolf"
  ],
  "spells": [
   "Windstoß",
   "Sternensturm",
   "Drachenatem",
   "Himmelsbruch",
   "Zorn der Drachenkrone"
  ],
  "mount": "skyLion",
  "mountName": "Himmelslöwe",
  "mountType": "lion",
  "color": 7567016,
  "mane": 14804991,
  "metal": 11450855,
  "offset": 6200,
  "raid": true,
  "level": 60,
  "bonus": 2200,
  "rank": 0
 },
 {
  "key": "eternalnight",
  "zone": "shadow",
  "name": "Festung der ewigen Finsternis",
  "theme": "Schatten",
  "base": 3746897,
  "glow": 11700980,
  "bossNames": [
   "Schattenbestie Kryss",
   "Nachtweberin Malira",
   "Seelenwächter Drazak",
   "Leerenfürst Vorthis",
   "König der Nacht Umbraxis"
  ],
  "models": [
   "wolf",
   "bandit",
   "guardian",
   "guardian",
   "guardian"
  ],
  "spells": [
   "Schattenflut",
   "Leerenriss",
   "Seelenbrand",
   "Nachtkreis",
   "Ewige Finsternis"
  ],
  "mount": "nightWolf",
  "mountName": "Schattenwolf",
  "mountType": "wolf",
  "color": 3748680,
  "mane": 2433073,
  "metal": 10783447,
  "offset": 6400,
  "raid": true,
  "level": 60,
  "bonus": 2500,
  "rank": 1
 },
 {
  "key": "frostpalace",
  "zone": "north",
  "name": "Palast des Frostkaisers",
  "theme": "Frost",
  "base": 5401993,
  "glow": 11004415,
  "bossNames": [
   "Frostfang Skorr",
   "Eiswächter Hrold",
   "Schneekönigin Elvyr",
   "Gletscherkoloss Jotnar",
   "Frostkaiser Borealis"
  ],
  "models": [
   "wolf",
   "guardian",
   "bandit",
   "guardian",
   "guardian"
  ],
  "spells": [
   "Eissplitter",
   "Frostnova",
   "Schneesturm",
   "Gletscherbruch",
   "Ewiger Winter"
  ],
  "mount": "frostRam",
  "mountName": "Gletscherwidder",
  "mountType": "ram",
  "color": 12179429,
  "mane": 9350085,
  "metal": 12774655,
  "offset": 6600,
  "raid": true,
  "level": 60,
  "bonus": 2800,
  "rank": 2
 },
 {
  "key": "titanabyss",
  "zone": "fire",
  "name": "Abgrund der Titanen",
  "theme": "Feuer",
  "base": 6570038,
  "glow": 16751196,
  "bossNames": [
   "Glutbestie Korr",
   "Runenschmied Magran",
   "Titanenwächter Orvax",
   "Erdvernichter Gromath",
   "Urtitan Atherion"
  ],
  "models": [
   "boar",
   "bandit",
   "guardian",
   "guardian",
   "guardian"
  ],
  "spells": [
   "Magmabruch",
   "Runenfeuer",
   "Erdstoß",
   "Titanenzorn",
   "Weltenbrand"
  ],
  "mount": "emberSteed",
  "mountName": "Glutross",
  "mountType": "horse",
  "color": 7291451,
  "mane": 16097368,
  "metal": 15180373,
  "offset": 6800,
  "raid": true,
  "level": 60,
  "bonus": 3100,
  "rank": 3
 }
];
export function raidEnemy(d,i){let trash=i<0;return {name:trash?d.theme+'-Elitewächter':d.bossNames[i],level:60,hp:trash?1400+200*d.rank:Math.round((5000+i*1050+d.rank*650)*(i===4?1.12:1)),damage:trash?90:145+i*16+d.rank*10,speed:trash?1.85:1.55+i*.08,range:trash?2:2.6+i*.35,aggro:trash?5.5:10,gold:trash?100:500+i*160+d.rank*60,xp:0,interval:trash?2450:3000,windup:trash?850:1200,height:trash?1.9:2.8+i*.55,modelType:trash?'bandit':d.models[i]};}
export function raidSpecial(d,i,p){return {name:d.spells[(i+p-1)%5]+' · Phase '+p,radius:3.1+i*.30+p*.40,windup:2250-p*180,damage:120+i*19+p*26+d.rank*15,interval:7600-p*700,aimed:(i+p)%3!==0,color:d.glow,patch:(d.theme==='Feuer'||d.theme==='Schatten')&&p>=2||d.theme==='Frost'&&p===3,knockback:d.theme==='Himmel'&&p>=2,slow:d.theme==='Frost'&&p>=2};}
export function raidGear(d,mode,i){let r=['normal','heroic','mythic'].indexOf(mode);return {name:d.name+' – '+['Krone','Brustpanzer','Schulterplatten','Handschuhe','Beinschutz'][i]+' ('+['Normal','Heroisch','Mythisch'][r]+')',slot:['head','chest','shoulder','hands','legs'][i],rarity:r===2?5:4,level:60,atk:45+d.rank*3+r*9,def:34+d.rank*2+r*7,hp:120+d.rank*12+r*30,price:2600+r*550,icon:['◈','♜','◆','✦','▥'][i],dungeonSet:'raid:'+d.key+':'+mode};}
export function raidWeapon(d,type){let forms={blade:['Klinge','⚔'],axes:['Zwillingsäxte','⚒'],daggers:['Dolche','†'],bow:['Bogen','➶'],staff:['Stab','✧']},v=forms[type];return {name:d.bossNames[4]+' – '+v[0],slot:'weapon',...(type==='blade'?{}:{[type]:true}),rarity:5,level:60,atk:300+d.rank*12,hp:220+d.rank*18,price:4500+d.rank*300,icon:v[1]};}
export function raidMount(d){return {name:d.mountName,race:'raid',region:d.name,symbol:'♞',color:d.color,mane:d.mane,cloth:d.base,metal:d.metal,seat:{lion:1.38,wolf:1.26,ram:1.22,horse:1.55}[d.mountType],speed:1.6,description:'Exklusive Belohnung für den vollständigen Raidabschluss.',raid:true,modelType:d.mountType};}
