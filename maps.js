function el(tag,a,parent=svg){let e=document.createElementNS(ns,tag);Object.entries(a).forEach(([k,v])=>e.setAttribute(k,v));parent.append(e);return e}function rotatePoint(x,y){let a=((angle%360)+360)%360;let u=x-40,v=y-56;return a===90?[-v,u]:a===180?[-u,-v]:a===270?[v,-u]:[u,v]}
function visibleEdge(x,y,a,b){let [u,v]=rotatePoint(x,y),[U,V]=rotatePoint(a,b);return U<u||V>v}
function P(x,y,z=0){let [u,v]=rotatePoint(x,y);let k=current.id==='store'?4.2:['azarov','blood','gas','yard','wretched'].includes(current.id)?3.8:4.8;return iso?[400+u*k+v*2.5,285+v*3.1-u*1.5-z*5]:[400+u*4.3,285+v*4.3-z*.3]}
function poly(points,fill,stroke='#53636a',parent=svg){return el('polygon',{points:points.map(p=>P(...p).join(',')).join(' '),fill,stroke,'stroke-width':1},parent)}function text(x,y,z,t,size=15){let p=P(x,y,z);let e=el('text',{x:p[0],y:p[1],fill:'#fff','font-size':size,'font-weight':700,'text-anchor':'middle','paint-order':'stroke',stroke:'#182128','stroke-width':3,'pointer-events':'none'});e.textContent=t;e.dataset.kind=typeof t==='number'?'number':'landmark';if(typeof t==='number')e.dataset.region=t;return e}function box(x,y,w,d,h,c){let p=[[x,y],[x+w,y],[x+w,y+d],[x,y+d]];for(let i=0;i<4;i++){let a=p[i],b=p[(i+1)%4];let [u,v]=rotatePoint(...a),[U,V]=rotatePoint(...b);if(U<u||V>v)poly([[...a,0],[...b,0],[...b,h],[...a,h]],U<u?'#39464a':'#29353a')}poly(p.map(a=>[...a,h]),c)}function tree(x,y){box(x,y,1.1,1.1,5,'#665a48');let p=P(x,y,7);el('circle',{cx:p[0],cy:p[1],r:iso?9:12,fill:'#465d50',stroke:'#293d36'})}function drawGeometry(){svg.innerHTML='';svg.setAttribute('viewBox',`${400-400/zoom} ${285-285/zoom} ${800/zoom} ${570/zoom}`);if(current.id==='family'){drawFamily();return}if(current.id==='sanctum'){drawSanctum();return}if(current.id==='game'){drawGame();return}if(current.id==='badham'){drawBadham();return}if(current.id==='temple'){drawTemple();return}if(current.id==='mother'){drawMother();return}if(current.id==='lery'){drawLery();return}if(current.id==='grim'){drawGrim();return}if(current.id==='pale'){drawPale();return}if(current.id==='chapel'){drawChapel();return}if(current.id==='disturbed'){drawDisturbed();return}if(current.id==='torment'){drawTorment();return}if(current.id==='thompson'){drawThompson();return}if(current.id==='rotten'){drawRotten();return}if(current.id==='abattoir'){drawAbattoir();return}if(current.id==='cowshed'){drawCowshed();return}if(current.id==='wretched'){drawWretched();return}if(current.id==='yard'){drawYard();return}if(current.id==='gas'){drawGas();return}if(current.id==='blood'){drawBlood();return}if(current.id==='azarov'){drawAzarov();return}if(current.id==='shelter'){drawShelter();return}if(current.id==='pit'){drawPit();return}if(current.id==='store'){drawStore();return}let iron=current.id==='iron';let outline=[[0,16],[16,16],[16,0],[64,0],[64,16],[80,16],[80,112],[0,112]];poly(outline,'#48575a','#a5b3b3');for(let x=0;x<80;x+=8)for(let y=0;y<112;y+=8){if(y<16&&(x<16||x>=64))continue;poly([[x,y],[x+8,y],[x+8,y+8],[x,y+8]],(x+y)%16?'#4c5b5d':'#505f60','#536365')}for(let [x,y] of [[5,26],[72,26],[7,58],[72,68],[5,95],[70,103],[27,7],[54,9],[20,54],[59,77]])tree(x,y);for(let [x,y] of [[8,30],[57,iron?39:32],[10,62],[60,62],[9,88],[59,92]]){box(x,y,10,1.5,3,'#8b8174');box(x,y,1.5,7,3,'#8b8174');box(x+5,y+6,3,2,1.8,'#8c7453')}if(iron){box(39,8,13,11,5,'#8d8270');poly([[38,7,5],[45.5,7,8],[53,7,5],[53,20,5],[45.5,20,8],[38,20,5]],'#666e70');box(16,59,30,28,12,'#897970');box(19,63,13,19,17,'#706963');box(39,65,4,4,24,'#655a54');box(22,98,7,1.5,3,'#8b8174');box(34,101,4,3,2,'#8c7453');box(39,96,8,1.5,3,'#8b8174');box(48,45,10,10,10,'#6d8987');if(showLandmarks()){text(45,13,10,'SHACK',13);text(31,72,21,'MAIN',14);text(53,49,12,tr('TORRE'),11)}}else{box(31,10,13,11,5,'#8d8270');poly([[30,9,5],[37.5,9,8],[45,9,5],[45,22,5],[37.5,22,8],[30,22,5]],'#666e70');box(28,80,23,20,11,'#8b7770');box(33,84,13,12,18,'#766d66');box(45,82,3,3,23,'#6a5d56');for(let x of [48,55])for(let y of [44,51])box(x,y,1,1,8,'#7c827a');box(47,43,10,10,10,'#6d8987');if(showLandmarks()){text(37,15,10,'SHACK',13);text(39,90,21,'MAIN',14);text(52,48,12,tr('TORRE / TORAS'),11)}}for(let i=0;i<9;i++){let x=i%3*80/3,y=Math.floor(i/3)*112/3,n=[7,8,9,4,5,6,1,2,3][i];let x1=x,x2=x+80/3,y1=y,y2=y+112/3;let pts=[[x1,y1],[x2,y1],[x2,y2],[x1,y2]];if(y===0&&i===0)pts=[[16,0],[x2,0],[x2,y2],[0,y2],[0,16],[16,16]];if(y===0&&i===2)pts=[[x1,0],[64,0],[64,16],[80,16],[80,y2],[x1,y2]];let e=poly(pts,'#d9edf2','#d1dce0');e.setAttribute('fill-opacity','.04');e.setAttribute('stroke-dasharray','5 5');e.setAttribute('class','sector');e.dataset.region=n;e.setAttribute('tabindex','0');e.setAttribute('role','button');e.setAttribute('aria-label',nums?`${lang==='en'?'Region':'Região'} ${n}`:`${lang==='en'?'Sector':'Setor'} ${i+1}`);e.onclick=()=>choose(n);e.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();choose(n)}};if(nums)text(x+13.3,y+18.6,0,n,29)}}function drawShelter(){let w=96,d=120;poly([[16,0],[w,0],[w,d],[16,d],[16,100],[0,100],[0,20],[16,20]],'#48575a','#a5b3b3');for(let x=0;x<w;x+=8)for(let y=0;y<d;y+=8){if(x<16&&(y<20||y>=100)){if(y+8<=20||y>=100)continue;y===16&&poly([[x,20],[x+8,20],[x+8,24],[x,24]],'#4c5b5d','#536365');continue}poly([[x,y],[x+8,y],[x+8,Math.min(y+8,x<16?100:d)],[x,Math.min(y+8,x<16?100:d)]],(x+y)%16?'#4c5b5d':'#505f60','#536365');}for(let [x,y] of [[22,7],[80,8],[90,22],[8,45],[24,38],[78,38],[89,61],[9,79],[22,96],[77,92],[90,110],[40,111],[60,105],[67,19]])tree(x,y);for(let [x,y] of [[8,25],[72,49],[12,90]]){box(x,y,12,2,3,'#817c70');box(x,y,2,9,3,'#817c70')}for(let [x,y] of [[25,25],[66,32],[19,64],[77,77],[45,91],[65,108]]){box(x,y,5,3,2,'#777d78');box(x+5,y+3,3,4,2,'#777d78')}box(43,10,13,11,5,'#8d8270');poly([[42,9,5],[49.5,9,8],[57,9,5],[57,22,5],[49.5,22,8],[42,22,5]],'#666e70');box(37,45,23,29,4,'#847e70');box(48,47,10,24,9,'#79868a');box(47,54,9,15,15,'#66777b');box(39,46,6,10,3,'#9b8a72');for(let i=0;i<5;i++)box(42,69+i,5,1,1+i*1.3,'#96918a');box(15,59,3,3,12,'#665a48');let p=P(16,60,15);el('circle',{cx:p[0],cy:p[1],r:iso?22:25,fill:'#40564a',stroke:'#293d36'});if(showLandmarks()){text(49,15,10,'SHACK',13);text(iso?52:48,iso?61:51,18,'MAIN',14);text(iso?16:16,iso?60:50,20,tr('ÁRVORE'),12)}for(let i=0;i<9;i++){let x=i%3*w/3,y=Math.floor(i/3)*d/3,n=[7,8,9,4,5,6,1,2,3][i];let pts=[[x,y],[x+w/3,y],[x+w/3,y+d/3],[x,y+d/3]];if(i===0)pts=[[16,0],[32,0],[32,40],[0,40],[0,20],[16,20]];if(i===6)pts=[[0,80],[32,80],[32,120],[16,120],[16,100],[0,100]];let e=poly(pts,'#d9edf2','#d1dce0');e.setAttribute('fill-opacity','.04');e.setAttribute('stroke-dasharray','5 5');e.setAttribute('class','sector');e.dataset.region=n;e.setAttribute('tabindex','0');e.setAttribute('role','button');e.setAttribute('aria-label',nums?`${lang==='en'?'Region':'Região'} ${n}`:`${lang==='en'?'Sector':'Setor'} ${i+1}`);e.onclick=()=>choose(n);e.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();choose(n)}};if(nums)text(i===0||i===6?22:x+w/6,i===0?29:i===6?91:y+d/6,0,n,29)}}function drawPit(){const w=80,d=112;const outline=[[0,0],[80,0],[80,112],[0,112]];poly(outline,'#48575a','#a5b3b3');for(let x=0;x<w;x+=8)for(let y=0;y<d;y+=8){poly([[x,y],[x+8,y],[x+8,y+8],[x,y+8]],(x+y)%16?'#4c5b5d':'#505f60','#536365')}for(let [x,y] of [[5,8],[70,8],[7,30],[72,30],[12,44],[57,65],[6,80],[72,82],[8,103],[70,105]])tree(x,y);for(let [x,y] of [[8,18],[58,23],[8,62],[33,53],[59,45],[9,81],[58,90]]){box(x,y,10,1.5,3,'#8b8174');box(x,y,1.5,7,3,'#8b8174');box(x+5,y+6,3,2,1.8,'#8c7453')}box(0,49,25,1.8,5,'#77716a');box(55,57,25,1.8,5,'#77716a');box(11,25,10,9,3,'#6d8987');box(13,27,6,5,13,'#6d8987');box(34,9,13,11,5,'#8d8270');poly([[33,8,5],[40.5,8,8],[48,8,5],[48,21,5],[40.5,21,8],[33,21,5]],'#666e70');box(27,89,26,12,10,'#897970');box(29,83,11,6,10,'#897970');box(31,80,9,3,10,'#897970');box(30,91,20,8,15,'#706963');box(32,82,6,9,15,'#706963');if(showLandmarks()){text(40,12,10,'SHACK',13);text(40,iso?91:86,18,tr('MAIN / MINA'),13);text(16,iso?29:23,15,tr('TORRE'),11)}for(let i=0;i<9;i++){let x=i%3*w/3,y=Math.floor(i/3)*d/3,n=[7,8,9,4,5,6,1,2,3][i],a=x+w/3,b=y+d/3;let pts=[[x,y],[a,y],[a,b],[x,b]];let e=poly(pts,'#d9edf2','#d1dce0');e.setAttribute('fill-opacity','.04');e.setAttribute('stroke-dasharray','5 5');e.setAttribute('class','sector');e.dataset.region=n;e.setAttribute('tabindex','0');e.setAttribute('role','button');e.setAttribute('aria-label',nums?`${lang==='en'?'Region':'Região'} ${n}`:`${lang==='en'?'Sector':'Setor'} ${i+1}`);e.onclick=()=>choose(n);e.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();choose(n)}};if(nums)text(x+w/6,y+d/6,0,n,29)}}function drawStore(){const outline=[[88.0,104.0],[28.0,104.0],[28.0,80.0],[-8.0,80.0],[-8.0,56.0],[16.0,56.0],[16.0,44.0],[28.0,44.0],[28.0,32.0],[40.0,32.0],[40.0,8.0],[64.0,8.0],[64.0,44.0],[88.0,44.0]];poly(outline,'#48575a','#a5b3b3');for(const [pts,c] of [[[[-8.0,64.0],[0.0,64.0],[0.0,56.0],[-8.0,56.0]],0],[[[-8.0,72.0],[0.0,72.0],[0.0,64.0],[-8.0,64.0]],8],[[[0.0,80.0],[0.0,72.0],[-8.0,72.0],[-8.0,80.0]],0],[[[0.0,56.0],[0.0,64.0],[8.0,64.0],[8.0,56.0]],8],[[[0.0,64.0],[0.0,72.0],[8.0,72.0],[8.0,64.0]],0],[[[8.0,80.0],[8.0,72.0],[0.0,72.0],[0.0,80.0]],8],[[[8.0,56.0],[8.0,64.0],[16.0,64.0],[16.0,56.0]],0],[[[8.0,64.0],[8.0,72.0],[16.0,72.0],[16.0,64.0]],8],[[[16.0,80.0],[16.0,72.0],[8.0,72.0],[8.0,80.0]],0],[[[16.0,48.0],[24.0,48.0],[24.0,44.0],[16.0,44.0]],8],[[[16.0,56.0],[24.0,56.0],[24.0,48.0],[16.0,48.0]],0],[[[16.0,64.0],[24.0,64.0],[24.0,56.0],[16.0,56.0]],8],[[[16.0,64.0],[16.0,72.0],[24.0,72.0],[24.0,64.0]],0],[[[24.0,80.0],[24.0,72.0],[16.0,72.0],[16.0,80.0]],8],[[[28.0,40.0],[32.0,40.0],[32.0,32.0],[28.0,32.0]],8],[[[28.0,44.0],[24.0,44.0],[24.0,48.0],[32.0,48.0],[32.0,40.0],[28.0,40.0]],0],[[[24.0,48.0],[24.0,56.0],[32.0,56.0],[32.0,48.0]],8],[[[24.0,56.0],[24.0,64.0],[32.0,64.0],[32.0,56.0]],0],[[[24.0,64.0],[24.0,72.0],[32.0,72.0],[32.0,64.0]],8],[[[28.0,80.0],[32.0,80.0],[32.0,72.0],[24.0,72.0],[24.0,80.0]],0],[[[28.0,88.0],[32.0,88.0],[32.0,80.0],[28.0,80.0]],8],[[[28.0,96.0],[32.0,96.0],[32.0,88.0],[28.0,88.0]],0],[[[32.0,104.0],[32.0,96.0],[28.0,96.0],[28.0,104.0]],8],[[[32.0,32.0],[32.0,40.0],[40.0,40.0],[40.0,32.0]],0],[[[32.0,40.0],[32.0,48.0],[40.0,48.0],[40.0,40.0]],8],[[[32.0,48.0],[32.0,56.0],[40.0,56.0],[40.0,48.0]],0],[[[32.0,56.0],[32.0,64.0],[40.0,64.0],[40.0,56.0]],8],[[[32.0,64.0],[32.0,72.0],[40.0,72.0],[40.0,64.0]],0],[[[32.0,72.0],[32.0,80.0],[40.0,80.0],[40.0,72.0]],8],[[[32.0,80.0],[32.0,88.0],[40.0,88.0],[40.0,80.0]],0],[[[32.0,88.0],[32.0,96.0],[40.0,96.0],[40.0,88.0]],8],[[[40.0,104.0],[40.0,96.0],[32.0,96.0],[32.0,104.0]],0],[[[40.0,16.0],[48.0,16.0],[48.0,8.0],[40.0,8.0]],0],[[[40.0,24.0],[48.0,24.0],[48.0,16.0],[40.0,16.0]],8],[[[40.0,32.0],[48.0,32.0],[48.0,24.0],[40.0,24.0]],0],[[[40.0,40.0],[48.0,40.0],[48.0,32.0],[40.0,32.0]],8],[[[40.0,40.0],[40.0,48.0],[48.0,48.0],[48.0,40.0]],0],[[[40.0,48.0],[40.0,56.0],[48.0,56.0],[48.0,48.0]],8],[[[40.0,56.0],[40.0,64.0],[48.0,64.0],[48.0,56.0]],0],[[[40.0,64.0],[40.0,72.0],[48.0,72.0],[48.0,64.0]],8],[[[40.0,72.0],[40.0,80.0],[48.0,80.0],[48.0,72.0]],0],[[[40.0,80.0],[40.0,88.0],[48.0,88.0],[48.0,80.0]],8],[[[40.0,88.0],[40.0,96.0],[48.0,96.0],[48.0,88.0]],0],[[[48.0,104.0],[48.0,96.0],[40.0,96.0],[40.0,104.0]],8],[[[48.0,8.0],[48.0,16.0],[56.0,16.0],[56.0,8.0]],8],[[[48.0,16.0],[48.0,24.0],[56.0,24.0],[56.0,16.0]],0],[[[48.0,24.0],[48.0,32.0],[56.0,32.0],[56.0,24.0]],8],[[[48.0,32.0],[48.0,40.0],[56.0,40.0],[56.0,32.0]],0],[[[48.0,40.0],[48.0,48.0],[56.0,48.0],[56.0,40.0]],8],[[[48.0,48.0],[48.0,56.0],[56.0,56.0],[56.0,48.0]],0],[[[48.0,56.0],[48.0,64.0],[56.0,64.0],[56.0,56.0]],8],[[[48.0,64.0],[48.0,72.0],[56.0,72.0],[56.0,64.0]],0],[[[48.0,72.0],[48.0,80.0],[56.0,80.0],[56.0,72.0]],8],[[[48.0,80.0],[48.0,88.0],[56.0,88.0],[56.0,80.0]],0],[[[48.0,88.0],[48.0,96.0],[56.0,96.0],[56.0,88.0]],8],[[[56.0,104.0],[56.0,96.0],[48.0,96.0],[48.0,104.0]],0],[[[56.0,8.0],[56.0,16.0],[64.0,16.0],[64.0,8.0]],0],[[[64.0,16.0],[56.0,16.0],[56.0,24.0],[64.0,24.0]],8],[[[64.0,24.0],[56.0,24.0],[56.0,32.0],[64.0,32.0]],0],[[[64.0,32.0],[56.0,32.0],[56.0,40.0],[64.0,40.0]],8],[[[64.0,40.0],[56.0,40.0],[56.0,48.0],[64.0,48.0],[64.0,44.0]],0],[[[56.0,48.0],[56.0,56.0],[64.0,56.0],[64.0,48.0]],8],[[[56.0,56.0],[56.0,64.0],[64.0,64.0],[64.0,56.0]],0],[[[56.0,64.0],[56.0,72.0],[64.0,72.0],[64.0,64.0]],8],[[[56.0,72.0],[56.0,80.0],[64.0,80.0],[64.0,72.0]],0],[[[56.0,80.0],[56.0,88.0],[64.0,88.0],[64.0,80.0]],8],[[[56.0,88.0],[56.0,96.0],[64.0,96.0],[64.0,88.0]],0],[[[64.0,104.0],[64.0,96.0],[56.0,96.0],[56.0,104.0]],8],[[[64.0,44.0],[64.0,48.0],[72.0,48.0],[72.0,44.0]],8],[[[64.0,48.0],[64.0,56.0],[72.0,56.0],[72.0,48.0]],0],[[[64.0,56.0],[64.0,64.0],[72.0,64.0],[72.0,56.0]],8],[[[64.0,64.0],[64.0,72.0],[72.0,72.0],[72.0,64.0]],0],[[[64.0,72.0],[64.0,80.0],[72.0,80.0],[72.0,72.0]],8],[[[64.0,80.0],[64.0,88.0],[72.0,88.0],[72.0,80.0]],0],[[[64.0,88.0],[64.0,96.0],[72.0,96.0],[72.0,88.0]],8],[[[72.0,104.0],[72.0,96.0],[64.0,96.0],[64.0,104.0]],0],[[[72.0,44.0],[72.0,48.0],[80.0,48.0],[80.0,44.0]],0],[[[72.0,48.0],[72.0,56.0],[80.0,56.0],[80.0,48.0]],8],[[[72.0,56.0],[72.0,64.0],[80.0,64.0],[80.0,56.0]],0],[[[72.0,64.0],[72.0,72.0],[80.0,72.0],[80.0,64.0]],8],[[[72.0,72.0],[72.0,80.0],[80.0,80.0],[80.0,72.0]],0],[[[72.0,80.0],[72.0,88.0],[80.0,88.0],[80.0,80.0]],8],[[[72.0,88.0],[72.0,96.0],[80.0,96.0],[80.0,88.0]],0],[[[80.0,104.0],[80.0,96.0],[72.0,96.0],[72.0,104.0]],8],[[[80.0,44.0],[80.0,48.0],[88.0,48.0],[88.0,44.0]],8],[[[88.0,48.0],[80.0,48.0],[80.0,56.0],[88.0,56.0]],0],[[[88.0,56.0],[80.0,56.0],[80.0,64.0],[88.0,64.0]],8],[[[88.0,64.0],[80.0,64.0],[80.0,72.0],[88.0,72.0]],0],[[[88.0,72.0],[80.0,72.0],[80.0,80.0],[88.0,80.0]],8],[[[88.0,80.0],[80.0,80.0],[80.0,88.0],[88.0,88.0]],0],[[[88.0,88.0],[80.0,88.0],[80.0,96.0],[88.0,96.0]],8],[[[88.0,104.0],[88.0,96.0],[80.0,96.0],[80.0,104.0]],0]])poly(pts,c?'#4c5b5d':'#505f60','#536365');
// paths alongside the warehouse
poly([[38,100],[44,100],[44,58],[38,58]],'#777d78');poly([[44,94],[82,94],[82,100],[44,100]],'#777d78');
for(const [x,y] of [[43,12],[61,15],[58,32],[22,52],[0,63],[10,76],[35,83],[76,52],[79,85],[49,98]])tree(x,y);
// Shack near the upper extension; warehouse on opposite side
box(36,39,13,11,5,'#8d8270');poly([[35,38,5],[42.5,38,8],[50,38,5],[50,51,5],[42.5,51,8],[35,51,5]],'#666e70');
const mainFoot=[[48,71],[55,71],[55,64],[61,64],[61,57],[68,57],[68,87],[48,87]];const mh=10;for(let i=0;i<mainFoot.length;i++){const [x,y]=mainFoot[i], [a,b]=mainFoot[(i+1)%mainFoot.length];if(iso&&visibleEdge(x,y,a,b))poly([[x,y,0],[a,b,0],[a,b,mh],[x,y,mh]],a<x?'#655b53':'#514b46');}poly(mainFoot.map(([x,y])=>[x,y,mh]),'#897970','#b29a82');poly([[48,79,mh],[68,79,mh],[68,87,mh],[48,87,mh]],'#a18a74','#b29a82');
// water tower and timber pile
for(const x of [9,16])for(const y of [61,68])box(x,y,1,1,14,'#7c827a');box(8,60,10,10,17,'#6d8987');
if(showLandmarks()){text(42,iso?44:38,10,'SHACK',13);text(58,iso?79:78,12,'MAIN',14);text(13,iso?65:57,19,tr('TORRE / TORAS'),10)}
for(const [x,y] of [[46,17],[-3,64],[67,53],[32,93],[65,93]]){box(x,y,10,1.5,3,'#8b8174');box(x+8.5,y,1.5,7,3,'#8b8174');box(x+4,y+6,3,2,1.8,'#8c7453')}
for(const [n,pts,c] of [[7,[[28,32],[44,32],[44,56],[16,56],[16,44],[28,44]],[34,48]],[8,[[40,8],[64,8],[64,56],[44,56],[44,32],[40,32]],[52,25]],[9,[[64,44],[88,44],[88,56],[64,56]],[76,51]],[4,[[-8,56],[28,56],[28,80],[-8,80]],[2,74]],[5,[[28,56],[68,56],[68,88],[28,88]],[53,64]],[6,[[68,56],[88,56],[88,88],[68,88]],[79,70]],[1,[[28,88],[44,88],[44,104],[28,104]],[35,101]],[2,[[44,88],[68,88],[68,104],[44,104]],[56,101]],[3,[[68,88],[88,88],[88,104],[68,104]],[79,101]]]){let e=poly(pts,'#d9edf2','#d1dce0');e.setAttribute('fill-opacity','.04');e.setAttribute('stroke-dasharray','5 5');e.setAttribute('class','sector');e.dataset.region=n;e.setAttribute('tabindex','0');e.setAttribute('role','button');e.setAttribute('aria-label',nums?`${lang==='en'?'Region':'Região'} ${n}`:tr('Setor do mapa'));e.onclick=()=>choose(n);e.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();choose(n)}};if(nums)text(c[0],c[1],0,n,29)}}function draw(){syncGameControl();syncAzarovControl();syncBloodControl();syncGasControl();syncYardControl();syncWretchedControl();syncCowshedControl();syncAbattoirControl();syncRottenControl();syncThompsonControl();syncTormentControl();drawGeometry();resolveLabels();$('orientation').textContent=(lang==='en'?'Orientation: ':'Orientação: ')+angle+'°';if(angle!==0||['azarov','gas','cowshed','abattoir','rotten','thompson','torment','disturbed','chapel','pale','grim'].includes(current.id)){let b=svg.getBBox();let w=Math.max(800,b.width+32),h=Math.max(570,b.height+32);let cx=b.x+b.width/2,cy=b.y+b.height/2;svg.setAttribute('viewBox',`${cx-w/(2*zoom)} ${cy-h/(2*zoom)} ${w/zoom} ${h/zoom}`)}}

