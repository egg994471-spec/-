// ===== 第三轮新功能：真心话大冒险 / 幸运转盘 / 涂鸦板 / 反应力 / 月亮宜忌 /
// 情话打字机 / 夸夸弹幕 / 爱心拼图 / 倒数日海报 =====
// 依赖主脚本的 $ / store / pick / burst（同一全局作用域）
const escHtml=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const reducedMotion=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---- 🎭 双人真心话大冒险 ----
(function truthDare(){
if(!$('td-box'))return;
const truths=[
'你第一次心动是什么时候嘛…老实交代…','我做的哪件小事最让你开心嘛…',
'你手机里存的我…是什么备注嘛…','有没有偷偷想我想到睡不着嘛…',
'你觉得我们最像哪对小动物嘛…','下次见面你最想先干嘛…',
'我哪句话你记得最牢嘛…','你有没有吃过我的醋嘛…因为什么…',
'你心里我们最甜的瞬间是哪个嘛…','如果只能带我去一个地方…去哪嘛…',
'你最近一次梦到我是什么剧情嘛…','你觉得我最可爱的地方是哪里嘛…'];
const dares=[
'对着对方说三遍…我超喜欢你…','给对方一个云抱抱…抱紧十秒嘛…',
'学小猫叫三声…要软软的那种嘛…','夸对方十秒钟…不许停嘛…',
'隔空比个大爱心…保持五秒嘛…','唱一句你最想唱给对方的歌嘛…',
'用撒娇的语气说一句晚安嘛…','给对方起一个专属小名嘛…',
'模仿对方平时说话的样子嘛…','说一件下次见面要一起做的事嘛…',
'对着镜头或者对方…眨眨眼放个电嘛…','把手放在心口…感受一下心跳嘛…'];
let who='妍妍',round=store.get('tdRounds',0);
function paint(){$('td-who').textContent='这一轮轮到 '+who+' 啦…已经玩了 '+round+' 轮…';}
paint();
function draw(list,label,e){
$('td-box').textContent=label+'…'+who+'…'+pick(list);
round++;store.set('tdRounds',round);
who=who==='妍妍'?'蛋蛋':'妍妍';paint();burst(e.clientX,e.clientY,14);
}
$('td-truth').addEventListener('click',e=>draw(truths,'真心话',e));
$('td-dare').addEventListener('click',e=>draw(dares,'大冒险',e));
})();

// ---- 🎡 幸运转盘 ----
(function wheel(){
const cv=$('wheel-canvas');if(!cv)return;
const prizes=['云抱抱一个','夸夸十秒','小蛋糕一块','摸摸头','奶茶一杯','晚安故事','比心三连','免生气券'];
const colors=['#ffb3c6','#ffe3ec','#ffd98a','#fff3d6','#c9a8ff','#f3e8ff','#9fe3b8','#e6f7ec'];
const ctx=cv.getContext('2d');const S=cv.width,C=S/2,R=C-8;
function draw(){
const seg=Math.PI*2/prizes.length;
prizes.forEach((p,i)=>{
ctx.beginPath();ctx.moveTo(C,C);
ctx.arc(C,C,R,i*seg-Math.PI/2,(i+1)*seg-Math.PI/2);ctx.closePath();
ctx.fillStyle=colors[i];ctx.fill();
ctx.strokeStyle='rgba(255,255,255,.9)';ctx.lineWidth=4;ctx.stroke();
ctx.save();ctx.translate(C,C);ctx.rotate(i*seg+seg/2-Math.PI/2);
ctx.fillStyle='#b12a5e';ctx.font='bold 34px sans-serif';ctx.textAlign='right';
ctx.fillText(p,R-26,12);ctx.restore();
});
const hi=ctx.createLinearGradient(0,0,0,S);
hi.addColorStop(0,'rgba(255,255,255,.5)');hi.addColorStop(.45,'rgba(255,255,255,0)');
ctx.beginPath();ctx.arc(C,C,R,0,Math.PI*2);ctx.fillStyle=hi;ctx.fill();
ctx.beginPath();ctx.arc(C,C,58,0,Math.PI*2);
ctx.fillStyle='#ff6b9a';ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=6;ctx.stroke();
ctx.font='52px sans-serif';ctx.textAlign='center';ctx.fillText('💗',C,C+19);
}
draw();
let deg=0,spinning=false;
$('wheel-btn').addEventListener('click',e=>{
if(spinning)return;spinning=true;$('wheel-btn').disabled=true;
$('wheel-msg').textContent='转起来啦…看看命运偏爱谁…';
const idx=Math.floor(Math.random()*prizes.length);
const seg=360/prizes.length;
// 指针在正上方，目标奖项中心对准指针
const target=360-(idx*seg+seg/2);
const base=Math.ceil(deg/360)*360;
deg=base+360*5+target;
cv.style.transform='rotate('+deg+'deg)';
setTimeout(()=>{
spinning=false;$('wheel-btn').disabled=false;
$('wheel-msg').innerHTML='转到啦…<b style="font-size:1.25rem">「'+prizes[idx]+'」</b><br>这个奖励…见面或者隔着屏幕都要兑现嘛…';
burst(innerWidth/2,innerHeight/2,30);
},reducedMotion()?60:4350);
});
})();

