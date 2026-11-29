const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const app = express();

app.get('/', (req, res) => res.send(`
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>ADEON // OS</title>
  <link href="https://googleapis.com" rel="stylesheet">
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      background: #000; color: #fff;
      font-family: 'Inter', sans-serif;
      min-height: 100vh; overflow-x: hidden;
      background-image: radial-gradient(rgba(255, 255, 255, 0.12) 1px, transparent 1px);
      background-size: 24px 24px;
    }

    /* Ambient Orange Glow Behind Glass */
    .glow-orb {
      position: fixed; width: 340px; height: 340px; border-radius: 50%;
      background: radial-gradient(circle, rgba(255, 77, 0, 0.28) 0%, rgba(0, 0, 0, 0) 70%);
      filter: blur(40px); pointer-events: none; z-index: 0;
    }
    .orb-1 { top: -80px; right: 10%; }
    .orb-2 { bottom: -100px; left: 8%; }

    /* Frosted Top Nav */
    nav {
      position: sticky; top: 16px; z-index: 100;
      max-width: 920px; margin: 0 auto;
      display: flex; justify-content: space-between; align-items: center;
      padding: 14px 24px; border-radius: 999px;
      background: rgba(18, 18, 18, 0.65);
      backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px);
      border: 1px solid rgba(255, 255, 255, 0.14);
    }
    .brand {
      font-family: 'Space Mono', monospace; font-weight: 700;
      font-size: 16px; letter-spacing: 3px; display: flex; align-items: center; gap: 10px;
      cursor: pointer;
    }
    .dot {
      width: 9px; height: 9px; border-radius: 50%; background: #ff4d00;
      box-shadow: 0 0 10px #ff4d00;
    }
    .status-pill {
      font-family: 'Space Mono', monospace; font-size: 11px; color: #a1a1aa;
      padding: 5px 12px; border-radius: 999px;
      border: 1px solid rgba(255, 255, 255, 0.12);
      background: rgba(255, 255, 255, 0.04);
    }

    /* Center Hero & Direct Search */
    main {
      position: relative; z-index: 1;
      min-height: calc(100vh - 90px);
      display: flex; flex-direction: column; justify-content: center; align-items: center;
      padding: 40px 20px; text-align: center;
    }
    .tag {
      font-family: 'Space Mono', monospace; font-size: 12px; letter-spacing: 2px;
      color: #ff4d00; text-transform: uppercase; margin-bottom: 14px;
    }
    h1 {
      font-family: 'Space Mono', monospace;
      font-size: clamp(52px, 10vw, 88px);
      font-weight: 700; letter-spacing: 10px; color: #fff;
      margin-bottom: 12px;
    }
    .sub {
      color: #a1a1aa; font-size: 15px; max-width: 460px; margin-bottom: 36px;
    }

    /* Nothing OS Frosted Search Bar */
    .search-box {
      width: 100%; max-width: 620px;
      display: flex; align-items: center; gap: 8px;
      padding: 8px 8px 8px 20px; border-radius: 999px;
      background: rgba(24, 24, 27, 0.7);
      backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);
      border: 1px solid rgba(255, 255, 255, 0.18);
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.7);
      transition: border-color 0.2s, box-shadow 0.2s;
    }
    .search-box:focus-within {
      border-color: #ff4d00;
      box-shadow: 0 0 25px rgba(255, 77, 0, 0.22);
    }
    .search-box input {
      flex: 1; background: transparent; border: none; outline: none;
      color: #fff; font-size: 16px; font-family: 'Inter', sans-serif;
    }
    .search-box input::placeholder { color: #71717a; }
    .launch-btn {
      padding: 12px 24px; border-radius: 999px; border: none;
      background: #fff; color: #000;
      font-family: 'Space Mono', monospace; font-weight: 700; font-size: 13px;
      letter-spacing: 1px; cursor: pointer; transition: 0.15s;
    }
    .launch-btn:hover { background: #ff4d00; color: #fff; }

    /* Minimal Quick Widgets */
    .widgets {
      display: flex; gap: 12px; flex-wrap: wrap; justify-content: center;
      margin-top: 28px;
    }
    .widget {
      padding: 10px 18px; border-radius: 999px;
      background: rgba(255, 255, 255, 0.04);
      backdrop-filter: blur(12px);
      border: 1px solid rgba(255, 255, 255, 0.12);
      color: #e4e4e7; font-family: 'Space Mono', monospace; font-size: 12px;
      cursor: pointer; transition: 0.15s;
    }
    .widget:hover {
      border-color: #ff4d00; color: #fff; background: rgba(255, 77, 0, 0.12);
    }

    /* Fullscreen Proxy Browser Overlay */
    #browser-view {
      display: none; position: fixed; inset: 0; z-index: 999;
      background: #000; flex-direction: column;
    }
    #top-bar {
      display: flex; align-items: center; gap: 8px; padding: 10px 14px;
      background: rgba(15, 15, 15, 0.85);
      backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px);
      border-bottom: 1px solid rgba(255, 255, 255, 0.14);
    }
    .b-btn {
      padding: 8px 14px; border-radius: 999px;
      border: 1px solid rgba(255, 255, 255, 0.16);
      background: rgba(255, 255, 255, 0.06); color: #fff;
      font-family: 'Space Mono', monospace; font-size: 12px;
      cursor: pointer; transition: 0.15s;
    }
    .b-btn:hover { border-color: #ff4d00; color: #ff4d00; }
    #u {
      flex: 1; padding: 9px 16px; border-radius: 999px;
      border: 1px solid rgba(255, 255, 255, 0.16);
      background: rgba(0, 0, 0, 0.7); color: #fff; font-size: 14px; outline: none;
    }
    #u:focus { border-color: #ff4d00; }
    #go-btn {
      padding: 9px 20px; border-radius: 999px; border: none;
      background: #ff4d00; color: #fff;
      font-family: 'Space Mono', monospace; font-weight: 700; font-size: 12px;
      cursor: pointer;
    }
    iframe { flex: 1; border: none; background: #fff; width: 100%; }
  </style>
</head>
<body>

  <div class="glow-orb orb-1"></div>
  <div class="glow-orb orb-2"></div>

  <!-- Landing Page -->
  <div id="site-view">
    <nav>
      <div class="brand" onclick="location.reload()">
        <span class="dot"></span> ADEON
      </div>
      <div class="status-pill">SYS // ONLINE</div>
    </nav>

    <main>
      <div class="tag">[ PRIVATE WEB PORTAL ]</div>
      <h1>ADEON</h1>
      <p class="sub">Search anything directly or type a shortcut—no full URL needed.</p>

      <div class="search-box">
        <input id="home-q" placeholder="Search the web or type wiki, yt.com, ddg..." onkeydown="if(event.key==='Enter')searchFromHome()" autofocus />
        <button class="launch-btn" onclick="searchFromHome()">SEARCH</button>
      </div>

      <div class="widgets">
        <button class="widget" onclick="go('https://duckduckgo.com')">DuckDuckGo</button>
        <button class="widget" onclick="go('https://wikipedia.org')">Wikipedia</button>
        <button class="widget" onclick="go('https://example.com')">Example</button>
      </div>
    </main>
  </div>

  <!-- Built-In Browser View -->
  <div id="browser-view">
    <div id="top-bar">
      <button class="b-btn" onclick="closeBrowser()">← ADEON</button>
      <button class="b-btn" onclick="go('https://wikipedia.org')">WIKI</button>
      <button class="b-btn" onclick="go('https://duckduckgo.com')">SEARCH</button>
      <input id="u" placeholder="Search anything or enter site..." onkeydown="if(event.key==='Enter')go()" />
      <button id="go-btn" onclick="go()">GO</button>
    </div>
    <iframe id="f"></iframe>
  </div>

  <script>
    const shortcuts = {
      'yt': 'https://youtube.com',
      'yt.com': 'https://youtube.com',
      'youtube': 'https://youtube.com',
      'wiki': 'https://wikipedia.org',
      'gh': 'https://github.com',
      'ddg': 'https://duckduckgo.com'
    };

    function searchFromHome() {
      const val = document.getElementById('home-q').value;
      if (!val.trim()) return;
      go(val);
    }

    function closeBrowser() {
      document.getElementById('browser-view').style.display = 'none';
      document.getElementById('site-view').style.display = 'block';
    }

    function go(preset) {
      let raw = (preset || document.getElementById('u').value).trim();
      if (!raw) return;

      document.getElementById('site-view').style.display = 'none';
      document.getElementById('browser-view').style.display = 'flex';

      let lower = raw.toLowerCase();
      let target = shortcuts[lower]
        ? shortcuts[lower]
        : (raw.includes('.') && !raw.includes(' ')
            ? (raw.startsWith('http') ? raw : 'https://' + raw)
            : 'https://duckduckgo.com?q=' + encodeURIComponent(raw));

      document.getElementById('u').value = raw;
      document.getElementById('f').src = '/p?u=' + encodeURIComponent(target);
    }
  </script>
</body>
</html>
`));

app.use('/p', (req, res, next) => {
  try {
    const u = new URL(req.query.u);
    createProxyMiddleware({
      target: u.origin,
      changeOrigin: true,
      followRedirects: true,
      pathRewrite: () => u.pathname + u.search,
      onProxyRes: p => {
        delete p.headers['x-frame-options'];
        delete p.headers['content-security-policy'];
      }
    })(req, res, next);
  } catch {
    res.status(400).send('Could not load that site.');
  }
});

app.listen(process.env.PORT || 3000);