// Work in SVG coordinates, after projection and translation. Only move conflicting numbers.
function labelRect(e){const b=e.getBBox();return {x:b.x-3,y:b.y-3,w:b.width+6,h:b.height+6}}
function labelOverlap(a,b){return a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y}
function insideSector(poly,x,y){let inside=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const a=poly[i],b=poly[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])inside=!inside}return inside}
function rectInside(poly,r){for(let x=r.x;x<=r.x+r.w+.01;x+=r.w/4)for(let y=r.y;y<=r.y+r.h+.01;y+=r.h/4)if(!insideSector(poly,x,y))return false;return true}
function resolveLabels(){
 const labels=[...svg.querySelectorAll('text[data-kind="landmark"]')].map(labelRect);
 const numbers=[...svg.querySelectorAll('text[data-kind="number"]')];
 for(const e of numbers){
  const original=labelRect(e), others=labels.concat(numbers.filter(n=>n!==e).map(labelRect));
  if(!others.some(b=>labelOverlap(original,b)))continue;
  const sector=[...svg.querySelectorAll(`polygon.sector[data-region="${e.dataset.region}"]`)].find(s=>insideSector(s.getAttribute('points').trim().split(/\s+/).map(p=>p.split(',').map(Number)),+e.getAttribute('x'),+e.getAttribute('y')-5));if(!sector)continue;
  const points=sector.getAttribute('points').trim().split(/\s+/).map(p=>p.split(',').map(Number));
  const x=+e.getAttribute('x'),y=+e.getAttribute('y');
  const candidates=[];for(let dx=-240;dx<=240;dx+=4)for(let dy=-240;dy<=240;dy+=4)candidates.push([dx,dy]);
  candidates.sort((a,b)=>a[0]**2+a[1]**2-b[0]**2-b[1]**2);
  for(const [dx,dy] of candidates){const r={...original,x:original.x+dx,y:original.y+dy};if(others.some(b=>labelOverlap(r,b))||!rectInside(points,r))continue;e.setAttribute('x',x+dx);e.setAttribute('y',y+dy);e.dataset.adjusted='true';break}
 }
}

let azarovVariant='excavators';
function syncAzarovControl(){let c=$('azarovVariantControl');c.hidden=current.id!=='azarov';$('azarovVariantLabel').textContent=lang==='en'?'Special loops':'Loops especiais';let s=$('azarovVariant');s.options[0].textContent=lang==='en'?'Excavators':'Escavadeiras';s.options[1].textContent=lang==='en'?'Buses':'Ônibus';s.value=azarovVariant;s.onchange=()=>{azarovVariant=s.value;draw()};}
const azRegions=[
[7,[[14,0],[27,0],[27,34],[0,34],[0,12],[14,12]],[13,23]],
[8,[[27,0],[53,0],[53,34],[27,34]],[40,25]],
[9,[[53,0],[65,0],[65,12],[80,12],[80,34],[53,34]],[66,23]],
[4,[[0,34],[27,34],[27,47],[0,47]],[12,41]],
[4,[[14,61],[27,61],[27,74],[14,74]],[20,68]],
[5,[[27,34],[53,34],[53,74],[27,74]],[40,54]],
[6,[[53,34],[66,34],[66,47],[53,47]],[59.5,41]],
[6,[[53,61],[80,61],[80,74],[53,74]],[70,67]],
[1,[[0,74],[27,74],[27,112],[14,112],[14,99],[0,99]],[13,87]],
[2,[[27,74],[53,74],[53,112],[27,112]],[40,87]],
[3,[[53,74],[80,74],[80,99],[66,99],[66,112],[53,112]],[67,87]]];
function azBuilding(x,y,w,d){box(x,y,w,d,5,'#827967');poly([[x,y,5],[x+w/2,y,8],[x+w,y,5],[x+w,y+d,5],[x+w/2,y+d,8],[x,y+d,5]],'#666e65');}
function azExcavator(x,y){box(x-4,y-5,2,10,1,'#353a32');box(x+2,y-5,2,10,1,'#353a32');box(x-2,y-4,4,8,3,'#b89b40');box(x-2,y-4,2,3,5,'#647b75');poly([[x,y,4],[x+1,y,4],[x+5,y-5,8],[x+4,y-5,8]],'#c6a746');poly([[x+4,y-5,8],[x+5,y-5,8],[x+7,y-2,2],[x+6,y-2,2]],'#c6a746');box(x+5,y-2,3,2,2,'#88743c');}
function azBus(x,y,reverse){let a=reverse?y+4:y-4,b=reverse?y-4:y+4;box(x-1.8,Math.min(a,b),3.6,8,3,'#b39b42');poly([[x-1.8,a,3.1],[x+1.8,a,3.1],[x+1.8,a+(reverse?-1:1),3.1],[x-1.8,a+(reverse?-1:1),3.1]],'#465b57');poly([[x-1.8,b,3.1],[x-.7,b+(reverse?1:-1),3.1],[x+.4,b,3.1],[x+1.8,b+(reverse?1:-1),3.1]],'#615e43');}
function drawAzarov(){for(let [n,pts] of azRegions)poly(pts,'#435346','#9ba994');azBuilding(34,4,12,12);azBuilding(32,95,16,11);for(let [x,y] of [[27,34],[53,74]]){if(azarovVariant==='buses'){azBus(x-3,y-2,false);azBus(x+3,y+2,true)}else azExcavator(x,y)}if(showLandmarks()){text(40,10,9,'SHACK',13);text(40,100,9,'MAIN',13)}for(let [n,pts,c] of azRegions){let e=poly(pts,'#d9edf2','#d1dce0');e.setAttribute('fill-opacity','.04');e.setAttribute('stroke-dasharray','5 5');e.setAttribute('class','sector');e.dataset.region=n;e.setAttribute('tabindex','0');e.setAttribute('role','button');e.setAttribute('aria-label',nums?`${lang==='en'?'Region':'Região'} ${n}`:tr('Setor do mapa'));e.onclick=()=>choose(n);e.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();choose(n)}};if(nums)text(c[0],c[1],0,n,25)}}

const bloodRegions=[[7, [[75, 25], [150, 25], [150, 100], [25, 100], [25, 70], [75, 70]], [112, 66]], [8, [[150, 25], [265, 25], [265, 135], [150, 135]], [178, 65]], [9, [[265, 25], [290, 25], [290, 53], [355, 53], [355, 105], [265, 105]], [310, 78]], [4, [[25, 100], [150, 100], [150, 150], [25, 150]], [87, 109]], [4, [[90, 190], [150, 190], [150, 250], [90, 250]], [120, 224]], [5, [[150, 135], [265, 135], [265, 250], [150, 250]], [207, 153]], [6, [[265, 105], [305, 105], [305, 155], [283, 155], [283, 215], [355, 215], [355, 250], [265, 250]], [310, 233]], [1, [[25, 250], [150, 250], [150, 375], [25, 375]], [65, 290]], [2, [[150, 250], [265, 250], [265, 375], [150, 375]], [207, 267]], [3, [[265, 250], [355, 250], [355, 325], [265, 325]], [310, 300]]];
let bloodHill=5,bloodLoop='excavators';
function syncBloodControl(){ $('bloodControls').hidden=current.id!=='blood'; $('bloodHillLabel').textContent=lang==='en'?'Hill location':'Posição do Rei Leão'; $('bloodLoopLabel').textContent=lang==='en'?'Loop 3/6':'Loop 3/6';let h=$('bloodHill'),l=$('bloodLoop');h.value=bloodHill;l.value=bloodLoop;l.options[0].textContent=lang==='en'?'Excavator':'Escavadeira';l.options[1].textContent=lang==='en'?'Buses':'Ônibus';h.onchange=()=>{bloodHill=+h.value;draw()};l.onchange=()=>{bloodLoop=l.value;draw()};}
function bloodPoint(x,y){return [(x-25)*.25,(y-25)*.32]}
function drawBlood(){let q=bloodPoint;for(let [n,p] of bloodRegions)poly(p.map(a=>q(...a)),'#435346','#9ba994');let [sx,sy]=q(211,67),[mx,my]=q(174,288);azBuilding(sx,sy,12.25,18.56);azBuilding(mx,my,16.5,21.12);let [hx,hy]=q(...({1:[108,329],4:[69,126],5:[207,208]}[bloodHill]));for(let i=0;i<3;i++){let a=(bloodHill===4?5.1:9.5)*(1-i*.25),b=(bloodHill===4?4.5:9)*(1-i*.25);poly(Array.from({length:8},(_,j)=>[hx+a*Math.cos(j*Math.PI/4),hy+b*Math.sin(j*Math.PI/4),i*1.5]),['#56654a','#737b59','#969778'][i],'#899577')};function buses(x,y){azBus(x-3,y-2,false);azBus(x+3,y+2,true)}let [fx,fy]=q(122,125);buses(fx,fy);let [lx,ly]=q(280,261);if(bloodLoop==='buses')buses(lx,ly);else azExcavator(lx,ly);if(showLandmarks()){text(sx+6,sy+9,9,'SHACK',13);text(mx+8,my+10,9,'MAIN',13);text(hx,hy,4,lang==='en'?'HILL':'REI LEÃO',11)}for(let [n,p,c] of bloodRegions){let e=poly(p.map(a=>q(...a)),'#d9edf2','#d1dce0');e.setAttribute('fill-opacity','.04');e.setAttribute('stroke-dasharray','5 5');e.setAttribute('class','sector');e.dataset.region=n;e.setAttribute('tabindex','0');e.setAttribute('role','button');e.setAttribute('aria-label',nums?`${lang==='en'?'Region':'Região'} ${n}`:tr('Setor do mapa'));e.onclick=()=>choose(n);e.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();choose(n)}};if(nums)text(...q(...c),0,n,25)}if(nums)text(...q(285,129),0,6,25)}