// ---- 🎨 涂鸦板 ----
(function doodle(){
const cv=$('doodle-canvas');if(!cv)return;
const ctx=cv.getContext('2d');
function fit(){
const r=cv.getBoundingClientRect();const dpr=Math.min(devicePixelRatio||1,2);
const old=cv.width?cv.toDataURL():null;
cv.width=r.width*dpr;cv.height=r.height*dpr;
ctx.lineCap='round';ctx.lineJoin='round';
if(old){const img=new Image();img.onload=()=>ctx.drawImage(img,0,0,cv.width,cv.height);img.src=old;}
}
fit();addEventListener('resize',fit);
const colors=['#e0447c','#ff8fab','#f5a623','#5ec97e','#4a90d9','#9b6dd6','#4a2c35'];
let color=colors[0],drawing=false,last=null,erase=false;
$('doodle-colors').innerHTML=colors.map((c,i)=>
'<button type="button" class="color-dot'+(i===0?' sel':'')+'" data-color="'+c+'" style="background:'+c+'" aria-label="画笔颜色"></button>').join('');
$('doodle-colors').querySelectorAll('[data-color]').forEach(b=>b.addEventListener('click',()=>{
color=b.dataset.color;erase=false;
$('doodle-colors').querySelectorAll('.color-dot').forEach(x=>x.classList.toggle('sel',x===b));
$('doodle-msg').textContent='换好颜色啦…画点什么送给我嘛…';
}));
function pos(e){const r=cv.getBoundingClientRect();
return[(e.clientX-r.left)*cv.width/r.width,(e.clientY-r.top)*cv.height/r.height];}
cv.addEventListener('pointerdown',e=>{drawing=true;last=pos(e);cv.setPointerCapture(e.pointerId);
ctx.beginPath();ctx.arc(last[0],last[1],(erase?16:4)*(cv.width/cv.getBoundingClientRect().width),0,Math.PI*2);
ctx.fillStyle=erase?'rgba(0,0,0,1)':color;
ctx.globalCompositeOperation=erase?'destination-out':'source-over';ctx.fill();});
cv.addEventListener('pointermove',e=>{
if(!drawing)return;const p=pos(e);
ctx.beginPath();ctx.moveTo(last[0],last[1]);ctx.lineTo(p[0],p[1]);
ctx.strokeStyle=color;ctx.lineWidth=(erase?32:8)*(cv.width/cv.getBoundingClientRect().width);
ctx.globalCompositeOperation=erase?'destination-out':'source-over';ctx.stroke();last=p;});
['pointerup','pointercancel'].forEach(ev=>cv.addEventListener(ev,()=>drawing=false));
$('doodle-erase').addEventListener('click',()=>{erase=true;$('doodle-msg').textContent='橡皮擦来啦…擦掉不满意的地方嘛…';});
$('doodle-clear').addEventListener('click',()=>{
if(!confirm('真的要擦掉整张画嘛…'))return;
ctx.clearRect(0,0,cv.width,cv.height);$('doodle-msg').textContent='擦干净啦…重新画一张嘛…';});
$('doodle-save').addEventListener('click',e=>{
const out=document.createElement('canvas');out.width=cv.width;out.height=cv.height;
const octx=out.getContext('2d');
const g=octx.createLinearGradient(0,0,0,out.height);
g.addColorStop(0,'#fff7e6');g.addColorStop(1,'#ffe3ec');
octx.fillStyle=g;octx.fillRect(0,0,out.width,out.height);
octx.drawImage(cv,0,0);
const a=document.createElement('a');a.download='妍妍的涂鸦.png';a.href=out.toDataURL('image/png');a.click();
$('doodle-msg').textContent='保存好啦…这张画我要好好收藏…🎨';burst(e.clientX,e.clientY,16);});
})();

