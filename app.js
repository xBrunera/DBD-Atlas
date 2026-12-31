let streak=0, bestStreak=0, feedback=null, feedbackTimer=null, finished=false;
const panel=$('mapPanel');
function renderStatus(){
 const en=lang==='en';
 $('stats').hidden=mode==='study'||(mode==='train'&&!target);renderTraining();
 $('stats').textContent=en?`Correct: ${score}/${total} · Streak: ${streak} · Best streak: ${bestStreak}`:`Acertos: ${score}/${total} · Sequência: ${streak} · Melhor sequência: ${bestStreak}`;
 if(mode==='study') $('status').textContent=tr('Toque em uma região para identificá-la.');
 else if(mode==='train'&&!target) $('status').textContent=en?'Choose a difficulty and start training.':'Escolha a dificuldade e inicie o treinamento.';
 else if(feedback!==null) $('status').textContent=feedback?(en?`Correct! ${streak} in a row.`:`Correto! ${streak} acerto(s) consecutivo(s).`):(en?'Incorrect! Streak reset.':'Incorreto! Sequência reiniciada.');
 else if(finished) $('status').textContent=en?`Result: ${score}/${total} · ${elapsed.toFixed(1)} s.`:`Resultado: ${score}/${total} · ${elapsed.toFixed(1)} s.`;
 else {
  const floor=questionFloorLabel(current.id);
  $('status').textContent=(en?`Find region ${questionRegionLabel(current.id,target)}.`:`Encontre a região ${questionRegionLabel(current.id,target)}.`)+(floor?' · '+floor:'');
 }
 renderChallenge();
}
function clearFeedback(){clearTimeout(feedbackTimer);feedbackTimer=null;feedback=null;panel.classList.remove('correct','incorrect','locked');}
function next(){
 if(mode!=='train')return;
 target=trainingTarget(target);
 if(difficulty==='advanced')angle=90*Math.floor(Math.random()*4);
 else if(difficulty==='beginner')angle=0;
 draw();start=performance.now();renderStatus();
}
function choose(n){
 if(!knownRegion(n)||!mapFloorRegions(current.id,activeQuestionFloor()).includes(n))return;
 if(mode==='study'){
  const floor=questionFloorLabel(current.id);
  const position=[tr('inferior esquerda'),tr('inferior central'),tr('inferior direita'),tr('central esquerda'),tr('centro'),tr('central direita'),tr('superior esquerda'),tr('superior central'),tr('superior direita')][n-1];
  $('status').textContent=(lang==='en'?'Region ':'Região ')+questionRegionLabel(current.id,n)+(floor?' · '+floor:' — '+position);return;
 }
 if(feedback!==null||finished||!target||(mode==='challenge'&&challengeState?.phase!=='active'))return;
 elapsed+=mode==='challenge'?challengeAnswer(n):(performance.now()-start)/1000;total++;feedback=n===target;
 if(feedback){score++;streak++;bestStreak=Math.max(bestStreak,streak)}else streak=0;if(mode==='train')recordTraining(target,feedback,streak);
 panel.classList.add(feedback?'correct':'incorrect','locked');renderStatus();
 feedbackTimer=setTimeout(()=>{clearFeedback();if(mode==='challenge'){if(total>=challengeState.count)challengeFinish();else challengeNext()}else next()},1500);
}
function setMode(m,weights=null,beginTraining=false){directedWeights=weights;openedSession=null;progressOpen=false;clearFeedback();cancelChallenge();mode=m;if(m==='train'){trainingSeen=new Set();if(difficulty==='beginner')angle=0;}nums=m==='study';total=score=elapsed=streak=bestStreak=0;target=0;finished=false;['study','train','challenge'].forEach(k=>$(k).classList.toggle('active',k===m));$('numbers').disabled=m!=='study';$('numbers').textContent=nums?tr('Ocultar números'):tr('Mostrar números');updateMapHeader();if(m==='train'&&beginTraining)next();else{renderStatus();draw();}}
['study','train','challenge'].forEach(m=>$(m).onclick=()=>setMode(m));$('numbers').onclick=()=>{nums=!nums;$('numbers').textContent=nums?tr('Ocultar números'):tr('Mostrar números');draw()};$('view').onclick=()=>{iso=!iso;$('view').textContent=iso?tr('Visão superior'):tr('Visão isométrica');draw()};$('zoomIn').onclick=()=>{zoom=Math.min(2,zoom+.2);draw()};$('zoomOut').onclick=()=>{zoom=Math.max(.7,zoom-.2);draw()};$('reset').onclick=()=>{zoom=1;if((mode!=='train'||difficulty!=='advanced')&&(mode!=='challenge'||challengeState?.level!=='advanced'))angle=0;draw()};function rotateBy(d){if((mode==='train'&&difficulty!=='intermediate')||(mode==='challenge'&&challengeState?.level!=='intermediate'))return;angle=(angle+d+360)%360;draw()}$('rotateLeft').onclick=()=>rotateBy(-90);$('rotateRight').onclick=()=>rotateBy(90);function applyLanguage(){document.documentElement.lang=lang==='en'?'en':'pt-BR';document.querySelectorAll('[data-i18n]').forEach(e=>e.textContent=tr(e.dataset.i18n));$('search').placeholder=tr('Ex.: Coal Tower, MacMillan');syncRealmFilter();$('rotateLeft').setAttribute('aria-label',lang==='en'?'Rotate left':'Girar à esquerda');$('rotateRight').setAttribute('aria-label',lang==='en'?'Rotate right':'Girar à direita');$('map').setAttribute('aria-label',tr('Mapa esquemático interativo'));updateMapHeader();$('view').textContent=tr(iso?'Visão superior':'Visão isométrica');$('pt').classList.toggle('active',lang==='pt');$('en').classList.toggle('active',lang==='en');$('pt').setAttribute('aria-pressed',String(lang==='pt'));$('en').setAttribute('aria-pressed',String(lang==='en'));renderStatus();$('numbers').textContent=nums?tr('Ocultar números'):tr('Mostrar números');draw();catalog();if(progressOpen){if(openedSession)renderResults(openedSession,true);else $('myProgress').click()}}$('forgottenFloor').onchange=()=>{if(mode==='study'&&current.id==='forgotten'){setQuestionFloor(current.id,$('forgottenFloor').value);draw();renderStatus()}};$('mallFloor').onchange=()=>{if(mode==='study'&&current.id==='mall'){setQuestionFloor(current.id,$('mallFloor').value);draw()}};$('midwichFloor').onchange=()=>{if(mode==='study'&&(isRpd(current.id)||current.id==='midwich')){setQuestionFloor(current.id,$('midwichFloor').value);draw()}};for(const l of ['pt','en'])$(l).onclick=()=>{if(lang===l)return;lang=l;try{localStorage.setItem('dbd-atlas-beta-lang',l)}catch{}applyLanguage()};applyLanguage();