const gasRegions=[[7, [[65, 25], [135, 25], [135, 138], [65, 138]], [100, 82]], [8, [[135, 25], [250, 25], [250, 138], [135, 138]], [192, 82]], [9, [[250, 25], [350, 25], [350, 138], [250, 138]], [300, 116]], [4, [[23, 138], [135, 138], [135, 252], [23, 252]], [79, 195]], [5, [[135, 138], [250, 138], [250, 252], [135, 252]], [192, 195]], [6, [[250, 138], [350, 138], [350, 252], [250, 252]], [300, 180]], [1, [[23, 252], [135, 252], [135, 375], [23, 375]], [79, 313]], [2, [[135, 252], [250, 252], [250, 375], [135, 375]], [182, 274]], [3, [[250, 252], [350, 252], [350, 320], [310, 320], [310, 375], [250, 375]], [320, 292]]];
let gasHill=56,gasLoop='excavators';
function syncGasControl(){ $('gasControls').hidden=current.id!=='gas';$('gasHillLabel').textContent=lang==='en'?'Hill location':'Posição do Rei Leão';$('gasLoopLabel').textContent='Loop 9/6';$('gasNote').textContent=lang==='en'?' Car piles and secondary scenery are illustrative.':' Pilhas de carros e obstáculos secundários: posições ilustrativas.';let h=$('gasHill'),l=$('gasLoop');h.value=gasHill;l.value=gasLoop;l.options[0].textContent=lang==='en'?'Excavator':'Escavadeira';l.options[1].textContent=lang==='en'?'Buses':'Ônibus';h.onchange=()=>{gasHill=+h.value;draw()};l.onchange=()=>{gasLoop=l.value;draw()};}
function gasPoint(x,y){return [(x-23)*.25,(y-25)*.32]}
function gasPile(x,y,X,Y){let dx=X-x,dy=Y-y,len=Math.hypot(dx,dy),n=Math.max(1,Math.round(len/3.8)),u=dx/len,v=dy/len;for(let i=0;i<n;i++){let a=x+dx*(i+.5)/n,b=y+dy*(i+.5)/n;for(let z of [0,1.5,3]){let pts=[[-1.7,-1],[1.7,-1],[1.7,1],[-1.7,1]].map(([s,t])=>[a+s*u-t*v,b+s*v+t*u,z+1.2]);poly(pts,['#77736a','#8b6550','#596b69'][((i+Math.round(z/1.5))%3)],'#303b37');}let pts=[[-.7,-.75],[.7,-.75],[.7,.75],[-.7,.75]].map(([s,t])=>[a+s*u-t*v,b+s*v+t*u,4.3]);poly(pts,'#394b4c','#64716a');}}
function drawGas(){let q=gasPoint;for(let [n,p] of gasRegions)poly(p.map(a=>q(...a)),'#435346','#9ba994');let [sx,sy]=q(274,45);azBuilding(sx,sy,13,15.68);let main=[[136,295],[215,295],[249,269],[249,323],[215,348],[136,348]].map(a=>q(...a));for(let i=0;i<main.length;i++){let a=main[i],b=main[(i+1)%main.length];if(visibleEdge(...a,...b))poly([[...a,0],[...b,0],[...b,6],[...a,6]],'#766c60');}poly(main.map(a=>[...a,6]),'#897d69');poly([[136,295],[153,321],[208,321],[249,269]].map(a=>[...q(...a),6.1]),'#a0927b');
for(let [x,y,X,Y] of [[44,160,41,228],[69,169,101,165],[65,207,105,202],[162,115,158,157],[172,146,198,146],[222,100,222,136],[282,204,294,190],[319,187,329,199],[294,226,293,250],[319,225,320,250]])gasPile(...q(x,y),...q(X,Y));
// Secondary scenery: illustrative only, fixed across landmark variants.
for(let [x,y,X,Y] of [[40,270,40,303],[91,345,118,345],[77,42,77,65],[106,113,124,113]])gasPile(...q(x,y),...q(X,Y));
function sceneryCar(x,y,a){let [cx,cy]=q(x,y),u=Math.cos(a),v=Math.sin(a);let shape=(w,d,z)=>[[-w,-d],[w,-d],[w,d],[-w,d]].map(([s,t])=>[cx+s*u-t*v,cy+s*v+t*u,z]);poly(shape(2.5,1.1,1.1),'#686e65','#35413c');poly(shape(1.05,.85,1.5),'#485657','#68736c');}
for(let [x,y,a] of [[111,279,.3],[49,350,1.2],[113,43,.15],[86,110,1.1],[181,48,.3],[157,229,0],[335,287,1.2]])sceneryCar(x,y,a);
for(let [x,y] of [[54,326],[119,321],[94,52],[122,95],[208,56],[151,213],[335,234]]){let [a,b]=q(x,y);for(let i=0;i<2;i++){let pts=Array.from({length:10},(_,j)=>[a+1.2*Math.cos(j*Math.PI/5),b+1.2*Math.sin(j*Math.PI/5),.7+i*.65]);poly(pts,'#414a43','#293630');}poly(Array.from({length:10},(_,j)=>[a+.5*Math.cos(j*Math.PI/5),b+.5*Math.sin(j*Math.PI/5),1.36]),'#252e29','#252e29');}
let [hx,hy]=q(...(gasHill===3?[291,285]:[247,217]));for(let i=0;i<3;i++){let a=7*(1-i*.25),b=8*(1-i*.25);poly(Array.from({length:8},(_,j)=>[hx+a*Math.cos(j*Math.PI/4),hy+b*Math.sin(j*Math.PI/4),i*1.5]),['#56654a','#737b59','#969778'][i],'#899577');}let [lx,ly]=q(317,145);if(gasLoop==='buses'){azBus(lx-3,ly-2,false);azBus(lx+3,ly+2,true)}else azExcavator(lx,ly);if(showLandmarks()){text(sx+6.5,sy+8,9,'SHACK',13);text(...q(186,333),8,'MAIN',13);text(hx,hy,4,lang==='en'?'HILL':'REI LEÃO',11);}for(let [n,p,c] of gasRegions){let e=poly(p.map(a=>q(...a)),'#d9edf2','#d1dce0');e.setAttribute('fill-opacity','.04');e.setAttribute('stroke-dasharray','5 5');e.setAttribute('class','sector');e.dataset.region=n;e.setAttribute('tabindex','0');e.setAttribute('role','button');e.setAttribute('aria-label',nums?`${lang==='en'?'Region':'Região'} ${n}`:tr('Setor do mapa'));e.onclick=()=>choose(n);e.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();choose(n)}};if(nums)text(...q(...c),0,n,25)}}

const yardRegions=[
[7,[[0,14],[25,14],[25,40],[0,40]],[6,20]],
[8,[[25,0],[57,0],[57,40],[25,40]],[30,8]],
[9,[[57,14],[76,14],[76,27],[90,27],[90,40],[57,40]],[69,32]],
[4,[[0,40],[25,40],[25,72],[0,72]],[5,65]],
[5,[[25,40],[57,40],[57,72],[25,72]],[41,45]],
[6,[[57,40],[90,40],[90,72],[57,72]],[75,52]],
[1,[[0,72],[25,72],[25,103],[13,103],[13,92],[0,92]],[10,82]],
[2,[[25,72],[57,72],[57,124],[25,124]],[41,81]],
[3,[[57,72],[90,72],[90,92],[75,92],[75,103],[57,103]],[79,87]]];
let yardHill=8,yardA='excavators',yardB='excavators';
function syncYardControl(){ $('yardControls').hidden=current.id!=='yard';$('yardHillLabel').textContent=lang==='en'?'Hill location':'Posição do Rei Leão';$('yardALabel').textContent='Loop 7/4';$('yardBLabel').textContent='Loop 6/3';$('yardNote').textContent=lang==='en'?' Secondary scenery is illustrative.':' Obstáculos secundários: posições ilustrativas.';let h=$('yardHill');h.value=yardHill;h.onchange=()=>{yardHill=+h.value;draw()};for(let [id,v,set] of [['yardA',yardA,x=>yardA=x],['yardB',yardB,x=>yardB=x]]){let e=$(id);e.value=v;e.options[0].textContent=lang==='en'?'Excavator':'Escavadeira';e.options[1].textContent=lang==='en'?'Buses':'Ônibus';e.onchange=()=>{set(e.value);draw()};}}
function drawYard(){let q=(x,y)=>[x-5,y-6];for(let [n,p] of yardRegions)poly(p.map(a=>q(...a)),'#435346','#9ba994');
for(let [x,y,X,Y] of [[3,76,3,87],[17,95,22,95],[31,5,45,5],[64,19,72,19],[84,32,84,38],[65,48,65,59],[30,88,30,105],[48,115,48,120],[62,95,70,95],[2,16,2,27],[21,47,21,55]])gasPile(...q(x,y),...q(X,Y));
for(let [x,y] of [[8,88],[21,78],[52,8],[68,36],[85,57],[84,84],[29,117],[51,86],[6,58]]){let [a,b]=q(x,y);box(a,b,4,2,1.2,'#74796c');box(a+1,b+.2,2,1.6,1.7,'#465859');}
for(let [x,y] of [[5,20],[20,85],[52,30],[61,65],[86,44],[33,113],[71,98]]){let [a,b]=q(x,y);for(let z of [1,2])poly(Array.from({length:10},(_,j)=>[a+1.4*Math.cos(j*Math.PI/5),b+1.4*Math.sin(j*Math.PI/5),z]),'#414a43','#293630');}
let [sx,sy]=q(33,51);azBuilding(sx,sy,16,16);
let [hx,hy]=q(...({7:[14,23],8:[42,22],2:[41,103]}[yardHill]));for(let i=0;i<3;i++)poly(Array.from({length:8},(_,j)=>[hx+7*(1-i*.25)*Math.cos(j*Math.PI/4),hy+9*(1-i*.25)*Math.sin(j*Math.PI/4),i*1.5]),['#56654a','#737b59','#969778'][i],'#899577');
for(let [x,y,v] of [[13,40,yardA],[73,74,yardB]]){let [a,b]=q(x,y);if(v==='buses'){azBus(a-3,b-2,false);azBus(a+3,b+2,true)}else azExcavator(a,b);}
// Diagonal industrial carrier, cabin and open metal body.
let [cx,cy]=q(13,55);let u=.78,v=-.625;function part(a,b,w,h,z,c){poly([[a,-w],[b,-w],[b,w],[a,w]].map(([s,t])=>[cx+s*u-t*v,cy+s*v+t*u,z]),c,'#343d35');}part(-10,10,2.5,0,1,'#41443a');part(-10,-4,3,0,4,'#9d8c43');part(-9,-5,2,0,4.2,'#50665d');part(-3,10,3,0,2,'#5c6255');for(let t of [-3,3])poly([[-3,t,2],[10,t,2],[10,t,5],[-3,t,5]].map(([s,t,z])=>[cx+s*u-t*v,cy+s*v+t*u,z]),'#626b5c');
if(showLandmarks()){text(sx+8,sy+8,9,'SHACK',13);text(hx,hy,4,lang==='en'?'HILL':'REI LEÃO',11);}
for(let [n,p,c] of yardRegions){let e=poly(p.map(a=>q(...a)),'#d9edf2','#d1dce0');e.setAttribute('fill-opacity','.04');e.setAttribute('stroke-dasharray','5 5');e.setAttribute('class','sector');e.dataset.region=n;e.setAttribute('tabindex','0');e.setAttribute('role','button');e.setAttribute('aria-label',nums?`${lang==='en'?'Region':'Região'} ${n}`:tr('Setor do mapa'));e.onclick=()=>choose(n);e.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();choose(n)}};if(nums)text(...q(...c),0,n,25);}}

const wretchedRegions=[
[7,[[14,0],[32,0],[32,36],[0,36],[0,16],[14,16]],[23,9]],
[8,[[32,0],[64,0],[64,36],[32,36]],[47,8]],
[9,[[64,0],[69,0],[69,16],[83,16],[83,31],[96,31],[96,36],[64,36]],[76,25]],
[4,[[0,36],[32,36],[32,72],[0,72]],[6,51]],
[5,[[32,36],[64,36],[64,72],[32,72]],[45,49]],
[6,[[64,36],[96,36],[96,72],[64,72]],[84,51]],
[1,[[0,72],[32,72],[32,106],[28,106],[28,90],[14,90],[14,77],[0,77]],[23,82]],
[2,[[32,72],[64,72],[64,106],[32,106]],[37,97]],
[3,[[64,72],[96,72],[96,90],[83,90],[83,106],[64,106]],[85,81]]];
let wretchedVariant='A';
const wretchedPatterns={A:{h:[[20,49]],b:[[49,24]],t:[[19,66]]},B:{h:[[8,27]],b:[[19,53],[49,24]]},C:{h:[[23,9]],b:[[19,53]],e:[[49,24]]},D:{h:[[56,26]],b:[[19,53]],e:[[56,46]]},E:{h:[[23,9],[49,97]],b:[[49,19]],t:[[19,64]]},F:{h:[[24,49]],b:[[22,70]],e:[[50,27]]},G:{e:[[23,64],[51,25]]}};
function syncWretchedControl(){let c=$('wretchedControls');c.hidden=current.id!=='wretched';$('wretchedLabel').textContent=lang==='en'?'Observed configuration':'Configuração observada';$('wretchedNote').textContent=lang==='en'?' Secondary scenery is illustrative.':' Obstáculos secundários: posições ilustrativas.';let s=$('wretchedVariant');s.value=wretchedVariant;s.onchange=()=>{wretchedVariant=s.value;draw()};}
function drawWretched(){let q=(x,y)=>[x-8,y+3];let pat=wretchedPatterns[wretchedVariant]||wretchedPatterns.A;for(let [n,p] of wretchedRegions)poly(p.map(a=>q(...a)),'#435346','#9ba994');
for(let [x,y] of [[4,40],[5,67],[35,12],[61,6],[76,31],[91,40],[88,65],[16,84],[35,102],[78,98],[92,83],[36,41],[7,20]]){let [a,b]=q(x,y);tree(a,b)}
for(let [x,y] of [[8,46],[11,58],[39,31],[66,39],[79,44],[90,55],[79,88],[57,103],[18,78]]){let [a,b]=q(x,y);box(a,b,2.5,2,1.4,'#777b70');}
for(let [x,y,X,Y] of [[3,38,3,46],[69,45,69,56],[84,62,92,62],[34,4,42,4],[17,87,24,87],[70,101,78,101]])gasPile(...q(x,y),...q(X,Y));
for(let [x,y] of [[9,34],[38,38],[77,58],[89,78],[34,89]]){let [a,b]=q(x,y);for(let z of [1,2])poly(Array.from({length:10},(_,j)=>[a+1.4*Math.cos(j*Math.PI/5),b+1.4*Math.sin(j*Math.PI/5),z]),'#414a43','#293630');}
azBuilding(...q(18,20),12,13);let main=[[40,62],[69,62],[69,89],[48,89],[48,83],[40,83]].map(a=>q(...a));for(let i=0;i<main.length;i++){let a=main[i],b=main[(i+1)%main.length];if(visibleEdge(...a,...b))poly([[...a,0],[...b,0],[...b,6],[...a,6]],'#766c60');}poly(main.map(a=>[...a,6]),'#897d69');poly([[40,62],[47,72],[69,72],[69,62]].map(a=>[...q(...a),6.2]),'#a0927b');
for(let [x,y] of pat.h||[]){let [a,b]=q(x,y);for(let i=0;i<3;i++)poly(Array.from({length:8},(_,j)=>[a+6*(1-i*.25)*Math.cos(j*Math.PI/4),b+6*(1-i*.25)*Math.sin(j*Math.PI/4),i*1.5]),['#56654a','#737b59','#969778'][i],'#899577');if(showLandmarks())text(a,b,4,lang==='en'?'HILL':'REI LEÃO',10);}
for(let [x,y] of pat.b||[]){let [a,b]=q(x,y);azBus(a-3,b-2,false);azBus(a+3,b+2,true)}for(let [x,y] of pat.e||[])azExcavator(...q(x,y));for(let [x,y] of pat.t||[]){let [a,b]=q(x,y);box(a-9,b-2,18,4,2,'#41443a');box(a-9,b-3,5,6,4,'#9d8c43');box(a-8,b-2,3,4,4.2,'#50665d');box(a-3,b-3,12,6,3,'#626b5c');}
if(showLandmarks()){text(...q(24,26),9,'SHACK',13);text(...q(55,73),8,'MAIN',13)}for(let [n,p,c] of wretchedRegions){let e=poly(p.map(a=>q(...a)),'#d9edf2','#d1dce0');e.setAttribute('fill-opacity','.04');e.setAttribute('stroke-dasharray','5 5');e.setAttribute('class','sector');e.dataset.region=n;e.setAttribute('tabindex','0');e.setAttribute('role','button');e.setAttribute('aria-label',nums?`${lang==='en'?'Region':'Região'} ${n}`:tr('Setor do mapa'));e.onclick=()=>choose(n);e.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();choose(n)}};if(nums)text(...q(...c),0,n,25);}}

// Fractured Cowshed: stepped western boundary, reference proportions.
const cowshedRegions=[
[7,[[0,0],[34,0],[34,31],[0,31]],[24,25]],
[8,[[34,0],[68,0],[68,31],[34,31]],[51,12]],
[9,[[68,0],[100,0],[100,31],[68,31]],[84,7]],
[4,[[0,31],[39,31],[39,65],[10,65],[10,44],[0,44]],[19,40]],
[5,[[39,31],[68,31],[68,65],[39,65]],[53,36]],
[6,[[68,31],[100,31],[100,65],[68,65]],[84,43]],
[1,[[10,65],[39,65],[39,100],[19,100],[19,81],[10,81]],[29,87]],
[2,[[39,65],[68,65],[68,100],[39,100]],[53,73]],
[3,[[68,65],[100,65],[100,100],[68,100]],[84,91]]];
let cowshedHill=9;
function syncCowshedControl(){ $('cowshedControls').hidden=current.id!=='cowshed';$('cowshedLabel').textContent=lang==='en'?'Hill location':'Posição do Rei Leão';$('cowshedNote').textContent=lang==='en'?'Secondary scenery is illustrative.':'Obstáculos secundários: posições ilustrativas.';let s=$('cowshedHill');s.value=cowshedHill;s.options[3].textContent=lang==='en'?'Absent':'Ausente';s.onchange=()=>{cowshedHill=+s.value;draw()};}
function drawCowshed(){let q=(x,y)=>[x-10,y+6];let b=(x,y,w,d,h,c)=>box(...q(x,y),w,d,h,c);for(let [n,p] of cowshedRegions)poly(p.map(a=>q(...a)),'#59543b','#a69b74');
// Corn rows, hay and fences: illustrative, kept clear of every hill spawn.
for(let [x,y] of [[38,17],[72,35],[23,70],[43,92],[89,87],[5,34],[57,6]])for(let i=0;i<4;i++)for(let j=0;j<3;j++){let [a,c]=q(x+i*1.6,y+j*2);poly([[a-.45,c,0],[a+.45,c,0],[a+.3,c,2.3],[a-.3,c,2.3]],'#b6a34f','#84753c');}
for(let [x,y] of [[30,8],[60,27],[14,49],[32,95],[94,44],[73,94]]){b(x,y,3,2,2,'#b6a05c');b(x+3.2,y,3,2,2,'#a99452');}
for(let [x,y] of [[3,5],[96,5],[96,36],[14,75],[22,97],[96,96]])tree(...q(x,y));
for(let [x,y,w] of [[36,3,12],[72,30,10],[12,64,8],[42,97,8],[88,96,7]])b(x,y,w,.8,2,'#887554');
azBuilding(...q(6,7),13,13);azBuilding(...q(43,42),22,22);
// Fixed tractor, long axis north-south.
b(25,48,7,15,2,'#a69a48');b(25,49,7,5,4,'#8c8748');b(26,50,5,3,4.3,'#53645a');for(let x of [23.5,31]){b(x,48,2.5,5,2.8,'#30332b');b(x,59,2,3,1.8,'#30332b');}b(27,55,3,7,3,'#b5a34c');
let h={9:[83,20],2:[53,86],36:[83,68]}[cowshedHill];if(h){let [x,y]=q(...h);for(let i=0;i<3;i++)poly(Array.from({length:8},(_,j)=>[x+8*(1-i*.25)*Math.cos(j*Math.PI/4),y+7*(1-i*.25)*Math.sin(j*Math.PI/4),i*1.5]),['#62634a','#81805a','#a29a70'][i],'#a29a70');if(showLandmarks())text(x,y,4,lang==='en'?'HILL':'REI LEÃO',11);}
if(showLandmarks()){text(...q(12.5,13.5),9,'SHACK',13);text(...q(54,53),9,'MAIN',13);text(...q(28,55),5,lang==='en'?'TRACTOR':'TRATOR',11);}
for(let [n,p,c] of cowshedRegions){let e=poly(p.map(a=>q(...a)),'#d9edf2','#d1dce0');e.setAttribute('fill-opacity','.04');e.setAttribute('stroke-dasharray','5 5');e.setAttribute('class','sector');e.dataset.region=n;e.setAttribute('tabindex','0');e.setAttribute('role','button');e.setAttribute('aria-label',nums?`${lang==='en'?'Region':'Região'} ${n}`:tr('Setor do mapa'));e.onclick=()=>choose(n);e.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();choose(n)}};if(nums)text(...q(...c),0,n,25);}}