// ---- ⚡ 双人反应力对决 ----
(function reaction(){
const zone=$('react-zone');if(!zone)return;
let state='idle',timer=null,goAt=0,turn='妍妍',scores={};
let best=store.get('reactBest',null);
function paintBest(){
$('react-best').textContent=best?'这台手机的最好成绩…'+best+' 毫秒…':'';
const a=scores['妍妍'],b=scores['蛋蛋'];
if(a&&b)$('react-score').innerHTML='妍妍 '+a+' 毫秒 · 蛋蛋 '+b+' 毫秒<br>'+
(a===b?'平局啦…心有灵犀嘛…💞':(a<b?'妍妍更快一点…蛋蛋要加油嘛…🌸':'蛋蛋更快一点…妍妍下次赢回来嘛…💗'));
else $('react-score').textContent='轮到 '+turn+' 啦…点开始嘛…';
}
paintBest();
zone.addEventListener('click',e=>{
if(state==='idle'||state==='done'){
state='wait';zone.className='react-zone wait';
zone.textContent=turn+' 准备好嘛…等它变绿再点…不许抢跑…';
timer=setTimeout(()=>{state='go';goAt=performance.now();
zone.className='react-zone go';zone.textContent='就是现在…点！！💚';},
1200+Math.random()*2800);
}else if(state==='wait'){
clearTimeout(timer);state='done';zone.className='react-zone early';
zone.textContent='抢跑啦…'+turn+' 太心急啦…再点一次重新来嘛…🙈';
}else if(state==='go'){
const ms=Math.round(performance.now()-goAt);
scores[turn]=ms;
if(!best||ms<best){best=ms;store.set('reactBest',best);}
state='done';zone.className='react-zone';
zone.innerHTML=turn+' 的反应是 '+ms+' 毫秒…'+(ms<280?'快得像心动一样…💘':ms<420?'很不错啦…💗':'慢慢来嘛…我等你…🌸')+'<br>再点一次换人嘛…';
turn=turn==='妍妍'?'蛋蛋':'妍妍';paintBest();burst(e.clientX,e.clientY,16);
}
});
})();

// ---- 🌙 月亮和地球 + 今日宜忌甜版 ----
(function moon(){
if(!$('moon-box'))return;
const START=new Date('2026-08-27T00:00:00+08:00');
const now=new Date();
const days=(now-START)/86400000;
// 月相：以 2000-01-06 新月为基准，朔望月 29.53058867 天
const synodic=29.53058867;
const age=((now-new Date('2000-01-06T18:14:00Z'))/86400000)%synodic;
const phase=age/synodic;
const moons=[[0.03,'🌑','新月'],[0.22,'🌒','娥眉月'],[0.28,'🌓','上弦月'],[0.47,'🌔','盈凸月'],
[0.53,'🌕','满月'],[0.72,'🌖','亏凸月'],[0.78,'🌗','下弦月'],[0.97,'🌘','残月'],[1.01,'🌑','新月']];
const [,icon,name]=moons.find(m=>phase<m[0]);
const illum=Math.round((1-Math.cos(2*Math.PI*phase))/2*100);
$('moon-icon').textContent=icon;
$('moon-box').innerHTML='今晚是<b>'+name+'</b>…月亮亮了 '+illum+'%…<br>'+
'我们在一起的这段时间…地球已经转了 <b>'+Math.floor(days)+'</b> 圈…<br>'+
'月亮绕着地球走了 <b>'+(days/27.32).toFixed(1)+'</b> 圈…<br>'+
'不管月亮圆不圆…我都陪你看嘛…🌙';
const yi=['宜想我','宜夸夸','宜喝奶茶','宜早点睡','宜抱抱','宜吃甜的','宜发呆','宜听歌','宜散步','宜许愿'];
const ji=['忌熬夜','忌饿肚子','忌不开心','忌淋雨','忌想太多','忌不回消息','忌累着自己','忌忘记喝水'];
const seed=now.getFullYear()*372+(now.getMonth()+1)*31+now.getDate();
$('yiji-yi').textContent=yi[seed%yi.length]+' · '+yi[(seed*7+3)%yi.length];
$('yiji-ji').textContent=ji[seed%ji.length]+' · '+ji[(seed*5+2)%ji.length];
})();

