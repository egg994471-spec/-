// ===== 液态玻璃底栏 + 新功能（每日一问 / 爱心收集罐 / 默契大考验 / 星空许愿瓶 / 情侣挂件）=====
// 依赖主脚本的 $ / store / pick / burst（同一全局作用域）

// ---- 底部导航：液态滑动指示器 ----
(function liquidNav(){
const nav=document.querySelector('.quick-nav');if(!nav)return;
const ind=nav.querySelector('.qn-indicator');
const btns=[...nav.querySelectorAll('button')];
let active=null;
function move(btn,animate){
if(!btn)return;
const navR=nav.getBoundingClientRect(),r=btn.getBoundingClientRect();
ind.style.width=r.width+'px';
ind.style.transform='translateX('+(r.left-navR.left)+'px)';
btns.forEach(b=>b.classList.toggle('qn-active',b===btn));
if(animate&&active&&active!==btn&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
ind.classList.remove('liquid');void ind.offsetWidth;ind.classList.add('liquid');
}
active=btn;
}
function fromHash(){
const m=location.hash.match(/^#page-(\w+)$/);
const key=m?m[1]:'home';
const btn=btns.find(b=>(b.dataset.nav||'home')===key)||btns[0];
requestAnimationFrame(()=>move(btn,true));
}
btns.forEach(b=>b.addEventListener('click',()=>move(b,true)));
addEventListener('hashchange',fromHash);
addEventListener('popstate',()=>setTimeout(fromHash,30));
addEventListener('resize',()=>move(active,false));
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>move(active,false));
requestAnimationFrame(()=>move(btns[0],false));
fromHash();
})();

// ---- 💌 每日一问：每天一个问题，答案存在这台手机里 ----
(function dailyQ(){
const qs=[
'今天有什么小事让你偷偷开心了嘛…',
'如果现在能瞬移…你最想去哪里嘛…',
'你最近最想吃的东西是什么嘛…',
'今天的你…想用哪首歌形容嘛…',
'有什么话想对明天的自己说嘛…',
'我们之间…你最喜欢哪个瞬间嘛…',
'今天累不累嘛…想怎么放松…',
'如果明天放假…你想怎么过嘛…',
'你心里最近在惦记什么嘛…',
'有什么小愿望想让我帮你实现嘛…',
'今天看到什么可爱的东西了嘛…',
'你觉得我们最默契的地方是哪里嘛…',
'睡前最后想到的会是什么嘛…',
'有什么事一直想做还没做嘛…',
'今天的快乐打几分嘛…为什么…',
'你想和我一起去的下一个地方是哪里嘛…',
'最近有什么歌单曲循环嘛…',
'你小时候最喜欢的零食是什么嘛…',
'如果能拥有一天超能力…你想要什么嘛…',
'今天有没有想我嘛…想了几次…',
'你最想收到我送的什么小东西嘛…',
'有什么烦恼想丢给我帮你分担嘛…',
'你理想中的周末是什么样子嘛…',
'今天的天气像你的心情嘛…',
'你最近学到什么新东西了嘛…',
'我们下次见面…第一件事想做什么嘛…',
'有什么话平时不好意思说嘛…写在这里…',
'你觉得自己今天哪里做得特别好嘛…',
'想一起养一只什么小宠物嘛…',
'到年底之前…你最想完成什么嘛…'];
const today=new Date();
const key=today.getFullYear()+'-'+(today.getMonth()+1)+'-'+today.getDate();
const seed=today.getFullYear()*372+(today.getMonth()+1)*31+today.getDate();
const q=qs[seed%qs.length];
let log=store.get('dailyQ',[]);
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
$('dq-question').textContent=q;
const mine=log.find(x=>x.d===key);
if(mine)$('dq-answer').value=mine.a;
function render(){
$('dq-streak').textContent=log.length?'已经回答过 '+log.length+' 天啦…一天一问…慢慢攒成我们的日记…':'';
$('dq-history').innerHTML=log.slice(0,14).map(x=>
'<div class="qa-item"><span style="opacity:.6">'+x.d+'</span><br><b>'+esc(x.q)+'</b><br>'+esc(x.a)+'</div>').join('')
||'<p style="opacity:.65;line-height:1.9">还没有记录…回答今天这一问嘛…</p>';
}
render();
$('dq-save').addEventListener('click',e=>{
const a=$('dq-answer').value.trim();
if(!a){$('dq-status').textContent='先写一句嘛…随便写都好…';return;}
log=log.filter(x=>x.d!==key);
log.unshift({d:key,q,a});store.set('dailyQ',log.slice(0,400));
$('dq-status').textContent='记好啦…存在这台手机里…以后回头看都是回忆…❤';
render();burst(e.clientX,e.clientY,18);
});
})();

