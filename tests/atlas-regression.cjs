const vm=require('vm'),fs=require('fs'),assert=require('assert');
const decode=s=>s.replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&apos;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&#39;/g,"'").replace(/&#(\d+);/g,(_,n)=>String.fromCharCode(+n));
const camel=s=>s.replace(/-([a-z])/g,(_,c)=>c.toUpperCase());
const voids=new Set(['meta','link','img','input','br','hr','area','base','embed','source','wbr','col','param','track']);
function parseInto(root,html){
 const stack=[root];for(const token of html.match(/<!--[\s\S]*?-->|<![^>]*>|<[^>]+>|[^<]+/g)||[]){
  if(token.startsWith('<!'))continue;
  if(token.startsWith('</')){let n=token.match(/^<\/([^\s>]+)/)?.[1]?.toLowerCase();for(let i=stack.length-1;i>0;i--)if(stack[i].tagName.toLowerCase()===n){stack.length=i;break;}continue;}
  if(token[0]==='<'){
   let tag=token.match(/^<([^\s/>]+)/)?.[1];if(!tag)continue;let node=new E(tag);
   for(const a of token.slice(tag.length+1,-1).matchAll(/([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g))node.setAttribute(a[1],decode(a[2]??a[3]??a[4]??''));
   stack.at(-1).append(node);if(!voids.has(tag.toLowerCase())&&!token.endsWith('/>'))stack.push(node);
  }else{if(token.trim()||stack.at(-1).tagName==='#text')stack.at(-1).append(new E('#text',decode(token)));}
 }
}
class E{
 constructor(tag='div',t=''){this.tagName=tag;this.attrs={};this.dataset={};this.childNodes=[];this.style={setProperty(k,v){this[k]=v}};this._text=t;this.hidden=false;this.disabled=false;this.checked=false;this.parentNode=null;this._value=undefined;this.listeners=new Map();this.clientWidth=800;this.clientHeight=570;this.classList={contains:c=>(this.attrs.class||'').split(/\s+/).includes(c),add:(...cs)=>{this.attrs.class=[...new Set([...(this.attrs.class||'').split(/\s+/).filter(Boolean),...cs])].join(' ')},remove:(...cs)=>{this.attrs.class=(this.attrs.class||'').split(/\s+/).filter(c=>!cs.includes(c)).join(' ')},toggle:(c,b)=>{b=b??!this.classList.contains(c);b?this.classList.add(c):this.classList.remove(c)}}}
 get attributes(){return Object.keys(this.attrs).map(name=>({name,get value(){return this.e.attrs[name]},set value(v){this.e.setAttribute(name,v)},e:this}));}
 setAttribute(k,v){this.attrs[k]=String(v);if(k.startsWith('data-'))this.dataset[camel(k.slice(5))]=String(v);else if(k==='hidden')this.hidden=true;else if(k==='disabled')this.disabled=true;else if(k==='checked')this.checked=true;else if(k==='value')this._value=String(v);}
 getAttribute(k){return this.attrs[k]??(k.startsWith('data-')?this.dataset[camel(k.slice(5))]??null:null)}
 removeAttribute(k){delete this.attrs[k]}get id(){return this.attrs.id||''} set id(x){this.setAttribute('id',x)}
 get className(){return this.attrs.class||''}set className(x){this.setAttribute('class',x)}
 get options(){return this.querySelectorAll('option')}
 get value(){if(this.tagName.toLowerCase()==='select'){const opts=this.options;if(this._value!==undefined&&opts.some(o=>o.value===String(this._value)))return String(this._value);return (opts.find(o=>o.getAttribute('selected')!==null)||opts[0])?.value??'';}if(this.tagName==='option')return this._value??this.textContent;return this._value??''}
 set value(v){this._value=v}
 get textContent(){return this._text+this.childNodes.map(e=>e.textContent).join('')}
 set textContent(v){this.replaceChildren();this._text=String(v)}
 set innerHTML(v){this.replaceChildren();this._text='';this._html=String(v);parseInto(this,String(v))}
 get innerHTML(){return this._html||''}
 get children(){return this.childNodes.filter(e=>e.tagName!=='#text')}get firstChild(){return this.childNodes[0]||null}get firstElementChild(){return this.children[0]||null}
 append(...nodes){for(let node of nodes){if(typeof node!=='object')node=new E('#text',String(node));if(node.parentNode)node.remove();node.parentNode=this;this.childNodes.push(node)}}
 replaceChildren(...nodes){for(const e of this.childNodes)e.parentNode=null;this.childNodes=[];this._text='';this.append(...nodes)}
 remove(){if(this.parentNode){const p=this.parentNode;p.childNodes=p.childNodes.filter(e=>e!==this);this.parentNode=null}}
 insertBefore(node,before){if(node.parentNode)node.remove();node.parentNode=this;const i=this.childNodes.indexOf(before);if(i<0)this.childNodes.push(node);else this.childNodes.splice(i,0,node)}
 after(node){if(this.parentNode){const p=this.parentNode,i=p.childNodes.indexOf(this);node.parentNode=p;p.childNodes.splice(i+1,0,node)}}
 matches(sel){
  if(sel==='*')return this.tagName!=='#text';
  const m=sel.match(/^([\w-]+)?(?:#([\w:-]+))?(?:\.([\w-]+))?(?:\[([\w:-]+)(?:=["']?([^"'\]]+)["']?)?\])?$/);
  if(!m)return false;let [,tag,id,cls,a,v]=m;return (!tag||this.tagName.toLowerCase()===tag.toLowerCase())&&(!id||this.id===id)&&(!cls||this.classList.contains(cls))&&(!a||(this.getAttribute(a)!=null&&(v===undefined||this.getAttribute(a)===v)));
 }
 querySelectorAll(sel){
  if(sel.includes('>')){let [a,b]=sel.split('>').map(x=>x.trim());return this.querySelectorAll(a).flatMap(e=>e.children.filter(x=>x.matches(b)));}
  if(sel.includes(' ')&&!sel.includes('["')){const parts=sel.split(/\s+/);if(parts.length===2)return this.querySelectorAll(parts[0]).flatMap(e=>e.querySelectorAll(parts[1]));}
  let r=[];for(const e of this.children){if(e.matches(sel))r.push(e);r.push(...e.querySelectorAll(sel))}return r;
 }
 querySelector(sel){return this.querySelectorAll(sel)[0]||null}closest(sel){for(let e=this;e;e=e.parentNode)if(e.matches(sel))return e;return null;}appendChild(e){this.append(e);return e;}
 cloneNode(deep=false){let e=new E(this.tagName,this._text);e.attrs={...this.attrs};e.dataset={...this.dataset};e.style={...this.style};e._value=this._value;e.hidden=this.hidden;e.disabled=this.disabled;if(deep)e.append(...this.childNodes.map(c=>c.cloneNode(true)));return e}
 getBBox(){if(this.tagName==='text'){const f=+this.attrs['font-size']||12;return{x:(+this.attrs.x||0)-f*this.textContent.length/4,y:(+this.attrs.y||0)-f,width:f*this.textContent.length/2,height:f}}return{x:40,y:40,width:720,height:490}}
 click(){if(this.disabled)return;const ev={target:this,preventDefault(){},stopImmediatePropagation(){}};if(this.onclick)this.onclick(ev);this.emit('click',ev)}
 addEventListener(type,fn){if(!this.listeners.has(type))this.listeners.set(type,[]);this.listeners.get(type).push(fn)}
 emit(type,event={}){for(const fn of this.listeners.get(type)||[])fn(event)}
 scrollIntoView(){}focus(){}
}
function boot(initial={}){
 const root=new E('body');parseInto(root,fs.readFileSync('index.html','utf8'));const docEvents=new Map();const document={body:root,documentElement:new E('html'),querySelector:s=>root.querySelector(s),querySelectorAll:s=>root.querySelectorAll(s),getElementById:id=>root.querySelector('#'+id),createElementNS:(_,t)=>new E(t),createElement:t=>new E(t),createTextNode:t=>new E('#text',t),addEventListener(type,fn){if(!docEvents.has(type))docEvents.set(type,[]);docEvents.get(type).push(fn)},emit(type,event){for(const fn of docEvents.get(type)||[])fn(event)}};
 let store=new Map(Object.entries(initial)),timers=new Map(),frames=new Map(),tick=0,clock=1000;
 const ctx={document,localStorage:{getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,String(v)),removeItem:k=>store.delete(k)},console,assert,performance:{now:()=>clock},setTimeout:(cb)=>{let id=++tick;timers.set(id,cb);return id},clearTimeout:id=>timers.delete(id),requestAnimationFrame:cb=>{const id=++tick;frames.set(id,cb);return id},cancelAnimationFrame:id=>frames.delete(id),runFrame:id=>{const fn=frames.get(id);frames.delete(id);fn?.(clock)},frames,timers,MutationObserver:class{observe(){}},matchMedia:()=>({matches:false}),Date,Math,confirm:()=>true,advanceTime:ms=>clock+=ms,runTimer:id=>{const fn=timers.get(id);timers.delete(id);fn?.()},store};
 vm.createContext(ctx);
 for(const n of ['core.js','maps.js','training.js','challenge.js','results.js','app.js','ux.js'])vm.runInContext(fs.readFileSync(n,'utf8'),ctx,{filename:n});
 return ctx;
}
const ctx=boot();
vm.runInContext(`
assert.equal(maps.length,45);assert.equal(new Set(maps.map(m=>m.realm)).size,20);
assert.equal($('realm').options.length,21);
assert(!mapBy('trickster').draft);assert(mapBy('mall').provisional);assert.equal(realmName('Sleepless District'),'Distrito Insone');
$('realm').value='Sleepless District';catalog();assert.equal($('results').children.length,2);
$('search').value='Hartshorne';catalog();assert.equal($('results').children.length,1);$('results').children[0].click();assert.equal(current.id,'mall');assert($('mapSubtitle').textContent.includes('provisoriamente'));
$('search').value='';$('realm').value='';catalog();assert.equal($('results').children.length,45);
$('realm').value='Sleepless District';lang='en';applyLanguage();assert.equal($('realm').value,'Sleepless District');assert.equal($('realm').options.length,21);assert.equal($('results').children.length,2);
$('realm').value='';lang='pt';applyLanguage();
let renders=0,issues=[],expectedIds=[];
for(const map of maps){
 current=map;mode='study';hawkinsFloor='lower';const floors=mapFloors(map.id);
 for(const f of floors.length?floors:[null]){
  setQuestionFloor(map.id,f);
  for(const v of [false,true])for(const rotation of [0,90,180,270]){
   iso=v;angle=rotation;nums=true;
   try{drawGeometry();const actual=[...new Set(svg.querySelectorAll('.sector').map(e=>+e.dataset.region))].sort((a,b)=>a-b);const expected=mapFloorRegions(map.id,f);
    if(actual.join()!==expected.join())issues.push({map:map.id,f,v,rotation,actual,expected});renders++;
   }catch(e){issues.push({map:map.id,f,v,rotation,error:e.message})}
  }
 }
}
if(issues.length)console.log('render issues',JSON.stringify(issues.slice(0,20)));
assert.equal(issues.length,0);
let questions=0,trainingQuestions=0;
for(const map of maps){
 for(let i=0;i<20;i++){let queue=challengeQueue([map],50),prev=null;
  const pairs=questionPairs(map.id);
  assert.equal(new Set(queue.slice(0,pairs.length).map(q=>String(q.floor)+':'+q.region)).size,pairs.length);
  for(const q of queue){assert(mapFloorRegions(map.id,q.floor).includes(q.region));const key=String(q.floor)+':'+q.region;assert.notEqual(key,prev);prev=key;questions++;}
 }
 current=map;trainingSeen=new Set();target=0;let last=null;let pairs=questionPairs(map.id);let round=new Set();
 for(let i=0;i<100;i++){let n=trainingTarget(target);assert(mapFloorRegions(map.id,activeQuestionFloor()).includes(n));let key=String(activeQuestionFloor())+':'+n;assert.notEqual(key,last);if(i<pairs.length)round.add(key);last=key;target=n;trainingQuestions++;}
 assert.equal(round.size,pairs.length);
}
for(let i=0;i<100;i++)for(const q of challengeQueue(maps,50)){assert(mapFloorRegions(q.map.id,q.floor).includes(q.region));questions++;}
current=mapBy('mall');setMode('study');$('mallFloor').value='lower';$('mallFloor').onchange();assert.equal(mallFloor,'lower');choose(2);assert($('status').textContent.includes('2 Baixo'));
setMode('train',null,true);assert(target);let old=target;advanceTime(1000);choose(target);assert.equal(score,1);assert.equal(total,1);choose(old);assert.equal(total,1);runTimer(feedbackTimer);assert.equal(total,1);assert(target);
setMode('challenge');$('challengeScope').value='map';$('challengeCount').value='20';$('challengeDifficulty').value='advanced';challengeStart();assert.equal(challengeState.phase,'countdown');choose(2);assert.equal(total,0);
clearTimeout(countdownTimer);hideCountdown();challengeState.phase='active';challengeNext();
for(let i=0;i<20;i++){const valid=mapFloorRegions(current.id,activeQuestionFloor());advanceTime(1000+i*5);choose(i===0?valid.find(n=>n!==target):target);choose(target);assert.equal(total,i+1);runTimer(feedbackTimer);}
assert.equal(challengeState.phase,'finished');assert.equal(challengeState.session.count,20);assert.equal(challengeState.session.correct,19);assert.equal(historyData.length,1);assert(validBackup(snapshot()));
const saved=challengeState.session;
resultMap='mall';resultTab='heat';resultFloor='lower';renderResults(saved,true);assert.equal($('heatGraphic').querySelectorAll('.sector').length,2);
resultTab='review';renderResults(saved,true);assert($('reviewGraphic').querySelectorAll('.sector').length>0);
// Prior floor state is restored after reviewing, and all multi-floor maps provide valid sectors.
for(const id of ['mall','game','midwich','rpdEast','rpdWest','forgotten'])for(const f of mapFloors(id)){
 const m=miniMap(id,90,true,{},f);
 assert.deepEqual([...new Set(m.querySelectorAll('.sector').map(e=>+e.dataset.region))].sort((a,b)=>a-b),mapFloorRegions(id,f));
}
current=mapBy('hawkins');hawkinsFloor='overlay';const h=miniMap('hawkins',0,false,{});assert.equal(h.querySelectorAll('.sector').length,9);assert.equal(hawkinsFloor,'overlay');
const m1=miniMap('rpdEast',0,false,{},1),m2=miniMap('rpdEast',0,false,{},1);
const ids1=m1.querySelectorAll('[id]').map(e=>e.id),ids2=m2.querySelectorAll('[id]').map(e=>e.id);assert(ids1.length&&ids1.every(id=>!ids2.includes(id)));
openHistorySession(saved);assert.equal(mode,'study');assert(progressOpen);assert.equal(openedSession,saved);
$('repeatResult').onclick();assert.equal(mode,'challenge');assert.equal(challengeState.origin,'mall');assert.equal($('mapTitle').textContent,'Hartshorne Mall');cancelChallenge();
const backup=JSON.parse(JSON.stringify(snapshot()));assert(validBackup(backup));const altered=JSON.parse(JSON.stringify(backup));altered.training.mall.regions[0].correct=99999;assert(!validBackup(altered));
setMode('study');$('settings').hidden=false;renderSettings();commitProgress(backup);assert.equal(historyData.length,1);assert.equal(store.get(historyKey),JSON.stringify(backup.history));
resetProgress('challenge','coal');assert.equal(historyData.length,1);resetProgress('challenge','mall');assert.equal(historyData.length,0);assert(trainingData.mall);
console.log(JSON.stringify({renders,trainingQuestions,challengeQuestions:questions,realmFilters:20,language:true,study:true,training:true,challenge:true,heatmap:true,review:true,uniqueSVGIds:true,progress:true,backup:true,reset:true}));
`,ctx,{timeout:28000});
const good=JSON.stringify({coal:{best:5,regions:Array.from({length:9},()=>({attempts:2,correct:1}))},iron:{bad:true}});
const corrupt=boot({'dbd-atlas-beta-training-v1':good,'dbd-atlas-beta-history-v1':'[null,{"date":"bad"}]','dbd-atlas-beta-challenge-v1':'"bad"'});
vm.runInContext(`assert(Object.keys(trainingData).includes('coal'));assert(!Object.keys(trainingData).includes('iron'));assert.equal(historyData.length,0);assert.equal(Object.keys(challengeRecords).length,0);assert.equal(store.get(trainingKey),${JSON.stringify(good)});assert.equal(store.get(trainingKey+'-recovery'),${JSON.stringify(good)});assert(progressWarnings.size>=3);console.log('Corrupt storage recovery: passed');`,corrupt);
vm.runInContext(`
 let controlChecks=0,variantChecks=0;
 mode='study';nums=true;
 for(const m of maps){current=m;hawkinsFloor='lower';for(const f of mapFloors(m.id).length?mapFloors(m.id):[null]){setQuestionFloor(m.id,f);for(const l of ['pt','en']){lang=l;iso=false;angle=0;draw();assert.equal([...new Set(svg.querySelectorAll('.sector').map(e=>+e.dataset.region))].sort((a,b)=>a-b).join(),mapFloorRegions(m.id,f).join());controlChecks++;}}}
 const sets=[
  ['azarov',['excavators','buses'],v=>azarovVariant=v],
  ['blood',[5,4,1].flatMap(h=>['excavators','buses'].map(l=>[h,l])),v=>{[bloodHill,bloodLoop]=v}],
  ['gas',[56,3].flatMap(h=>['excavators','buses'].map(l=>[h,l])),v=>{[gasHill,gasLoop]=v}],
  ['yard',[7,8,2].flatMap(h=>['excavators','buses'].flatMap(a=>['excavators','buses'].map(b=>[h,a,b]))),v=>{[yardHill,yardA,yardB]=v}],
  ['wretched',Object.keys(wretchedPatterns),v=>wretchedVariant=v],
  ['cowshed',[0,2,9,36],v=>cowshedHill=v],
  ['abattoir',abattoirVariants,v=>abattoirVariant=v],
  ['rotten',rottenLayouts.map((_,i)=>i),v=>rottenVariant=v],
  ['thompson',thompsonLayouts.map((_,i)=>i),v=>thompsonVariant=v],
  ['torment',tormentLayouts.map((_,i)=>i),v=>tormentVariant=v]
 ];
 for(const [id,values,set] of sets){current=mapBy(id);for(const v of values){set(v);for(const rotation of [0,90,180,270]){angle=rotation;iso=rotation%180===0;draw();assert.equal(new Set(svg.querySelectorAll('.sector').map(e=>+e.dataset.region)).size,9);variantChecks++;}}}
 current=mapBy('midwich');midwichFloor=2;draw();const prev=$('status').textContent;choose(5);assert.equal($('status').textContent,prev);
 const legacy=JSON.parse(JSON.stringify(snapshot()));legacy.format='dbd-atlas-beta-progress';assert(validBackup(legacy));
 console.log(JSON.stringify({bilingualControlConfigurations:controlChecks,variantConfigurations:variantChecks,midwichInvalidSectorIgnored:true,legacyBackup:true}));
`,ctx,{timeout:28000});

// Forgotten Ruins: preserve portal identity and floor across all modes.
vm.runInContext(`
 lang='pt';applyLanguage();
 const fMap=mapBy('forgotten');
 assert(fMap.ready&&!fMap.draft&&!fMap.provisional);assert.equal(maps.filter(m=>m.ready&&!m.draft&&!m.provisional).length,44);assert.equal(maps.filter(m=>m.provisional).length,1);
 assert.equal(fMap.realm,'The Decimated Borgo');
 assert.equal(questionPairs('forgotten').length,18);
 assert.equal(new Set(questionPairs('forgotten').map(q=>q.floor+':'+q.region)).size,18);
 $('realm').value='The Decimated Borgo';$('search').value='';catalog();assert.equal($('results').children.length,2);
 $('search').value='Forgotten';catalog();assert.equal($('results').children.length,1);$('results').children[0].click();
 assert.equal(current.id,'forgotten');assert.equal(forgottenFloor,'upper');
 assert(!$('forgottenControls').hidden);assert(!$('forgottenFloor').disabled);
 let portalChecks=0;
 const expected={upper:{A:5,B:1,C:6},lower:{A:5,B:2,C:9}},colors={A:'#38BDF8',B:'#FBBF24',C:'#C084FC'};
 for(const f of ['upper','lower']){
  $('forgottenFloor').value=f;$('forgottenFloor').onchange();assert.equal(activeQuestionFloor(),f);
  for(const v of [true,false])for(const a of [0,90,180,270]){
   iso=v;angle=a;draw();
   let ps=svg.querySelectorAll('.forgottenPortal');assert.equal(ps.length,3);
   for(const p of ps){const id=p.dataset.portal;assert.equal(+p.dataset.region,expected[f][id]);assert.equal(p.querySelector('circle').getAttribute('stroke'),colors[id]);assert.equal(p.querySelector('text').textContent,id);portalChecks++;}
   assert.equal(svg.querySelectorAll('.sector').length,9);
  }
 }
 // Each irregular room is connected by a shared edge to the floor network.
 const polygons=svg.querySelectorAll('.sector').map(e=>({n:+e.dataset.region,points:e.getAttribute('points').trim().split(/\\s+/)}));
 const visited=new Set([polygons[0].n]);
 let added=true;while(added){added=false;for(const a of polygons.filter(p=>visited.has(p.n)))for(const b of polygons.filter(p=>!visited.has(p.n))){if(a.points.filter(p=>b.points.includes(p)).length>=2){visited.add(b.n);added=true;}}}
 assert.equal(visited.size,9);
 choose(2);assert($('status').textContent.includes('2 Baixo'));assert($('status').textContent.includes('Subterrâneo'));
 setMode('train',null,true);assert($('forgottenFloor').disabled);assert($('forgottenLegend').hidden);
 advanceTime(500);choose(target);assert.equal(score,1);runTimer(feedbackTimer);assert(trainingData.forgotten);
 setMode('challenge');$('challengeScope').value='map';$('challengeCount').value='20';$('challengeDifficulty').value='advanced';challengeStart();
 clearTimeout(countdownTimer);hideCountdown();challengeState.phase='active';challengeNext();
 for(let i=0;i<20;i++){advanceTime(800);const n=i===0?(target%9)+1:target;choose(n);runTimer(feedbackTimer);}
 assert.equal(challengeState.phase,'finished');
 const savedF=challengeState.session;assert.equal(savedF.correct,19);
 assert.equal(new Set(savedF.answers.map(a=>a.variant)).size,2);
 assert(savedF.answers.every(a=>['upper','lower'].includes(a.variant)));
 assert(validBackup(snapshot()));assert(historyData.includes(savedF));
 const oldF=forgottenFloor;
 for(const f of ['upper','lower']){
  const m=miniMap('forgotten',270,true,{5:'#ff0000'},f);
  assert.equal(m.querySelectorAll('.forgottenPortal').length,3);assert.equal(m.querySelector('.forgottenPortal').dataset.floor,f);
  assert.equal(forgottenFloor,oldF);
  resultMap='forgotten';resultFloor=f;resultTab='heat';renderResults(savedF,true);assert.equal($('heatGraphic').querySelectorAll('.sector').length,9);
 }
 resultTab='review';renderResults(savedF,true);assert.equal($('reviewGraphic').querySelectorAll('.forgottenPortal').length,3);
 const backups=JSON.parse(JSON.stringify(snapshot()));assert(validBackup(backups));
 setMode('study');commitProgress(backups);assert(trainingData.forgotten);assert(historyData.some(s=>s.origin==='forgotten'));assert(store.get(historyKey).includes('forgotten'));
 openHistorySession(historyData.find(s=>s.origin==='forgotten'));assert(progressOpen);assert.equal(resultMap,'forgotten');
 setMode('study');lang='en';applyLanguage();$('forgottenFloor').value='lower';$('forgottenFloor').onchange();choose(5);
 assert($('status').textContent.includes('5 Lower'));assert($('status').textContent.includes('Dungeon'));assert(!$('forgottenLegend').hidden);
 console.log(JSON.stringify({forgottenPortalChecks:portalChecks,connectedDungeon:true,forgottenStudy:true,forgottenTraining:true,forgottenChallenge:true,forgottenHeatmap:true,forgottenReview:true,forgottenBackup:true,forgottenBilingual:true}));
`,ctx,{timeout:28000});

// Final audit: review invalid/legacy variants, real click paths and modes,
// input/gesture handling, cancellation, backup rollback and record repair.
vm.runInContext(`
 lang='pt';prefs.motion=false;setMode('study');let checks=0,quizChecks=0,realmQuestions=0;
 for(const m of maps){
  current=m;mode='study';nums=true;angle=0;iso=false;hawkinsFloor='lower';
  for(const f of mapFloors(m.id).length?mapFloors(m.id):[null]){
   mode='study';nums=true;setQuestionFloor(m.id,f);draw();const hit=svg.querySelector('.sector');
   hit.click();assert($('status').textContent.includes('Região '+hit.dataset.region));checks++;
   mode='train';difficulty='advanced';nums=false;draw();
   assert(svg.querySelectorAll('.sector').every(e=>e.getAttribute('aria-label')===tr('Setor do mapa')));
   const visible=svg.querySelectorAll('text').filter(t=>t.getAttribute('display')!=='none'&&t.style.display!=='none'&&t.style.visibility!=='hidden'&&t.getAttribute('visibility')!=='hidden');
   assert(!visible.some(t=>/^[1-9]( Cima| Up)?$/.test(t.textContent.trim())));
   if(m.id==='midwich')assert(visible.every(t=>/^(Escada [AB]|Rampa C|TÚNEL D|Drop [EF]|E)$/.test(t.textContent.trim())));
   quizChecks++;
  }
 }
 for(const realm of new Set(maps.map(m=>m.realm)))for(let i=0;i<5;i++){
  const pool=maps.filter(m=>m.realm===realm);
  for(const q of challengeQueue(pool,50)){assert.equal(q.map.realm,realm);assert(mapFloorRegions(q.map.id,q.floor).includes(q.region));realmQuestions++}
 }
 // Corrupt optional variant metadata must never cause a review crash.
 const malformed={toString:null,valueOf:null};
 assert.equal(normalizeFloor('mall',malformed),'upper');
 assert.equal(normalizeFloor('midwich','2'),2);
 const previousBlood=[bloodHill,bloodLoop],previousWretched=wretchedVariant;
 for(const [id,v] of [['blood',{}],['blood',{hill:999,loop:'bad'}],['wretched',malformed],['yard',{hill:999}],['gas',{hill:999}],['mall',malformed],['midwich','2'],['forgotten',malformed]]){
  const mini=miniMap(id,90,true,{},v);assert(mini.querySelectorAll('.sector').length>0);
 }
 assert.deepEqual([bloodHill,bloodLoop],previousBlood);assert.equal(wretchedVariant,previousWretched);
 assert(hasRecordedVariant('midwich','2'));assert(!hasRecordedVariant('mall',malformed));assert(!hasRecordedVariant('blood',{}));
 // Verify keyboard bindings and gesture transforms without changing the SVG.
 current=mapBy('forgotten');setMode('study');angle=0;zoom=1;draw();prefs.keyboard=true;
 const keyboard=(tag,key)=>document.emit('keydown',{target:{tagName:tag},key,preventDefault(){}});
 keyboard('BUTTON','e');assert.equal(angle,90);keyboard('INPUT','e');assert.equal(angle,90);
 const initialView=readMapViewBox(),firstNode=svg.querySelector('.sector');
 assert.deepEqual(zoomedViewBox([0,0,800,570],2),[200,142.5,400,285]);assert.equal(zoomedViewBox([0,0,800,570],0),null);
 const touches=d=>[{clientX:0,clientY:0},{clientX:d,clientY:0}];
 svg.emit('touchstart',{touches:touches(100)});svg.emit('touchmove',{touches:touches(200),cancelable:true,preventDefault(){}});
 assert.equal(zoom,2);assert.deepEqual(readMapViewBox(),zoomedViewBox(initialView,2));assert.equal(svg.querySelector('.sector'),firstNode);assert(svg.classList.contains('mapZoomed'));
 svg.emit('touchend');let blocked=false;svg.emit('click',{preventDefault(){},stopImmediatePropagation(){blocked=true}});assert(blocked);
 advanceTime(400);blocked=false;svg.emit('click',{preventDefault(){},stopImmediatePropagation(){blocked=true}});assert(!blocked);
 svg.emit('touchstart',{touches:[{clientX:0,clientY:0}]});const panBefore=readMapViewBox();
 svg.emit('touchmove',{touches:[{clientX:25,clientY:10}],cancelable:true,preventDefault(){}});assert(readMapViewBox()[0]<panBefore[0]);svg.emit('touchend');
 // Exercise actual countdown timers, frame scheduling, and cancellation.
 setMode('challenge');$('challengeScope').value='map';$('challengeCount').value='10';$('challengeDifficulty').value='advanced';challengeStart();
 assert.equal(challengeState.phase,'countdown');const firstTimer=countdownTimer,frame=challengeFrame;
 advanceTime(1000);runFrame(frame);assert(challengeFrame!==frame);advanceTime(2000);runTimer(firstTimer);assert.equal(challengeState.phase,'go');
 advanceTime(450);runTimer(countdownTimer);assert.equal(challengeState.phase,'active');
 advanceTime(1000);choose(target);const pending=feedbackTimer;assert.equal(total,1);setMode('study');runTimer(pending);assert.equal(total,0);assert.equal(challengeState,null);assert.equal(challengeFrame,null);
 // Legacy data lacking variant is accepted, but contradictions are rejected.
 const baseline=historyData.find(s=>s.origin==='forgotten');assert(baseline);
 const legacySession=JSON.parse(JSON.stringify(baseline));legacySession.answers.forEach(x=>delete x.variant);assert(validHistoryEntry(legacySession));
 const badSession=JSON.parse(JSON.stringify(legacySession));badSession.answers[0].correct=!badSession.answers[0].correct;assert(!validHistoryEntry(badSession));
 const badAggregate=JSON.parse(JSON.stringify(legacySession));badAggregate.correct=badAggregate.correct===0?1:badAggregate.correct-1;assert(!validHistoryEntry(badAggregate));
 const badKey=JSON.parse(JSON.stringify(legacySession));badKey.scope='realm';assert(!validHistoryEntry(badKey));
 // Correctly restore best records from remaining mixed sessions, even when
 // a prior record is missing, and avoid storing a duplicate answers array.
 const key=JSON.stringify(['all','all',baseline.level,baseline.count]);
 const mixed=(id,points)=>({...legacySession,key,scope:'all',origin:id,points,answers:legacySession.answers.map(a=>({...a,map:id}))});
 commitProgress({format:'dbd-atlas-progress',version:1,training:{},records:{},history:[mixed('forgotten',9000),mixed('coal',6000)]});
 resetProgress('challenge','forgotten');assert.equal(historyData.length,1);assert.equal(challengeRecords[key].points,6000);assert(!('answers' in challengeRecords[key]));
 const before=JSON.stringify(snapshot()),stored=keys.map(k=>store.get(k));const origSet=localStorage.setItem;let writes=0;
 localStorage.setItem=(k,v)=>{if(++writes===2)throw new Error('simulated quota failure');origSet(k,v)};
 const incoming={format:'dbd-atlas-progress',version:1,training:{coal:{best:0,regions:Array.from({length:9},()=>({attempts:0,correct:0}))}},records:{},history:[]};
 assert.throws(()=>commitProgress(incoming));localStorage.setItem=origSet;assert.equal(JSON.stringify(snapshot()),before);assert.deepEqual(keys.map(k=>store.get(k)),stored);
 // English labels present in study; geometry remains unchanged.
 current=mapBy('midwich');midwichFloor=1;setMode('study');lang='en';applyLanguage();assert(svg.querySelectorAll('text').some(t=>t.textContent==='Classroom'));
 console.log(JSON.stringify({additionalStudyClicks:checks,advancedHiddenLabelChecks:quizChecks,realmQuestions,legacyVariantRecovery:true,historyConsistency:true,keyboard:true,touch:true,countdownCancellation:true,recordRecalculation:true,storageRollback:true,bilingualEmbeddedLabels:true}));
`,ctx,{timeout:35000});