// ---- ⌨️ 情话打字机 ----
(function typewriter(){
const box=$('type-box');if(!box)return;
const lines=[
'妍妍…我把喜欢你这件事…写进了每一天里…',
'世界很大…我只想在你身边小小地待着…',
'你笑的时候…我心里的花就开了…',
'累了就靠过来嘛…我的肩膀一直给你留着…',
'想你的时候…连风都是甜的…',
'我们慢慢来嘛…一辈子那么长…我要陪你走完…',
'你是我所有平凡日子里…最不平凡的惊喜…',
'晚安之前…先把今天的想念都交给我嘛…'];
let idx=0,timer=null;
function type(){
clearInterval(timer);
const text=lines[idx%lines.length];idx++;
if(reducedMotion()){box.textContent=text;return;}
let i=0;box.innerHTML='<span class="type-caret"></span>';
timer=setInterval(()=>{
i++;
box.innerHTML=escHtml(text.slice(0,i))+'<span class="type-caret"></span>';
if(i>=text.length)clearInterval(timer);
},95);
}
$('type-btn').addEventListener('click',type);
type();
})();

// ---- 💬 夸夸弹幕 ----
(function danmaku(){
const stage=$('danmaku-stage');if(!stage)return;
const praises=['妍妍超可爱…','今天也闪闪发光…','笑起来最好看…','辛苦啦…抱抱…',
'你是最棒的…','想你想你想你…','妍妍是宝藏女孩…','温柔又厉害…',
'今天也要开心嘛…','我超喜欢你…','小太阳本阳…','值得所有夸夸…'];
let timer=null,count=0;
function launch(text){
const el=document.createElement('span');
el.className='danmaku-item';el.textContent=text||pick(praises);
el.style.top=(6+Math.random()*78)+'%';
el.style.fontSize=(0.95+Math.random()*0.55)+'rem';
el.style.animationDuration=(6.5+Math.random()*4)+'s';
stage.appendChild(el);
el.addEventListener('animationend',()=>el.remove());
setTimeout(()=>el.remove(),12000);
}
$('danmaku-btn').addEventListener('click',e=>{
if(timer){clearInterval(timer);timer=null;$('danmaku-btn').textContent='开始夸夸 💬';
$('danmaku-msg').textContent='弹幕停啦…夸夸都记在心里啦…💗';return;}
$('danmaku-btn').textContent='停一停 ✋';
$('danmaku-msg').textContent='夸夸弹幕发射中…都是说给妍妍听的嘛…';
launch();launch();launch();
timer=setInterval(()=>{launch();count++;
if(count%14===0)launch('💗💗💗 妍妍我爱你 💗💗💗');},900);
burst(e.clientX,e.clientY,14);
});
$('danmaku-send').addEventListener('click',()=>{
const v=$('danmaku-input').value.trim();
if(!v){$('danmaku-msg').textContent='先写一句嘛…';return;}
launch(v);$('danmaku-input').value='';
$('danmaku-msg').textContent='发出去啦…看它飘过去嘛…💬';
});
})();

// ---- 🧩 爱心拼图（滑动拼图）----
(function puzzle(){
const grid=$('puzzle-grid');if(!grid)return;
const icons=['💗','🌸','🧋','🍰','🌙','⭐','🐰','🎀'];
let cells=[0,1,2,3,4,5,6,7,8],moves=0; // 8 = 空格
function render(){
grid.innerHTML=cells.map((c,i)=>
'<button type="button" class="puzzle-cell'+(c===8?' blank':'')+'" data-cell="'+i+'" aria-label="拼图块">'+
(c===8?'':icons[c])+'</button>').join('');
grid.querySelectorAll('[data-cell]').forEach(b=>b.addEventListener('click',()=>move(+b.dataset.cell)));
$('puzzle-msg').textContent=moves?'已经走了 '+moves+' 步啦…把小图标排回顺序嘛…':'点空格旁边的小图标…把它滑过去嘛…';
}
function solved(){return cells.every((c,i)=>c===i);}
function move(i){
const blank=cells.indexOf(8);
const near=Math.abs(Math.floor(i/3)-Math.floor(blank/3))+Math.abs(i%3-blank%3)===1;
if(!near)return;
[cells[i],cells[blank]]=[cells[blank],cells[i]];moves++;render();
if(solved()&&moves>0){
$('puzzle-msg').innerHTML='拼好啦！！只用了 '+moves+' 步…<br>就像我们一样…兜兜转转还是在一起…💞';
burst(innerWidth/2,innerHeight/2,34);
}
}
function shuffle(){
cells=[0,1,2,3,4,5,6,7,8];moves=0;
// 从完成状态随机滑动，保证可解
for(let n=0;n<90;n++){
const blank=cells.indexOf(8);
const opts=[blank-3,blank+3,blank-1,blank+1].filter(i=>
i>=0&&i<9&&Math.abs(Math.floor(i/3)-Math.floor(blank/3))+Math.abs(i%3-blank%3)===1);
const i=pick(opts);[cells[i],cells[blank]]=[cells[blank],cells[i]];
}
if(solved())shuffle();else render();
}
$('puzzle-shuffle').addEventListener('click',shuffle);
shuffle();
})();

