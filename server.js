const http=require('http');let msgs=[];
const page=`<!doctype html><meta charset=utf-8><title>共享教室</title><body style="font-family:sans-serif;max-width:700px;margin:20px auto"><h2>共享教室</h2><div id=log></div><input id=n placeholder=名字><input id=t placeholder=消息 style="width:60%"><button onclick=send()>发</button><script>
async function load(){let r=await fetch('/api');let d=await r.json();log.innerHTML=d.map(m=>'<p><b>'+m.n+'</b> '+m.t+'</p>').join('')}
async function send(){await fetch('/api',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({n:n.value||'?',t:t.value})});t.value='';load()}
load();setInterval(load,3000)</script>`;
http.createServer((req,res)=>{if(req.url=='/api'&&req.method=='GET'){res.end(JSON.stringify(msgs))}else if(req.url=='/api'){let b='';req.on('data',c=>b+=c);req.on('end',()=>{try{msgs.push(JSON.parse(b));msgs=msgs.slice(-200)}catch(e){}res.end('ok')})}else{res.setHeader('Content-Type','text/html;charset=utf-8');res.end(page)}}).listen(process.env.PORT||3000);
