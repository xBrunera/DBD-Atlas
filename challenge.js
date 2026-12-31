Object.assign(dictionary,{'Configuração do desafio':'Challenge setup','Quantidade de perguntas':'Question count','Mapa atual':'Current map','Reino atual':'Current realm','Todos os mapas':'All maps','Abrangência':'Scope','Iniciar desafio':'Start challenge','Abandonar':'Abandon','Reiniciar':'Restart'});
let challengeState=null,countdownTimer=null,challengeFrame=null,challengeRecords=loadProgress(challengeKey,false,(k,r)=>validRecordKey(k)&&validChallengeResult(r));
const shuffle=a=>{for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function challengeQueue(pool,count){
 if(!pool.length||!Number.isInteger(count)||count<=0)return [];
 if(pool.length===1){
  const map=pool[0],choices=questionPairs(map.id);
  let queue=[],last='';
  while(queue.length<count){
   const round=shuffle(choices.map(q=>({...q,map})));
   if(round.length>1&&String(round[0].floor)+':'+round[0].region===last)[round[0],round[1]]=[round[1],round[0]];
   for(const q of round){queue.push(q);last=String(q.floor)+':'+q.region;if(queue.length===count)break;}
  }
  return queue;
 }
 let out=[],last=0;
 while(out.length<count){
  const regions=shuffle(allRegions());if(regions[0]===last)[regions[0],regions[1]]=[regions[1],regions[0]];
  for(const region of regions){out.push({region});last=region;if(out.length===count)break;}
 }
 let order=[];while(order.length<count)order.push(...shuffle([...pool]));
 return out.map((q,i)=>{
  const map=order[i],floors=mapFloors(map.id).filter(f=>mapFloorRegions(map.id,f).includes(q.region));
  return {...q,map,floor:floors.length?floors[Math.floor(Math.random()*floors.length)]:null};
 });
}
function challengePoints(correct,count,time){let a=correct/count,s=Math.max(0,Math.min(1,(5-time/count)/4));return Math.round(8000*a+2000*s*a)}
function challengeRank(p){return p>=9500?'S':p>=8500?'A':p>=7000?'B':p>=5500?'C':p>=3500?'D':'E'}
function stopChallengeClock(){if(challengeFrame!==null)cancelAnimationFrame(challengeFrame);challengeFrame=null;}
function cancelChallenge(){hideCountdown();clearTimeout(countdownTimer);countdownTimer=null;stopChallengeClock();challengeState=null;}
function challengeStart(){clearFeedback();cancelChallenge();let scope=$('challengeScope').value,count=Number($('challengeCount').value),level=$('challengeDifficulty').value;if(!['map','realm','all'].includes(scope))scope='map';if(!knownQuestionCount(count))count=10;if(!knownLevel(level))level='beginner';let pool=maps.filter(m=>m.ready&&(scope==='all'||(scope==='realm'?m.realm===current.realm:m.id===current.id)));if(!pool.length){renderStatus();return;}updateMapHeader();let key=JSON.stringify([scope,scope==='map'?current.id:scope==='realm'?current.realm:'all',level,count]);challengeState={scope,count,level,key,queue:challengeQueue(pool,count),answers:[],phase:'countdown',deadline:performance.now()+3000,origin:current.id};total=score=elapsed=streak=bestStreak=0;finished=false;target=0;angle=0;draw();primeCountdownAudio();renderStatus();showCountdown(3);countdownTimer=setTimeout(advanceCountdown,3000);startChallengeClock()}
function challengeNext(){
 const q=challengeState?.queue[total];if(!q)return;
 current=q.map;setQuestionFloor(current.id,q.floor);target=q.region;
 angle=challengeState.level==='advanced'?90*Math.floor(Math.random()*4):0;zoom=1;
 updateMapHeader();syncCatalogSelection();draw();start=performance.now();renderStatus();
}
function challengeAnswer(n){let seconds=(performance.now()-start)/1000;challengeState.answers.push({map:current.id,target,selected:n,correct:n===target,seconds,angle,iso,variant:current.id==='forgotten'?forgottenFloor:current.id==='mall'?mallFloor:isRpd(current.id)?rpdFloor:current.id==='midwich'?midwichFloor:current.id==='game'?gameFloor:current.id==='torment'?tormentVariant:current.id==='thompson'?thompsonVariant:current.id==='rotten'?rottenVariant:current.id==='abattoir'?abattoirVariant:current.id==='cowshed'?cowshedHill:current.id==='wretched'?wretchedVariant:current.id==='azarov'?azarovVariant:current.id==='blood'?{hill:bloodHill,loop:bloodLoop}:current.id==='gas'?{hill:gasHill,loop:gasLoop}:current.id==='yard'?{hill:yardHill,a:yardA,b:yardB}:undefined});return seconds}
function challengeFinish(){let c=challengeState;if(!c||c.phase==='finished')return;c.phase='finished';stopChallengeClock();$('challengeClock').textContent=elapsed.toFixed(2)+' s';finished=true;target=0;let points=challengePoints(score,c.count,elapsed),previous=challengeRecords[c.key]?.points??null;c.result={points,rank:challengeRank(points),previous,best:previous===null||points>previous,correct:score,count:c.count,time:elapsed,streak:bestStreak};if(c.result.best){challengeRecords[c.key]=c.result;try{localStorage.setItem(challengeKey,JSON.stringify(challengeRecords))}catch{progressWarnings.add(challengeKey)}}saveResult(c);renderStatus()}
function renderChallenge(){let active=mode==='challenge',c=challengeState,en=lang==='en';$('challengeOptions').hidden=!active;$('challengeLive').hidden=!active||!c;$('challengeResult').hidden=!progressOpen&&(!active||c?.phase!=='finished');$('challengeStart').hidden=!!c;$('challengeRestart').hidden=!c;$('challengeAbort').hidden=!c;for(let id of ['challengeScope','challengeCount','challengeDifficulty'])$(id).disabled=!!c;if(!active)return;$('rotateLeft').disabled=$('rotateRight').disabled=!c||c.level!=='intermediate'||c.phase!=='active';if(!c){$('status').textContent=en?'Configure and start the challenge.':'Configure e inicie o desafio.';return} $('challengeProgress').max=c.count;$('challengeProgress').value=total;$('challengeMetrics').textContent=`${en?'Answered':'Respondidas'}: ${total}/${c.count} · ${en?'Accuracy':'Precisão'}: ${total?Math.round(100*score/total):0}% · ${en?'Streak':'Sequência'}: ${streak}`;if(c.phase==='countdown'||c.phase==='go'){ $('status').textContent=en?'Get ready…':'Prepare-se…';showCountdown(c.phase==='go'?'go':Math.max(1,Math.ceil((c.deadline-performance.now())/1000))); }if(c.phase==='finished'){let r=c.result;$('status').textContent=en?'Challenge completed.':'Desafio concluído.';renderResults(c.session)}}
function startChallengeClock(){if(challengeFrame===null)challengeFrame=requestAnimationFrame(tickChallenge);}
function tickChallenge(){
 challengeFrame=null;const c=challengeState;if(mode!=='challenge'||!c||c.phase==='finished')return;
 let t=elapsed;if(c.phase==='active'&&feedback===null&&target)t+=(performance.now()-start)/1000;
 $('challengeClock').textContent=t.toFixed(2)+' s';
 if(c.phase==='countdown'){
  const remaining=Math.max(0,c.deadline-performance.now()),step=Math.max(1,Math.ceil(remaining/1000));showCountdown(step);
  $('countdownRing').style.strokeDasharray=`${motionAllowed()?Math.min(100,remaining/30):step*100/3} 100`;
 }
 startChallengeClock();
}
$('challengeStart').onclick=challengeStart;$('challengeAbort').onclick=()=>setMode('challenge');
$('challengeRestart').onclick=()=>{if(challengeState){current=maps.find(m=>m.id===challengeState.origin)||current;updateMapHeader();catalog();}challengeStart();};

let countdownShown=null;
function primeCountdownAudio(){try{if(prefs.sound){audio??=new (window.AudioContext||window.webkitAudioContext)();audio.resume().catch(()=>{});}}catch{}}
function countdownBeep(go){try{if(!prefs.sound||!audio||audio.state!=='running')return;let o=audio.createOscillator(),g=audio.createGain(),now=audio.currentTime;o.frequency.value=go?880:440;g.gain.setValueAtTime(.045,now);g.gain.exponentialRampToValueAtTime(.001,now+(go?.22:.12));o.connect(g);g.connect(audio.destination);o.start(now);o.stop(now+(go?.22:.12))}catch{}}
function hideCountdown(){countdownShown=null;$('countdownOverlay').hidden=true;$('countdownOverlay').classList.remove('go');$('mapStage').classList.remove('counting');}
function showCountdown(value){let go=value==='go',en=lang==='en',overlay=$('countdownOverlay');overlay.hidden=false;if(!motionAllowed())$('countdownNumber').classList.remove('countdownPulse');$('mapStage').classList.add('counting');overlay.classList.toggle('go',go);$('countdownHeading').textContent=en?'GET READY':'PREPARE-SE';$('countdownHint').textContent=go?(en?'Challenge starting!':'Desafio começando!'):(en?'The challenge is about to begin':'O desafio está prestes a começar');if(countdownShown!==value){countdownShown=value;let n=$('countdownNumber');n.textContent=go?(en?'GO!':'VAI!'):value;n.classList.remove('countdownPulse');if(motionAllowed()){void n.offsetWidth;n.classList.add('countdownPulse')}countdownBeep(go)}else if(go)$('countdownNumber').textContent=en?'GO!':'VAI!';if(go)$('countdownRing').style.strokeDasharray='100 100';else if(!motionAllowed())$('countdownRing').style.strokeDasharray=`${Number(value)*100/3} 100`;}
function advanceCountdown(){if(challengeState?.phase!=='countdown')return;challengeState.phase='go';showCountdown('go');countdownTimer=setTimeout(()=>{if(challengeState?.phase!=='go')return;hideCountdown();challengeState.phase='active';challengeNext()},450)}
