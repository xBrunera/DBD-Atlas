Object.assign(dictionary,{'Iniciar treinamento':'Start training','Dificuldade':'Difficulty','Iniciante':'Beginner','Intermediário':'Intermediate','Avançado':'Advanced'});
let directedWeights=null;let difficulty='beginner', trainingSeen=new Set(), trainingData={}, storageOK=true;
const trainingKey='dbd-atlas-beta-training-v1';
trainingData=loadProgress(trainingKey,false,validTrainingEntry);
const levels=[[5,'Aprendiz','Apprentice'],[10,'Explorador','Explorer'],[25,'Especialista','Specialist'],[50,'Veterano','Veteran'],[100,'Mestre do mapa','Map master']];
function showLandmarks(){return mode==='study'||(mode==='train'&&difficulty==='beginner')||(mode==='challenge'&&challengeState?.level==='beginner')}
function trainingRecord(){return trainingData[current.id]??=( {best:0,regions:Array.from({length:9},()=>({attempts:0,correct:0}))} );}
function trainingTarget(old){
 const record=trainingRecord().regions,oldFloor=activeQuestionFloor(),pairs=questionPairs(current.id);
 const key=q=>String(q.floor)+':'+q.region;
 const previous=key({floor:oldFloor,region:old});
 let pool=pairs.filter(q=>key(q)!==previous);
 let unseen=pool.filter(q=>!trainingSeen.has(key(q)));
 if(!unseen.length){trainingSeen.clear();unseen=pool;}
 const different=unseen.filter(q=>q.region!==old);
 if(different.length)unseen=different;
 const weights=unseen.map(q=>{let a=record[q.region-1];return 1+3*(a.attempts-a.correct+1)/(a.attempts+2)+(directedWeights?.map===current.id?(directedWeights.weights[q.region-1]||0):0);});
 let x=Math.random()*weights.reduce((a,b)=>a+b,0),picked=unseen[unseen.length-1];
 for(let i=0;i<unseen.length;i++){x-=weights[i];if(x<0){picked=unseen[i];break;}}
 trainingSeen.add(key(picked));setQuestionFloor(current.id,picked.floor);return picked.region;
}
function recordTraining(n,correct,streak){let r=trainingRecord(),a=r.regions[n-1];a.attempts++;if(correct)a.correct++;r.best=Math.max(r.best,streak);try{localStorage.setItem(trainingKey,JSON.stringify(trainingData));storageOK=true}catch{storageOK=false;progressWarnings.add(trainingKey)}}
function renderTraining(){let active=mode==='train',en=lang==='en';$('trainingOptions').hidden=$('trainingProgress').hidden=!active;$('rotateLeft').disabled=$('rotateRight').disabled=active&&difficulty!=='intermediate';if(!active)return;let r=trainingRecord(),a=r.regions.reduce((s,x)=>s+x.attempts,0),c=r.regions.reduce((s,x)=>s+x.correct,0);$('difficultyHelp').textContent=({beginner:en?'Standard orientation; landmark names visible.':'Orientação padrão; nomes das estruturas visíveis.',intermediate:en?'Landmark names hidden; manual rotation.':'Nomes ocultos; rotação manual.',advanced:en?'Landmark names hidden; random orientation each question.':'Nomes ocultos; orientação aleatória a cada pergunta.'})[difficulty];$('trainingProgress').innerHTML=`${directedWeights?.map===current.id?`<p class="directedNotice">${en?'Targeted training active':'Treinamento direcionado ativo'} · ${en?'Priority regions':'Regiões prioritárias'}: ${directedWeights.weights.map((w,i)=>w>0?i+1:null).filter(Boolean).join(', ')|| (en?'None (perfect accuracy)':'Nenhuma (precisão perfeita)')}</p>`:''}<h3>${en?'Map progress':'Progresso do mapa'}</h3><p>${en?'Personal best':'Recorde pessoal'}: ${r.best} · ${en?'Lifetime correct':'Acertos acumulados'}: ${c}/${a} · ${en?'Accuracy':'Precisão'}: ${a?Math.round(100*c/a)+'%':'—'}</p><p>${en?'Session accuracy':'Precisão da sessão'}: ${total?Math.round(100*score/total)+'%':'—'}</p><div class="trainingRegions">${r.regions.map((v,i)=>`<div><strong>${i+1}</strong><small>${v.correct}/${v.attempts} · ${v.attempts?Math.round(100*v.correct/v.attempts)+'%':'—'}</small></div>`).join('')}</div><h3>${en?'Achievements':'Conquistas'}</h3><div class="trainingAwards">${levels.map(([n,pt,eng])=>`<div class="${r.best>=n?'earned':''}">${r.best>=n?'✓':'○'} ${en?eng:pt} <small>${n} ${en?'in a row':'consecutivos'}</small></div>`).join('')}</div>${storageOK?'':`<p role="alert">${en?'Local storage unavailable; progress lasts only for this page.':'Armazenamento indisponível; progresso válido apenas nesta página.'}</p>`}`;}
$('difficulty').onchange=()=>{difficulty=$('difficulty').value;setMode('train',directedWeights)};

$('trainingStart').onclick=()=>{difficulty=$('difficulty').value;setMode('train',directedWeights,true);$('mapPanel').scrollIntoView({block:'start'});};
