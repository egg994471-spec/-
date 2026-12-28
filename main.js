
const START = new Date('2026-08-27T00:00:00+08:00');
// 每日一句：按时段问候 + 按日期轮换
(function daily() {
const now = new Date();
const h = now.getHours();
const greet = h < 6 ? '这么晚还没睡呀…妍妍…' :
h < 11 ? '早上好呀…妍妍…' :
h < 14 ? '中午好呀…妍妍…记得吃饭嘛…' :
h < 18 ? '下午好呀…妍妍…' :
h < 23 ? '晚上好呀…妍妍…' : '夜深啦…妍妍…';
const lines = [
'今天也要开开心心的…', '我今天也在想你…', '你笑起来最好看了…',
'累了就歇会儿…我陪你…', '记得多喝水呀…', '今天的你也超可爱…',
'想吃什么就告诉我嘛…', '有你在…每天都值得期待…',
'别熬夜呀…我会心疼的…', '妍妍是我最喜欢的人…',
];
const dayIdx = Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 86400000);
document.getElementById('daily').textContent = greet + lines[dayIdx % lines.length];
})();
// 在一起计数 + 纪念日倒计时
function tick() {
const now = new Date();
const diff = now - START;
const days = Math.floor(diff / 86400000);
const h = Math.floor(diff / 3600000) % 24;
const m = Math.floor(diff / 60000) % 60;
const s = Math.floor(diff / 1000) % 60;
document.getElementById('days').textContent = '第 ' + (days + 1) + ' 天';
const fmtN=n=>n.toLocaleString('zh-CN');
document.getElementById('num-days').textContent=fmtN(days+1);
document.getElementById('num-hours').textContent=fmtN(Math.floor(diff/3600000));
document.getElementById('num-mins').textContent=fmtN(Math.floor(diff/60000));
document.getElementById('num-secs').textContent=fmtN(Math.floor(diff/1000));
document.getElementById('hms').textContent =
'已经 ' + days + ' 天 ' + h + ' 小时 ' + m + ' 分 ' + s + ' 秒啦（从 2026.8.27 算起）';
const milestones = [100, 200, 300, 365, 500, 520, 730, 1000];
const next = milestones.find(d => days + 1 < d);
let text = '';
if (next) {
const target = new Date(START.getTime() + (next - 1) * 86400000);
const left = Math.ceil((target - now) / 86400000);
text = '距离我们 ' + next + ' 天纪念日还有 ' + left + ' 天';
document.getElementById('mile-bar').style.width=Math.min(100,(days+1)/next*100)+'%';
}
let anniv = new Date(now.getFullYear(), 7, 27);
if (anniv <= now) anniv = new Date(now.getFullYear() + 1, 7, 27);
const annivLeft = Math.ceil((anniv - now) / 86400000);
text += (text ? ' · ' : '') + '距离下一个 8.27 纪念日还有 ' + annivLeft + ' 天 🎂';
document.getElementById('milestone').textContent = text;
}
tick(); setInterval(tick, 1000);
// 戳蛋蛋 + 爱心 + 隐藏彩蛋
const pokeLines = [
'想你了…妍妍 ❤', '今天也要开开心心的…', '记得好好吃饭呀…',
'我在呢…一直都在…', '你笑起来最好看了…', '累了就歇会儿…我陪你…',
'妍妍是我最喜欢的人…', '嘿嘿…被你戳到啦…', '你一出现我心情就变好…',
];
let pokes = 0;
const msg = document.getElementById('msg');
function burst(x, y, count) {
for (let n = 0; n < (count || 10); n++) {
const el = document.createElement('div');
el.className = 'heart';
el.textContent = ['❤', '💗', '💖', '🩷'][Math.floor(Math.random() * 4)];
el.style.left = (x + (Math.random() - .5) * 180) + 'px';
el.style.top = (y + (Math.random() - .5) * 40) + 'px';
el.style.fontSize = (16 + Math.random() * 22) + 'px';
el.style.animationDelay = (Math.random() * .35) + 's';
document.body.appendChild(el);
setTimeout(() => el.remove(), 2800);
}
}
function poke(e) {
pokes++;
const x = e.clientX || innerWidth / 2, y = e.clientY || innerHeight / 2;
if (pokes === 10) {
msg.textContent = '被你戳出来啦…妍妍…我超超超喜欢你 ❤❤❤';
burst(x, y, 40);
} else {
msg.textContent = pokeLines[(pokes - 1) % pokeLines.length];
burst(x, y, 10);
}
}
document.getElementById('poke').addEventListener('click', poke);
document.getElementById('egg').addEventListener('click', poke);
// 小游戏
const foods = ['火锅', '烧烤', '麻辣烫', '寿司', '汉堡', '拉面', '烤肉', '披萨', '饺子', '奶茶配小蛋糕', '蛋蛋给你做', '妍妍说了算'];
const plays = ['看电影', '逛夜市', '去公园散步', '抓娃娃', '唱歌', '去海边/湖边', '逛街买买买', '在家躺平追剧', '拍一组照片', '去吃好吃的', '妍妍说了算'];
function draw(list) {
const el = document.getElementById('game-result');
let n = 0;
const timer = setInterval(() => {
el.textContent = list[Math.floor(Math.random() * list.length)];
if (++n > 14) { clearInterval(timer); el.textContent = '就它了：' + el.textContent + ' 🎉'; }
}, 80);
}
document.getElementById('eat').addEventListener('click', () => draw(foods));
document.getElementById('play').addEventListener('click', () => draw(plays));
// 暗号信箱
document.getElementById('unlock').addEventListener('click', (e) => {
const v = document.getElementById('code').value.trim();
if (v === '0827') {
document.getElementById('secret').style.display = 'block';
burst(e.clientX || innerWidth / 2, e.clientY || innerHeight / 2, 30);
} else {
document.getElementById('code').value = '';
document.getElementById('code').placeholder = '不对哦…再想想嘛…';
}
});
// 留言许愿
document.getElementById('send-wish').addEventListener('click', async (e) => {
const text = document.getElementById('wish').value.trim();
const status = document.getElementById('wish-status');
if (!text) { status.textContent = '先写点什么再发呀'; return; }
status.textContent = '正在发给蛋蛋…';
try {
const r = await fetch('/api/wish', {
method: 'POST',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify({ message: text }),
});
if (!r.ok) throw new Error('bad');
status.textContent = '发出去啦…我会看到的 ❤';
document.getElementById('wish').value = '';
burst(e.clientX || innerWidth / 2, e.clientY || innerHeight / 2, 24);
} catch {
status.textContent = '没发出去…再试一次嘛…或者直接微信告诉我…';
}
});
// 生日 & 节日倒计时 + 节日当天惊喜
const BIRTHDAY = {month: 9, day: 21}; // 妍妍公历生日 9.21
const LUNAR_BIRTHDAY = {2026:'2026-09-24', 2027:'2027-09-14', 2028:'2028-10-02', 2029:'2029-09-21', 2030:'2030-09-11', 2031:'2031-09-30'}; // 农历八月十四
const QIXI = {2026:'2026-08-19', 2027:'2027-08-08', 2028:'2028-08-26', 2029:'2029-08-16', 2030:'2030-08-05'};
function festivalDates(year) {
const list = [
{name:'元旦', icon:'🎆', date:new Date(year,0,1), msg:'新年快乐呀…妍妍…新的一年也要和我好好的…'},
{name:'情人节', icon:'💘', date:new Date(year,1,14), msg:'情人节快乐呀…妍妍…我最喜欢你了…'},
{name:'520', icon:'💗', date:new Date(year,4,20), msg:'520…妍妍…我爱你…'},
{name:'我们的纪念日', icon:'🥚❤', date:new Date(year,7,27), msg:'纪念日快乐呀…妍妍…从2026.8.27到今天…我一直都在…'},
{name:'圣诞节', icon:'🎄', date:new Date(year,11,25), msg:'圣诞快乐呀…妍妍…我就是你的圣诞礼物…'},
{name:'跨年夜', icon:'✨', date:new Date(year,11,31), msg:'跨年啦…妍妍…明年也要一起过嘛…'},
];
if (QIXI[year]) list.push({name:'七夕', icon:'🌌', date:new Date(QIXI[year]+'T00:00:00'), msg:'七夕快乐呀…妍妍…牛郎织女一年见一次…我们要天天见…'});
list.push({name:'妍妍生日（公历）', icon:'🎂', date:new Date(year,BIRTHDAY.month-1,BIRTHDAY.day), msg:'生日快乐呀…妍妍！！🎂 今天你最大…我什么都听你的…'});
if (LUNAR_BIRTHDAY[year]) list.push({name:'妍妍农历生日（八月十四）', icon:'🌙🎂', date:new Date(LUNAR_BIRTHDAY[year]+'T00:00:00'), msg:'农历生日快乐呀…妍妍！！🌙🎂 两个生日我都记得…'});
return list;
}
(function festivals() {
const now = new Date();
const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
let all = [...festivalDates(now.getFullYear()), ...festivalDates(now.getFullYear()+1)]
.sort((a,b) => a.date - b.date);
const future = all.filter(f => f.date >= today);
const birthdays = future.filter(f => f.name.includes('生日'));
const nextBirthdays = [birthdays.find(f => f.name.includes('公历')), birthdays.find(f => f.name.includes('农历'))].filter(Boolean);
const upcoming = [...future.filter(f => !f.name.includes('生日')).slice(0, 4), ...nextBirthdays]
.sort((a,b) => a.date - b.date);
document.getElementById('fest-list').innerHTML = upcoming.map((f, idx) => {
const left = Math.round((f.date - today) / 86400000);
const when = left === 0 ? '就是今天！🎉' : '还有 ' + left + ' 天';
const dstr = f.date.getFullYear() + '.' + (f.date.getMonth()+1) + '.' + f.date.getDate();
return '<div class="' + (idx === 0 ? 'next' : '') + '">' + f.icon + ' ' + f.name +
'（' + dstr + '）— ' + when + '</div>';
}).join('');
const todays = all.find(f => f.date.getTime() === today.getTime());
if (todays) {
const banner = document.getElementById('festival-banner');
banner.style.display = 'block';
banner.textContent = todays.icon + ' ' + todays.msg;
setTimeout(() => burst(innerWidth/2, innerHeight/3, 50), 600);
}
})();
// 表白信二级界面
(function letterPage() {
const page = document.getElementById('letter-page');
const scroll = document.getElementById('letter-scroll');
function open(push) {
page.hidden = false;
document.body.classList.add('letter-open');
scroll.scrollTop = 0;
if (push && location.hash !== '#letter') history.pushState({letter:true}, '', '#letter');
}
function close(fromPop) {
page.hidden = true;
document.body.classList.remove('letter-open');
if (!fromPop && location.hash === '#letter') history.back();
}
document.getElementById('open-letter').addEventListener('click', () => open(true));
document.getElementById('close-letter').addEventListener('click', () => close(false));
document.getElementById('close-letter-bottom').addEventListener('click', () => close(false));
addEventListener('popstate', () => { location.hash === '#letter' ? open(false) : close(true); });
addEventListener('keydown', e => { if (e.key === 'Escape' && !page.hidden) close(false); });
if (location.hash === '#letter') open(false);
})();
// 通用二级界面：把各功能卡片收进子页，菜单点开
(function subpages() {
const pages = {};
document.querySelectorAll('section[data-page]').forEach(sec => {
const key = sec.dataset.page;
const wrap = document.createElement('div');
wrap.className = 'letter-page subpage'; wrap.id = 'page-' + key;
wrap.setAttribute('role','dialog'); wrap.setAttribute('aria-modal','true');
wrap.setAttribute('aria-label', sec.dataset.title); wrap.hidden = true;
wrap.innerHTML = '<div class="letter-page-bar"><button type="button" class="letter-back">‹ 返回</button>' +
'<div class="letter-page-title"></div><div class="letter-bar-spacer"></div></div>' +
'<div class="letter-page-scroll"></div>';
wrap.querySelector('.letter-page-title').textContent = sec.dataset.title;
const scroll = wrap.querySelector('.letter-page-scroll');
sec.parentNode.insertBefore(wrap, sec);
scroll.appendChild(sec);
const bottom = document.createElement('button');
bottom.type = 'button'; bottom.className = 'letter-back-bottom'; bottom.textContent = '‹ 返回小站';
scroll.appendChild(bottom);
pages[key] = wrap;
const close = () => { if (location.hash === '#page-' + key) history.back(); else hide(key); };
wrap.querySelector('.letter-back').addEventListener('click', close);
bottom.addEventListener('click', close);
});
function hide(key){ if(pages[key]) pages[key].hidden = true;
if(!Object.values(pages).some(p=>!p.hidden)) document.body.classList.remove('subpage-open'); }
function show(key){ Object.keys(pages).forEach(hide);
if(pages[key]){ pages[key].hidden=false; document.body.classList.add('subpage-open');
pages[key].querySelector('.letter-page-scroll').scrollTop = 0; } }
document.querySelectorAll('[data-open]').forEach(btn => {
btn.addEventListener('click', () => {
const key = btn.dataset.open;
if (key === 'letter') { document.getElementById('open-letter').click(); return; }
show(key);
if (location.hash !== '#page-' + key) history.pushState({page:key}, '', '#page-' + key);
});
});
function fromHash(){ const m = location.hash.match(/^#page-(\w+)$/);
if (m && pages[m[1]]) show(m[1]); else Object.keys(pages).forEach(hide); }
addEventListener('popstate', fromHash);
addEventListener('keydown', e => { if (e.key === 'Escape' && /^#page-/.test(location.hash)) history.back(); });
fromHash();
// 留言字数
const wish = document.getElementById('wish');
const count = document.createElement('div'); count.className = 'wish-count';
wish.after(count);
const upd = () => count.textContent = wish.value.length + ' / 500';
wish.addEventListener('input', upd); upd();
})();
// ===== 新增互动功能 =====
const $=id=>document.getElementById(id);
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
const pick=a=>a[Math.floor(Math.random()*a.length)];
// 想你了
let miss=store.get('miss',0);
const missMsgs=[[0,'已经想了这么多次啦…'],[10,'想念开始冒泡啦…'],[52,'52次…是我爱你的暗号…'],[100,'一百次想念…我要被你想化了…'],[520,'520…这份想念我要好好封存…'],[1314,'1314…一生一世的想念…']];
function showMiss(){$('miss-num').textContent=miss;$('miss-msg').textContent=[...missMsgs].reverse().find(m=>miss>=m[0])[1];}
showMiss();
$('miss-btn').addEventListener('click',e=>{miss++;store.set('miss',miss);showMiss();burst(e.clientX,e.clientY,14);});
// 情话抽卡
const loveCards=['妍妍…你是我每天醒来第一个想到的人…','和你聊天的时间…过得总是特别特别快…','你的笑容就是我的充电器…','距离再远…想你的心都贴得很近很近…','今天的风好温柔…像你说话的样子…','我想把所有好吃的都分你一半…','你随口说的小事…我都记在心里…','有你在…平凡日子也闪闪发光…','想牵你的手…慢慢走很远很远的路…','你的小情绪…我都愿意接住…','妍妍是我心里的第一名…永远都是…','晚安之前…一定要先想你一遍…','你分享的视频…我都看得津津有味…','希望你每天都被温柔包围…也包括我…','我的未来计划里…每一页都有你…','你一出现…我心情就自动变好…','想和你一起看很多很多次日落…','你可爱这件事…我可以说一辈子…','不管多忙…回复你永远是第一顺位…','这张是隐藏款…我超超超喜欢你…'];
let drawn=store.get('drawn',0);
$('card-count').textContent=drawn?'已经抽过 '+drawn+' 张卡啦…':'';
$('draw-card').addEventListener('click',e=>{const c=pick(loveCards);$('card-box').textContent=c;drawn++;store.set('drawn',drawn);$('card-count').textContent='已经抽过 '+drawn+' 张卡啦';burst(e.clientX,e.clientY,8);});
// 夸夸
const praiseA=['妍妍今天','你的笑容','你说话的样子','你认真起来的样子','你撒娇的时候','你分享生活的时候'];
const praiseB=['可爱得犯规','像小太阳一样暖','让我心跳漏一拍','是我见过最甜的','闪闪发光的','温柔得不像话'];
const praiseC=['…我直接心动…','…谁看了不喜欢呀…','…我要好好珍藏…','…今天也被你治愈了…','…满分都嫌少嘛…'];
$('praise-btn').addEventListener('click',()=>{$('praise-box').textContent=pick(praiseA)+pick(praiseB)+pick(praiseC);});
// 理由52
const reasonBase=['你说话方式特别特别可爱','你总能接住我的小情绪','你会给我制造小惊喜','你分享视频的样子特别甜','你愿意听我胡思乱想','你让我想变得更稳定','你的笑容真的治愈我','你对我特别特别上心','你很尊重我的想法','和你聊天特别踏实','你让我感觉自己被需要','你包容我的不安','你的一举一动都撩动我的心','你让平凡日子都发光','你是我想长久陪伴的人','你让我心甘情愿变柔软','你出现后我不想再保持距离','双向奔赴的感觉真的好好','你记得我随口说的小事','你安慰人的时候特别温柔'];
const reasons=Array.from({length:52},(_,i)=>'第'+(i+1)+'个理由：'+reasonBase[i%reasonBase.length]+(i>=reasonBase.length?'…重要到要再说一遍…':'')+'…');
let rIdx=store.get('reasonIdx',0);
function showReason(){$('reason-box').textContent=reasons[rIdx];$('reason-idx').textContent=(rIdx+1)+' / 52';store.set('reasonIdx',rIdx);}
showReason();
$('reason-next').addEventListener('click',()=>{rIdx=(rIdx+1)%52;showReason();});
$('reason-prev').addEventListener('click',()=>{rIdx=(rIdx+51)%52;showReason();});
// 抱抱券
const couponDefs=[['🤗 普通抱抱券','兑换一个暖暖的抱抱…'],['🫂 紧紧抱抱券','抱住就不松手的那种…'],['🌙 晚安抱抱券','睡前抱抱…好梦加倍…'],['💗 心情不好专用券','不开心的时候优先兑换嘛…'],['🎂 生日限定券','生日当天双倍抱抱…'],['♾️ 无限抱抱券','永远有效…不限次数…']];
let usedCoupons=store.get('coupons',[]);
function showCoupons(){$('coupons').innerHTML=couponDefs.map((c,i)=>'<div class="coupon'+(usedCoupons.includes(i)?' used':'')+'"><b>'+c[0]+'</b><p>'+c[1]+'</p><button class="ghost" data-coupon="'+i+'">'+(usedCoupons.includes(i)?'已云兑换…再抱一次嘛…':'云兑换抱抱')+'</button></div>').join('');
document.querySelectorAll('[data-coupon]').forEach(b=>b.addEventListener('click',e=>{const i=+b.dataset.coupon;if(!usedCoupons.includes(i)){usedCoupons.push(i);store.set('coupons',usedCoupons);}showCoupons();burst(e.clientX,e.clientY,20);}));}
showCoupons();
// 刮刮乐
const scratchPrizes=['🎉 中奖啦…我的抱抱一个…','🍰 中奖啦…小蛋糕一块…见面兑现嘛…','💗 中奖啦…情话十句…我慢慢说给你听…','🧋 中奖啦…奶茶一杯…','🌟 隐藏奖…妍妍是全世界最可爱…','🎁 中奖啦…愿望实现券一张…'];
function initScratch(){$('scratch-under').textContent=pick(scratchPrizes);const cv=$('scratch'),ctx=cv.getContext('2d');ctx.globalCompositeOperation='source-over';const g=ctx.createLinearGradient(0,0,600,300);g.addColorStop(0,'#ffb3c6');g.addColorStop(1,'#ff8fab');ctx.fillStyle=g;ctx.fillRect(0,0,600,300);ctx.fillStyle='#fff';ctx.font='bold 36px sans-serif';ctx.textAlign='center';ctx.fillText('刮开看看 💗',300,160);ctx.globalCompositeOperation='destination-out';
let down=false;const pos=e=>{const r=cv.getBoundingClientRect();const t=e.touches?e.touches[0]:e;return[(t.clientX-r.left)*600/r.width,(t.clientY-r.top)*300/r.height];};
const scratch=e=>{if(!down)return;const[x,y]=pos(e);ctx.beginPath();ctx.arc(x,y,42,0,7);ctx.fill();e.preventDefault();};
cv.onpointerdown=e=>{down=true;scratch(e);};cv.onpointermove=scratch;cv.onpointerup=cv.onpointerleave=()=>down=false;}
initScratch();$('scratch-new').addEventListener('click',initScratch);
// 里程碑
(function(){const days=Math.floor((Date.now()-START)/86400000)+1;const ms=[7,30,52,100,131,200,300,365,520,730,1000,1314,2000,3650];
$('miles-list').innerHTML=ms.map(d=>{const date=new Date(START.getTime()+(d-1)*86400000);const done=days>=d;const pct=Math.min(100,Math.round(days/d*100));
return '<div style="text-align:left;margin-bottom:1rem"><b>'+(done?'✅':'⏳')+' '+d+'天</b> <span style="opacity:.65">'+date.getFullYear()+'.'+(date.getMonth()+1)+'.'+date.getDate()+(done?' 已达成':' 还有'+(d-days)+'天')+'</span><div class="progress"><i style="width:'+pct+'%"></i></div></div>';}).join('');})();
// 100件事
const things=['一起看日落','一起吃火锅','牵手散步','一起看电影','拍一组合照','一起抓娃娃','去海边或湖边','一起做一顿饭','交换手写信','一起听同一首歌','逛夜市吃小吃','一起看星星','给对方起昵称','一起过生日','一起跨年','去游乐园','一起喝奶茶','互相夸夸一整天','一起追一部剧','去公园野餐','一起放风筝','看一场烟花','一起淋一场小雨','给对方做早餐','一起去旅行','拍搞怪视频','一起唱歌','互换手机壁纸','一起种一盆植物','去动物园','一起滑冰或游泳','写未来信','一起看日出','庆祝100天','庆祝520天','一起过七夕','一起过情人节','给对方惊喜','一起逛超市','做情侣手链','一起学一道菜','去图书馆','一起骑单车','看雪或看樱花','一起许愿','保存聊天记录','做纪念册','一起玩游戏','互相按摩肩膀','一起吃冰淇淋','去山顶看风景','一起看演唱会','给对方唱歌','一起熬夜聊天','分享童年故事','见彼此的朋友','一起规划未来','存一个梦想基金','一起过纪念日','拍四格大头贴','一起吃烧烤','去水族馆','一起做手工','互送小礼物','一起看月亮','写100个优点','一起跳舞','去古镇逛逛','一起泡温泉','做早餐三明治','一起看动画片','给对方读故事','一起种花','去草原或森林','一起放孔明灯','庆祝1000天','一起变老','每天说晚安','每天分享日常','生气也要好好沟通','难过时抱抱','开心时分享','一起努力赚钱','一起布置小窝','养一只小宠物','一起学新技能','去看极光或银河','一起坐摩天轮','写诗给对方','一起吃遍一条街','互相剪指甲','一起午睡','看对方小时候照片','一起过圣诞','一起过元旦','给对方惊喜早餐','一起看球赛','去博物馆','一起做蛋糕','牵手走完一条长街','在桥上看夜景','一起数星星许愿','白头偕老'];
let doneThings=store.get('things',[]);
function showThings(){$('list100').innerHTML=things.map((t,i)=>'<label class="check-item'+(doneThings.includes(i)?' done':'')+'"><input type="checkbox" data-thing="'+i+'" '+(doneThings.includes(i)?'checked':'')+'><span>'+(i+1)+'. '+t+'</span></label>').join('');
$('list-bar').style.width=doneThings.length+'%';$('list-count').textContent='已完成 '+doneThings.length+' / 100 件';
document.querySelectorAll('[data-thing]').forEach(c=>c.addEventListener('change',()=>{const i=+c.dataset.thing;doneThings=c.checked?[...doneThings,i]:doneThings.filter(x=>x!==i);store.set('things',doneThings);showThings();}));}
showThings();
// 愿望清单
let wishItems=store.get('wishItems',[{t:'早点见面…实实在在陪伴彼此…',done:false},{t:'一起过下一个纪念日',done:false}]);
function showWishes(){$('wish-list').innerHTML=wishItems.map((w,i)=>'<label class="check-item'+(w.done?' done':'')+'"><input type="checkbox" data-wishitem="'+i+'" '+(w.done?'checked':'')+'><span>'+w.t.replace(/</g,'&lt;')+'</span></label>').join('')||'<p style="opacity:.6">还没有愿望，写一个吧</p>';
document.querySelectorAll('[data-wishitem]').forEach(c=>c.addEventListener('change',()=>{wishItems[+c.dataset.wishitem].done=c.checked;store.set('wishItems',wishItems);showWishes();}));}
showWishes();
$('wish-add').addEventListener('click',()=>{const v=$('wish-input').value.trim();if(!v)return;wishItems.unshift({t:v,done:false});store.set('wishItems',wishItems);$('wish-input').value='';showWishes();});
// 运势
const fortunes=['🌸 大吉…今天你的笑容会带来好运…','💗 上上签…想念的人也在想你…就是我嘛…','🍀 吉…适合吃点甜的…心情加倍…','✨ 大吉…会有小惊喜悄悄靠近你…','🌙 中吉…早点休息嘛…明天更甜…','🧋 吉…奶茶运旺盛…犒劳一下自己…','💖 上上签…心动值爆表的一天…','🌈 吉…烦恼会自己散开的…别怕…'];
$('fortune-btn').addEventListener('click',e=>{$('fortune-box').textContent=pick(fortunes);burst(e.clientX,e.clientY,10);});
// 问答
const quiz=[['我们在一起的日子是嘛…',['8月19日','8月27日','9月21日'],1],['妍妍公历生日是嘛…',['9月21日','8月27日','5月20日'],0],['暗号信箱的密码是嘛…',['0520','0827','0921'],1],['手写信惊喜是哪天嘛…',['8月21日','8月24日','8月19日'],0],['妍妍农历生日是嘛…',['八月十五','八月十四','七月初七'],1],['我最喜欢的人是嘛…',['妍妍','还是妍妍','永远是妍妍'],0]];
let qi=0,qScore=0,qLock=false;
function showQuiz(){if(qi>=quiz.length){$('quiz-q').textContent='答完啦…得分 '+qScore+' / '+quiz.length+(qScore===quiz.length?'…满分…你太了解我们啦💗':'…没关系嘛…我陪你慢慢记…');$('quiz-opts').innerHTML='<button class="quiz-opt" id="quiz-restart">再来一轮</button>';$('quiz-restart').onclick=()=>{qi=0;qScore=0;showQuiz();};return;}
const[q,opts]=quiz[qi];$('quiz-score').textContent='第 '+(qi+1)+' / '+quiz.length+' 题 · 已答对 '+qScore;$('quiz-q').textContent=q;$('quiz-msg').textContent='';qLock=false;
$('quiz-opts').innerHTML=opts.map((o,i)=>'<button class="quiz-opt" data-opt="'+i+'">'+o+'</button>').join('');
document.querySelectorAll('[data-opt]').forEach(b=>b.addEventListener('click',()=>{if(qLock)return;qLock=true;const right=quiz[qi][2];const chosen=+b.dataset.opt;
document.querySelectorAll('[data-opt]').forEach(x=>{if(+x.dataset.opt===right)x.classList.add('right');});
if(chosen===right){qScore++;$('quiz-msg').textContent='答对啦…好棒💗';}else{b.classList.add('wrong');$('quiz-msg').textContent='差一点点…正确答案标绿啦…';}
setTimeout(()=>{qi++;showQuiz();},1100);}));}
showQuiz();
// 翻牌
const memIcons=['💗','🌸','🧋','🎂','🌙','✨','🥚','💌'];
let memOpen=[],memMatched=0,memMoves=0,memLock=false;
function initMem(){const deck=[...memIcons,...memIcons].sort(()=>Math.random()-.5);memOpen=[];memMatched=0;memMoves=0;
$('mem-info').textContent='翻开两张一样的就配对成功';
$('mem-grid').innerHTML=deck.map((ic,i)=>'<button class="mem-card" data-mem="'+i+'" data-icon="'+ic+'">❤</button>').join('');
document.querySelectorAll('[data-mem]').forEach(c=>c.addEventListener('click',()=>{if(memLock||c.classList.contains('open'))return;c.classList.add('open');c.textContent=c.dataset.icon;memOpen.push(c);
if(memOpen.length===2){memMoves++;const[a,b]=memOpen;if(a.dataset.icon===b.dataset.icon){a.classList.add('matched');b.classList.add('matched');memMatched++;memOpen=[];$('mem-info').textContent='配对成功 '+memMatched+' / 8 · 用了 '+memMoves+' 步';if(memMatched===8)$('mem-info').textContent='全部配对成功…用了 '+memMoves+' 步…妍妍记忆力超棒🎉';}
else{memLock=true;setTimeout(()=>{a.classList.remove('open');b.classList.remove('open');a.textContent='❤';b.textContent='❤';memOpen=[];memLock=false;},750);}}}));}
initMem();$('mem-reset').addEventListener('click',initMem);
// 心动值
$('meter-btn').addEventListener('click',e=>{const today=new Date().toDateString();let v=store.get('meter-'+today,null);if(v===null){v=88+Math.floor(Math.random()*13);store.set('meter-'+today,v);}
let cur=0;const t=setInterval(()=>{cur+=2;if(cur>=v){cur=v;clearInterval(t);}$('meter-num').textContent=cur+'%';$('meter-bar').style.width=cur+'%';},30);
$('meter-msg').textContent=v>=100?'心动爆表…我的心要跳出来啦💗':'今天也超级心动…明天只会更高…';burst(e.clientX,e.clientY,16);});
// 硬币
$('coin-btn').addEventListener('click',()=>{const a=$('coin-a').value.trim()||'选项A',b=$('coin-b').value.trim()||'选项B';let n=0;const t=setInterval(()=>{$('coin-box').textContent=n%2?'🪙 正面':'🪙 反面';if(++n>12){clearInterval(t);$('coin-box').textContent='命运说：'+(Math.random()<.5?a:b)+' 🎉';}},90);});
// 约会灵感
const dateIdeas=['一起去吃新开的甜品店','手牵手逛夜市…从头吃到尾…','去公园看日落…带两杯奶茶…','抓娃娃比赛…输的请喝奶茶…','一起看一部老电影','去书店互相挑一本书','拍一组搞怪合照','一起做一顿晚餐','去湖边骑单车','逛花市…买一束小花…','一起听现场音乐','在家搭帐篷看星星灯','去动物园看小熊猫','一起做手工陶艺','早起看日出再吃早餐','去游乐园坐摩天轮'];
$('date-btn').addEventListener('click',()=>{$('date-box').textContent=pick(dateIdeas);});
// 心情
const moods=['😊','🥰','😌','😴','🥺','😤','🤒','🌈'];let selMood='🥰';let moodLog=store.get('moodLog',[]);
function showMoods(){$('mood-row').innerHTML=moods.map(m=>'<button class="mood-btn'+(m===selMood?' sel':'')+'" data-mood="'+m+'">'+m+'</button>').join('');
document.querySelectorAll('[data-mood]').forEach(b=>b.addEventListener('click',()=>{selMood=b.dataset.mood;showMoods();}));
$('mood-list').innerHTML=moodLog.slice(0,14).map(x=>'<div>'+x.d+' '+x.m+' '+(x.n?x.n.replace(/</g,'&lt;'):'')+'</div>').join('')||'<span style="opacity:.6">还没有记录，今天记第一条吧</span>';}
showMoods();
$('mood-save').addEventListener('click',e=>{const d=new Date();moodLog.unshift({d:(d.getMonth()+1)+'.'+d.getDate(),m:selMood,n:$('mood-note').value.trim()});store.set('moodLog',moodLog);$('mood-note').value='';showMoods();burst(e.clientX,e.clientY,8);});
// 星空
(function(){const cv=$('star-canvas'),ctx=cv.getContext('2d');let stars=store.get('stars',null);
if(!stars){stars=Array.from({length:90},()=>({x:Math.random()*640,y:Math.random()*380,r:Math.random()*1.8+.6}));store.set('stars',stars);}
function draw(){ctx.clearRect(0,0,640,420);stars.forEach(st=>{ctx.beginPath();ctx.arc(st.x,st.y,st.r,0,7);ctx.fillStyle='rgba(255,255,255,.92)';ctx.fill();});
ctx.beginPath();ctx.arc(540,80,34,0,7);ctx.fillStyle='#ffe9a8';ctx.fill();ctx.beginPath();ctx.arc(522,68,30,0,7);ctx.fillStyle='#2a1745';ctx.fill();
ctx.fillStyle='rgba(255,255,255,.85)';ctx.font='20px sans-serif';ctx.textAlign='center';ctx.fillText('妍妍的星空 ✨',320,400);}
draw();
cv.addEventListener('click',e=>{const r=cv.getBoundingClientRect();const x=(e.clientX-r.left)*640/r.width,y=(e.clientY-r.top)*420/r.height;
stars.push({x,y,r:2.6});store.set('stars',stars.slice(-220));draw();$('star-msg').textContent=pick(['愿望被星星收下啦✨','这颗星星以后就叫妍妍…','我陪你一起等愿望实现…','星星说…我们会长长久久…']);burst(e.clientX,e.clientY,6);});})();
// 氛围音 WebAudio
let audioCtx=null,musicTimer=null,musicOn=false;
$('music-btn').addEventListener('click',()=>{if(musicOn){clearInterval(musicTimer);musicOn=false;$('music-btn').textContent='播放氛围音';$('music-box').textContent='🎹';return;}
audioCtx=audioCtx||new (window.AudioContext||window.webkitAudioContext)();audioCtx.resume();
const notes=[523.25,587.33,659.25,783.99,880,783.99,659.25,587.33];let i=0;
const play=()=>{const o=audioCtx.createOscillator(),g=audioCtx.createGain();o.type='sine';o.frequency.value=notes[i++%notes.length];
g.gain.setValueAtTime(0,audioCtx.currentTime);g.gain.linearRampToValueAtTime(.12,audioCtx.currentTime+.15);g.gain.exponentialRampToValueAtTime(.001,audioCtx.currentTime+1.8);
o.connect(g).connect(audioCtx.destination);o.start();o.stop(audioCtx.currentTime+1.9);$('music-box').textContent=pick(['🎵','🎶','🌙','💗']);};
play();musicTimer=setInterval(play,1400);musicOn=true;$('music-btn').textContent='停下氛围音';});
// 深呼吸
let breathTimer=null;
$('breath-btn').addEventListener('click',()=>{if(breathTimer){clearInterval(breathTimer);breathTimer=null;$('breath-btn').textContent='开始呼吸练习';$('breath-ball').textContent='准备';$('breath-ball').style.transform='scale(1)';return;}
let phase=0;const step=()=>{phase++;const ball=$('breath-ball');if(phase%2){ball.style.transform='scale(1.45)';ball.textContent='吸气';$('breath-msg').textContent='慢慢吸气…想想开心的事…';}else{ball.style.transform='scale(1)';ball.textContent='呼气';$('breath-msg').textContent='慢慢呼气…把烦恼吹走…';}};
step();breathTimer=setInterval(step,4000);$('breath-btn').textContent='停下练习';});
// 秒数倒计时
function countTick(){const now=new Date();const targets=[];
let anniv=new Date(now.getFullYear(),7,27);if(anniv<=now)anniv=new Date(now.getFullYear()+1,7,27);targets.push(['🥚❤ 下一个纪念日 8.27',anniv]);
let birth=new Date(now.getFullYear(),8,21);if(birth<=now)birth=new Date(now.getFullYear()+1,8,21);targets.push(['🎂 妍妍生日 9.21',birth]);
let val=new Date(now.getFullYear(),1,14);if(val<=now)val=new Date(now.getFullYear()+1,1,14);targets.push(['💘 情人节 2.14',val]);
let d520=new Date(now.getFullYear(),4,20);if(d520<=now)d520=new Date(now.getFullYear()+1,4,20);targets.push(['💗 520',d520]);
$('count-list').innerHTML=targets.map(([n,d])=>{const sec=Math.floor((d-now)/1000);return '<div>'+n+'<br><b style="color:#e0447c;font-size:1.3rem">'+sec.toLocaleString()+' 秒</b> <span style="opacity:.6">（'+Math.ceil(sec/86400)+' 天）</span></div>';}).join('');}
countTick();setInterval(countTick,1000);
// 爱心雨
$('hearts-btn').addEventListener('click',()=>{let n=0;const t=setInterval(()=>{burst(Math.random()*innerWidth,innerHeight*.75,6);if(++n>18)clearInterval(t);},220);});
// 主页直接玩
(function(){const hm=$('home-miss-num');const sync=()=>hm.textContent='×'+miss;sync();
$('home-miss').addEventListener('click',e=>{miss++;store.set('miss',miss);showMiss();sync();$('home-play-msg').textContent='想念送到啦…我收到啦💗';burst(e.clientX,e.clientY,14);});
$('home-praise').addEventListener('click',e=>{$('home-play-msg').textContent=pick(praiseA)+pick(praiseB)+pick(praiseC);burst(e.clientX,e.clientY,8);});
$('home-hearts').addEventListener('click',()=>{let n=0;const t=setInterval(()=>{burst(Math.random()*innerWidth,innerHeight*.75,6);if(++n>14)clearInterval(t);},220);});
$('home-fortune').addEventListener('click',e=>{$('home-play-msg').textContent=pick(fortunes);burst(e.clientX,e.clientY,10);});
})();
// 双人留言板：选身份 + 心情 + 时间轴（后端 /api/board）
(function board(){
const moodDefs=[['🥰','甜甜的'],['😊','开心'],['😌','放松'],['🥺','想你了'],['😴','困困的'],['😤','小生气'],['🤒','不舒服'],['🌈','元气满满']];
const moodName=Object.fromEntries(moodDefs);
let who=store.get('boardWho','');
let mood='🥰';
let loaded=false, sending=false;
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function fmtTime(iso){const d=new Date(iso);if(isNaN(d))return '';
const p=n=>String(n).padStart(2,'0');
return d.getFullYear()+'.'+(d.getMonth()+1)+'.'+d.getDate()+' '+p(d.getHours())+':'+p(d.getMinutes());}
function renderWho(){
$('who-yanyan').className='who-btn'+(who==='yanyan'?' sel-yanyan':'');
$('who-dandan').className='who-btn'+(who==='dandan'?' sel-dandan':'');
$('board-send').textContent = who==='yanyan' ? '以妍妍的身份发出去 🌸'
: who==='dandan' ? '以蛋蛋的身份发出去 🥚' : '先选你是谁嘛…';
}
function renderMoods(){
$('board-moods').innerHTML=moodDefs.map(([m,n])=>
'<button type="button" class="board-mood'+(m===mood?' sel':'')+'" data-board-mood="'+m+'">'+m+' '+n+'</button>').join('');
document.querySelectorAll('[data-board-mood]').forEach(b=>b.addEventListener('click',()=>{mood=b.dataset.boardMood;renderMoods();}));
}
$('who-yanyan').addEventListener('click',e=>{who='yanyan';store.set('boardWho',who);renderWho();burst(e.clientX,e.clientY,8);});
$('who-dandan').addEventListener('click',e=>{who='dandan';store.set('boardWho',who);renderWho();burst(e.clientX,e.clientY,8);});
const updCount=()=>$('board-count').textContent=$('board-text').value.length+' / 500';
$('board-text').addEventListener('input',updCount);
function renderList(messages){
const box=$('board-timeline');
if(!messages.length){box.innerHTML='<div class="board-empty">时间轴还空空的…<br>写下第一句嘛…以后回头看都是回忆…</div>';return;}
box.innerHTML=messages.map(m=>{
const isY=m.who==='yanyan';
return '<div class="board-item '+(isY?'yanyan':'dandan')+'">'
+'<div class="board-avatar">'+(isY?'🌸':'🥚')+'</div>'
+'<div class="board-meta"><span class="board-name">'+(isY?'妍妍':'蛋蛋')+'</span>'
+'<span class="board-mood-chip">'+esc(m.mood||'🥰')+' '+esc(moodName[m.mood]||'')+'</span>'
+'<span class="board-time">'+fmtTime(m.at)+'</span></div>'
+'<div class="board-text">'+esc(m.text)+'</div></div>';
}).join('');
}
async function loadBoard(){
try{
const r=await fetch('/api/board',{cache:'no-store'});
if(!r.ok)throw new Error('bad');
const d=await r.json();
renderList(d.messages||[]);loaded=true;
}catch{
if(!loaded)$('board-timeline').innerHTML='<div class="board-empty">没翻出来…点刷新再试一次嘛…</div>';
}
}
$('board-refresh').addEventListener('click',loadBoard);
document.querySelectorAll('[data-open="board"]').forEach(b=>b.addEventListener('click',loadBoard));
if(location.hash==='#page-board')loadBoard();
$('board-send').addEventListener('click',async e=>{
const status=$('board-status');
if(sending)return;
if(!who){status.textContent='先选一下你是谁嘛…妍妍还是蛋蛋…';return;}
const text=$('board-text').value.trim();
if(!text){status.textContent='先写点什么再发呀…';return;}
sending=true;$('board-send').disabled=true;status.textContent='正在贴到时间轴上…';
try{
const r=await fetch('/api/board',{method:'POST',headers:{'Content-Type':'application/json'},
body:JSON.stringify({who,mood,text})});
if(!r.ok)throw new Error('bad');
$('board-text').value='';updCount();
status.textContent=who==='yanyan'?'发出去啦…蛋蛋会看到的 ❤':'发出去啦…妍妍会看到的 ❤';
burst(e.clientX||innerWidth/2,e.clientY||innerHeight/2,24);
await loadBoard();
}catch{status.textContent='没发出去…再试一次嘛…';}
sending=false;$('board-send').disabled=false;
});
renderWho();renderMoods();updCount();
})();
// 愿望栏：妍妍许愿 + 计时任务栏 + 满足记录（后端 /api/wishwall）
(function wishwall(){
let loaded=false, sending=false, wishes=[];
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function fmtTime(iso){const d=new Date(iso);if(isNaN(d))return '';
const p=n=>String(n).padStart(2,'0');
return d.getFullYear()+'.'+(d.getMonth()+1)+'.'+d.getDate()+' '+p(d.getHours())+':'+p(d.getMinutes());}
function fmtDur(ms){let s=Math.max(0,Math.floor(ms/1000));
const d=Math.floor(s/86400);s%=86400;const h=Math.floor(s/3600);s%=3600;const m=Math.floor(s/60);const sec=s%60;
const p=n=>String(n).padStart(2,'0');
return (d>0?d+'天 ':'')+p(h)+':'+p(m)+':'+p(sec);}
function tickTimers(){
document.querySelectorAll('[data-wish-since]').forEach(el=>{
el.textContent='⏳ 已经等了 '+fmtDur(Date.now()-Number(el.dataset.wishSince))+' …蛋蛋快点嘛…';
});
}
setInterval(tickTimers,1000);
function render(){
const pending=wishes.filter(w=>w.status!=='done');
const done=wishes.filter(w=>w.status==='done');
$('wishwall-pending-num').textContent=pending.length;
$('wishwall-done-num').textContent=done.length;
$('wishwall-pending').innerHTML=pending.length?pending.map(w=>
'<div class="wishwall-item">'
+'<div class="wishwall-meta"><span class="wishwall-chip">🌟 待完成</span>'
+'<span class="wishwall-time">许愿于 '+fmtTime(w.at)+'</span></div>'
+'<div class="wishwall-text">'+esc(w.text)+'</div>'
+'<div class="wishwall-timer" data-wish-since="'+new Date(w.at).getTime()+'"></div>'
+'<button type="button" class="wishwall-done-btn" data-wish-done="'+esc(w.id)+'">🥚 蛋蛋满足啦 ✓</button>'
+'</div>').join('')
:'<div class="wishwall-empty">任务栏空空的…<br>妍妍想要什么就写嘛…写了蛋蛋就要去完成…</div>';
$('wishwall-done').innerHTML=done.length?done.map(w=>
'<div class="wishwall-item done">'
+'<div class="wishwall-meta"><span class="wishwall-chip">✅ 已完成</span>'
+'<span class="wishwall-time">许愿于 '+fmtTime(w.at)+' · 满足于 '+fmtTime(w.doneAt)+'</span></div>'
+'<div class="wishwall-text">'+esc(w.text)+'</div>'
+'<div class="wishwall-timer">一共等了 '+fmtDur(new Date(w.doneAt)-new Date(w.at))+' …满足啦 ❤</div>'
+(w.doneNote?'<div class="wishwall-note">🥚 蛋蛋的记录…'+esc(w.doneNote)+'</div>':'')
+'</div>').join('')
:'<div class="wishwall-empty">还没有满足记录…等第一个愿望被满足嘛…</div>';
document.querySelectorAll('[data-wish-done]').forEach(b=>b.addEventListener('click',()=>completeWish(b.dataset.wishDone,b)));
tickTimers();
}
async function loadWishes(){
try{
const r=await fetch('/api/wishwall',{cache:'no-store'});
if(!r.ok)throw new Error('bad');
const d=await r.json();
wishes=d.wishes||[];loaded=true;render();
}catch{
if(!loaded)$('wishwall-pending').innerHTML='<div class="wishwall-empty">没翻出来…点刷新再试一次嘛…</div>';
}
}
async function completeWish(id,btn){
const note=prompt('满足啦…写一句记录嘛…不写也可以…');
if(note===null)return;
btn.disabled=true;btn.textContent='正在记下来…';
try{
const r=await fetch('/api/wishwall',{method:'POST',headers:{'Content-Type':'application/json'},
body:JSON.stringify({action:'complete',id,note:note.trim()})});
if(!r.ok)throw new Error('bad');
$('wishwall-status').textContent='满足啦…记录好啦 ❤';
burst(innerWidth/2,innerHeight/2,24);
await loadWishes();
}catch{
$('wishwall-status').textContent='没记上…再试一次嘛…';
btn.disabled=false;btn.textContent='🥚 蛋蛋满足啦 ✓';
}
}
const updCount=()=>$('wishwall-count').textContent=$('wishwall-text').value.length+' / 500';
$('wishwall-text').addEventListener('input',updCount);
$('wishwall-refresh').addEventListener('click',loadWishes);
document.querySelectorAll('[data-open="wishwall"]').forEach(b=>b.addEventListener('click',loadWishes));
if(location.hash==='#page-wishwall')loadWishes();
$('wishwall-send').addEventListener('click',async e=>{
const status=$('wishwall-status');
if(sending)return;
const text=$('wishwall-text').value.trim();
if(!text){status.textContent='先写下想要什么嘛…';return;}
sending=true;$('wishwall-send').disabled=true;status.textContent='正在把愿望挂上去…';
try{
const r=await fetch('/api/wishwall',{method:'POST',headers:{'Content-Type':'application/json'},
body:JSON.stringify({text})});
if(!r.ok)throw new Error('bad');
$('wishwall-text').value='';updCount();
status.textContent='挂好啦…呆呆会去提醒蛋蛋的…放心嘛 ❤';
burst(e.clientX||innerWidth/2,e.clientY||innerHeight/2,24);
await loadWishes();
}catch{status.textContent='没挂上去…再试一次嘛…';}
sending=false;$('wishwall-send').disabled=false;
});
updCount();
})();
// ===== 大改版新增：主题 / 环境爱心 / 菜单搜索 / 每日惊喜 / 时光胶囊 / 草稿 / PWA =====
(function theme(){
const btn=$('theme-btn');
const cur=()=>document.documentElement.dataset.theme||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');
const paint=()=>btn.textContent=cur()==='dark'?'☀️':'🌙';
paint();
btn.addEventListener('click',()=>{const t=cur()==='dark'?'light':'dark';
document.documentElement.dataset.theme=t;try{localStorage.setItem('theme',t)}catch{}paint();});
})();
(function ambient(){
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
const box=$('ambient');const icons=['💗','🩷','🌸','✨','💖'];
for(let i=0;i<16;i++){const el=document.createElement('i');el.textContent=pick(icons);
el.style.left=(Math.random()*96)+'vw';el.style.fontSize=(13+Math.random()*17)+'px';
el.style.animationDuration=(13+Math.random()*15)+'s';el.style.animationDelay=(-Math.random()*18)+'s';
box.appendChild(el);}
})();
$('egg').addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();poke(e);}});
$('qn-home').addEventListener('click',()=>{if(location.hash)history.pushState({},'',location.pathname);document.querySelectorAll('.letter-page').forEach(p=>p.hidden=true);document.body.classList.remove('subpage-open','letter-open');scrollTo({top:0,behavior:'smooth'});});
(function menuSearch(){
const input=$('menu-search');if(!input)return;
input.addEventListener('input',()=>{const q=input.value.trim();
document.querySelectorAll('#menu-grid .menu-tile').forEach(t=>{
t.classList.toggle('hide',!!q&&!t.textContent.includes(q));});
document.querySelectorAll('#menu-grid .menu-cat').forEach(c=>c.style.display=q?'none':'');});
})();
// 每日小惊喜：按日期确定性生成，每天一份，记录连续拆开天数
(function gift(){
const gifts=[
'今天的小惊喜…是一个云抱抱…抱紧一点嘛…🤗',
'今天的小惊喜…夸你一句…妍妍今天也超超超可爱…🌸',
'今天的小惊喜…一杯云奶茶…甜度随你选嘛…🧋',
'今天的小惊喜…一句情话…我今天比昨天更喜欢你一点…💗',
'今天的小惊喜…一颗星星…以后它就叫妍妍…✨',
'今天的小惊喜…一张抱抱券…随时来兑换嘛…🎟️',
'今天的小惊喜…我陪你发呆五分钟…什么都不用想…🌙',
'今天的小惊喜…小蛋糕一块…见面兑现嘛…🍰',
'今天的小惊喜…摸摸头…今天辛苦啦…🫳',
'今天的小惊喜…晚安故事一个…睡前讲给你听…📖',
'今天的小惊喜…想你一百次…已经想完啦…💞',
'今天的小惊喜…一朵云做的小花…只送给你…🌷'];
const today=new Date();const key=today.getFullYear()+'-'+(today.getMonth()+1)+'-'+today.getDate();
const seed=today.getFullYear()*372+(today.getMonth()+1)*31+today.getDate();
let opened=store.get('giftOpened',[]);
const paint=()=>{const done=opened.includes(key);
$('gift-box').textContent=done?'💝':'🎁';
if(done)$('gift-msg').textContent=gifts[seed%gifts.length];
$('gift-streak').textContent=opened.length?'已经拆开 '+opened.length+' 天的小惊喜啦…明天还有新的嘛…':'';
};
paint();
$('gift-box').addEventListener('click',e=>{
if(!opened.includes(key)){opened.push(key);store.set('giftOpened',opened.slice(-400));}
$('gift-msg').textContent=gifts[seed%gifts.length];paint();burst(e.clientX,e.clientY,26);});
})();
// 时光胶囊：本地保存，到日子才能打开
(function capsule(){
let caps=store.get('capsules',[]);
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function render(){
const today=new Date();today.setHours(0,0,0,0);
$('capsule-list').innerHTML=caps.length?caps.map((c,i)=>{
const d=new Date(c.date+'T00:00:00');const open=d<=today;
const left=Math.ceil((d-today)/86400000);
return '<div class="capsule-item"><b>'+(open?'💌 可以打开啦':'⏳ 还埋着呢')+'</b> '
+'<span style="opacity:.65">'+c.date+(open?'':' · 还有 '+left+' 天')+'</span><br>'
+(open?esc(c.text):'到日子才能看嘛…先忍住…')
+'<br><button type="button" class="ghost" data-cap-del="'+i+'" style="padding:.35rem 1rem;margin-top:.5rem">挖掉这个</button></div>';
}).join(''):'<p style="opacity:.65;line-height:1.9">还没有胶囊…埋下第一个嘛…</p>';
document.querySelectorAll('[data-cap-del]').forEach(b=>b.addEventListener('click',()=>{
caps.splice(+b.dataset.capDel,1);store.set('capsules',caps);render();}));
}
$('capsule-save').addEventListener('click',e=>{
const text=$('capsule-text').value.trim();const date=$('capsule-date').value;
if(!text){$('capsule-status').textContent='先写点什么嘛…';return;}
if(!date){$('capsule-status').textContent='选一个打开的日子嘛…';return;}
caps.unshift({text,date,at:Date.now()});store.set('capsules',caps);
$('capsule-text').value='';$('capsule-status').textContent='埋好啦…到那天我们一起打开…❤';
render();burst(e.clientX,e.clientY,20);});
render();
})();
// 草稿自动保存：留言板 / 愿望栏 / 许愿，刷新不丢
[['board-text','draftBoard'],['wishwall-text','draftWishwall'],['wish','draftWish']].forEach(([id,k])=>{
const el=$(id);if(!el)return;
const saved=store.get(k,'');if(saved&&!el.value){el.value=saved;el.dispatchEvent(new Event('input'));}
el.addEventListener('input',()=>store.set(k,el.value));
});
if('serviceWorker' in navigator){addEventListener('load',()=>navigator.serviceWorker.register('/sw.js').catch(()=>{}));}
fetch('/api/hello').then(r => r.json()).then(d => {
document.getElementById('server').textContent = '小站运行中 ❤ ' + d.message;
}).catch(() => {});