// Rancid Abattoir: shared spawn slots, independent optional hill (schematic).
const abattoirRegions=[
[7,[[0,0],[29,0],[29,31],[0,31]],[8,9]],
[8,[[29,0],[61,0],[61,31],[29,31]],[46,15]],
[9,[[61,0],[89,0],[89,31],[61,31]],[76,25]],
[4,[[0,31],[49,31],[49,66],[14,66],[14,43],[0,43]],[19,37]],
[5,[[49,31],[74,31],[74,66],[49,66]],[62,48]],
[6,[[74,31],[100,31],[100,66],[74,66]],[87,43]],
[1,[[14,66],[49,66],[49,100],[25,100],[25,83],[14,83]],[30,74]],
[2,[[49,66],[74,66],[74,100],[49,100]],[65,75]],
[3,[[74,66],[100,66],[100,100],[74,100]],[88,93]]];
const abattoirVariants=['A1','A0','B1','B0','C1','C0'];let abattoirVariant='A1';
function syncAbattoirControl(){let s=$('abattoirVariant');$('abattoirControls').hidden=current.id!=='abattoir';$('abattoirLabel').textContent=lang==='en'?'Layout':'Configuração';$('abattoirNote').textContent=lang==='en'?'Illustrative scenery; some combinations are inferred.':'Cenário ilustrativo; algumas combinações são inferidas.';for(let o of s.options){let a=o.value[0],h=o.value[1]==='1';o.textContent=(a==='A'?'Cow Tree 7':a==='B'?'Cow Tree 1/2':lang==='en'?'Two harvesters':'Duas colheitadeiras')+' · '+(h?(lang==='en'?'Hill':'Rei Leão')+' 3/6':lang==='en'?'No hill':'Sem Rei Leão');}s.value=abattoirVariant;s.onchange=()=>{abattoirVariant=s.value;draw()};}
function drawAbattoir(){let q=(x,y)=>[x-10,y+6],b=(x,y,w,d,h,c)=>box(...q(x,y),w,d,h,c);for(let [n,p] of abattoirRegions)poly(p.map(a=>q(...a)),'#59543b','#a69b74');
for(let [x,y] of [[34,8],[49,22],[55,35],[64,56],[79,36],[78,88],[30,95],[4,34]])for(let i=0;i<4;i++)for(let j=0;j<3;j++){let [a,c]=q(x+i*1.6,y+j*2);poly([[a-.45,c,0],[a+.45,c,0],[a+.3,c,2.3],[a-.3,c,2.3]],'#b6a34f','#84753c');}
for(let [x,y] of [[35,28],[55,61],[94,39],[93,94],[18,76],[68,96]]){b(x,y,3,2,2,'#b6a05c');b(x+3.2,y,3,2,2,'#a99452');}
for(let [x,y] of [[3,4],[57,4],[85,4],[97,35],[17,69],[28,97],[97,97]])tree(...q(x,y));
for(let [x,y,w] of [[35,3,10],[55,32,9],[53,98,9],[77,97,7]])b(x,y,w,.8,2,'#887554');
azBuilding(...q(67,7),14,14);azBuilding(...q(23,36),23,25);
function harvest(x,y){b(x-7,y-6,12,12,3,'#a45237');b(x-6,y-5,6,10,7,'#b66b48');b(x-5,y-4,4,8,7.2,'#59645a');for(let d of [-8,6]){b(x-5,y+d,7,2,3,'#292724');b(x+3,y+d,3,2,2,'#292724');}poly([[...q(x+5,y-6),3],[...q(x+13,y-9),.4],[...q(x+13,y+9),.4],[...q(x+5,y+6),3]],'#b58b5e','#76583c');for(let i of [0,1,2])poly([[...q(x+6+i*2,y-6-i),2.7-i*.7],[...q(x+6+i*2,y+6+i),2.7-i*.7],[...q(x+6.4+i*2,y+6+i),2.7-i*.7],[...q(x+6.4+i*2,y-6-i),2.7-i*.7]],'#78583d');if(showLandmarks())text(...q(x,y),9,lang==='en'?'HARVESTER':'COLHEITADEIRA',11);}
function cow(x,y){b(x-1.5,y-1.5,3,3,9,'#765438');let [a,c]=q(x,y);for(let [dx,dy,z] of [[-4,-2,9],[3,-3,10],[0,4,9],[0,0,12]]){let p=P(a+dx,c+dy,z);el('circle',{cx:p[0],cy:p[1],r:iso?13:16,fill:'#666039',stroke:'#423d28'});}for(let dx of [-5,4]){b(x+dx,y-2,1,1,6,'#6d4c35');b(x+dx-.8,y-2,2.4,1.5,3,'#9b7561');}if(showLandmarks())text(a,c,14,'COW TREE',12);}
let a=abattoirVariant[0];(a==='A'?cow:harvest)(17,18);(a==='B'?cow:harvest)(46,85);
if(abattoirVariant[1]==='1'){let [x,y]=q(86,71);for(let i=0;i<3;i++)poly(Array.from({length:8},(_,j)=>[x+7*(1-i*.25)*Math.cos(j*Math.PI/4),y+10*(1-i*.25)*Math.sin(j*Math.PI/4),i*1.5]),['#62634a','#81805a','#a29a70'][i],'#a29a70');if(showLandmarks())text(x,y,4,lang==='en'?'HILL':'REI LEÃO',11);}
if(showLandmarks()){text(...q(74,14),9,'SHACK',13);text(...q(34,48),9,'MAIN',13);}
for(let [n,p,c] of abattoirRegions){let e=poly(p.map(a=>q(...a)),'#d9edf2','#d1dce0');e.setAttribute('fill-opacity','.04');e.setAttribute('stroke-dasharray','5 5');e.setAttribute('class','sector');e.dataset.region=n;e.setAttribute('tabindex','0');e.setAttribute('role','button');e.setAttribute('aria-label',nums?`${lang==='en'?'Region':'Região'} ${n}`:tr('Setor do mapa'));e.onclick=()=>choose(n);e.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();choose(n)}};if(nums)text(...q(...c),0,n,25);}}

const rottenRegions=[
[7,[[12,0],[29,0],[29,30],[0,30],[0,12],[12,12]],[23,5]],
[8,[[29,0],[70,0],[70,30],[29,30]],[49,15]],
[9,[[70,12],[85,12],[85,21],[100,21],[100,30],[70,30]],[94,26]],
[4,[[0,30],[29,30],[29,62],[0,62]],[14,46]],
[5,[[29,30],[70,30],[70,62],[29,62]],[49,38]],
[6,[[70,30],[100,30],[100,62],[70,62]],[86,39]],
[1,[[0,62],[29,62],[29,88],[14,88],[14,77],[0,77]],[10,69]],
[2,[[29,62],[70,62],[70,100],[29,100]],[49,91]],
[3,[[70,62],[100,62],[100,88],[85,88],[85,100],[70,100]],[91,79]]];
// Explicit layouts; first and fourth are schematic combinations of observed slots.
const rottenLayouts=[{cow:7,h:[12,23],hill:6},{cow:0,h:[12,9],hill:2},{cow:9,h:[12,23],hill:0},{cow:12,h:[23,9],hill:0}];
let rottenVariant=0;
function syncRottenControl(){let s=$('rottenVariant');$('rottenControls').hidden=current.id!=='rotten';$('rottenLabel').textContent=lang==='en'?'Layout':'Configuração';$('rottenNote').textContent=lang==='en'?'Illustrative scenery; A and D are inferred layouts.':'Cenário ilustrativo; A e D são combinações inferidas.';let names=lang==='en'?['A · Cow Tree 7 / Hill 6','B · Two harvesters / Hill 2','C · Cow Tree 9 / No hill','D · Cow Tree 1/2 / No hill']:['A · Cow Tree 7 / Rei Leão 6','B · Duas colheitadeiras / Rei Leão 2','C · Cow Tree 9 / Sem Rei Leão','D · Cow Tree 1/2 / Sem Rei Leão'];for(let i=0;i<names.length;i++)s.options[i].textContent=names[i];s.value=rottenVariant;s.onchange=()=>{rottenVariant=+s.value;draw()};}
function drawRotten(){let q=(x,y)=>[x-10,y+6],b=(x,y,w,d,h,c)=>box(...q(x,y),w,d,h,c);for(let [n,p] of rottenRegions)poly(p.map(a=>q(...a)),'#59543b','#a69b74');
for(let [x,y] of [[34,5],[49,5],[59,19],[34,33],[8,33],[8,48],[20,48],[34,56],[58,55],[75,34],[90,33],[88,67],[39,92],[55,92],[74,92]])for(let i=0;i<5;i++)for(let j=0;j<4;j++){let [a,c]=q(x+i*1.4,y+j*1.6);poly([[a-.45,c,0],[a+.45,c,0],[a+.3,c,2.3],[a-.3,c,2.3]],'#b6a34f','#84753c');}
for(let [x,y] of [[5,16],[17,3],[66,4],[97,24],[4,72],[97,85],[32,97],[82,97]])tree(...q(x,y));
for(let [x,y] of [[5,42],[60,7],[34,45],[92,58],[35,65]]){b(x,y,3,2,2,'#b6a05c');b(x+3.2,y,3,2,2,'#a99452');}
azBuilding(...q(43,45),13,13);
function harvest(x,y){b(x-7,y-6,12,12,3,'#a45237');b(x-6,y-5,6,10,7,'#b66b48');b(x-5,y-4,4,8,7.2,'#59645a');for(let d of [-8,6]){b(x-5,y+d,7,2,3,'#292724');b(x+3,y+d,3,2,2,'#292724');}poly([[...q(x+5,y-6),3],[...q(x+13,y-9),.4],[...q(x+13,y+9),.4],[...q(x+5,y+6),3]],'#b58b5e','#76583c');for(let i of [0,1,2])poly([[...q(x+6+i*2,y-6-i),2.7-i*.7],[...q(x+6+i*2,y+6+i),2.7-i*.7],[...q(x+6.4+i*2,y+6+i),2.7-i*.7],[...q(x+6.4+i*2,y-6-i),2.7-i*.7]],'#78583d');if(showLandmarks())text(...q(x,y),9,lang==='en'?'HARVESTER':'COLHEITADEIRA',11);}
function cow(x,y){b(x-1.5,y-1.5,3,3,9,'#765438');let [a,c]=q(x,y);for(let [dx,dy,z] of [[-4,-2,9],[3,-3,10],[0,4,9],[0,0,12]]){let p=P(a+dx,c+dy,z);el('circle',{cx:p[0],cy:p[1],r:iso?13:16,fill:'#666039',stroke:'#423d28'});}for(let dx of [-5,4]){b(x+dx,y-2,1,1,6,'#6d4c35');b(x+dx-.8,y-2,2.4,1.5,3,'#9b7561');}if(showLandmarks())text(a,c,14,'COW TREE',12);}
let layout=rottenLayouts[rottenVariant],slots={7:[19,20],9:[73,20],12:[28,78],23:[69,78]};if(layout.cow)cow(...slots[layout.cow]);for(let k of layout.h)harvest(...(k===9?[71,29]:slots[k]));if(layout.hill){let [x,y]=q(...(layout.hill===2?[49,75]:[86,53]));for(let i=0;i<3;i++)poly(Array.from({length:8},(_,j)=>[x+7*(1-i*.25)*Math.cos(j*Math.PI/4),y+8*(1-i*.25)*Math.sin(j*Math.PI/4),i*1.5]),['#62634a','#81805a','#a29a70'][i],'#a29a70');if(showLandmarks())text(x,y,4,lang==='en'?'HILL':'REI LEÃO',11);}if(showLandmarks())text(...q(49.5,51.5),9,'SHACK',13);
for(let [n,p,c] of rottenRegions){let e=poly(p.map(a=>q(...a)),'#d9edf2','#d1dce0');e.setAttribute('fill-opacity','.04');e.setAttribute('stroke-dasharray','5 5');e.setAttribute('class','sector');e.dataset.region=n;e.setAttribute('tabindex','0');e.setAttribute('role','button');e.setAttribute('aria-label',nums?`${lang==='en'?'Region':'Região'} ${n}`:tr('Setor do mapa'));e.onclick=()=>choose(n);e.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();choose(n)}};if(nums)text(...q(...c),0,n,25);}}

const thompsonRegions=[
[7,[[13,0],[40,0],[40,37],[13,37]],[20,28]],
[8,[[40,14],[64,14],[64,37],[40,37]],[45,19]],
[9,[[64,14],[86,14],[86,37],[64,37]],[82,17]],
[4,[[13,37],[33,37],[33,68],[0,68],[0,55],[13,55]],[23,49]],
[5,[[33,37],[67,37],[67,68],[33,68]],[50,52]],
[6,[[67,37],[86,37],[86,55],[100,55],[100,68],[67,68]],[79,48]],
[1,[[0,68],[33,68],[33,100],[0,100]],[8,94]],
[2,[[33,68],[67,68],[67,100],[33,100]],[50,72]],
[3,[[67,68],[100,68],[100,100],[67,100]],[91,92]]];
const thompsonLayouts=[1,1,9,9,0,0,3,3];let thompsonVariant=0;
function syncThompsonControl(){let s=$('thompsonVariant');$('thompsonControls').hidden=current.id!=='thompson';$('thompsonLabel').textContent=lang==='en'?'Layout':'Configuração';$('thompsonNote').textContent=lang==='en'?'Illustrative scenery; combinations inferred from observed positions.':'Cenário ilustrativo; combinações inferidas das posições observadas.';for(let i=0;i<8;i++){let h=thompsonLayouts[i];s.options[i].textContent=String.fromCharCode(65+i)+' · '+(i%2?(lang==='en'?'Harvester':'Colheitadeira'):'Cow Tree')+' / '+(h?(lang==='en'?'Hill ':'Rei Leão ')+h:(lang==='en'?'No hill':'Sem Rei Leão'));}s.value=thompsonVariant;s.onchange=()=>{thompsonVariant=+s.value;draw()};}
function drawThompson(){let q=(x,y)=>[x-10,y+6],b=(x,y,w,d,h,c)=>box(...q(x,y),w,d,h,c);for(let [n,p] of thompsonRegions)poly(p.map(a=>q(...a)),'#59543b','#a69b74');
for(let [x,y] of [[17,26],[35,42],[47,40],[55,58],[72,40],[87,59],[4,59],[22,91],[84,88]])for(let i=0;i<4;i++)for(let j=0;j<3;j++){let [a,c]=q(x+i*1.5,y+j*1.6);poly([[a-.45,c,0],[a+.45,c,0],[a+.3,c,2.3],[a-.3,c,2.3]],'#b6a34f','#84753c');}
for(let [x,y] of [[16,4],[37,4],[83,17],[4,64],[96,59],[4,96],[96,96]])tree(...q(x,y));
for(let [x,y] of [[20,42],[37,63],[73,54],[87,96]]){b(x,y,3,2,2,'#b6a05c');b(x+3.2,y,3,2,2,'#a99452');}
azBuilding(...q(20,7),14,14);azBuilding(...q(38,77),24,19);
function harvest(x,y){b(x-7,y-6,12,12,3,'#a45237');b(x-6,y-5,6,10,7,'#b66b48');b(x-5,y-4,4,8,7.2,'#59645a');for(let d of [-8,6]){b(x-5,y+d,7,2,3,'#292724');b(x+3,y+d,3,2,2,'#292724');}poly([[...q(x+5,y-6),3],[...q(x+13,y-9),.4],[...q(x+13,y+9),.4],[...q(x+5,y+6),3]],'#b58b5e','#76583c');for(let i of [0,1,2])poly([[...q(x+6+i*2,y-6-i),2.7-i*.7],[...q(x+6+i*2,y+6+i),2.7-i*.7],[...q(x+6.4+i*2,y+6+i),2.7-i*.7],[...q(x+6.4+i*2,y-6-i),2.7-i*.7]],'#78583d');if(showLandmarks())text(...q(x,y),9,lang==='en'?'HARVESTER':'COLHEITADEIRA',11);}
function cow(x,y){b(x-1.5,y-1.5,3,3,9,'#765438');let [a,c]=q(x,y);for(let [dx,dy,z] of [[-4,-2,9],[3,-3,10],[0,4,9],[0,0,12]]){let p=P(a+dx,c+dy,z);el('circle',{cx:p[0],cy:p[1],r:iso?13:16,fill:'#666039',stroke:'#423d28'});}for(let dx of [-5,4]){b(x+dx,y-2,1,1,6,'#6d4c35');b(x+dx-.8,y-2,2.4,1.5,3,'#9b7561');}if(showLandmarks())text(a,c,14,'COW TREE',12);}
let hill=thompsonLayouts[thompsonVariant];(thompsonVariant%2?harvest:cow)(hill===9?50:70,25);if(hill){let [x,y]=q(...(hill===9?[77,26]:hill===1?[19,81]:[77,72]));for(let i=0;i<3;i++)poly(Array.from({length:8},(_,j)=>[x+7*(1-i*.25)*Math.cos(j*Math.PI/4),y+8*(1-i*.25)*Math.sin(j*Math.PI/4),i*1.5]),['#62634a','#81805a','#a29a70'][i],'#a29a70');if(showLandmarks())text(x,y,4,lang==='en'?'HILL':'REI LEÃO',11);}if(showLandmarks()){text(...q(27,14),9,'SHACK',13);text(...q(50,86),9,'MAIN',13);}
for(let [n,p,c] of thompsonRegions){let e=poly(p.map(a=>q(...a)),'#d9edf2','#d1dce0');e.setAttribute('fill-opacity','.04');e.setAttribute('stroke-dasharray','5 5');e.setAttribute('class','sector');e.dataset.region=n;e.setAttribute('tabindex','0');e.setAttribute('role','button');e.setAttribute('aria-label',nums?`${lang==='en'?'Region':'Região'} ${n}`:tr('Setor do mapa'));e.onclick=()=>choose(n);e.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();choose(n)}};if(nums)text(...q(...c),0,n,25);}}

