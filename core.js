const dictionary={"Conheça o mapa. Domine sua localização.": "Know the map. Master your location.", "Biblioteca de mapas": "Map library", "Pesquise ou selecione um mapa para estudar.": "Search or select a map to study.", "Pesquisar mapa ou reino": "Search maps or realms", "Ex.: Coal Tower, MacMillan": "E.g. Coal Tower, MacMillan", "Reino": "Realm", "Todos os reinos": "All realms", "Estudo": "Study", "Treinamento": "Training", "Desafio": "Challenge", "Ocultar números": "Hide numbers", "Mostrar números": "Show numbers", "Visão superior": "Top view", "Visão isométrica": "Isometric view", "Restaurar": "Reset", "Mapa esquemático interativo": "Interactive schematic map", "Como funciona o NUMPAD?": "How does NUMPAD work?", "Imagine o teclado numérico: 7, 8 e 9 no topo; 4, 5 e 6 no meio; 1, 2 e 3 embaixo. A Shack geralmente fica nas regiões superiores (7, 8 ou 9), mas há exceções: Pouso do Lago Toba (6), Wrecker’s Yard (5) e Nostromo, que não possui Shack convencional: a Navezinha no 7 serve como referência. A Main é a estrutura principal, quando existe. Em mapas sem Main ou Shack, use outras construções e elementos do terreno como referências. O NUMPAD segue a orientação de referência de cada mapa.": "Imagine a numeric keypad: 7, 8 and 9 at the top; 4, 5 and 6 in the middle; 1, 2 and 3 at the bottom. Shack is usually in the upper regions (7, 8 or 9), but there are exceptions: Toba Landing (6), Wrecker’s Yard (5), and Nostromo, which has no conventional Shack: the Small Ship in 7 serves as a landmark. Main is the principal structure, when present. On maps without Main or Shack, use other buildings and terrain features as landmarks. NUMPAD follows each map’s reference orientation.", "Aprovado": "Approved", "Em desenvolvimento": "In development", "Validado em jogo": "Validated in game", "Nenhum mapa encontrado.": "No maps found.", "Toque em uma região para identificá-la.": "Select a region to identify it.", "Correto!": "Correct!", "Setor do mapa": "Map sector", "TORRE / TORAS": "TOWER / LOGS", "TORRE": "TOWER", "ÁRVORE": "TREE", "MAIN / MINA": "MAIN / MINE", "inferior esquerda": "bottom left", "inferior central": "bottom center", "inferior direita": "bottom right", "central esquerda": "middle left", "centro": "center", "central direita": "middle right", "superior esquerda": "top left", "superior central": "top center", "superior direita": "top right"};let lang='pt';try{lang=localStorage.getItem('dbd-atlas-beta-lang')==='en'?'en':'pt'}catch{};const tr=s=>lang==='en'?(dictionary[s]||s):s;let gameFloor="upper";let midwichFloor=1;const ptNames={dawg:"Saloon Dead Dawg",hawkins:"O Complexo Subterrâneo",lakemine:"Mina do Lago Ormond",ormond:"Resort do Monte Ormond",family:"Residência da Família",sanctum:"Santuário da Ira",game:"O Jogo",badham:"Pré-escola Badham I",temple:"Templo da Purgação",mother:"Moradia da Mãe",lery:"Teatro de Tratamento",grim:"Despensa Sinistra",pale:"A Rosa Pálida",chapel:"Capela do Padre Campbell",disturbed:"Enfermaria Perturbada",torment:"Riacho do Tormento",thompson:"Casa Thompson",rotten:"Campos Podres",abattoir:"Matadouro Pútrido",cowshed:"Estábulo Fraturado",wretched:"Oficina Miserável",yard:"Pátio de Sucata",gas:"Gas Heaven",blood:'Chalé de Sangue',azarov:'Local de Descanso de Azarov',coal:'Torre de Carvão',iron:'Siderúrgica da Miséria',shelter:'Bosque do Abrigo',pit:'Poço da Sufocação',store:'Armazém dos Gemidos',midwich:'Escola Elementar Midwich'};
const realmLabels={
 'The MacMillan Estate':'Propriedade MacMillan',
 'Autohaven Wreckers':'Ferro-velho Autohaven',
 'Coldwind Farm':'Fazenda Coldwind',
 'Crotus Prenn Asylum':'Hospício de Crotus Prenn',
 'Backwater Swamp':'Pântano do Remanso',
 "Léry's Memorial Institute":'Instituto Memorial do Léry',
 'Red Forest':'Floresta Vermelha','Springwood':'Springwood',
 'Gideon Meat Plant':'Frigorífico Gideon','Yamaoka Estate':'Propriedade Yamaoka',
 'Ormond':'Ormond','Hawkins National Laboratory':'Laboratório Nacional de Hawkins',
 'Grave of Glenvale':'Túmulo de Glenvale','Silent Hill':'Silent Hill',
 'Raccoon City':'Raccoon City','Forsaken Boneyard':'Ossuário Abandonado',
 'Withered Isle':'Ilha Definhada','Dvarka Deepwood':'Floresta Profunda de Dvarka',
 'The Decimated Borgo':'Borgo Devastado','Sleepless District':'Distrito Insone'
};
const mapName=m=>m?(lang==='en'?m.name:(ptNames[m.id]||m.name)):'—';
const realmName=(r=current.realm)=>lang==='en'?r:(realmLabels[r]||r);
Object.assign(dictionary,{'Andar':'Floor','Andar superior':'Upper floor','Andar inferior':'Lower floor','Aprovado provisoriamente':'Provisionally approved'});
const norm=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/['’‘]/g,'').replace(/[–—]/g,'-').toLowerCase();

const svg=document.querySelector('#map'), $=id=>document.getElementById(id);let angle=0;let iso=true,nums=true,zoom=1,mode='study',target=0,total=0,score=0,start=0,elapsed=0;const ns='http://www.w3.org/2000/svg';const maps=[{id:'coal',name:'Coal Tower',ready:true},{id:'iron',name:'Ironworks of Misery',ready:true},{id:'shelter',name:'Shelter Woods',ready:true},{id:'pit',name:'Suffocation Pit',ready:true},{id:'store',name:'Groaning Storehouse',ready:true}].map(m=>({...m,realm:'The MacMillan Estate'})).concat([{id:'azarov',name:"Azarov's Resting Place",realm:'Autohaven Wreckers',ready:true},{id:'blood',name:'Blood Lodge',realm:'Autohaven Wreckers',ready:true},{id:'gas',name:'Gas Heaven',realm:'Autohaven Wreckers',ready:true},{id:'yard',name:"Wreckers' Yard",realm:'Autohaven Wreckers',ready:true},{id:'wretched',name:'Wretched Shop',realm:'Autohaven Wreckers',ready:true},{id:'cowshed',name:'Fractured Cowshed',realm:'Coldwind Farm',ready:true},{id:'abattoir',name:'Rancid Abattoir',realm:'Coldwind Farm',ready:true},{id:'rotten',name:'Rotten Fields',realm:'Coldwind Farm',ready:true},{id:'thompson',name:'The Thompson House',realm:'Coldwind Farm',ready:true},{id:'torment',name:'Torment Creek',realm:'Coldwind Farm',ready:true},{id:'disturbed',name:'Disturbed Ward',realm:'Crotus Prenn Asylum',ready:true},{id:'chapel',name:"Father Campbell's Chapel",realm:'Crotus Prenn Asylum',ready:true},{id:'pale',name:'The Pale Rose',realm:'Backwater Swamp',ready:true},{id:'grim',name:'Grim Pantry',realm:'Backwater Swamp',ready:true},{id:'lery',name:'Treatment Theatre',realm:"Léry's Memorial Institute",ready:true},{id:"mother",name:"Mother's Dwelling",realm:"Red Forest",ready:true},{id:"temple",name:"The Temple of Purgation",realm:"Red Forest",ready:true},{id:"badham",name:"Badham Preschool I",realm:"Springwood",ready:true},{id:"game",name:"The Game",realm:"Gideon Meat Plant",ready:true},{id:"sanctum",name:"Sanctum of Wrath",realm:"Yamaoka Estate",ready:true},{id:"family",name:"Family Residence",realm:"Yamaoka Estate",ready:true} ,{id:"ormond",name:"Mount Ormond Resort",realm:"Ormond",ready:true},{id:"lakemine",name:"Ormond Lake Mine",realm:"Ormond",ready:true},{id:"hawkins",name:"The Underground Complex",realm:"Hawkins National Laboratory",ready:true},{id:"dawg",name:"Dead Dawg Saloon",realm:"Grave of Glenvale",ready:true},{id:"midwich",name:"Midwich Elementary School",realm:"Silent Hill",ready:true}]);maps.push({id:"rpdEast",name:"Raccoon City Police Station East Wing",realm:"Raccoon City",ready:true},{id:"rpdWest",name:"Raccoon City Police Station West Wing",realm:"Raccoon City",ready:true});Object.assign(ptNames,{rpdEast:"Delegacia de Raccoon City — Ala Leste",rpdWest:"Delegacia de Raccoon City — Ala Oeste"});let rpdFloor=1;const isRpd=id=>id==="rpdEast"||id==="rpdWest";const rpdRegions=f=>f===2?[1,2,3,6,7,8,9]:[1,2,3,4,5,6,7,8,9];maps.push({id:"eyrie",name:"Eyrie of Crows",realm:"Forsaken Boneyard",ready:true,draft:true});ptNames.eyrie="Ninho dos Corvos";maps.find(m=>m.id==="eyrie").draft=false;maps.push({id:"deadSands",name:"Dead Sands",realm:"Forsaken Boneyard",ready:true,draft:true});ptNames.deadSands="Dead Sands";maps.find(m=>m.id==="deadSands").draft=false;maps.push({id:"garden",name:"Garden of Joy",realm:"Withered Isle",ready:true,draft:true});ptNames.garden="Jardim da Alegria";maps.find(m=>m.id==="garden").draft=false;maps.push({id:"greenville",name:"Greenville Square",realm:"Withered Isle",ready:true,draft:true});ptNames.greenville="Praça de Greenville";maps.find(m=>m.id==="greenville").draft=false;maps.push({id:"freddy",name:"Freddy Fazbear’s Pizza",realm:"Withered Isle",ready:true,draft:true});ptNames.freddy="Pizzaria Freddy Fazbear";maps.find(m=>m.id==="freddy").draft=false;maps.push({id:"fallen",name:"Fallen Refuge",realm:"Withered Isle",ready:true,draft:true});ptNames.fallen="Refúgio Caído";maps.find(m=>m.id==="fallen").draft=false;maps.push({id:"toba",name:"Toba Landing",realm:"Dvarka Deepwood",ready:true,draft:true});ptNames.toba="Pouso do Lago Toba";maps.find(m=>m.id==="toba").draft=false;maps.push({id:"nostromo",name:"Nostromo Wreckage",realm:"Dvarka Deepwood",ready:true,draft:true});ptNames.nostromo="Destroços da Nostromo";maps.find(m=>m.id==="nostromo").draft=false;maps.push({id:"shattered",name:"The Shattered Square",realm:"The Decimated Borgo",ready:true,draft:true});ptNames.shattered="Praça Devastada";maps.find(m=>m.id==="shattered").draft=false;maps.push({id:"trickster",name:"Trickster’s Delusion",realm:"Sleepless District",ready:true,draft:false});ptNames.trickster="Delírio do Trickster";maps.push({id:"mall",name:"Hartshorne Mall",realm:"Sleepless District",ready:true,draft:false,provisional:true});ptNames.mall="Hartshorne Mall";let mallFloor="upper";const mallRegions=f=>f==="lower"?[2,5]:[1,2,3,4,5,6,7,8,9];const mallRegionLabel=(n,f=mallFloor)=>String(n)+(f==="lower"?(lang==="en"?" Lower":" Baixo"):"");const mallFloorLabel=(f=mallFloor)=>f==="lower"?(lang==="en"?"Lower floor":"Andar inferior"):(lang==="en"?"Upper floor":"Andar superior");maps.push({id:"forgotten",name:"Forgotten Ruins",realm:"The Decimated Borgo",ready:true,draft:false});ptNames.forgotten="Ruínas Esquecidas";
let forgottenFloor="upper";
const forgottenPortals=[
 {id:"A",color:"#38BDF8",upper:5,lower:5,pt:"Mid",en:"Mid"},
 {id:"B",color:"#FBBF24",upper:1,lower:2,pt:"Biblioteca",en:"Library"},
 {id:"C",color:"#C084FC",upper:6,lower:9,pt:"Saída do Beholder",en:"Beholder exit"}
];
const forgottenFloorLabel=f=>f==="lower"?(lang==="en"?"Dungeon":"Subterrâneo"):(lang==="en"?"Surface":"Superfície");
let current=maps[0];
// Registry-driven metadata and floor policy: map-specific artwork is unchanged.
const allRegions=()=>[1,2,3,4,5,6,7,8,9];
function mapFloors(id){return id==='forgotten'||id==='mall'||id==='game'?['upper','lower']:id==='midwich'||isRpd(id)?[1,2]:[];}
function normalizeFloor(id,f){
 const floors=mapFloors(id);
 // Backup JSON can contain arbitrary objects; only primitive floor values
 // are meaningful. Do not coerce untrusted objects via String().
 return ((typeof f==='string'||typeof f==='number')?floors.find(v=>String(v)===String(f)):undefined)??floors[0]??null;
}
function mapFloorRegions(id,f){
 f=normalizeFloor(id,f);
 return id==='mall'?mallRegions(f):isRpd(id)?rpdRegions(f):id==='midwich'&&f===2?[1,2,3,4,6,7,8,9]:allRegions();
}
function questionPairs(id){const floors=mapFloors(id);return (floors.length?floors:[null]).flatMap(floor=>mapFloorRegions(id,floor).map(region=>({region,floor})));}
function activeQuestionFloor(id=current.id){return id==='forgotten'?forgottenFloor:id==='mall'?mallFloor:id==='game'?gameFloor:id==='midwich'?midwichFloor:isRpd(id)?rpdFloor:null;}
function setQuestionFloor(id,f){f=normalizeFloor(id,f);if(id==='forgotten')forgottenFloor=f;else if(id==='mall')mallFloor=f;else if(id==='game')gameFloor=f;else if(id==='midwich')midwichFloor=f;else if(isRpd(id))rpdFloor=f;}
function questionFloorLabel(id,f=activeQuestionFloor(id)){
 f=normalizeFloor(id,f);if(f===null)return '';
 if(id==='forgotten')return forgottenFloorLabel(f);
 return tr(f==='lower'||f===1?'Andar inferior':'Andar superior');
}
function questionRegionLabel(id,n,f=activeQuestionFloor(id)){return id==='mall'?mallRegionLabel(n,normalizeFloor(id,f)):id==='forgotten'&&normalizeFloor(id,f)==='lower'?String(n)+(lang==='en'?' Lower':' Baixo'):String(n);}
function mapStateLabel(m,detail=false){return tr(!m.ready||m.draft?'Em desenvolvimento':m.provisional?'Aprovado provisoriamente':detail?'Validado em jogo':'Aprovado');}
function updateMapHeader(){$('mapTitle').textContent=mapName(current);$('mapSubtitle').textContent=realmName(current.realm)+' · '+mapStateLabel(current,true);}
function syncRealmFilter(){
 const select=$('realm'),selected=select.value;
 const realms=[...new Set(maps.map(m=>m.realm))];
 select.replaceChildren();
 for(const value of ['',...realms]){
  const option=document.createElement('option');
  option.value=value;option.textContent=value?realmName(value):tr('Todos os reinos');
  select.append(option);
 }
 select.value=realms.includes(selected)?selected:'';
}
function syncCatalogSelection(){
 for(const b of $('results').children){
  const active=b.dataset.mapId===current.id;
  b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));
 }
}
function catalog(){
 const q=norm($('search').value.trim()),r=$('realm').value;
 const matches=maps.filter(m=>(!r||m.realm===r)&&norm(`${m.name} ${m.realm} ${ptNames[m.id]||m.name} ${realmLabels[m.realm]||m.realm}`).includes(q));
 $('results').replaceChildren();const banner=document.querySelector('.atlasRealm');banner.hidden=!matches.length;
 const realms=[...new Set(matches.map(m=>m.realm))];
 banner.querySelector('span').textContent=(realms.length===1?realmName(realms[0]):tr('Todos os reinos')).toUpperCase();
 banner.classList.toggle('autohaven',realms.length===1&&realms[0]==='Autohaven Wreckers');
 banner.classList.toggle('crotus',realms.length===1&&realms[0]==='Crotus Prenn Asylum');
 for(const m of matches){
  const b=document.createElement('button');b.textContent=mapName(m);b.dataset.mapId=m.id;
  const sub=document.createElement('small');sub.textContent=mapStateLabel(m);b.append(sub);
  b.disabled=!m.ready;b.classList.toggle('active',m.id===current.id);b.setAttribute('aria-pressed',String(m.id===current.id));
  b.onclick=()=>{current=m;hawkinsFloor='lower';gameFloor='upper';midwichFloor=1;rpdFloor=1;mallFloor='upper';forgottenFloor='upper';updateMapHeader();zoom=1;angle=0;setMode('study');catalog();};
  $('results').append(b);
 }
 $('count').textContent=matches.length?(lang==='en'?`${matches.length} map(s) found`:`${matches.length} mapa(s) encontrado(s)`):tr('Nenhum mapa encontrado.');
}
$('search').oninput=catalog;$('realm').onchange=catalog;

