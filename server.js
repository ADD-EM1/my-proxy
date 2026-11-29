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
    background:url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=80') center/cover no-repeat;
    transition:background-position .3s ease}
  body::before{content:'';position:absolute;inset:0;background:rgba(0,0,0,.35)}
  .card{position:relative;width:min(92vw,560px);padding:28px 22px 22px;text-align:center;
    background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.28);
    backdrop-filter:blur(24px) saturate(140%);-webkit-backdrop-filter:blur(24px) saturate(140%);
    border-radius:28px;box-shadow:0 20px 60px rgba(0,0,0,.4);
    transition:transform .15s ease, box-shadow .3s ease;
    transform-style:preserve-3d;will-change:transform;animation:pop .6s ease}
  @keyframes pop{from{transform:translateY(14px) scale(.97);opacity:0}to{transform:none;opacity:1}}
  h1{margin:0 0 4px;font-size:34px;letter-spacing:-1px;font-weight:800;transform:translateZ(30px)}
  p{margin:0 0 18px;opacity:.8;font-size:14px;transform:translateZ(20px)}
  .tabs{display:flex;gap:8px;justify-content:center;margin-bottom:14px;flex-wrap:wrap;transform:translateZ(20px)}
  .tab{padding:8px 14px;border-radius:999px;border:1px solid rgba(255,255,255,.3);background:rgba(255,255,255,.12);color:white;cursor:pointer;font-size:13px;transition:.2s}
  .tab.active,.tab:hover{background:white;color:black;transform:translateY(-2px) scale(1.05)}
  form{display:flex;gap:8px;background:rgba(0,0,0,.25);border:1px solid rgba(255,255,255,.3);padding:6px;border-radius:999px;transition:.3s;transform:translateZ(25px)}
  form:focus-within{box-shadow:0 0 0 3px rgba(255,255,255,.35), 0 0 30px rgba(255,255,255,.2);transform:translateZ(25px) scale(1.02)}
  input{flex:1;background:transparent;border:0;outline:0;color:white;padding:10px 14px;font-size:16px}
  input::placeholder{color:rgba(255,255,255,.65)}
  button{border:0;background:white;color:black;padding:10px 18px;border-radius:999px;font-weight:700;cursor:pointer;transition:.2s}
  button:active{transform:scale(.94)}
  .quick{display:flex;gap:8px;justify-content:center;margin-top:16px;flex-wrap:wrap;transform:translateZ(20px)}
  .quick a{text-decoration:none;color:white;background:rgba(0,0,0,.25);border:1px solid rgba(255,255,255,.25);padding:9px 14px;border-radius:14px;font-size:13px;transition:.2s}
  .quick a:hover{background:rgba(255,255,255,.25);transform:translateY(-3px) scale(1.05)}
</style>
</head>
<body>
<div class="card" id="card">
  <h1>Glass</h1>
  <p>Search anything, fast.</p>
  <div class="tabs">
    <button class="tab active" onclick="setMode('web',this)">Web</button>
    <button class="tab" onclick="setMode('yt',this)">YouTube</button>
    <button class="tab" onclick="setMode('tiktok',this)">TikTok</button>
    <button class="tab" onclick="setMode('discord',this)">Discord</button>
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
// INTERACTIVE TILT + PARALLAX
const card=document.getElementById('card');
document.addEventListener('mousemove',e=>{
  let x=(e.clientX/window.innerWidth-.5)*2;
  let y=(e.clientY/window.innerHeight-.5)*2;
  card.style.transform='perspective(900px) rotateY('+(x*8)+'deg) rotateX('+(-y*8)+'deg)';
  document.body.style.backgroundPosition=(50+x*3)+'% '+(50+y*3)+'%';
});
document.addEventListener('touchmove',e=>{
  let t=e.touches[0];let x=(t.clientX/window.innerWidth-.5)*2;let y=(t.clientY/window.innerHeight-.5)*2;
  card.style.transform='perspective(900px) rotateY('+(x*8)+'deg) rotateX('+(-y*8)+'deg)';
},{passive:true});
document.addEventListener('mouseleave',()=>{card.style.transform='perspective(900px) rotateY(0) rotateX(0)'});
</script>
</body>
</html>`;

http.createServer((req,res)=>{
  res.writeHead(200,{'Content-Type':'text/html'});
  res.end(html);
}).listen(PORT, ()=> console.log('Live on '+PORT));