const tormentRegions=[
[7,[[14,0],[34,0],[34,34],[0,34],[0,18],[14,18]],[23,8]],
[8,[[34,0],[70,0],[70,34],[34,34]],[52,17]],
[9,[[70,0],[86,0],[86,18],[100,18],[100,34],[70,34]],[87,26]],
[4,[[0,34],[34,34],[34,67],[0,67]],[8,53]],
[5,[[34,34],[70,34],[70,67],[34,67]],[52,55]],
[6,[[70,34],[100,34],[100,67],[70,67]],[95,40]],
[1,[[0,67],[34,67],[34,100],[0,100]],[15,85]],
[2,[[34,67],[70,67],[70,100],[34,100]],[52,73]],
[3,[[70,67],[100,67],[100,84],[86,84],[86,100],[70,100]],[87,78]]];
const tormentLayouts=[{a:[32,53],b:[67,51],hill:[87,53]},{a:[32,68],b:[65,39],hill:[79,65]},{a:[32,68],cow:[65,41],hill:[10,36]},{a:[32,68],cow:[65,41],hill:[25,46]},{a:[32,68],b:[65,39],hill:[25,46]}];let tormentVariant=0;
function syncTormentControl(){let s=$('tormentVariant');$('tormentControls').hidden=current.id!=='torment';$('tormentLabel').textContent=lang==='en'?'Layout':'Configuração';$('tormentNote').textContent=lang==='en'?'Five observed layouts; secondary scenery is illustrative.':'Cinco configurações observadas; cenário secundário ilustrativo.';let h=['6','6/3','4/7','4','4'];for(let i=0;i<5;i++)s.options[i].textContent=String.fromCharCode(65+i)+' · '+(tormentLayouts[i].cow?'Cow Tree':lang==='en'?'Two harvesters':'Duas colheitadeiras')+' / '+(lang==='en'?'Hill ':'Rei Leão ')+h[i];s.value=tormentVariant;s.onchange=()=>{tormentVariant=+s.value;draw()};}
function drawTorment(){let q=(x,y)=>[x-10,y+6],b=(x,y,w,d,h,c)=>box(...q(x,y),w,d,h,c);for(let [n,p] of tormentRegions)poly(p.map(a=>q(...a)),'#59543b','#a69b74');
for(let [x,y] of [[40,7],[56,22],[74,8],[4,43],[43,43],[48,61],[91,31],[7,73],[22,92],[75,88],[91,73]])for(let i=0;i<4;i++)for(let j=0;j<3;j++){let [a,c]=q(x+i*1.5,y+j*1.6);poly([[a-.45,c,0],[a+.45,c,0],[a+.3,c,2.3],[a-.3,c,2.3]],'#b6a34f','#84753c');}
for(let [x,y] of [[16,3],[83,4],[97,21],[3,96],[82,96],[97,81]])tree(...q(x,y));
for(let [x,y] of [[38,28],[5,59],[58,96],[75,74]]){b(x,y,3,2,2,'#b6a05c');b(x+3.2,y,3,2,2,'#a99452');}
azBuilding(...q(19,17),12,12);azBuilding(...q(40,80),24,16);
function harvest(x,y){b(x-7,y-6,12,12,3,'#a45237');b(x-6,y-5,6,10,7,'#b66b48');b(x-5,y-4,4,8,7.2,'#59645a');for(let d of [-8,6]){b(x-5,y+d,7,2,3,'#292724');b(x+3,y+d,3,2,2,'#292724');}poly([[...q(x+5,y-6),3],[...q(x+13,y-9),.4],[...q(x+13,y+9),.4],[...q(x+5,y+6),3]],'#b58b5e','#76583c');for(let i of [0,1,2])poly([[...q(x+6+i*2,y-6-i),2.7-i*.7],[...q(x+6+i*2,y+6+i),2.7-i*.7],[...q(x+6.4+i*2,y+6+i),2.7-i*.7],[...q(x+6.4+i*2,y-6-i),2.7-i*.7]],'#78583d');if(showLandmarks())text(...q(x,y),9,lang==='en'?'HARVESTER':'COLHEITADEIRA',11);}
function cow(x,y){b(x-1.5,y-1.5,3,3,9,'#765438');let [a,c]=q(x,y);for(let [dx,dy,z] of [[-4,-2,9],[3,-3,10],[0,4,9],[0,0,12]]){let p=P(a+dx,c+dy,z);el('circle',{cx:p[0],cy:p[1],r:iso?13:16,fill:'#666039',stroke:'#423d28'});}for(let dx of [-5,4]){b(x+dx,y-2,1,1,6,'#6d4c35');b(x+dx-.8,y-2,2.4,1.5,3,'#9b7561');}if(showLandmarks())text(a,c,14,'COW TREE',12);}
let layout=tormentLayouts[tormentVariant];harvest(...layout.a);if(layout.b)harvest(...layout.b);if(layout.cow)cow(...layout.cow);let [x,y]=q(...layout.hill);for(let i=0;i<3;i++)poly(Array.from({length:8},(_,j)=>[x+6*(1-i*.25)*Math.cos(j*Math.PI/4),y+8*(1-i*.25)*Math.sin(j*Math.PI/4),i*1.5]),['#62634a','#81805a','#a29a70'][i],'#a29a70');if(showLandmarks()){text(x,y,4,lang==='en'?'HILL':'REI LEÃO',11);text(...q(25,23),9,'SHACK',13);text(...q(52,88),9,'MAIN',13);}
for(let [n,p,c] of tormentRegions){let e=poly(p.map(a=>q(...a)),'#d9edf2','#d1dce0');e.setAttribute('fill-opacity','.04');e.setAttribute('stroke-dasharray','5 5');e.setAttribute('class','sector');e.dataset.region=n;e.setAttribute('tabindex','0');e.setAttribute('role','button');e.setAttribute('aria-label',nums?`${lang==='en'?'Region':'Região'} ${n}`:tr('Setor do mapa'));e.onclick=()=>choose(n);e.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();choose(n)}};if(nums)text(...q(...c),0,n,25);}}
// Disturbed Ward: approved preview coordinates; one illustrative scenery layout.
const disturbedRegions=[
[7,[[68,100],[104,100],[104,136],[68,136]],[86,120]],
[8,[[104,28],[176,28],[176,136],[104,136]],[140,82]],
[9,[[176,64],[248,64],[248,136],[176,136]],[212,78]],
[4,[[32,136],[104,136],[104,244],[32,244]],[68,166]],
[5,[[104,136],[212,136],[212,244],[104,244]],[158,190]],
[6,[[212,136],[284,136],[284,208],[212,208]],[248,172]],
[1,[[68,244],[104,244],[104,280],[68,280]],[86,263]],
[2,[[104,244],[212,244],[212,280],[104,280]],[158,263]],
[3,[[212,208],[284,208],[284,280],[212,280]],[248,244]]];
function drawDisturbed(){
 const q=(x,y)=>[(x-158)*.38+40,(y-154)*.38+56], b=(x,y,w,d,h,c)=>box(...q(x,y),w*.38,d*.38,h,c);
 const shape=(pts,z=0)=>pts.map(([x,y])=>[...q(x,y),z]);
 for(const [n,p] of disturbedRegions)poly(shape(p),n%2?'#594b5b':'#514553','#9c899f');
 function line(x,y,z,X,Y,Z,c,w){let a=P(...q(x,y),z),d=P(...q(X,Y),Z);el('line',{x1:a[0],y1:a[1],x2:d[0],y2:d[1],stroke:c,'stroke-width':w,'stroke-linecap':'round'});}
 for(const [x,y] of [[76,109],[113,38],[165,42],[117,110],[163,120],[185,73],[239,73],[42,145],[42,232],[96,151],[112,232],[203,146],[275,145],[274,197],[222,218],[274,268],[75,252],[112,270],[201,270]]){
  if(iso){line(x,y,0,x,y,13,'#94877d',2.5);for(let i=0;i<4;i++)line(x,y,5+i*2,x+(i%2?5:-5),y+2,7+i*2,'#94877d',1.2);}
  else {let a=P(...q(x,y));el('circle',{cx:a[0],cy:a[1],r:2.8,fill:'#918178',stroke:'#51453e'});for(let i=0;i<4;i++)line(x,y,0,x+5*Math.cos(i*1.57+.4),y+5*Math.sin(i*1.57+.4),0,'#94877d',1);}
 }
 for(const [x,y] of [[121,55],[184,115],[49,155],[260,153],[230,256],[126,251]]){b(x,y,18,3,3,'#a49a92');b(x,y,3,15,4,'#8b817c');b(x+15,y+8,3,7,2,'#9b8f88');}
 for(const [x,y] of [[146,100],[53,220],[252,188],[253,222],[178,251]])for(let i=0;i<4;i++)b(x+i*4,y+(i%2),3.8,3,1.8,'#999092');
 for(const [x,y] of [[90,130],[152,35],[196,125],[38,188],[116,143],[200,232],[270,178],[218,268],[91,270],[153,251]])poly(shape([[x-3,y],[x,y-4],[x+5,y-2],[x+4,y+3],[x-2,y+4]],1),'#817982','#b1a4ae');
 for(const [x,y] of [[80,125],[132,42],[158,112],[232,120],[45,176],[89,233],[119,223],[198,157],[264,162],[239,202],[262,253],[78,273],[143,270],[190,260]])for(let i=0;i<3;i++)line(x+i*3,y,0,x+i*3+(i-1)*2,y-3,1.4,'#92906a',1.2);
 // Greenhouse fixed at the marked lower-middle position of sector 4.
 b(53,199,55,17,.5,'#354b40');for(let x=53;x<=108;x+=11){b(x,199,1,1,4,'#8da997');b(x,215,1,1,4,'#8da997');line(x,199,4,x,216,4,'#8da997',1.5);}line(53,199,4,108,199,4,'#8da997',2);line(53,216,4,108,216,4,'#8da997',2);for(let x=56;x<106;x+=8)b(x,201,5,4,2,'#637d49');
 // Main footprint follows the approved irregular plan, with rounded upper-left wing.
 const main=[[132,180],[124,176],[120,169],[120,162],[124,155],[132,151],[140,152],[146,155],[151,159],[174,159],[190,175],[190,211],[177,226],[143,226],[130,213],[130,180]];
 for(let i=0;i<main.length;i++){let a=main[i],d=main[(i+1)%main.length];if(iso&&visibleEdge(...q(...a),...q(...d)))poly([ [...q(...a),0],[...q(...d),0],[...q(...d),10],[...q(...a),10]],'#786c69');}poly(shape(main,10),'#aa9b91','#e1d4c6');line(151,159,10,151,180,10,'#71645e',1);line(132,180,10,188,180,10,'#71645e',1);
 azBuilding(...q(197,86),11.4,9.9);
 if(showLandmarks()){text(...q(160,213),11,'MAIN',13);text(...q(212,121),9,'SHACK',12);text(...q(80,217),5,lang==='en'?'GREENHOUSE':'FLORICULTURA',10);}
 for(const [n,p,c] of disturbedRegions){let e=poly(shape(p),'#d9edf2','#d1dce0');e.setAttribute('fill-opacity','.04');e.setAttribute('stroke-dasharray','5 5');e.setAttribute('class','sector');e.dataset.region=n;e.setAttribute('tabindex','0');e.setAttribute('role','button');e.setAttribute('aria-label',nums?`${lang==='en'?'Region':'Região'} ${n}`:tr('Setor do mapa'));e.onclick=()=>choose(n);e.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();choose(n)}};if(nums)text(...q(...c),0,n,25);}
}

// Chapel: reference footprint and one illustrative circus configuration.
const chapelRegions=[
[7,[[22,104],[67,104],[67,58],[119,58],[119,122],[22,122]],[93,87]],
[8,[[119,15],[187,15],[187,122],[119,122]],[153,69]],
[9,[[187,15],[257,15],[257,58],[300,58],[300,122],[187,122]],[225,25]],
[4,[[22,122],[79,122],[79,235],[22,235]],[50,179]],
[5,[[79,122],[187,122],[187,235],[79,235]],[136,171]],
[6,[[187,122],[300,122],[300,143],[257,143],[257,235],[187,235]],[222,180]],
[1,[[22,235],[79,235],[79,329],[22,329]],[50,282]],
[2,[[79,235],[165,235],[165,375],[79,375]],[124,291]],
[3,[[165,235],[219,235],[219,375],[165,375]],[198,289]]];
function drawChapel(){
 const q=(x,y)=>[(x-161)*.30+40,(y-195)*.30+56], b=(x,y,w,d,h,c)=>box(...q(x,y),w*.30,d*.30,h,c), shape=(pts,z=0)=>pts.map(([x,y])=>[...q(x,y),z]);
 function line(x,y,z,X,Y,Z,c,w){let a=P(...q(x,y),z),d=P(...q(X,Y),Z);el('line',{x1:a[0],y1:a[1],x2:d[0],y2:d[1],stroke:c,'stroke-width':w,'stroke-linecap':'round'});}
 for(const [n,p] of chapelRegions)poly(shape(p),n%2?'#594b5b':'#514553','#9c899f');
 for(const [x,y] of [[75,67],[110,110],[128,25],[176,25],[128,105],[176,105],[196,87],[288,68],[290,112],[30,132],[30,224],[70,215],[87,130],[180,225],[248,150],[248,224],[30,245],[70,320],[88,365],[155,365],[210,245],[210,365]]){
 if(iso){line(x,y,0,x,y,13,'#94877d',2.5);for(let i=0;i<4;i++)line(x,y,5+i*2,x+(i%2?5:-5),y+2,7+i*2,'#94877d',1.2);}else{let a=P(...q(x,y));el('circle',{cx:a[0],cy:a[1],r:2.8,fill:'#918178',stroke:'#51453e'});for(let i=0;i<4;i++)line(x,y,0,x+5*Math.cos(i*1.57+.4),y+5*Math.sin(i*1.57+.4),0,'#94877d',1);}}
 for(const [x,y] of [[133,40],[265,78],[35,145],[230,195],[35,255],[187,315]]){b(x,y,18,3,3,'#a49a92');b(x,y,3,15,4,'#8b817c');b(x+15,y+8,3,7,2,'#9b8f88');}
 for(const [x,y] of [[80,99],[145,91],[265,115],[35,205],[207,150],[37,306],[185,350]])for(let i=0;i<4;i++)b(x+i*4,y+(i%2),3.8,3,1.8,'#999092');
 for(const [x,y] of [[105,70],[160,38],[250,105],[65,195],[195,205],[245,175],[65,295],[100,355],[202,270]]){poly(shape([[x-3,y],[x,y-4],[x+5,y-2],[x+4,y+3],[x-2,y+4]],1),'#817982','#b1a4ae');for(let i=0;i<3;i++)line(x+i*3,y+7,0,x+i*3+(i-1)*2,y+4,1.4,'#92906a',1.2);}
 b(98,133,76,84,10,'#aa9b91');line(136,133,10,136,217,10,'#71645e',1);line(98,175,10,174,175,10,'#71645e',1);
 azBuilding(...q(210,35),9,7.8);
 // Circus tents with peaked striped roofs, wagon, props and lights.
 for(const [x,y] of [[106,261],[156,266],[109,312]]){b(x-10,y-10,20,20,4,'#984e49');let corners=[[x-10,y-10],[x+10,y-10],[x+10,y+10],[x-10,y+10]];for(let i=0;i<4;i++)poly([ ...shape([corners[i],corners[(i+1)%4]],4),[...q(x,y),7]],i%2?'#c99c69':'#a64e49','#d6a18a');}
 b(145,290,22,34,5,'#895b45');line(150,293,5,150,321,5,'#c8a477',2);line(162,293,5,162,321,5,'#c8a477',2);b(140,295,4,7,1.5,'#302a29');b(167,311,4,7,1.5,'#302a29');b(120,273,7,4,2,'#b19a79');b(104,290,8,4,2,'#b19a79');
 if(iso){for(const [x,y] of [[96,251],[170,251],[170,330],[96,330]])line(x,y,0,x,y,9,'#8f7962',1.5);for(const [a,c] of [[[96,251],[170,251]],[[170,251],[170,330]],[[170,330],[96,330]]]){line(...a,9,...c,9,'#a99070',1);for(let i=1;i<6;i++){let p=P(...q(a[0]+(c[0]-a[0])*i/6,a[1]+(c[1]-a[1])*i/6),8.7);el('circle',{cx:p[0],cy:p[1],r:1.5,fill:i%2?'#e4b66d':'#c75e4e'});}}}
 if(showLandmarks()){text(...q(136,202),11,'MAIN',13);text(...q(225,78),9,'SHACK',12);text(...q(132,345),2,lang==='en'?'CIRCUS':'CIRCO',11);}
 for(const [n,p,c] of chapelRegions){let e=poly(shape(p),'#d9edf2','#d1dce0');e.setAttribute('fill-opacity','.04');e.setAttribute('stroke-dasharray','5 5');e.setAttribute('class','sector');e.dataset.region=n;e.setAttribute('tabindex','0');e.setAttribute('role','button');e.setAttribute('aria-label',nums?`${lang==='en'?'Region':'Região'} ${n}`:tr('Setor do mapa'));e.onclick=()=>choose(n);e.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();choose(n)}};if(nums)text(...q(...c),0,n,25);}
}
const paleRegions=[
[7,[[44,40],[100,40],[100,120],[25,120],[25,100],[44,100]],[70,51]],
[8,[[100,20],[187,20],[187,120],[100,120]],[143,70]],
[9,[[187,20],[275,20],[275,120],[187,120]],[231,70]],
...[[4,25,100,120,217,62,187],[5,100,187,120,217,143,170],[6,187,275,120,217,231,185],[1,25,100,217,330,62,283],[2,100,187,217,330,140,283],[3,187,275,217,330,246,283]].map(([n,x,X,y,Y,c,d])=>[n,[[x,y],[X,y],[X,Y],[x,Y]],[c,d]])];
function drawPale(){
 const q=(x,y)=>[(x-150)*.34+40,(y-175)*.34+56],shape=(p,z=0)=>p.map(([x,y])=>[...q(x,y),z]),b=(x,y,w,d,h,c)=>box(...q(x,y),w*.34,d*.34,h,c);
 const line=(x,y,z,X,Y,Z,c,w)=>{let a=P(...q(x,y),z),d=P(...q(X,Y),Z);el('line',{x1:a[0],y1:a[1],x2:d[0],y2:d[1],stroke:c,'stroke-width':w,'stroke-linecap':'round'});};
 for(const [n,p] of paleRegions)poly(shape(p),n%2?'#59513d':'#625941','#a99b7e');
 for(const [x,y] of [[49,48],[90,109],[111,32],[175,34],[112,105],[172,108],[200,35],[264,34],[263,108],[34,155],[35,205],[91,205],[111,132],[177,135],[112,205],[176,204],[265,170],[200,205],[35,230],[90,230],[35,318],[90,318],[112,318],[154,305],[234,230],[265,318]]){
 if(iso){line(x,y,0,x,y,12,'#777d50',5);for(let i=0;i<4;i++){let d=i%2?8:-8;line(x,y,5+i*1.7,x+d,y+3,8+i*1.7,'#92966a',2.4);line(x+d,y+3,8+i*1.7,x+d*1.4,y+1,10+i*1.7,'#92966a',1.2);}}else{let a=P(...q(x,y));el('circle',{cx:a[0],cy:a[1],r:4,fill:'#777d50',stroke:'#a3a17a'});for(let i=0;i<5;i++)line(x,y,0,x+8*Math.cos(i*1.26),y+8*Math.sin(i*1.26),0,'#898e62',2);}}
 for(const [x,y] of [[120,45],[235,92],[43,174],[153,195],[249,202],[48,245],[125,240],[249,300]]){b(x,y,9,8,3,'#766047');b(x+10,y+3,6,6,2,'#927b5b');}
 for(const [x,y] of [[150,35],[210,94],[80,165],[155,145],[225,200],[80,300],[120,300],[260,250]])for(let i=0;i<3;i++){let a=P(...q(x+i*5,y+(i%2)*4),2);el('circle',{cx:a[0],cy:a[1],r:3.4,fill:'#65523b',stroke:'#b09a76'});}
 for(const [x,y] of [[125,94],[250,45],[42,200],[160,125],[205,170],[50,310],[155,320],[260,275]])poly(shape([[x-5,y],[x,y-5],[x+6,y-2],[x+5,y+5],[x-3,y+4]],1),'#8d8b76','#b6b39c');
 for(const [x,y] of [[135,110],[250,105],[115,185],[70,255],[245,315]]){poly(shape([[x,y-12],[x+4,y-6],[x+4,y+6],[x,y+12],[x-4,y+6],[x-4,y-6]],1),'#8e785a','#c0ab88');line(x-3,y,1,x+3,y,1,'#403c30',2);}
 azBuilding(...q(55,57),10.2,8.8);
 // Secondary boat, reduced and moved right as approved.
 poly(shape([[52,132],[83,132],[92,136],[97,140],[92,146],[83,148],[52,148],[49,140]],2),'#74604a','#c9ad85');b(68,134,11,12,4,'#94836a');line(74,140,4,74,140,8,'#b2a18b',2);line(74,140,8,59,130,3,'#b2a18b',1.5);
 // Pier raised on timber supports.
 for(const x of [192,214,240,264])for(const y of [124,155])b(x,y,2,2,5,'#40372d');b(190,122,76,35,5,'#75644e');for(let x=197;x<266;x+=7)line(x,123,5,x,156,5,'#4b4135',1);for(const x of [192,240]){b(x,123,24,2,7,'#8d795d');b(x,154,24,2,7,'#8d795d');}b(222,127,14,8,7,'#854e42');for(const [x,y] of [[202,132],[210,132],[252,146]]){let a=P(...q(x,y),6);el('circle',{cx:a[0],cy:a[1],r:4,fill:'#554739',stroke:'#ae9875'});}
 const hull=[[165,218],[225,218],[225,280],[215,288],[195,292],[175,288],[165,280]];poly(shape(hull,0),'#544638');for(let i=0;i<hull.length;i++){let a=hull[i],d=hull[(i+1)%hull.length];if(iso&&visibleEdge(...q(...a),...q(...d)))poly([...shape([a,d],0),...shape([d,a],5)],'#655542');}poly(shape(hull,5),'#89765d','#d1bda0');b(174,226,42,37,9,'#655542');line(195,226,9,195,263,9,'#b8a58a',1.5);
 if(showLandmarks()){text(...q(70,98),2,'SHACK',12);text(...q(74,164),1,lang==='en'?'BOAT':'BARCO',11);text(...q(228,145),8,'PIER',12);text(...q(195,258),10,'MAIN',13);}
 for(const [n,p,c] of paleRegions){let e=poly(shape(p),'#d9edf2','#d1dce0');e.setAttribute('fill-opacity','.04');e.setAttribute('stroke-dasharray','5 5');e.setAttribute('class','sector');e.dataset.region=n;e.setAttribute('tabindex','0');e.setAttribute('role','button');e.setAttribute('aria-label',nums?`${lang==='en'?'Region':'Região'} ${n}`:tr('Setor do mapa'));e.onclick=()=>choose(n);e.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();choose(n)}};if(nums)text(...q(...c),0,n,25);}
}