// Version-one storage format retained. Read defensively and keep a recoverable
// original if corrupted entries are found; no progress is migrated on startup.
const challengeKey='dbd-atlas-beta-challenge-v1',historyKey='dbd-atlas-beta-history-v1';
const progressWarnings=new Set();
const isRecord=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const isNonnegative=x=>typeof x==='number'&&Number.isFinite(x)&&x>=0;
const isCount=x=>isNonnegative(x)&&Number.isSafeInteger(x);
const knownMap=id=>maps.some(m=>m.id===id);
const knownLevel=x=>['beginner','intermediate','advanced'].includes(x);
const knownQuestionCount=x=>[10,20,30,50].includes(x);
const knownRegion=x=>Number.isInteger(x)&&x>=1&&x<=9;
function validRecordKey(k){try{const a=JSON.parse(k);return Array.isArray(a)&&a.length===4&&['map','realm','all'].includes(a[0])&&(a[0]==='map'?knownMap(a[1]):a[0]==='all'?a[1]==='all':maps.some(m=>m.realm===a[1]))&&knownLevel(a[2])&&knownQuestionCount(a[3]);}catch{return false;}}
function validTrainingEntry(id,r){return knownMap(id)&&isRecord(r)&&isCount(r.best)&&Array.isArray(r.regions)&&r.regions.length===9&&r.regions.every(a=>isRecord(a)&&isCount(a.attempts)&&isCount(a.correct)&&a.correct<=a.attempts);}
function validChallengeResult(r){return isRecord(r)&&isCount(r.points)&&r.points<=10000&&['S','A','B','C','D','E'].includes(r.rank)&&knownQuestionCount(r.count)&&isCount(r.correct)&&r.correct<=r.count&&isNonnegative(r.time)&&isCount(r.streak)&&r.streak<=r.correct&&(r.previous===null||isNonnegative(r.previous)&&r.previous<=10000);}
function validHistoryEntry(s){
 if(!validChallengeResult(s)||!validRecordKey(s.key)||!knownMap(s.origin)||!knownLevel(s.level)||!['map','realm','all'].includes(s.scope)||typeof s.date!=='string'||!Number.isFinite(Date.parse(s.date))||!Array.isArray(s.answers)||s.answers.length!==s.count)return false;
 const [scope,id,level,count]=JSON.parse(s.key);
 if(s.scope!==scope||s.level!==level||s.count!==count)return false;
 if(scope==='map'&&id!==s.origin)return false;
 if(!s.answers.every(a=>isRecord(a)&&knownMap(a.map)&&knownRegion(a.target)&&knownRegion(a.selected)&&a.correct===(a.target===a.selected)&&isNonnegative(a.seconds)&&[0,90,180,270].includes(a.angle)&&typeof a.iso==='boolean'&&(scope==='map'?a.map===id:scope==='realm'?maps.some(m=>m.id===a.map&&m.realm===id):true)))return false;
 // Older sessions can lack a floor/variant. Keep those records and use
 // the canonical safe diagram in the review; do not drop their progress.
 return s.correct===s.answers.filter(a=>a.correct).length;
}
function loadProgress(key,array,validator){
 const empty=array?[]:{};
 let raw=null;
 function warn(){progressWarnings.add(key);if(raw!==null)try{const recovery=key+'-recovery';if(localStorage.getItem(recovery)===null)localStorage.setItem(recovery,raw);}catch{}}
 try{
  raw=localStorage.getItem(key);if(raw===null)return empty;
  const data=JSON.parse(raw);
  if(array?!Array.isArray(data):!isRecord(data)){warn();return empty;}
  const valid=array?data.filter(validator):Object.fromEntries(Object.entries(data).filter(([k,v])=>validator(k,v)));
  if((array?valid.length:Object.keys(valid).length)!==(array?data.length:Object.keys(data).length))warn();
  return valid;
 }catch{warn();return empty;}
}