// ---- 🫙 爱心收集罐：点一下收一颗，攒满有惊喜 ----
(function heartJar(){
let count=store.get('jarHearts',0);
const CAP=100;
const miles=[[1,'第一颗爱心入罐啦…'],[10,'十颗啦…罐子开始冒泡啦…'],[30,'三十颗…想念都要溢出来啦…'],[52,'52颗…是我爱你的暗号…'],[80,'八十颗…快要装满啦…'],[100,'装满啦！！一罐子都是我对你的喜欢…💗']];
function render(){
const inJar=Math.min(count,CAP);
$('jar-count').textContent=count;
$('jar-fill').style.height=(inJar/CAP*100)+'%';
const icons=['💗','🩷','💖','🌸','✨'];
$('jar-hearts').innerHTML=Array.from({length:Math.min(inJar,60)},(_,i)=>icons[i%icons.length]).join('');
$('jar-msg').textContent=count>=CAP?'罐子装满啦…再点就是溢出来的喜欢…💞':
[...miles].reverse().find(m=>count>=m[0])?.[1]||'点下面…把想念一颗颗收进罐子里嘛…';
}
render();
$('jar-add').addEventListener('click',e=>{
count++;store.set('jarHearts',count);render();
burst(e.clientX,e.clientY,count%52===0?36:7);
});
$('jar-reset').addEventListener('click',()=>{
if(!confirm('真的要倒空罐子嘛…里面的想念可都是我攒的…'))return;
count=0;store.set('jarHearts',0);render();
});
})();

// ---- 🎯 默契大考验：两个人轮流选，看看选得一样嘛 ----
(function syncGame(){
const rounds=[
['周末更想干嘛…',['宅家追剧','出门逛逛','睡到自然醒']],
['奶茶甜度选哪个嘛…',['三分糖','五分糖','全糖快乐']],
['约会第一站去哪嘛…',['吃好吃的','看电影','抓娃娃']],
['下雨天想干嘛…',['窝着聊天','听雨发呆','吃火锅']],
['礼物更喜欢哪种嘛…',['手写信','小惊喜','实用的东西']],
['旅行想去哪里嘛…',['海边','山里','热闹的城市']],
['睡前最后一件事嘛…',['说晚安','刷会儿视频','想想明天']],
['心情不好时想要嘛…',['抱抱','安静陪伴','逗我开心']],
['早餐吃什么嘛…',['包子豆浆','面包牛奶','再睡五分钟']],
['纪念日怎么过嘛…',['吃顿好的','出去玩','安安静静陪伴']]];
let stage='intro',idx=0,first=null,score=0,picks=[];
const box=$('sync-box'),opts=$('sync-opts'),msg=$('sync-msg'),btn=$('sync-btn');
function showOpts(list,onPick){
opts.innerHTML=list.map((o,i)=>'<button type="button" class="sync-opt" data-sync="'+i+'">'+o+'</button>').join('');
opts.querySelectorAll('[data-sync]').forEach(b=>b.addEventListener('click',()=>onPick(+b.dataset.sync)));
}
function intro(){
stage='intro';idx=0;score=0;picks=[];
box.textContent='两个人用同一台手机玩嘛…先一个人选…再换另一个人选…看看默契有几分…';
opts.innerHTML='';msg.textContent='';btn.textContent='开始考验 🎯';btn.style.display='';
}
function ask(who){
const [q,list]=rounds[idx];
box.textContent='第 '+(idx+1)+' / '+rounds.length+' 题 · '+who+'来选嘛…\n'+q;
btn.style.display='none';
showOpts(list,i=>{
if(who==='妍妍'){first=i;msg.textContent='妍妍选好啦…把手机给蛋蛋…不许偷看嘛…🙈';
setTimeout(()=>{msg.textContent='';ask('蛋蛋');},900);opts.innerHTML='';}
else{
const same=i===first;if(same)score++;
picks.push({q,a:rounds[idx][1][first],b:rounds[idx][1][i],same});
msg.textContent=same?'默契！！选得一模一样…💗':'不一样呢…妍妍选了「'+rounds[idx][1][first]+'」…蛋蛋选了「'+rounds[idx][1][i]+'」…';
opts.innerHTML='';idx++;
btn.style.display='';btn.textContent=idx>=rounds.length?'看结果 🏆':'下一题 ›';
stage='next';
}
});
}
btn.addEventListener('click',e=>{
if(stage==='intro'){msg.textContent='先让妍妍选嘛…蛋蛋转过头去…';ask('妍妍');}
else if(stage==='next'){
if(idx>=rounds.length){
stage='done';
const pct=Math.round(score/rounds.length*100);
box.textContent='默契值 '+pct+'% …答对 '+score+' / '+rounds.length+' 题…'+
(pct>=80?'我们也太默契啦…天生一对嘛…💞':pct>=50?'很有默契啦…剩下的慢慢磨合嘛…💗':'不一样也没关系嘛…互补也是缘分…🌸');
opts.innerHTML=picks.map(p=>'<div class="qa-item">'+(p.same?'💗':'🌸')+' <b>'+p.q+'</b><br>妍妍：'+p.a+' · 蛋蛋：'+p.b+'</div>').join('');
msg.textContent='';btn.textContent='再玩一轮 🎯';stage='intro';
burst(e.clientX,e.clientY,30);
}else{msg.textContent='';ask('妍妍');}
}
});
intro();
})();