const grimRegions=[
[7,[[22,20],[100,20],[100,112],[22,112]],[46,75]],
[8,[[100,20],[134,20],[134,60],[167,60],[167,20],[201,20],[201,112],[100,112]],[151,103]],
[9,[[201,20],[278,20],[278,112],[201,112]],[239,70]],
[4,[[22,112],[100,112],[100,200],[22,200]],[61,158]],
[5,[[100,112],[201,112],[201,200],[100,200]],[150,158]],
[6,[[201,112],[278,112],[278,200],[201,200]],[240,139]],
[1,[[22,200],[100,200],[100,334],[57,334],[57,246],[22,246]],[78,253]],
[2,[[100,200],[198,200],[198,334],[100,334]],[138,242]],
[3,[[198,200],[278,200],[278,246],[216,246],[216,334],[198,334]],[241,223]]];
function drawGrim(){
 const q=(x,y)=>[(x-150)*.34+40,(y-175)*.34+56],shape=(p,z=0)=>p.map(([x,y])=>[...q(x,y),z]),b=(x,y,w,d,h,c)=>box(...q(x,y),w*.34,d*.34,h,c);
 const line=(x,y,z,X,Y,Z,c,w)=>{let a=P(...q(x,y),z),d=P(...q(X,Y),Z);el('line',{x1:a[0],y1:a[1],x2:d[0],y2:d[1],stroke:c,'stroke-width':w,'stroke-linecap':'round'});};
 for(const [n,p] of grimRegions)poly(shape(p),n%2?'#59513d':'#625941','#a99b7e');
 for(const [x,y] of [[32,32],[90,30],[110,32],[120,95],[180,35],[190,95],[215,32],[265,32],[265,100],[32,125],[90,125],[32,190],[90,190],[110,125],[190,125],[110,190],[190,190],[215,125],[265,125],[265,190],[32,215],[65,320],[90,320],[110,320],[185,320],[205,320],[265,215]]){
 if(iso){line(x,y,0,x,y,12,'#777d50',5);for(let i=0;i<4;i++){let d=i%2?8:-8;line(x,y,5+i*1.7,x+d,y+3,8+i*1.7,'#92966a',2.4);line(x+d,y+3,8+i*1.7,x+d*1.4,y+1,10+i*1.7,'#92966a',1.2);}}else{let a=P(...q(x,y));el('circle',{cx:a[0],cy:a[1],r:4,fill:'#777d50',stroke:'#a3a17a'});for(let i=0;i<5;i++)line(x,y,0,x+8*Math.cos(i*1.26),y+8*Math.sin(i*1.26),0,'#898e62',2);}}
 for(const [x,y] of [[42,85],[220,85],[50,140],[155,140],[250,205],[70,270],[180,300]]){b(x,y,9,8,3,'#766047');b(x+10,y+3,6,6,2,'#927b5b');}
 for(const [x,y] of [[45,40],[230,55],[50,175],[155,180],[235,130],[80,300]])for(let i=0;i<3;i++){let a=P(...q(x+i*5,y+(i%2)*4),2);el('circle',{cx:a[0],cy:a[1],r:3.4,fill:'#65523b',stroke:'#b09a76'});}
 for(const [x,y] of [[65,45],[250,90],[70,150],[180,150],[220,215],[80,315],[185,310]])poly(shape([[x-5,y],[x,y-5],[x+6,y-2],[x+5,y+5],[x-3,y+4]],1),'#8d8b76','#b6b39c');
 for(const [x,y] of [[45,100],[260,70],[125,165],[75,240],[195,305]]){poly(shape([[x,y-12],[x+4,y-6],[x+4,y+6],[x,y+12],[x-4,y+6],[x-4,y-6]],1),'#8e785a','#c0ab88');line(x-3,y,1,x+3,y,1,'#403c30',2);}
 azBuilding(...q(136,72),10.2,8.8);
 // Pier, rotated vertically.
 for(const x of [78,96])for(const y of [45,68,92,118])b(x,y,2,2,5,'#40372d');b(77,44,20,76,5,'#75644e');for(let y=49;y<120;y+=7)line(78,y,5,96,y,5,'#4b4135',1);for(const y of [46,94]){b(78,y,2,23,7,'#8d795d');b(95,y,2,23,7,'#8d795d');}b(82,74,10,12,7,'#854e42');
 // Raised secondary fishing cabin, diagonal footprint and netting.
 const cabin=[[241,153],[259,171],[241,189],[223,171]];for(const [x,y] of cabin)b(x-1,y-1,2,2,9,'#40372d');poly(shape(cabin,5),'#625443','#c0ad8e');for(let i=0;i<5;i++)line(230+i*3,164+i*3,5,241+i*3,175+i*3,5,'#9c876b',1);for(let i=0;i<4;i++){let a=cabin[i],d=cabin[(i+1)%4];line(...a,9,...d,9,'#8d795d',2);if(i<2)poly([...shape([a,d],9),...shape([d,a],5)],'#8c8874','#b5a58b');}for(let i=0;i<4;i++)b(237,189+i*2,8,2,4-i,'#85735b');
 b(102,202,72,86,10,'#89765d');line(138,202,10,138,288,10,'#544638',1.8);line(102,245,10,174,245,10,'#544638',1.8);b(124,288,28,9,3,'#75644e');
 if(showLandmarks()){text(...q(151,65),9,'SHACK',12);text(...q(65,39),2,'PIER',12);text(...q(241,193),9,lang==='en'?'CABIN':'CABANA',11);text(...q(138,273),11,'MAIN',13);}
 for(const [n,p,c] of grimRegions){let e=poly(shape(p),'#d9edf2','#d1dce0');e.setAttribute('fill-opacity','.04');e.setAttribute('stroke-dasharray','5 5');e.setAttribute('class','sector');e.dataset.region=n;e.setAttribute('tabindex','0');e.setAttribute('role','button');e.setAttribute('aria-label',nums?`${lang==='en'?'Region':'Região'} ${n}`:tr('Setor do mapa'));e.onclick=()=>choose(n);e.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();choose(n)}};if(nums)text(...q(...c),0,n,25);}
}

function drawLery(){
 const q=(x,y)=>[(x-130)*.255+40,(y-215)*.255+56],shape=(p,z=0)=>p.map(([x,y])=>[...q(x,y),z]),rect=(x,y,w,h)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h]],b=(x,y,w,d,h,c)=>box(...q(x,y),w*.255,d*.255,h,c);
 const floor=(p,c)=>poly(shape(p),c,'#9baeb4');
 floor(rect(15,10,230,410),'#35464c');
 const rooms=[[27,22,58,54],[101,22,58,54],[175,22,58,54],[27,88,58,54],[175,88,58,54],[27,154,58,54],[101,154,58,54],[175,154,58,54],[27,220,58,124],[27,358,58,50],[101,358,132,50],[135,255,57,57]];
 const main=[[101,76],[159,76],[175,90],[175,140],[159,154],[101,154],[85,140],[85,90]];
 const wings=[[[101,224],[156,224],[156,238],[116,238],[116,274],[101,274]],[[175,224],[233,224],[233,274],[217,274],[217,238],[175,238]],[[101,292],[116,292],[116,326],[156,326],[156,344],[101,344]],[[217,292],[233,292],[233,344],[175,344],[175,326],[217,326]]];
 const wall=(a,d)=>{let dx=d[0]-a[0],dy=d[1]-a[1],len=Math.hypot(dx,dy),nx=-dy/len*1.5,ny=dx/len*1.5;let p=[[a[0]+nx,a[1]+ny],[d[0]+nx,d[1]+ny],[d[0]-nx,d[1]-ny],[a[0]-nx,a[1]-ny]];if(iso)poly([...shape([a,d]),...shape([d,a],3)],'#65767b','#87999e');poly(shape(p,iso?3:0),'#a0afb2','#83969b');};
 const walls=p=>p.forEach((a,i)=>{let d=p[(i+1)%p.length];if(i===2){let m=t=>[a[0]+(d[0]-a[0])*t,a[1]+(d[1]-a[1])*t];wall(a,m(.35));wall(m(.65),d);}else wall(a,d);});
 for(const r of rooms)floor(rect(...r),'#52666d');for(const p of wings)floor(p,'#52666d');floor(main,'#65777d');
 for(const r of rooms)walls(rect(...r));for(const p of wings)walls(p);walls(main);walls(rect(15,10,230,410));
 function bed(x,y){b(x,y,23,12,2,'#a5b1ae');b(x+1,y+1,6,10,2.5,'#d5d9d5');b(x+25,y,6,8,4,'#788c89');}
 function desk(x,y){b(x,y,18,8,3,'#827c70');b(x+5,y+10,7,7,2,'#8c9b9c');}
 function cabinet(x,y){b(x,y,7,17,5,'#a2aaa7');}
 for(const [x,y] of [[36,52],[183,52],[35,119],[182,119],[36,177],[110,177],[184,177],[36,260],[36,310],[35,391],[188,389]])bed(x,y);
 for(const [x,y] of [[110,49],[180,28],[38,230],[185,245],[111,381]])desk(x,y);
 for(const [x,y] of [[76,25],[150,25],[224,25],[76,91],[224,91],[76,157],[150,157],[224,157],[76,290],[224,360]])cabinet(x,y);
 for(const x of [139,181])for(const y of [260,277,294])b(x,y,7,13,5,'#847d6b');
 poly(shape(Array.from({length:24},(_,i)=>[130+20*Math.cos(i*Math.PI/12),119+13*Math.sin(i*Math.PI/12)]),1),'#3a4146','#a9b7bb');b(124,109,12,20,3,'#929b9d');for(let i=0;i<5;i++){b(101+i*3,88+i*3,7,4,1+i*.4,'#9a8873');b(145+i*3,135+i*3,7,4,3-i*.4,'#9a8873');}
 // Contiguous answer regions; the three unlabeled rooms belong to 7/8/9.
 const regions=[[7,15,10,78,204,56,104],[8,93,10,74,204,130,91],[9,167,10,78,204,204,104],[4,15,214,78,137,56,239],[5,93,214,111,137,163,278],[6,204,214,41,137,224,218],[1,15,351,78,69,56,378],[2,93,351,74,69,130,378],[3,167,351,78,69,204,378]];
 for(const [n,x,y,w,h,cx,cy] of regions){let e=poly(shape(rect(x,y,w,h)),'#d9edf2','#d1dce0');e.setAttribute('fill-opacity','.015');e.setAttribute('stroke-opacity','.4');e.setAttribute('stroke-dasharray','5 5');e.setAttribute('class','sector');e.dataset.region=n;e.setAttribute('tabindex','0');e.setAttribute('role','button');e.setAttribute('aria-label',nums?`${lang==='en'?'Region':'Região'} ${n}`:tr('Setor do mapa'));e.onclick=()=>choose(n);e.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();choose(n)}};if(nums)text(...q(cx,cy),0,n,23);}
 if(nums)for(const [n,x] of [[7,56],[8,130],[9,204]])text(...q(x,40),0,lang==='en'?`Back ${n}`:`Fundo ${n}`,12);
 if(showLandmarks()){text(...q(130,145),0,lang==='en'?'MADNESS ROOM':'Sala Da Loucura',12);text(...q(163,298),0,lang==='en'?'Library':'Biblioteca',12);text(...q(163,310),0,lang==='en'?"Director’s Office":'Sala do Diretor',10);}
}