// ---- 🖼️ 倒数日海报 ----
(function poster(){
const cv=$('poster-canvas');if(!cv)return;
const START=new Date('2026-08-27T00:00:00+08:00');
function nextAnniv(now){
let y=now.getFullYear();
let d=new Date(y,7,27);
if(d<=now)d=new Date(y+1,7,27);
return d;
}
function draw(){
const ctx=cv.getContext('2d');const W=cv.width,H=cv.height;
const now=new Date();
const days=Math.floor((now-START)/86400000)+1;
const left=Math.ceil((nextAnniv(now)-now)/86400000);
const g=ctx.createLinearGradient(0,0,W,H);
g.addColorStop(0,'#fff7e6');g.addColorStop(.55,'#ffe3ec');g.addColorStop(1,'#ffb3c6');
ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
const hi=ctx.createLinearGradient(0,0,0,H*.45);
hi.addColorStop(0,'rgba(255,255,255,.65)');hi.addColorStop(1,'rgba(255,255,255,0)');
ctx.fillStyle=hi;ctx.fillRect(0,0,W,H*.45);
ctx.textAlign='center';
ctx.font='64px sans-serif';
[[90,120],[550,100],[70,740],[570,760],[320,90]].forEach(([x,y],i)=>{
ctx.globalAlpha=.45;ctx.fillText(['💗','🌸','✨','🩷','💖'][i],x,y);});
ctx.globalAlpha=1;
ctx.fillStyle='#b12a5e';ctx.font='bold 46px sans-serif';
ctx.fillText('妍妍 ❤ 蛋蛋',W/2,210);
ctx.font='34px sans-serif';ctx.globalAlpha=.8;
ctx.fillText('我们在一起的',W/2,300);ctx.globalAlpha=1;
ctx.font='900 190px sans-serif';ctx.fillStyle='#e0447c';
ctx.fillText(days,W/2,500);
ctx.font='bold 44px sans-serif';ctx.fillStyle='#b12a5e';
ctx.fillText('天',W/2,575);
ctx.font='34px sans-serif';ctx.globalAlpha=.85;
ctx.fillText('距离下一个纪念日还有 '+left+' 天…',W/2,665);
ctx.fillText('2026.8.27 … 故事开始的地方',W/2,725);
ctx.globalAlpha=1;ctx.font='54px sans-serif';
ctx.fillText('🌸 🥚',W/2,800);
}
draw();
$('poster-save').addEventListener('click',e=>{
draw();
const a=document.createElement('a');a.download='我们在一起的海报.png';
a.href=cv.toDataURL('image/png');a.click();
$('poster-msg').textContent='海报保存好啦…可以当壁纸嘛…🖼️';burst(e.clientX,e.clientY,18);});
})();

// ---- 🎲 双人骰子比大小（并入真心话页小彩蛋时也可独立用）----
(function diceDuel(){
if(!$('dice-btn'))return;
let scores={'妍妍':0,'蛋蛋':0},round=0;
const faces=['⚀','⚁','⚂','⚃','⚄','⚅'];
$('dice-btn').addEventListener('click',e=>{
const a=1+Math.floor(Math.random()*6),b=1+Math.floor(Math.random()*6);
const da=$('dice-a'),db=$('dice-b');
[da,db].forEach(d=>{d.classList.remove('rolling');void d.offsetWidth;d.classList.add('rolling');});
setTimeout(()=>{da.textContent=faces[a-1];db.textContent=faces[b-1];},reducedMotion()?0:260);
round++;
if(a>b)scores['妍妍']++;else if(b>a)scores['蛋蛋']++;
$('dice-msg').innerHTML='第 '+round+' 局…妍妍 '+a+' 点 · 蛋蛋 '+b+' 点…'+
(a===b?'平局啦…默契嘛…💞':a>b?'妍妍赢啦…要奖励嘛…🌸':'蛋蛋赢啦…让着妍妍一点嘛…🥚')+
'<br>总比分…妍妍 '+scores['妍妍']+' : '+scores['蛋蛋']+' 蛋蛋…';
if(a!==b)burst(e.clientX,e.clientY,12);
});
})();
