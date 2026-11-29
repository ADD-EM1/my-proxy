const http = require('http');
const PORT = process.env.PORT || 3000;

const html = `<!DOCTYPE html>
<html>
<head>
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Glass</title>
<style>
  *{box-sizing:border-box;font-family:system-ui,-apple-system,sans-serif}
  body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;color:white;overflow:hidden;
    background:radial-gradient(600px 400px at 20% 20%,#7c3aed,transparent 60%),
    radial-gradient(600px 400px at 80% 30%,#06b6d4,transparent 60%),
    radial-gradient(600px 500px at 50% 90%,#ec4899,transparent 60%),#0a0a12;}
  .blob{position:absolute;width:320px;height:320px;border-radius:50%;filter:blur(70px);opacity:.55;animation:float 8s ease-in-out infinite}
  .b1{background:#7c3aed;top:-60px;left:-40px}
  .b2{background:#06b6d4;bottom:-60px;right:-20px;animation-delay:-4s}
  @keyframes float{0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(-25px) scale(1.08)}}
  .card{position:relative;width:min(92vw,560px);padding:28px 22px 22px;text-align:center;
    background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.25);
    backdrop-filter:blur(22px) saturate(160%);-webkit-backdrop-filter:blur(22px) saturate(160%);
    border-radius:28px;box-shadow:0 20px 60px rgba(0,0,0,.35);animation:pop .6s ease}
  @keyframes pop{from{transform:translateY(14px) scale(.97);opacity:0}to{transform:none;opacity:1}}
  h1{margin:0 0 4px;font-size:34px;letter-spacing:-1px}
  p{margin:0 0 18px;opacity:.75;font-size:14px}
  .tabs{display:flex;gap:8px;justify-content:center;margin-bottom:14px;flex-wrap:wrap}
  .tab{padding:8px 14px;border-radius:999px;border:1px solid rgba(255,255,255,.25);background:rgba(255,255,255,.12);color:white;cursor:pointer;font-size:13px;transition:.2s}
  .tab.active,.tab:hover{background:white;color:black;transform:translateY(-1px)}
  form{display:flex;gap:8px;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.3);padding:6px;border-radius:999px}
  input{flex:1;background:transparent;border:0;outline:0;color:white;padding:10px 14px;font-size:16px}
  input::placeholder{color:rgba(255,255,255,.6)}
  button{border:0;background:white;color:black;padding:10px 18px;border-radius:999px;font-weight:700;cursor:pointer}
  .quick{display:flex;gap:8px;justify-content:center;margin-top:16px;flex-wrap:wrap}
  .quick a{text-decoration:none;color:white;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.2);padding:9px 14px;border-radius:14px;font-size:13px;transition:.2s}
  .quick a:hover{background:rgba(255,255,255,.25);transform:translateY(-2px)}
</style>
</head>
<body>
<div class="blob b1"></div><div class="blob b2"></div>
<div class="card">
  <h1>Glass</h1>
  <p>Search anything, fast.</p>
  <div class="tabs">
    <button class="tab active" data-mode="web" onclick="setMode('web',this)">Web</button>
    <button class="tab" data-mode="yt" onclick="setMode('yt',this)">YouTube</button>
    <button class="tab" data-mode="tiktok" onclick="setMode('tiktok',this)">TikTok</button>
    <button class="tab" data-mode="discord" onclick="setMode('discord',this)">Discord</button>
  </div>
  <form onsubmit="go(event)">
    <input id="q" placeholder="Search..." autocomplete="off" />
    <button>Search</button>
  </form>
  <div class="quick">
    <a href="https://www.youtube.com" target="_blank">▶ YouTube</a>
    <a href="https://discord.com/app" target="_blank">💬 Discord</a>
    <a href="https://www.tiktok.com" target="_blank">♪ TikTok</a>
  </div>
</div>
<script>
let mode='web';
function setMode(m,el){mode=m;document.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));el.classList.add('active');
document.getElementById('q').placeholder = m==='web'?'Search...': m==='yt'?'Search YouTube...': m==='tiktok'?'Search TikTok...':'Search Discord...';}
function go(e){e.preventDefault();let q=document.getElementById('q').value.trim();if(!q) return;
let url = mode==='yt' ? 'https://www.youtube.com/results?search_query='+encodeURIComponent(q)
: mode==='tiktok' ? 'https://www.tiktok.com/search?q='+encodeURIComponent(q)
: mode==='discord' ? 'https://discord.com/app' 
: 'https://www.google.com/search?q='+encodeURIComponent(q);
window.open(url,'_blank');}
</script>
</body>
</html>`;

http.createServer((req,res)=>{
  res.writeHead(200,{'Content-Type':'text/html'});
  res.end(html);
}).listen(PORT, ()=> console.log('Live on '+PORT));