const motherRegions=[
[7,[[20,60],[112,60],[112,144],[20,144]],[65,77]],
[8,[[112,22],[207,22],[207,144],[112,144]],[160,70]],
[9,[[207,22],[300,22],[300,114],[207,114]],[266,73]],
[4,[[20,144],[112,144],[112,242],[20,242]],[65,195]],
[5,[[112,144],[207,144],[207,242],[112,242]],[160,153]],
[6,[[207,114],[300,114],[300,242],[207,242]],[254,184]],
[1,[[20,242],[112,242],[112,338],[20,338]],[65,297]],
[2,[[112,242],[207,242],[207,338],[112,338]],[160,297]],
[3,[[207,242],[269,242],[269,338],[207,338]],[239,297]]];
function drawMother(){
 const q=(x,y)=>[(x-160)*.31+40,(y-180)*.31+56],shape=(p,z=0)=>p.map(([x,y])=>[...q(x,y),z]),b=(x,y,w,d,h,c)=>box(...q(x,y),w*.31,d*.31,h,c);
 const line=(x,y,z,X,Y,Z,c,w)=>{let a=P(...q(x,y),z),d=P(...q(X,Y),Z);el('line',{x1:a[0],y1:a[1],x2:d[0],y2:d[1],stroke:c,'stroke-width':w,'stroke-linecap':'round'});};
 for(const [n,p] of motherRegions)poly(shape(p),n%2?'#3d493a':'#43503e','#b4bca3');
 line(112,114,0,207,114,0,'#b4bca3',1);
 for(const [x,y] of [[39,80],[91,123],[137,48],[181,91],[277,48],[267,139],[34,183],[90,224],[230,213],[280,180],[41,271],[92,315],[142,273],[182,316],[247,304]]){if(iso){line(x,y,0,x,y,12,'#8b7860',2.5);for(let i=0;i<4;i++)line(x,y,4+i*2,x+(i%2?7:-7),y+2,6+i*2,'#8b7860',1);}else{let a=P(...q(x,y));el('circle',{cx:a[0],cy:a[1],r:3,fill:'#8b7860'});}}
 for(const [x,y] of [[45,161],[145,98],[255,154],[48,253],[125,315],[225,253]]){poly(shape([[x-13,y+4],[x+11,y-8],[x+15,y-2],[x-10,y+10]],2),'#69503d','#9c8467');line(x-10,y+6,2,x+12,y-5,2,'#46392c',1.5);line(x,y,2,x-3,y-8,2,'#69503d',2);}
 for(const [x,y] of [[49,212],[164,58],[263,228],[79,289],[226,269],[285,91],[85,155],[175,276]]){let w=x%2?9:16;poly(shape([[x-w,y+3],[x-w*.7,y-5],[x,y-8],[x+w,y-2],[x+w*.7,y+6],[x-w*.4,y+8]],2),'#747b6e','#a2a995');poly(shape([[x-w*.7,y-5],[x,y-8],[x+w*.4,y-3],[x,y+1]],2.1),'#71845a');}
 for(const [x,y] of [[35,110],[100,170],[130,126],[190,43],[280,205],[55,325],[156,251],[248,320]])for(let i=0;i<5;i++)line(x,y,0,x+7*Math.cos(i*1.26),y+7*Math.sin(i*1.26),1.5,'#82966b',2);
 azBuilding(...q(45,81),40*.31,34*.31);
 b(123,161,74,68,9,'#69503d');poly(shape([[120,164],[160,155],[160,233],[120,223]],10),'#49443b','#a5967e');poly([[...q(160,155),13],[...q(200,164),9],[...q(200,223),9],[...q(160,233),13]],'#49443b','#a5967e');for(let y=170;y<224;y+=8){line(121,y,9,160,y-7,13,'#766e5d',1);line(160,y-7,13,199,y,9,'#766e5d',1);}b(130,169,12,19,15,'#929087');b(129,229,62,9,2,'#8c7356');
 b(211,82,34,34,12,'#5c4938');for(let y=85;y<116;y+=6)line(211,y,12,245,y,12,'#93806a',1.5);line(209,80,12,247,118,12,'#423a2e',2);line(247,80,12,209,118,12,'#423a2e',2);
 if(showLandmarks()){text(...q(65,126),1,'SHACK',12);text(...q(160,235),2,'MAIN',13);text(...q(252,126),1,lang==='en'?'FOREST LODGE':'TORRE',11);}
 for(const [n,p,c] of motherRegions){let e=poly(shape(p),'#d9edf2','#d1dce0');e.setAttribute('fill-opacity','.04');e.setAttribute('stroke-dasharray','5 5');e.setAttribute('class','sector');e.dataset.region=n;e.setAttribute('tabindex','0');e.setAttribute('role','button');e.setAttribute('aria-label',nums?`${lang==='en'?'Region':'Região'} ${n}`:tr('Setor do mapa'));e.onclick=()=>choose(n);e.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();choose(n)}};if(nums)text(...q(...c),0,n,25);}
}

function drawTemple(){
 const q=(x,y)=>[(x-170)*.31+40,(y-160)*.31+56],shape=(p,z=0)=>p.map(([x,y])=>[...q(x,y),z]),b=(x,y,w,d,h,c)=>box(...q(x,y),w*.31,d*.31,h,c);
 const line=(x,y,z,X,Y,Z,c,w)=>{let a=P(...q(x,y),z),d=P(...q(X,Y),Z);el('line',{x1:a[0],y1:a[1],x2:d[0],y2:d[1],stroke:c,'stroke-width':w,'stroke-linecap':'round'});};
 const rect=(x,y,X,Y)=>[[x,y],[X,y],[X,Y],[x,Y]];
 const regions=[[7,[[20,60],[68,60],[68,20],[147,20],[147,126],[20,126]],[103,38]],[8,rect(147,20,239,126),[193,80]],[9,[[239,20],[273,20],[273,60],[320,60],[320,126],[239,126]],[280,106]],[4,rect(20,126,147,213),[84,145]],[5,rect(147,126,239,213),[193,146]],[6,rect(239,126,320,213),[280,179]],[1,rect(20,213,147,300),[84,258]],[2,rect(147,213,239,300),[193,258]],[3,rect(239,213,320,300),[280,258]]];
 for(const [n,p] of regions)poly(shape(p),n%2?'#3d493a':'#43503e','#b4bca3');
 for(const [x,y,w] of [[42,95,10],[105,103,14],[182,52,17],[221,95,9],[291,80,13],[42,181,12],[127,195,10],[284,145,15],[306,190,7],[36,235,9],[125,274,18],[255,251,10],[134,141,8],[165,235,13],[60,280,9],[195,278,17],[285,282,11]]){poly(shape([[x-w,y+3],[x-w*.7,y-5],[x,y-8],[x+w,y-2],[x+w*.7,y+6],[x-w*.4,y+8]],2),'#747b6e','#a2a995');poly(shape([[x-w*.7,y-5],[x,y-8],[x+w*.4,y-3],[x,y+1]],2.1),'#71845a');}
 for(const [x,y] of [[39,75],[180,105],[300,125],[49,200],[53,260],[215,280],[246,145]]){poly(shape([[x-13,y+4],[x+11,y-8],[x+15,y-2],[x-10,y+10]],2),'#69503d','#9c8467');line(x-10,y+6,2,x+12,y-5,2,'#46392c',1.5);}
 for(const [x,y] of [[35,112],[132,68],[214,38],[304,114],[38,150],[127,185],[252,163],[39,288],[155,285],[307,263],[216,237]])for(let i=0;i<5;i++)line(x,y,0,x+7*Math.cos(i*1.26),y+7*Math.sin(i*1.26),1.5,'#82966b',2);
 for(const [x,y,l] of [[154,32,true],[23,155,true],[99,225,false],[241,270,true],[290,155,false]]){b(x,y,23,3,4,'#79634b');for(let i=0;i<4;i++)b(x+i*7,y-1,2,5,5,'#554434');if(l)b(x,y,3,14,4,'#79634b');}
 azBuilding(...q(83,45),40*.31,34*.31);
 // Ruined temple: open courtyard, masonry walls, pillars and steps.
 b(159,138,68,61,1,'#505e60');b(159,138,10,61,10,'#687678');b(217,138,10,61,10,'#687678');b(169,138,48,10,8,'#687678');for(const x of [166,183,203,220])b(x-3,190,6,8,8,'#899491');for(let i=0;i<4;i++)b(176,199+i*2,34,2,2-i*.4,'#778482');b(187,165,12,12,3,'#877b54');
 // Two stone arches, drawn as segmented raised curves.
 b(57,152,54,42,1,'#52696a');for(const x of [72,96]){b(x-13,164,8,12,5,'#73878a');b(x+5,164,8,12,5,'#73878a');for(let i=0;i<12;i++){let a=Math.PI*i/12,c=Math.PI*(i+1)/12;line(x+9*Math.cos(a),170,5+7*Math.sin(a),x+9*Math.cos(c),170,5+7*Math.sin(c),'#a0aeaa',5);}}
 b(260,228,43,5,1,'#4d5e5d');b(264,192,8,36,8,'#657779');b(289,192,8,36,8,'#657779');b(272,192,17,10,10,'#657779');b(272,202,17,8,9,'#657779');
 if(showLandmarks()){text(...q(103,93),1,'SHACK',12);text(...q(193,198),2,'MAIN',13);text(...q(84,204),1,lang==='en'?'STONE ARCHES':'ARCOS DE PEDRA',11);text(...q(282,241),1,lang==='en'?'STONE RUIN':'RUÍNA DE PEDRA',11);}
 for(const [n,p,c] of regions){let e=poly(shape(p),'#d9edf2','#d1dce0');e.setAttribute('fill-opacity','.04');e.setAttribute('stroke-dasharray','5 5');e.setAttribute('class','sector');e.dataset.region=n;e.setAttribute('tabindex','0');e.setAttribute('role','button');e.setAttribute('aria-label',nums?`${lang==='en'?'Region':'Região'} ${n}`:tr('Setor do mapa'));e.onclick=()=>choose(n);e.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();choose(n)}};if(nums)text(...q(...c),0,n,25);}
}

function drawBadham(){
 const q=(x,y)=>[(x-160)*.30+40,(y-170)*.30+56], shape=(p,z=0)=>p.map(([x,y])=>[...q(x,y),z]), rect=(x,y,X,Y)=>[[x,y],[X,y],[X,Y],[x,Y]], b=(x,y,w,d,h,c)=>box(...q(x,y),w*.30,d*.30,h,c);
 const flat=(x,y,X,Y,c,stroke=c)=>poly(shape(rect(x,y,X,Y)),c,stroke);
 const line=(x,y,X,Y,c,w=1,z=0)=>{let a=P(...q(x,y),z),d=P(...q(X,Y),z);el('line',{x1:a[0],y1:a[1],x2:d[0],y2:d[1],stroke:c,'stroke-width':w,'pointer-events':'none'});};
 const regions=[[7,rect(15,15,111,102),[54,35]],[8,rect(111,15,219,102),[165,30]],[9,rect(219,15,305,102),[264,49]],[4,rect(15,102,111,233),[54,137]],[5,rect(111,102,247,233),[180,163]],[6,rect(247,102,305,233),[275,174]],[1,rect(15,233,111,325),[54,252]],[2,rect(111,233,219,325),[180,252]],[3,rect(219,233,305,325),[262,252]]];
 flat(15,15,305,325,'#494440','#b6ada1');
 poly(shape([[85,15],[113,15],[113,256],[305,256],[305,284],[15,284],[15,256],[85,256]]),'#282a2c','#b3a16c');
 for(let y=19;y<256;y+=17)line(99,y,99,Math.min(y+10,256),'#c5c5c0',1.5);
 for(let x=19;x<305;x+=17)line(x,270,Math.min(x+10,305),270,'#c5c5c0',1.5);
 function car(x,y,a=0,c='#785052',scale=1){let r=a*Math.PI/180, t=(u,v)=>[x+scale*(u*Math.cos(r)-v*Math.sin(r)),y+scale*(u*Math.sin(r)+v*Math.cos(r))];let part=(p,z,col,st)=>poly(shape(p.map(([u,v])=>t(u,v)),z),col,st);part([[-10,-14],[-7,-17],[7,-17],[10,-14],[10,14],[7,17],[-7,17],[-10,14]],2,c,'#a98b83');for(let u of [-11,8])for(let v of [-12,7])part(rect(u,v,u+3,v+7),1,'#252729','#252729');part(rect(-7,-8,7,9),3,c,'#a98b83');part(rect(-7,-8,7,-3),3.1,'#39464e','#87949a');part(rect(-7,5,7,9),3.1,'#39464e','#87949a');part(rect(-9,14,9,16),2.1,'#b5b7b3','#b5b7b3');part(rect(-9,-16,9,-14),2.1,'#b5b7b3','#b5b7b3');}
 function fence(x,y,X,Y,high=false,metal=false){let len=Math.hypot(X-x,Y-y),n=Math.ceil(len/4),h=high?5:2.5,c=metal?'#899493':'#d3d4cb';line(x,y,X,Y,c,2,h);line(x,y,X,Y,c,1,h*.4);for(let i=0;i<=n;i++){let u=x+(X-x)*i/n,v=y+(Y-y)*i/n;b(u-.65,v-.65,1.3,1.3,h+(i%5===0?.7:0),c);}}
 function bin(x,y,plastic=false){if(plastic){b(x-3,y-4,6,8,3,'#526e58');b(x-3.5,y-4.5,7,9,3.3,'#435d4c');}else{let p=P(...q(x,y),3);b(x-2.5,y-2.5,5,5,2.5,'#59646b');el('circle',{cx:p[0],cy:p[1],r:3.3,fill:'#727e83',stroke:'#a1aaad','pointer-events':'none'});}}
 function rock(x,y){poly(shape([[x-6,y+3],[x-5,y-5],[x+1,y-7],[x+7,y-2],[x+5,y+5]],1.5),'#777a74','#a5a69d');}
 for(let [x,y,a,c] of [[99,117,0,'#626f77'],[99,193,0,'#786c53'],[39,270,90,'#626f77'],[235,270,90,'#786c53']])car(x,y,a,c,.7);
 for(let [x,y] of [[280,60],[38,118],[132,302],[275,302],[68,306],[290,205]])rock(x,y);
 for(let [x,y] of [[25,88],[68,115],[125,110],[240,45],[260,300],[290,221]]){bin(x,y);bin(x+6,y+3,true);}
 for(let [x,y] of [[25,245],[267,80],[130,291],[289,186]]){b(x,y,9,5,2,'#828680');b(x+2,y+5,7,4,1.5,'#828680');}
 fence(20,20,20,45,true,true);fence(245,20,300,20,true,true);fence(300,70,300,115,true,true);fence(20,320,75,320,true,true);fence(235,320,300,320,true,true);
 fence(125,20,125,65,true);fence(230,55,230,88,true);fence(230,88,255,88,true);fence(22,195,22,225);fence(120,290,120,315);fence(120,315,145,315);
 azBuilding(...q(34,42),40*.30,34*.30);
 function house(x,y){b(x-24,y-24,48,37,9,'#956d5b');poly(shape([[x-24,y-24],[x,y-24],[x,y+13],[x-24,y+13]],10),'#655b52','#b7a391');poly(shape([[x,y-24],[x+24,y-24],[x+24,y+13],[x,y+13]],10),'#79685b','#b7a391');line(x,y-24,x,y+13,'#b7a391',1.2,10);b(x-23,y+14,33,25,4,'#77797b');b(x+10,y+22,15,17,4,'#77797b');line(x-23,y+14,x,y+26,'#45474a',1,4.1);line(x,y+26,x+25,y+39,'#45474a',1,4.1);}
 house(165,57);house(54,177);
 b(126,128,108,90,5,'#535d65');b(131,133,98,80,5.2,'#44464e');b(165,145,30,25,8,'#82604e');for(let x of [140,160,180,200,220])b(x-4,205,8,5,5.6,'#96999e');b(158,218,44,10,2,'#92918a');
 car(150,245,-18,'#785052',.75);b(131,237,3,9,3,'#80694e');b(122,235,7,7,2,'#777c7a');b(121,244,8,5,2,'#666c69');
 car(278,132,75,'#785052',.8);b(275,145,10,3,3,'#80694e');bin(269,151);bin(276,153);bin(283,152);b(289,146,6,5,2,'#77634e');
 fence(225,219,225,226);fence(225,236,225,243);fence(225,243,248,243);for(let i=0;i<10;i++){let a=Math.PI*i/10,d=Math.PI*(i+1)/10;let A=P(...q(225,231+5*Math.cos(a)),2+4*Math.sin(a)),B=P(...q(225,231+5*Math.cos(d)),2+4*Math.sin(d));el('line',{x1:A[0],y1:A[1],x2:B[0],y2:B[1],stroke:'#e4e4dc','stroke-width':2});}
 if(showLandmarks()){text(...q(54,87),1,'SHACK',12);text(...q(165,93),1,lang==='en'?'HOUSE':'CASA',11);text(...q(54,225),1,lang==='en'?'HOUSE':'CASA',11);text(...q(180,199),6,'MAIN',13);}
 for(const [n,p,c] of regions){let e=poly(shape(p),'#d9edf2','#d1dce0');e.setAttribute('fill-opacity','.04');e.setAttribute('stroke-dasharray','5 5');e.setAttribute('class','sector');e.dataset.region=n;e.setAttribute('tabindex','0');e.setAttribute('role','button');e.setAttribute('aria-label',nums?`${lang==='en'?'Region':'Região'} ${n}`:tr('Setor do mapa'));e.onclick=()=>choose(n);e.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();choose(n)}};if(nums)text(...q(...c),n===5?8:0,n,25);}
}

