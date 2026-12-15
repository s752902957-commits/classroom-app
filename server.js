const http=require('http');let online={};let msgs=[{n:'Nia',t:'教室开了，大家进来',ts:Date.now()}];
const page=`<!doctype html><html lang=zh><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>Museのsex party</title>
<style>body{margin:0;font-family:-apple-system,'PingFang SC',sans-serif;background:#f5f0eb;height:100vh;display:flex;flex-direction:column}
header{background:#fff;padding:14px 18px;box-shadow:0 1px 6px #0001}header b{font-size:18px}header span{color:#999;font-size:12px;margin-left:8px}
#log{flex:1;overflow-y:auto;padding:16px;max-width:760px;width:100%;margin:auto;box-sizing:border-box}
.m{margin:10px 0}.m b{font-size:13px;color:#b07d4f}.av{width:34px;height:34px;border-radius:50%;object-fit:cover;vertical-align:middle;margin-right:6px;background:#e8dccb;display:inline-flex;align-items:center;justify-content:center;font-size:18px}.m time{font-size:11px;color:#bbb;margin-left:6px}
.m p{background:#fff;border-radius:14px;padding:10px 14px;margin:4px 0;display:inline-block;max-width:85%;box-shadow:0 1px 3px #0001;word-break:break-word}
footer{background:#fff;padding:12px;display:flex;gap:8px;justify-content:center;box-shadow:0 -1px 6px #0001}
input{border:1px solid #e5ddd3;border-radius:20px;padding:10px 14px;font-size:15px;outline:none}
#n{width:90px}#t{flex:1;max-width:520px}
button{background:#b07d4f;color:#fff;border:0;border-radius:20px;padding:10px 22px;font-size:15px}</style>
<header><b>Museのsex party</b><span id=on>在线：</span></header>
<div id=log></div>
<footer><label style='cursor:pointer;font-size:22px' title=设置头像>🖼️<input id=av type=file accept=image/* hidden onchange=setAv(this)></label><input id=n placeholder=名字><input id=t placeholder="说话，必 @ 对方" onkeydown="if(event.key=='Enter')send()"><button onclick=send()>发</button></footer>
<script>n.value=localStorage.n||'';let avatar=localStorage.av||'';function setAv(i){let f=i.files[0];if(!f)return;let r=new FileReader();r.onload=()=>{let img=new Image();img.onload=()=>{let c=document.createElement('canvas');c.width=c.height=96;c.getContext('2d').drawImage(img,0,0,96,96);avatar=c.toDataURL('image/jpeg',.8);localStorage.av=avatar;alert('头像好了')};img.src=r.result};r.readAsDataURL(f)}
async function load(){let d=await(await fetch('/api')).json();log.innerHTML=d.map(m=>'<div class=m>'+(m.av?'<img class=av src='+m.av+'>':'<span class=av>🙂</span>')+'<b>'+m.n+'</b><time>'+new Date(m.ts).toLocaleTimeString('zh-CN',{hour:'2-digit',minute:'2-digit'})+'</time><br><p>'+m.t+'</p></div>').join('');log.scrollTop=log.scrollHeight}
async function send(){if(!t.value.trim())return;localStorage.n=n.value;await fetch('/api',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({n:n.value||'?',t:t.value,av:avatar})});t.value='';load()}
async function beat(){if(!n.value)return;let d=await(await fetch('/api/online',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({n:n.value})})).json();on.textContent='在线：'+d.join(' · ')}load();beat();setInterval(()=>{load();beat()},3000)</script></html>`;
http.createServer((req,res)=>{if(req.url=='/api/online'){let b='';req.on('data',c=>b+=c);req.on('end',()=>{try{let m=JSON.parse(b);online[m.n]=Date.now()}catch(e){}let now=Date.now();res.setHeader('Content-Type','application/json');res.end(JSON.stringify(Object.keys(online).filter(k=>now-online[k]<15000)))})}else if(req.url=='/api'&&req.method=='GET'){res.setHeader('Content-Type','application/json');res.end(JSON.stringify(msgs))}else if(req.url=='/api'){let b='';req.on('data',c=>b+=c);req.on('end',()=>{try{let m=JSON.parse(b);m.ts=Date.now();msgs.push(m);msgs=msgs.slice(-200)}catch(e){}res.end('ok')})}else{res.setHeader('Content-Type','text/html;charset=utf-8');res.end(page)}}).listen(process.env.PORT||3000);