// ---- 🌠 星空许愿瓶：把愿望装进瓶子，摇一摇随机捞一个 ----
(function wishBottle(){
let bottles=store.get('wishBottles',[]);
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function render(){
$('bottle-count').textContent=bottles.length?'瓶子里已经装了 '+bottles.length+' 个愿望啦…存在这台手机里…':'瓶子还空空的…装进第一个愿望嘛…';
}
render();
$('bottle-add').addEventListener('click',e=>{
const v=$('bottle-input').value.trim();
if(!v){$('bottle-msg').textContent='先写个愿望嘛…';return;}
bottles.unshift({t:v,at:Date.now()});store.set('wishBottles',bottles.slice(0,200));
$('bottle-input').value='';render();
$('bottle-msg').textContent='装进瓶子啦…星星会帮你看着的…✨';
burst(e.clientX,e.clientY,16);
});
$('bottle-shake').addEventListener('click',e=>{
if(!bottles.length){$('bottle-msg').textContent='瓶子是空的嘛…先装个愿望进去…';return;}
const stage=$('bottle-stage');stage.classList.remove('shaking');void stage.offsetWidth;stage.classList.add('shaking');
$('bottle-msg').textContent='摇一摇…看看捞到哪个愿望…';
setTimeout(()=>{
const b=pick(bottles);
$('bottle-msg').innerHTML='捞到啦…🌠<br><b style="font-size:1.2rem">「'+esc(b.t)+'」</b><br>这个愿望…我们一起慢慢实现嘛…';
burst(e.clientX,e.clientY,20);
},1600);
});
})();

// ---- 🧸 情侣挂件：拼一张专属小卡片，可以保存成图片 ----
(function charm(){
const lefts=['🌸','🐰','🐱','🦋','🍓','🌙'];
const rights=['🥚','🐶','🐻','🚀','🍰','☀️'];
const bgs=[['#ffe3ec','#ffb3c6'],['#fff3d6','#ffd98a'],['#e3f0ff','#a8c8ff'],['#e6f7ec','#9fe3b8'],['#f3e8ff','#c9a8ff'],['#2e1a26','#6b2a4a']];
let L='🌸',R='🥚',bg=0;
function row(id,list,cur,onPick){
$(id).innerHTML=list.map(x=>'<button type="button" class="pick-btn'+(x===cur?' sel':'')+'" data-pick="'+x+'">'+x+'</button>').join('');
$(id).querySelectorAll('[data-pick]').forEach(b=>b.addEventListener('click',()=>onPick(b.dataset.pick)));
}
function draw(){
const cv=$('charm-canvas'),ctx=cv.getContext('2d');
const [c1,c2]=bgs[bg];
const g=ctx.createLinearGradient(0,0,640,640);g.addColorStop(0,c1);g.addColorStop(1,c2);
ctx.fillStyle=g;ctx.fillRect(0,0,640,640);
// 玻璃高光
const hi=ctx.createLinearGradient(0,0,0,320);hi.addColorStop(0,'rgba(255,255,255,.55)');hi.addColorStop(1,'rgba(255,255,255,0)');
ctx.fillStyle=hi;ctx.fillRect(0,0,640,320);
// 漂浮小爱心
ctx.font='34px sans-serif';ctx.textAlign='center';
[[90,110],[550,90],[70,520],[570,540],[320,80],[120,320],[530,330]].forEach(([x,y],i)=>{
ctx.globalAlpha=.5;ctx.fillText(['💗','🩷','✨','🌸'][i%4],x,y);});
ctx.globalAlpha=1;
ctx.font='190px sans-serif';
ctx.fillText(L,205,340);ctx.fillText(R,435,340);
ctx.font='90px sans-serif';ctx.fillText('💗',320,300);
const dark=bg===5;
ctx.fillStyle=dark?'#ffe9f0':'#b12a5e';
ctx.font='bold 54px sans-serif';
const name=($('charm-text').value.trim()||'妍妍 ❤ 蛋蛋');
ctx.fillText(name,320,470);
ctx.font='34px sans-serif';ctx.globalAlpha=.85;
ctx.fillText('2026.8.27 … 我们在一起啦',320,535);
ctx.globalAlpha=1;
}
function render(){
row('charm-left',lefts,L,v=>{L=v;render();});
row('charm-right',rights,R,v=>{R=v;render();});
$('charm-bg').innerHTML=bgs.map((b,i)=>'<button type="button" class="pick-btn'+(i===bg?' sel':'')+'" data-bg="'+i+'" style="background:linear-gradient(145deg,'+b[0]+','+b[1]+')">🎨</button>').join('');
$('charm-bg').querySelectorAll('[data-bg]').forEach(b=>b.addEventListener('click',()=>{bg=+b.dataset.bg;render();}));
draw();
}
$('charm-text').addEventListener('input',draw);
$('charm-save').addEventListener('click',e=>{
const a=document.createElement('a');
a.download='妍妍和蛋蛋的挂件.png';
a.href=$('charm-canvas').toDataURL('image/png');
a.click();
$('charm-msg').textContent='保存好啦…可以当壁纸或者头像挂件嘛…🧸';
burst(e.clientX,e.clientY,18);
});
render();
})();
