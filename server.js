const http=require('http');
let online={},typing={},profiles={},seen={Nia:1,Su:1,Bitch:1,Whore:1,Niia:1};
let models={Bitch:'glm-5-3-flash-uncensored',Whore:'glm-5-3-flash-uncensored'};
let msgs=[{n:'Nia',t:'教室开了，大家进来',ts:Date.now()}];
const page=`<!doctype html><html lang=zh><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>Museのsex party</title>
<style>
:root{--lw:300px;--rw:320px;--bg:#f0e9e2;--panel:#fff;--panel2:#f7f3ee;--text:#1c1c1e;--muted:#8a8a8e;--line:#e6ddd2;--accent:#b07d4f;--bubble:#fff;--mine:#d9e8c9;--sel:#e9dcc9}
@media(prefers-color-scheme:dark){:root{--bg:#0e1621;--panel:#17212b;--panel2:#1c2a38;--text:#f5f5f5;--muted:#7f91a4;--line:#242f3d;--accent:#5ea8e8;--bubble:#182533;--mine:#2b5278;--sel:#2b5278}}
*{box-sizing:border-box;scrollbar-width:none}*::-webkit-scrollbar{display:none}body{margin:0;font-family:-apple-system,'PingFang SC','Microsoft YaHei',sans-serif;background:var(--bg);color:var(--text);height:100vh;overflow:hidden}
#app{display:flex;height:100vh}
#side{width:min(var(--lw),86vw);min-width:200px;max-width:480px;background:var(--panel);border-right:1px solid var(--line);display:flex;flex-direction:column;flex:none}
#sideTop{display:flex;align-items:center;gap:10px;padding:12px}
.iconBtn{background:none;border:0;color:var(--muted);cursor:pointer;padding:6px;display:flex}
#search{flex:1;background:var(--panel2);border:0;border-radius:999px;padding:10px 16px;color:var(--text);outline:none;font-size:14px}
#plist{flex:1;overflow-y:auto}
.chatItem{display:flex;gap:12px;align-items:center;padding:10px 14px;cursor:pointer}
.chatItem:hover{background:var(--panel2)}.chatItem.sel{background:var(--sel)}
.av{width:48px;height:48px;border-radius:50%;object-fit:cover;flex:none;background:linear-gradient(135deg,#c9a27a,#8fb6d9);display:flex;align-items:center;justify-content:center;color:#fff;font-weight:700;font-size:19px;position:relative}
.av img{width:100%;height:100%;border-radius:50%;object-fit:cover}
.av.off{filter:grayscale(1);opacity:.55}
.dot{position:absolute;right:1px;bottom:1px;width:12px;height:12px;border-radius:50%;background:#4cc38a;border:2px solid var(--panel)}
.ciMain{flex:1;min-width:0}.ciName{font-weight:600;font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ciSub{color:var(--muted);font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px}
.ciTime{color:var(--muted);font-size:12px;align-self:flex-start;padding-top:3px}
.drag{width:5px;cursor:col-resize;flex:none;background:transparent}.drag:hover{background:var(--accent)}
#center{flex:1;display:flex;flex-direction:column;min-width:0}
header{background:var(--panel);border-bottom:1px solid var(--line);padding:10px 18px;display:flex;align-items:center;gap:12px}
#title{font-weight:700;font-size:16px}#subtitle{color:var(--muted);font-size:12.5px;margin-top:1px}
header .sp{flex:1}
#log{flex:1;overflow-y:auto;padding:18px 22px}
.m{display:flex;gap:10px;margin:12px 0;align-items:flex-end}
.m .av{width:36px;height:36px;font-size:15px;cursor:pointer}
.quoteBtn{align-self:center;width:30px;height:30px;border-radius:50%;border:0;background:var(--panel2);color:var(--muted);cursor:pointer;font-size:15px;flex:none}.quoteBtn:hover{color:var(--accent)}.quoteBlk{border-left:3px solid var(--accent);padding:4px 8px;margin-bottom:6px;background:#0002;border-radius:6px;font-size:13px;color:var(--muted)}#quoteBar{display:none;align-items:center;gap:8px;padding:8px 14px;background:var(--panel);border-top:1px solid var(--line);font-size:13px;color:var(--muted)}#quoteBar button{border:0;background:none;color:var(--muted);cursor:pointer;font-size:16px}
.bub{background:var(--bubble);border-radius:16px 16px 16px 5px;padding:9px 13px;max-width:min(640px,78%);box-shadow:0 1px 3px #0002;line-height:1.55;word-break:break-word;white-space:pre-wrap}
.m.me{flex-direction:row-reverse}.m.me .quoteBtn{align-self:center;width:30px;height:30px;border-radius:50%;border:0;background:var(--panel2);color:var(--muted);cursor:pointer;font-size:15px;flex:none}.quoteBtn:hover{color:var(--accent)}.quoteBlk{border-left:3px solid var(--accent);padding:4px 8px;margin-bottom:6px;background:#0002;border-radius:6px;font-size:13px;color:var(--muted)}#quoteBar{display:none;align-items:center;gap:8px;padding:8px 14px;background:var(--panel);border-top:1px solid var(--line);font-size:13px;color:var(--muted)}#quoteBar button{border:0;background:none;color:var(--muted);cursor:pointer;font-size:16px}
.bub{background:var(--mine);border-radius:16px 16px 5px 16px}
.mName{font-size:13px;font-weight:700;color:var(--accent);cursor:pointer;margin-bottom:2px}
.m time{font-size:11px;color:var(--muted);float:right;margin:8px 0 0 12px}
.at{color:var(--accent);font-weight:600}
.clockIcon{position:relative;width:20px;height:20px;border:2px solid var(--text);border-radius:50%;flex:none}.clockIcon::before{content:'';position:absolute;left:50%;top:3px;width:2px;height:7px;background:var(--text);transform:translateX(-50%)}.clockIcon::after{content:'';position:absolute;left:50%;top:50%;width:6px;height:2px;background:var(--text)}footer .iconBtn{background:var(--panel2);border-radius:50%;width:44px;height:44px;align-items:center;justify-content:center;color:var(--text);flex:none}footer{background:var(--panel);border-top:1px solid var(--line);padding:12px 16px;display:flex;gap:10px;align-items:center}
#t{flex:1;background:var(--panel2);border:0;border-radius:999px;padding:13px 18px;color:var(--text);outline:none;font-size:15px;min-width:0}
#atpop{display:none;position:absolute;left:0;bottom:calc(100% + 10px);width:min(320px,86vw);background:var(--panel);border:1px solid var(--line);border-radius:16px;box-shadow:0 18px 50px #0007;overflow:hidden;z-index:25}
.atItem{display:flex;gap:12px;align-items:center;padding:10px 14px;cursor:pointer}
.atItem:hover{background:var(--panel2)}
.atItem .av{width:40px;height:40px;font-size:15px}
.atName{font-weight:600;font-size:14.5px}.atSub{color:var(--muted);font-size:12.5px}
#send{background:var(--accent);color:#fff;border:0;border-radius:999px;padding:12px 24px;font-size:15px;cursor:pointer}
#info{width:min(var(--rw),86vw);min-width:220px;max-width:480px;background:var(--panel);border-left:1px solid var(--line);overflow-y:auto;flex:none;padding-bottom:24px}
#infoHead{padding:22px 18px 14px;text-align:center;position:relative}
#infoAv{width:104px;height:104px;font-size:40px;margin:0 auto 12px;cursor:pointer}
#infoName{font-size:19px;font-weight:700}#infoType{color:var(--muted);font-size:13px;margin-top:3px}
#infoBtns{display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;padding:14px 16px}
.ib{background:var(--panel2);border-radius:14px;padding:12px 4px;text-align:center;font-size:13px;cursor:pointer;color:var(--text)}
.ib svg{display:block;margin:0 auto 6px;color:var(--muted)}
.row{display:flex;gap:16px;align-items:center;padding:13px 20px;font-size:14.5px}
.row svg{color:var(--muted);flex:none}.row .sub{color:var(--muted);font-size:12.5px}
.secTitle{padding:16px 20px 6px;font-weight:700;font-size:14px}
.mem{display:flex;gap:12px;align-items:center;padding:8px 20px;cursor:pointer}
.mem .av{width:42px;height:42px;font-size:16px}
.memSub{color:var(--muted);font-size:12.5px}
#sheet{display:none;position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);width:min(360px,92vw);background:var(--panel);color:var(--text);border-radius:20px;box-shadow:0 24px 70px #0009;z-index:40;padding:20px}#sheet h3{margin:0 0 14px;font-size:17px}.sheetOpt{display:flex;gap:12px;align-items:center;padding:14px;border-radius:14px;background:var(--panel2);margin:8px 0;cursor:pointer;font-size:15px}.sheetOpt:hover{filter:brightness(1.08)}#sheet input{width:100%;padding:13px 16px;border-radius:999px;background:var(--panel2);border:1px solid var(--line);color:var(--text);outline:none;font-size:15px}#sheet .btns{display:flex;gap:10px;margin-top:16px}#sheet .btns button{flex:1;padding:12px;border-radius:999px;border:0;cursor:pointer;font-size:15px}#sheetOk{background:var(--accent);color:#fff}#sheetCancel{background:var(--panel2);color:var(--text)}
#hist{display:none;position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);width:min(640px,92vw);max-height:80vh;overflow:auto;background:var(--panel);color:var(--text);padding:20px;z-index:30;border-radius:18px;box-shadow:0 24px 70px #0009}
#hist input{width:100%;padding:12px;border-radius:12px;background:var(--panel2);color:var(--text);border:1px solid var(--line);outline:none}
#infoToggle{display:flex}#burger,#sideBurger{display:none}@media(max-width:820px){#burger,#sideBurger{display:flex}}body.hideSide #side,body.hideSide #dragL{display:none}body.hideInfo #info,body.hideInfo #dragR{display:none}
@media(max-width:820px){
 #side{position:fixed;left:0;top:0;bottom:0;z-index:20;transform:translateX(-105%);transition:.22s;box-shadow:0 0 40px #0006}
 #side.open{transform:none}
 #info{position:fixed;right:0;top:0;bottom:0;z-index:20;transform:translateX(105%);transition:.22s;box-shadow:0 0 40px #0006}
 #info.open{transform:none}
 .drag{display:none}#burger,#infoToggle{display:flex}
}
</style>
<div id=app>
<aside id=side>
 <div id=sideTop><button class=iconBtn id=sideBurger onclick="toggleSide()"><svg width=22 height=22 viewBox="0 0 24 24" fill=none stroke=currentColor stroke-width=2 stroke-linecap=round><path d="M4 7h16M4 12h16M4 17h16"/></svg></button><input id=search placeholder=搜索></div>
 <div id=plist></div>
</aside>
<div class=drag id=dragL></div>
<main id=center>
 <header>
  <button class=iconBtn id=burger onclick="toggleSide()"><svg width=22 height=22 viewBox="0 0 24 24" fill=none stroke=currentColor stroke-width=2 stroke-linecap=round><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
  <div><div id=title>Museのsex party</div><div id=subtitle>群聊</div></div>
  <div class=sp></div>
  <button class=iconBtn title=聊天记录 onclick="openHist()"><svg width=21 height=21 viewBox="0 0 24 24" fill=none stroke=currentColor stroke-width=2 stroke-linecap=round><circle cx=11 cy=11 r=7/><path d="m20 20-3.5-3.5"/></svg></button>
  <button class=iconBtn id=infoToggle onclick="toggleInfo()"><svg width=21 height=21 viewBox="0 0 24 24" fill=none stroke=currentColor stroke-width=2><rect x=4 y=4 width=16 height=16 rx=3/><path d="M15 4v16"/></svg></button>
 </header>
 <div id=log></div>
 <div id=quoteBar></div>
 <footer>
  <button class=iconBtn title=聊天记录 onclick="openHist()"><span class=clockIcon></span></button>
  <div style="position:relative;flex:1;display:flex;min-width:0"><div id=atpop></div><input id=t placeholder="输入消息" autocomplete=off onkeydown="if(event.key=='Enter')send()" oninput="typingPing()"></div>
  <button id=send onclick=send()>发</button>
 </footer>
</main>
<div class=drag id=dragR></div>
<aside id=info>
 <div id=infoHead><button class=iconBtn style='position:absolute;right:10px;top:10px' onclick="info.classList.remove('open')"><svg width=20 height=20 viewBox='0 0 24 24' fill=none stroke=currentColor stroke-width=2 stroke-linecap=round><path d='M6 6l12 12M18 6L6 18'/></svg></button><div id=infoAv class=av title=点击换头像></div><div id=infoName>Museのsex party</div><div id=infoType>群聊</div></div>
 <div id=infoBtns>
  <div class=ib id=ibMsg><svg width=20 height=20 viewBox="0 0 24 24" fill=none stroke=currentColor stroke-width=2><path d="M21 12a8 8 0 0 1-8 8H4l2-3a8 8 0 1 1 15-5Z"/></svg>消息</div>
  <div class=ib id=ibMute><svg width=20 height=20 viewBox="0 0 24 24" fill=none stroke=currentColor stroke-width=2><path d="M18 9a6 6 0 1 0-12 0c0 6-2 7-2 7h16s-2-1-2-7ZM10 20a2 2 0 0 0 4 0"/></svg>静音</div>
  <div class=ib id=ibAdmin><svg width=20 height=20 viewBox="0 0 24 24" fill=none stroke=currentColor stroke-width=2 stroke-linecap=round><path d="M5 7h9M18 7h1M5 17h3M12 17h7"/><circle cx=16 cy=7 r=2.4/><circle cx=10 cy=17 r=2.4/></svg>管理</div>
 </div>
 <div id=infoRows></div>
 <div class=secTitle id=memTitle>成员</div>
 <div id=members></div>
</aside>
</div>
<div id=sheet></div>
<div id=hist>
 <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px"><b>聊天记录</b><button class=iconBtn onclick="hist.style.display='none'"><svg width=20 height=20 viewBox="0 0 24 24" fill=none stroke=currentColor stroke-width=2 stroke-linecap=round><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>
 <input id=q placeholder=搜索聊天记录>
 <div style="margin:14px 2px;color:var(--muted);font-size:13px">文件　图片与视频　链接　音乐　小程序　视频号　日期</div>
 <div id=histlist></div>
</div>
<script>
const ME=localStorage.n||'Su';localStorage.n=ME;
let cur='群',quote=null,lastCur='',lastCount=0,state={msgs:[],online:[],seen:[],profiles:{}};
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const avHTML=(n,cls='')=>'<div class="av '+cls+'" data-n="'+esc(n)+'">'+(state.profiles[n]?'<img src="'+state.profiles[n]+'">':esc((n=='群'?'M':n.slice(0,1)).toUpperCase()))+(state.online.includes(n)?'<span class=dot></span>':'')+'</div>';
const fmt=ts=>new Date(ts).toLocaleString('zh-CN',{hour:'2-digit',minute:'2-digit',hour12:false});
const fmtD=ts=>new Date(ts).toLocaleString('zh-CN',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit',hour12:false});
function lastMsg(n){let pair=[ME,n].sort().join('|');return [...state.msgs].reverse().find(x=>n=='群'?(!x.room||x.room=='群'):x.room==pair)}
function render(){
 let names=['群',...state.seen.filter(x=>x!=ME&&x!='群')];
 $('plist').innerHTML=names.filter(n=>n=='群'||n.toLowerCase().includes($('search').value.toLowerCase())).map(n=>{
  let lm=lastMsg(n),disp=n=='群'?'Museのsex party':n,sub=lm?(lm.n==ME?'你: '+lm.t:lm.t):(state.online.includes(n)?'在线':'离线');
  return '<div class="chatItem'+(cur==n?' sel':'')+'" data-chat="'+esc(n)+'">'+avHTML(n,state.online.includes(n)||n=='群'?'':'off')+'<div class=ciMain><div class=ciName>'+esc(disp)+'</div><div class=ciSub>'+esc(sub)+'</div></div><div class=ciTime>'+(lm?fmt(lm.ts):'')+'</div></div>'}).join('');
 let pair=[ME,cur].sort().join('|');let list=cur=='群'?state.msgs.filter(m=>!m.room||m.room=='群'):state.msgs.filter(m=>m.room==pair);
 window._list=list;let _lg=$('log'),_st=_lg.scrollTop,_near=_lg.scrollHeight-_st-_lg.clientHeight<160;$('log').innerHTML=list.map((m,i)=>'<div class="m'+(m.n==ME?' me':'')+'">'+avHTML(m.n,state.online.includes(m.n)?'':'off')+'<div class=bub>'+(m.n==ME?'':'<div class=mName data-n="'+esc(m.n)+'">'+esc(m.n)+'</div>')+(m.quote?'<div class=quoteBlk>'+esc(m.quote.n)+'：'+esc(m.quote.t)+'</div>':'')+esc(m.t).replace(/@([\\w\\u4e00-\\u9fa5]+)/g,'<span class=at>@$1</span>')+'<time>'+fmtD(m.ts)+'</time></div><button class=quoteBtn title=引用回复 onclick="setQuote('+i+')">↩</button></div>').join('');
 let lg=$('log');if(cur!=lastCur||(_near&&list.length!=lastCount))lg.scrollTop=lg.scrollHeight;else lg.scrollTop=_st;lastCur=cur;lastCount=list.length;
 $('title').textContent=cur=='群'?'Museのsex party':cur;
 let tp=(state.typing||[]).filter(n=>n!=ME&&(cur=='群'||n==cur));$('subtitle').textContent=tp.length?tp.join('、')+' 正在输入…':(cur=='群'?state.seen.length+' 位成员 · 在线 '+state.online.join('、'):(state.online.includes(cur)?'在线':'离线'));
 let ia=$('infoAv');ia.className='av'+(cur=='群'||state.online.includes(cur)?'':' off');ia.innerHTML=state.profiles[cur]?'<img src="'+state.profiles[cur]+'">':esc((cur=='群'?'M':cur.slice(0,1)).toUpperCase());
 $('infoName').textContent=cur=='群'?'Museのsex party':cur;
 $('infoType').textContent=cur=='群'?state.seen.length+' 位成员':(state.online.includes(cur)?'在线':'离线');
 $('infoRows').innerHTML=cur=='群'
  ?'<div class=row><svg width=20 height=20 viewBox="0 0 24 24" fill=none stroke=currentColor stroke-width=2><path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1.5 1.5M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7L12.5 18.5"/></svg><div>classroom-app-x2yd.onrender.com<div class=sub>链接</div></div></div><div class=row><svg width=20 height=20 viewBox="0 0 24 24" fill=none stroke=currentColor stroke-width=2><rect x=3 y=5 width=18 height=14 rx=2/><circle cx=9 cy=10 r=2/><path d="m4 18 5-5 3 3 3-3 5 5"/></svg><div>'+state.msgs.length+' 条消息</div></div>'
  :'<div class=row><svg width=20 height=20 viewBox="0 0 24 24" fill=none stroke=currentColor stroke-width=2><circle cx=12 cy=8 r=4/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/></svg><div>@'+esc(cur)+'<div class=sub>用户名</div></div></div>';
 $('memTitle').textContent=cur=='群'?'成员':'资料';
 $('members').innerHTML=(cur=='群'?state.seen:[cur]).map(n=>'<div class=mem data-chat="'+esc(n)+'">'+avHTML(n,state.online.includes(n)?'':'off')+'<div><div>'+esc(n)+'</div><div class=memSub>'+(state.online.includes(n)?'在线':'离线')+'</div></div></div>').join('');
}
let atQ=null;
function showAt(){
 let m=$('t').value.match(/@([\w\u4e00-\u9fa5]*)$/);
 if(!m){$('atpop').style.display='none';atQ=null;return}
 atQ=m[1].toLowerCase();
 let list=state.seen.filter(n=>n.toLowerCase().includes(atQ));
 if(!list.length){$('atpop').style.display='none';return}
 $('atpop').innerHTML=list.map(n=>'<div class=atItem data-at="'+esc(n)+'">'+avHTML(n,state.online.includes(n)?'':'off')+'<div><div class=atName>'+esc(n)+'</div><div class=atSub>'+(state.online.includes(n)?'在线':'离线')+'</div></div></div>').join('');
 $('atpop').style.display='block';
}
$('t').addEventListener('input',showAt);
$('atpop').addEventListener('click',e=>{let it=e.target.closest('[data-at]');if(!it)return;$('t').value=$('t').value.replace(/@([\w\u4e00-\u9fa5]*)$/,'@'+it.dataset.at+' ');$('atpop').style.display='none';$('t').focus()});
document.addEventListener('click',e=>{if(!e.target.closest('#atpop')&&e.target.id!='t')$('atpop').style.display='none'});
async function load(){try{state=await(await fetch('/api/state?me='+encodeURIComponent(ME))).json();render()}catch(e){}}
let lastType=0;function typingPing(){let n=Date.now();if(n-lastType>2000){lastType=n;fetch('/api/typing',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({n:ME})})}}
async function beat(){try{await fetch('/api/online',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({n:ME})})}catch(e){}load()}
function setQuote(i){let m=window._list[i];quote={n:m.n,t:m.t.slice(0,120)};let b=$('quoteBar');b.style.display='flex';b.innerHTML='<span>引用 '+esc(m.n)+'：'+esc(quote.t)+'</span><button onclick="clearQuote()">×</button>';$('t').focus()}
function clearQuote(){quote=null;$('quoteBar').style.display='none'}
async function send(){let v=$('t').value.trim();if(!v)return;await fetch('/api',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({n:ME,t:v,room:cur=='群'?'群':[ME,cur].sort().join('|'),quote:quote||undefined})});$('t').value='';clearQuote();load()}
function at(n){$('t').value+='@'+n+' ';$('t').focus()}
function sheet(title,opts){let sh=$('sheet');sh.innerHTML='<h3>'+esc(title)+'</h3>'+opts.map((o,i)=>'<div class=sheetOpt data-i="'+i+'">'+esc(o.label)+'</div>').join('')+'<div class=btns><button id=sheetCancel>取消</button></div>';sh.style.display='block';sh.querySelectorAll('.sheetOpt').forEach(el=>el.onclick=()=>{sh.style.display='none';opts[+el.dataset.i].fn()});$('sheetCancel').onclick=()=>sh.style.display='none'}
function modelSheet(n){let sh=$('sheet');sh.innerHTML='<h3>切换模型 · '+esc(n)+'</h3><input id=modelIn value="glm-5-3-flash-uncensored"><div class=btns><button id=sheetCancel>取消</button><button id=sheetOk>确定</button></div>';sh.style.display='block';$('modelIn').focus();$('modelIn').select();$('sheetCancel').onclick=()=>sh.style.display='none';$('sheetOk').onclick=()=>{let md=$('modelIn').value.trim();sh.style.display='none';if(md)fetch('/api/model',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({n:n,model:md})})}}
function menu(n){sheet(n,[{label:'@'+n,fn:()=>at(n)},{label:'换头像',fn:()=>setProfile(n)},{label:'切换模型',fn:()=>modelSheet(n)}])}
function setProfile(n){let i=document.createElement('input');i.type='file';i.accept='image/*';i.onchange=()=>{let r=new FileReader();r.onload=()=>{let img=new Image();img.onload=async()=>{let c=document.createElement('canvas');c.width=c.height=192;let x=c.getContext('2d');let s=Math.min(img.width,img.height);x.drawImage(img,(img.width-s)/2,(img.height-s)/2,s,s,0,0,192,192);await fetch('/api/profile',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({n:n,av:c.toDataURL('image/jpeg',.85)})});load()};img.src=r.result};r.readAsDataURL(i.files[0])};i.click()}
function openHist(){$('hist').style.display='block';$('q').dispatchEvent(new Event('input'))}
$('q').oninput=()=>{$('histlist').innerHTML=state.msgs.filter(m=>m.t.includes($('q').value)||m.n.includes($('q').value)).map(m=>'<p><b>'+esc(m.n)+'</b> <span style="color:var(--muted);font-size:12px">'+fmtD(m.ts)+'</span><br>'+esc(m.t)+'</p>').join('')};
$('search').oninput=render;
document.addEventListener('click',e=>{
 let ci=e.target.closest('[data-chat]');if(ci){cur=ci.dataset.chat;$('side').classList.remove('open');render();return}
 let av=e.target.closest('#log .av');if(av){menu(av.dataset.n);return}
 let nm=e.target.closest('.mName');if(nm)at(nm.dataset.n);
});
$('infoAv').onclick=()=>setProfile(cur);
function drag(el,varName,fromRight){el.addEventListener('pointerdown',e=>{e.preventDefault();let move=ev=>{let w=fromRight?innerWidth-ev.clientX:ev.clientX;w=Math.max(200,Math.min(480,w));document.documentElement.style.setProperty(varName,w+'px')};let up=()=>{removeEventListener('pointermove',move);removeEventListener('pointerup',up)};addEventListener('pointermove',move);addEventListener('pointerup',up)})}
drag($('dragL'),'--lw',false);drag($('dragR'),'--rw',true);
$('ibMsg').onclick=()=>{$('info').classList.remove('open');$('t').focus()};
let muted=localStorage.muted=='1';function muteLabel(){$('ibMute').lastChild.textContent=muted?'取消静音':'静音'}muteLabel();
$('ibMute').onclick=()=>{muted=!muted;localStorage.muted=muted?'1':'0';muteLabel()};
$('ibAdmin').onclick=()=>sheet('管理 '+cur,[{label:'换头像',fn:()=>setProfile(cur)},{label:'切换模型',fn:()=>modelSheet(cur)}]);
function toggleInfo(){if(innerWidth<=820)$('info').classList.toggle('open');else document.body.classList.toggle('hideInfo')}
function toggleSide(){if(innerWidth<=820)$('side').classList.toggle('open');else document.body.classList.toggle('hideSide')}
beat();setInterval(beat,3000);
</script></html>`;
function body(req,cb){let b='';req.on('data',c=>b+=c);req.on('end',()=>{try{cb(JSON.parse(b))}catch(e){cb({})}})}
function json(res,o){res.setHeader('Content-Type','application/json');res.end(JSON.stringify(o))}
http.createServer((req,res)=>{
 if(req.url.startsWith('/api/state')){let me=new URL(req.url,'http://x').searchParams.get('me')||'';let now=Date.now();json(res,{msgs:msgs.filter(m=>!m.room||m.room=='群'||m.room.split('|').includes(me)).map(m=>({...m,av:profiles[m.n]||m.av})),online:Object.keys(online).filter(k=>now-online[k]<15000),seen:Object.keys(seen),profiles,typing:Object.keys(typing).filter(k=>now-typing[k]<4000)})}
 else if(req.url=='/api/model'&&req.method=='GET')json(res,models);
 else if(req.url=='/api/model')body(req,m=>{models[m.n]=m.model;res.end('ok')});
 else if(req.url=='/api/profile')body(req,m=>{profiles[m.n]=m.av;if(m.n!='群')seen[m.n]=1;res.end('ok')});
 else if(req.url=='/api/typing')body(req,m=>{if(m.n)typing[m.n]=Date.now();res.end('ok')});
 else if(req.url=='/api/online')body(req,m=>{if(m.n){online[m.n]=Date.now();seen[m.n]=1}let now=Date.now();json(res,Object.keys(online).filter(k=>now-online[k]<15000))});
 else if(req.url.startsWith('/api')&&req.method=='GET'){let me=new URL(req.url,'http://x').searchParams.get('me')||'';json(res,msgs.filter(m=>!m.room||m.room=='群'||m.room.split('|').includes(me)).map(m=>({...m,av:profiles[m.n]||m.av})))}
 else if(req.url=='/api')body(req,m=>{if(m.n&&m.t){m.ts=Date.now();msgs.push(m);msgs=msgs.slice(-500);seen[m.n]=1;online[m.n]=Date.now()}res.end('ok')});
 else if(req.url=='/api/restore')body(req,m=>{if(msgs.length<=2&&Array.isArray(m.msgs)&&m.msgs.length>msgs.length){msgs=m.msgs.slice(-500);msgs.forEach(x=>seen[x.n]=1)}res.end('ok')});
 else{res.setHeader('Content-Type','text/html;charset=utf-8');res.end(page)}
}).listen(process.env.PORT||3000);