Object.assign(dictionary,{'Andar':'Floor','Andar superior':'Upper floor','Andar inferior':'Lower floor','Vinte e três mapas aprovados; The Game em validação. Referências cartográficas de SamoelColt. Obstáculos variam entre partidas.':'Twenty-three approved maps; The Game pending validation. Cartographic references by SamoelColt. Obstacles vary between matches.'});
function syncGameControl(){ $('gameControls').hidden=current.id!=='game';$('gameFloor').value=gameFloor;$('gameFloor').disabled=mode!=='study';$('gameNote').textContent=lang==='en'?'Illustrative interior and variable stairs; red marks indicate drops or basement.':'Interior e escadas variáveis ilustrativos; marcas vermelhas indicam drops ou porão.'; }
$('gameFloor').onchange=()=>{if(mode==='study'&&current.id==='game'){gameFloor=$('gameFloor').value;draw();}};
function drawGame(){
 const upper=gameFloor==='upper',q=(x,y)=>[(x-180)*.28+40,(y-154)*.28+56],rect=(x,y,X,Y)=>[[x,y],[X,y],[X,Y],[x,Y]],shape=(p,z=0)=>p.map(([x,y])=>[...q(x,y),z]),flat=(x,y,X,Y,c,s=c,z=0)=>poly(shape(rect(x,y,X,Y),z),c,s),b=(x,y,w,d,h,c)=>box(...q(x,y),w*.28,d*.28,h,c),line=(x,y,X,Y,c,w=1,z=0)=>{let a=P(...q(x,y),z),d=P(...q(X,Y),z);el('line',{x1:a[0],y1:a[1],x2:d[0],y2:d[1],stroke:c,'stroke-width':w,'pointer-events':'none'});};
 const xs=[57,124,218,312],ys=[42,104,228,290];
 let regions=[];for(let i=0;i<9;i++){let c=i%3,r=Math.floor(i/3),x=xs[c],X=xs[c+1],y=ys[r],Y=ys[r+1];let p=rect(x,y,X,Y);if(i===0)p=upper?[[46,18],[98,18],[98,37],[124,37],[124,104],[57,104],[57,92],[46,92]]:[[46,42],[67,42],[67,18],[118,18],[118,42],[124,42],[124,104],[46,104]];if(!upper&&c===0&&i!==0)p=rect(46,y,X,Y);if(upper&&i===3)p=[[57,104],[124,104],[124,228],[12,228],[12,166],[57,166]];if(upper&&i===5)p=[[218,104],[350,104],[350,166],[312,166],[312,228],[218,228]];regions.push([[7,8,9,4,5,6,1,2,3][i],p]);}
 for(let [,p] of regions)poly(shape(p),'#414b4e','#929da1');
 function stairs(x,y,vertical=false,red=false){let w=vertical?16:26,h=vertical?26:16,c=red?'#653c3e':'#35483e',s=red?'#c88989':'#86a88e';flat(x-w/2,y-h/2,x+w/2,y+h/2,c,s);for(let i=1;i<7;i++){if(vertical)line(x-w/2,y-h/2+i*h/7,x+w/2,y-h/2+i*h/7,s,1.3);else line(x-w/2+i*w/7,y-h/2,x-w/2+i*w/7,y+h/2,s,1.3);}}
 function cage(x,y){b(x-10,y-10,20,20,3,'#30393a');for(let i=-8;i<=8;i+=4){line(x+i,y-10,x+i,y+10,'#938675',.8,3.1);line(x-10,y+i,x+10,y+i,'#938675',.8,3.1);}}
 function gas(x,y){for(let u of [-4,4])for(let v of [-4,4]){b(x+u-3,y+v-3,6,6,3,'#45636d');let p=P(...q(x+u,y+v),3.1);el('circle',{cx:p[0],cy:p[1],r:3,fill:'#45636d',stroke:'#899da4'});}}
 function crate(x,y){b(x-8,y-8,16,16,2,'#79634c');line(x-7,y-7,x+7,y+7,'#b09a79',1.5,2.1);line(x+7,y-7,x-7,y+7,'#b09a79',1.5,2.1);}
 function bin(x,y){b(x-12,y-8,24,16,2,'#77796a');flat(x-9,y-5,x+9,y+5,'#303735','#a2a18e',2.1);}
 function machine(x,y){b(x-13,y-8,26,16,3,'#647478');flat(x-10,y-5,x,y+5,'#303a3f','#96a4a8',3.1);let p=P(...q(x+7,y),3.1);el('circle',{cx:p[0],cy:p[1],r:4,fill:'#303a3f',stroke:'#a1adb0'});}
 function wall(x,y){b(x-12,y-12,4,24,4,'#778184');b(x-12,y+8,25,4,4,'#778184');}
 if(upper){flat(52,25,94,92,'#505b5d','#8c999b');for(let x of [57,86])for(let y of [30,80])b(x,y,5,5,4,'#30383a');b(61,49,28,11,2,'#8d999d');flat(72,72,90,82,'#252a2d','#a39160');flat(249,240,305,285,'#303a3e','#78888c');b(257,246,40,15,3,'#242c2e');line(257,246,297,246,'#b49a54',2,3.1);stairs(277,273,true);for(let x of [255,298])b(x,270,7,7,2,'#4b697b');}
 else{flat(68,24,117,94,'#80949b','#bac9cc');for(let x=70;x<117;x+=7)line(x,24,x,94,'#adbdc1',.5);for(let y=25;y<94;y+=7)line(68,y,117,y,'#adbdc1',.5);b(76,30,30,12,1,'#45575e');flat(80,33,102,39,'#29383e','#c5d1d3',1.1);for(let y of [55,70])b(105,y,9,10,1,'#c5d0d0');stairs(56,64,true,true);flat(244,157,286,227,'#354f68','#89afc5');for(let y of [171,192,213]){line(248,y,282,y,'#849ba9');for(let x of [255,275]){let p=P(...q(x,y),2);el('ellipse',{cx:p[0],cy:p[1],rx:4,ry:6,fill:'#777985',stroke:'#9b9fac'});}}}
 for(let [x,y,v] of [[155,67,0],[164,196,1],[204,196,0],[86,267,1],[195,270,0]])stairs(x,y,!!v);
 if(upper){for(let [x,y] of [[110,50],[24,176],[24,218],[339,114],[339,156]]){flat(x-4,y-4,x+4,y+4,'#35483e','#86a88e');}for(let [x,y] of [[91,119],[205,147],[301,279]])flat(x-5,y-5,x+5,y+5,'#653c3e','#c17c7b');}
 for(let [fn,pts] of [[cage,[[150,125],[262,69],[91,192],[292,140],[145,254]]],[gas,[[181,87],[100,129],[234,181],[69,251],[287,115]]],[bin,[[192,130],[141,280],[292,85]]],[crate,[[141,157],[205,213],[294,100],[109,218]]],[machine,[[264,126],[84,149],[171,218],[165,280]]],[wall,[[205,67],[235,148],[141,183],[104,254]]]])for(let [x,y] of pts)fn(x,y);
 if(showLandmarks()){text(...q(86,96),0,lang==='en'?(upper?'ABOVE BATHROOM':'BATHROOM'):(upper?'ACIMA DO BANHEIRO':'BANHEIRO'),10);text(...q(upper?277:265,upper?287:225),0,lang==='en'?(upper?'SLIDE':'FREEZER'):(upper?'ESCORREGA':'FRIGORÍFICO'),11);}
 const labels=[[81,47],[171,58],[265,58],[91,171],[171,171],[265,145],[91,245],[171,245],[277,245]];
 regions.forEach(([n,p],i)=>{let e=poly(shape(p),'#d9edf2','#d1dce0');e.setAttribute('fill-opacity','.04');e.setAttribute('stroke-dasharray','5 5');e.setAttribute('class','sector');e.dataset.region=n;e.setAttribute('tabindex','0');e.setAttribute('role','button');e.setAttribute('aria-label',nums?`${lang==='en'?'Region':'Região'} ${n}`:tr('Setor do mapa'));e.onclick=()=>choose(n);e.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();choose(n)}};if(nums)text(...q(...labels[i]),0,n,25);});
}
Object.assign(dictionary,{'Vinte e seis mapas aprovados em dez reinos. Referências cartográficas de SamoelColt. Obstáculos variam entre partidas.':'Twenty-six approved maps across ten realms. Cartographic references by SamoelColt. Obstacles vary between matches.'});
function drawSanctum(){
 const q=(x,y)=>[(x-160)*.30+40,(y-180)*.30+56], rect=(x,y,X,Y)=>[[x,y],[X,y],[X,Y],[x,Y]], shape=(p,z=0)=>p.map(([x,y])=>[...q(x,y),z]), b=(x,y,w,d,h,c)=>box(...q(x,y),w*.30,d*.30,h,c);
 const line=(x,y,X,Y,c,w=1,z=0)=>{let a=P(...q(x,y),z),d=P(...q(X,Y),z);el('line',{x1:a[0],y1:a[1],x2:d[0],y2:d[1],stroke:c,'stroke-width':w,'pointer-events':'none'});};
 const regions=[[7,rect(29,15,115,145),[72,80]],[8,rect(115,15,205,145),[159,80]],[9,rect(205,15,307,145),[256,49]],[4,rect(71,145,123,199),[96,179]],[5,rect(123,145,194,199),[159,173]],[6,rect(194,145,246,199),[220,179]],[1,rect(15,199,110,345),[62,273]],[2,rect(110,199,205,345),[159,273]],[3,rect(205,199,297,345),[251,273]]];
 for(const [n,p] of regions)poly(shape(p),'#46534b','#a5b2a3');
 function disk(x,y,r,z,c,s){poly(shape(Array.from({length:12},(_,i)=>[x+r*Math.cos(i*Math.PI/6),y+r*Math.sin(i*Math.PI/6)]),z),c,s);}
 function autumn(x,y){b(x-2,y-2,4,4,6,'#665342');for(const [u,v,r] of [[-5,-4,7],[5,-5,8],[-7,4,6],[6,4,7],[0,0,9]])disk(x+u,y+v,r,7,'#975332','#b77a49');disk(x-3,y-4,4,7.2,'#b56b39','#b56b39');}
 function rock(x,y){poly(shape([[x-13,y+2],[x-10,y-7],[x,y-11],[x+9,y-7],[x+14,y+2],[x+8,y+9],[x-5,y+10]],2),'#626d6c','#909b96');poly(shape([[x-10,y-7],[x,y-11],[x+4,y-6],[x-3,y-3]],2.1),'#78835a');}
 function wall(x,y,a){let t=(u,v)=>[x+u*Math.cos(a)-v*Math.sin(a),y+u*Math.sin(a)+v*Math.cos(a)];for(const [u,v,U,V] of [[-15,-12,-15,12],[-15,12,15,12]]){let A=t(u,v),B=t(U,V);line(...A,...B,'#77745a',5,4);line(...A,...B,'#46583e',2,5);for(let i=0;i<=6;i++){let C=t(u+(U-u)*i/6,v+(V-v)*i/6);b(C[0]-1,C[1]-1,2,2,4,'#77745a');}}}
 function lantern(x,y){b(x-2,y-2,4,4,3,'#626e60');b(x-3,y-3,6,6,4,'#d6b570');poly(shape([[x-6,y],[x,y-6],[x+6,y],[x,y+6]],5),'#798570','#a3ae98');}
 function statue(x,y){disk(x,y,3.2,1.5,'#626e58','#8d9980');disk(x,y-1,3,2.6,'#78836c','#a0aa92');}
 function shrine(x,y,w,d,h){b(x-w/2,y-d/2,w,d,h,'#796047');let p=[[-w*.56,-d*.56],[w*.56,-d*.56],[w*.56,d*.56],[-w*.56,d*.56]];for(let i=0;i<4;i++){let A=p[i],B=p[(i+1)%4];poly([[...q(x+A[0],y+A[1]),h],[...q(x+B[0],y+B[1]),h],[...q(x,y),h+4]],i%2?'#294b42':'#385d50','#94a38a');}}
 for(const [x,y] of [[43,30],[105,32],[139,29],[242,28],[294,52],[42,126],[111,128],[288,128],[31,217],[94,218],[221,216],[281,232],[29,326],[132,330],[207,330],[280,325]])autumn(x,y);
 for(const [x,y] of [[48,96],[132,95],[226,114],[290,77],[84,184],[234,181],[39,256],[140,247],[183,300],[269,280],[44,306]])rock(x,y);
 for(const [x,y,a] of [[85,54,90],[152,107,180],[284,115,270],[95,162,90],[226,162,0],[68,240,0],[177,240,90],[243,248,180],[132,300,270],[250,315,90]])wall(x,y,a*Math.PI/180);
 for(const [x,y] of [[65,31],[100,103],[126,54],[178,95],[213,76],[276,34],[53,138],[108,142],[216,140],[291,137],[47,231],[100,251],[121,215],[190,220],[260,213],[290,258],[32,284],[106,333],[156,317],[226,289],[292,339]])for(let i=0;i<5;i++)line(x,y,x+6*Math.cos(i*1.26),y+6*Math.sin(i*1.26),'#8b9871',1.2,1);
 for(const [x,y] of [[172,49],[223,43],[61,309],[84,280],[139,123],[180,123],[139,220],[180,220],[48,64],[274,210]])lantern(x,y);
 shrine(198,45,34,42,6);shrine(84,308,42,34,6);azBuilding(...q(235,76),42*.30,36*.30);
 b(127,148,64,50,2,'#626b60');shrine(159,173,48,40,6);shrine(159,173,24,20,11);
 for(const y of [132,137,142,203,208,213])b(150,y,18,3,1,'#a7a98d');
 for(const [x,y] of [[127,140],[137,140],[181,140],[191,140],[117,155],[117,166],[117,179],[117,190],[201,155],[201,166],[201,179],[201,190],[127,205],[137,205],[181,205],[191,205]])statue(x,y);
 for(const x of [150,168])b(x-1,218,2,2,6,'#9b5340');line(147,218,171,218,'#9b5340',3,6);
 if(showLandmarks()){text(...q(256,123),0,'SHACK',12);text(...q(159,192),0,'MAIN',13);}
 for(const [n,p,c] of regions){let e=poly(shape(p),'#d9edf2','#d1dce0');e.setAttribute('fill-opacity','.04');e.setAttribute('stroke-dasharray','5 5');e.setAttribute('class','sector');e.dataset.region=n;e.setAttribute('tabindex','0');e.setAttribute('role','button');e.setAttribute('aria-label',nums?`${lang==='en'?'Region':'Região'} ${n}`:tr('Setor do mapa'));e.onclick=()=>choose(n);e.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();choose(n)}};if(nums)text(...q(...c),n===5?16:0,n,25);}
}

function drawFamily(){
 const q=(x,y)=>[(x-160)*.30+40,(y-175)*.30+56], rect=(x,y,X,Y)=>[[x,y],[X,y],[X,Y],[x,Y]], shape=(p,z=0)=>p.map(([x,y])=>[...q(x,y),z]), b=(x,y,w,d,h,c)=>box(...q(x,y),w*.30,d*.30,h,c);
 const line=(x,y,X,Y,c,w=1,z=0)=>{let a=P(...q(x,y),z),d=P(...q(X,Y),z);el('line',{x1:a[0],y1:a[1],x2:d[0],y2:d[1],stroke:c,'stroke-width':w,'pointer-events':'none'});};
 const regions=[[7,rect(15,15,110,111),[44,65]],[8,rect(110,15,205,111),[158,78]],[9,rect(205,15,265,111),[237,32]],[4,[[15,111],[110,111],[110,235],[51,235],[51,165],[15,165]],[82,190]],[5,rect(110,111,205,235),[158,180]],[6,[[205,111],[265,111],[265,207],[307,207],[307,235],[205,235]],[237,191]],[1,rect(51,235,110,335),[81,282]],[2,rect(110,235,216,335),[163,280]],[3,rect(216,235,307,335),[263,280]]];
 for(const [n,p] of regions)poly(shape(p),'#46534b','#a5b2a3');
 function disk(x,y,r,z,c,s){poly(shape(Array.from({length:12},(_,i)=>[x+r*Math.cos(i*Math.PI/6),y+r*Math.sin(i*Math.PI/6)]),z),c,s);}
 function autumn(x,y){b(x-2,y-2,4,4,6,'#665342');for(const [u,v,r] of [[-5,-4,7],[5,-5,8],[-7,4,6],[6,4,7],[0,0,9]])disk(x+u,y+v,r,7,'#975332','#b77a49');disk(x-3,y-4,4,7.2,'#b56b39','#b56b39');}
 function rock(x,y){poly(shape([[x-13,y+2],[x-10,y-7],[x,y-11],[x+9,y-7],[x+14,y+2],[x+8,y+9],[x-5,y+10]],2),'#626d6c','#909b96');poly(shape([[x-10,y-7],[x,y-11],[x+4,y-6],[x-3,y-3]],2.1),'#78835a');}
 function wall(x,y,a){let t=(u,v)=>[x+u*Math.cos(a)-v*Math.sin(a),y+u*Math.sin(a)+v*Math.cos(a)];for(const [u,v,U,V] of [[-15,-12,-15,12],[-15,12,15,12]]){let A=t(u,v),B=t(U,V);line(...A,...B,'#77745a',5,4);line(...A,...B,'#46583e',2,5);for(let i=0;i<=6;i++){let C=t(u+(U-u)*i/6,v+(V-v)*i/6);b(C[0]-1,C[1]-1,2,2,4,'#77745a');}}}
 function lantern(x,y){b(x-2,y-2,4,4,3,'#626e60');b(x-3,y-3,6,6,4,'#d6b570');poly(shape([[x-6,y],[x,y-6],[x+6,y],[x,y+6]],5),'#798570','#a3ae98');}
 function statue(x,y){disk(x,y,3.2,1.5,'#626e58','#8d9980');disk(x,y-1,3,2.6,'#78836c','#a0aa92');}
 function shrine(x,y,w,d,h){b(x-w/2,y-d/2,w,d,h,'#796047');let p=[[-w*.56,-d*.56],[w*.56,-d*.56],[w*.56,d*.56],[-w*.56,d*.56]];for(let i=0;i<4;i++){let A=p[i],B=p[(i+1)%4];poly([[...q(x+A[0],y+A[1]),h],[...q(x+B[0],y+B[1]),h],[...q(x,y),h+4]],i%2?'#294b42':'#385d50','#94a38a');}}
 for(const [x,y] of [[29,30],[99,29],[130,29],[192,31],[252,29],[29,146],[64,180],[252,194],[290,222],[65,322],[291,320],[203,211],[118,219]])autumn(x,y);
 for(const [x,y] of [[36,91],[135,68],[182,132],[82,160],[154,211],[83,282],[253,281],[284,301]])rock(x,y);
 for(const [x,y,a] of [[97,91,90],[160,40,180],[55,129,0],[90,210,90],[144,160,180],[185,192,270],[233,185,0],[86,253,180],[267,244,90],[237,312,270]])wall(x,y,a*Math.PI/180);
 for(const [x,y] of [[44,43],[96,55],[114,111],[185,91],[205,36],[252,108],[30,123],[65,196],[130,138],[167,177],[190,226],[281,217],[66,237],[102,302],[226,278],[291,270]])for(let i=0;i<5;i++)line(x,y,x+6*Math.cos(i*1.26),y+6*Math.sin(i*1.26),'#8b9871',1.2,1);
 for(const [x,y] of [[43,77],[103,116],[205,142],[252,175],[117,243],[211,243],[117,325],[211,325]])lantern(x,y);
 shrine(77,70,34,42,6);shrine(237,145,34,42,6);azBuilding(...q(218,46),38*.30,32*.30);
 b(117,246,92,78,1,'#656650');b(125,255,76,60,7,'#796047');
 const roof=[[[120,256,7],[206,256,7],[193,285,13],[133,285,13]],[[120,314,7],[206,314,7],[193,285,13],[133,285,13]],[[120,256,7],[120,314,7],[133,285,13]],[[206,256,7],[206,314,7],[193,285,13]]];
 roof.forEach((p,i)=>poly(p.map(([x,y,z])=>[...q(x,y),z]),i%2?'#385d50':'#294b42','#9aa78a'));
 for(let x=138;x<=188;x+=5){let A=P(...q(x,256),7.1),B=P(...q(x,285),13.1),C=P(...q(x,314),7.1);for(let [u,v] of [[A,B],[B,C]])el('line',{x1:u[0],y1:u[1],x2:v[0],y2:v[1],stroke:'#58796a','stroke-width':.7});}
 line(133,285,193,285,'#b2b39a',2,13.2);shrine(163,314,26,12,4);b(153,321,20,7,1,'#987b50');
 if(showLandmarks()){text(...q(237,94),0,'SHACK',12);text(...q(163,305),14,'MAIN',13);}
 for(const [n,p,c] of regions){let e=poly(shape(p),'#d9edf2','#d1dce0');e.setAttribute('fill-opacity','.04');e.setAttribute('stroke-dasharray','5 5');e.setAttribute('class','sector');e.dataset.region=n;e.setAttribute('tabindex','0');e.setAttribute('role','button');e.setAttribute('aria-label',nums?`${lang==='en'?'Region':'Região'} ${n}`:tr('Setor do mapa'));e.onclick=()=>choose(n);e.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();choose(n)}};if(nums)text(...q(...c),n===2?16:0,n,25);}
}
