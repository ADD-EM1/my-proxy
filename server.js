const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const app = express();

app.get('/', (req, res) => res.send(`
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Home | Adeon</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; font-family: 'Segoe UI', Arial, sans-serif; }
    body { background: #0f0c14; color: #fff; overflow-x: hidden; }

    /* Top Nav */
    nav {
      position: sticky; top: 0; z-index: 100;
      display: flex; justify-content: space-between; align-items: center;
      padding: 16px 32px; background: rgba(15, 12, 20, 0.9);
      backdrop-filter: blur(8px); border-bottom: 1px solid rgba(255,255,255,0.1);
    }
    .brand { font-weight: 800; letter-spacing: 2px; font-size: 18px; color: #f59e0b; cursor: pointer; }
    .nav-links button {
      background: none; border: none; color: #e2e8f0; font-size: 14px;
      margin-left: 20px; cursor: pointer; font-weight: 600;
    }
    .nav-links button:hover { color: #f59e0b; }

    /* Hero Sunset Section */
    .hero {
      min-height: 75vh; display: flex; flex-direction: column; justify-content: center; align-items: center;
      text-align: center; padding: 60px 20px;
      background: linear-gradient(180deg, #1e1b4b 0%, #7c2d12 55%, #ea580c 85%, #0f0c14 100%);
      position: relative;
    }
    .hero h1 { font-size: 64px; font-weight: 900; letter-spacing: 4px; text-shadow: 0 4px 20px rgba(0,0,0,0.6); }
    .hero p { max-width: 600px; margin: 16px auto 30px; color: #fed7aa; font-size: 16px; letter-spacing: 1px; }
    .cta-btn {
      padding: 14px 32px; font-size: 15px; font-weight: 800; letter-spacing: 2px;
      background: #fff; color: #0f0c14; border: none; border-radius: 4px; cursor: pointer;
      transition: transform 0.15s, background 0.15s;
    }
    .cta-btn:hover { background: #f59e0b; transform: translateY(-2px); }

    /* Content Sections */
    .section {
      padding: 80px 24px; max-width: 900px; margin: 0 auto; text-align: center;
    }
    .section h2 { font-size: 32px; letter-spacing: 2px; margin-bottom: 12px; color: #fbbf24; }
    .section h4 { font-size: 18px; color: #94a3b8; margin-bottom: 24px; font-weight: 500; }

    /* Autumn Forest Feature Card */
    .forest-card {
      margin: 40px auto; padding: 60px 30px; border-radius: 16px;
      background: linear-gradient(135deg, rgba(120, 53, 15, 0.85), rgba(69, 26, 3, 0.95));
      border: 1px solid rgba(251, 191, 36, 0.3);
      box-shadow: 0 20px 40px rgba(0,0,0,0.5);
    }
    .forest-card h2 { color: #fff; font-size: 28px; margin-bottom: 16px; }
    .forest-card p { color: #fde68a; max-width: 620px; margin: 0 auto 28px; line-height: 1.6; }

    footer {
      text-align: center; padding: 30px; color: #64748b; font-size: 14px;
      border-top: 1px solid rgba(255,255,255,0.08);
    }

    /* Built-in Proxy Browser Overlay */
    #browser-view {
      display: none; position: fixed; inset: 0; z-index: 999;
      background: #0b0d17; flex-direction: column;
    }
    #top-bar {
      display: flex; align-items: center; gap: 8px; padding: 10px 14px;
      background: #1c1917; border-bottom: 1px solid #44403c;
    }
    .b-btn {
      padding: 8px 14px; border-radius: 6px; border: 1px solid #57534e;
      background: #292524; color: #fff; cursor: pointer; font-weight: 600;
    }
    .b-btn:hover { border-color: #f59e0b; color: #f59e0b; }
    #u {
      flex: 1; padding: 10px 14px; border-radius: 6px; border: 1px solid #57534e;
      background: #0c0a09; color: #fff; font-size: 15px; outline: none;
    }
    #go-btn {
      padding: 10px 20px; border-radius: 6px; border: none;
      background: #f59e0b; color: #000; font-weight: 800; cursor: pointer;
    }
    iframe { flex: 1; border: none; background: #fff; width: 100%; }
  </style>
</head>
<body>

  <!-- Main Website Landing Page -->
  <div id="site-view">
    <nav>
      <div class="brand" onclick="window.scrollTo(0,0)">ADEON</div>
      <div class="nav-links">
        <button onclick="window.scrollTo(0,0)">Home</button>
        <button onclick="document.getElementById('about').scrollIntoView({behavior:'smooth'})">About</button>
        <button onclick="openBrowser()">Launch Browser</button>
      </div>
    </nav>

    <section class="hero">
      <h1>ADEON</h1>
      <p>Your personal web portal and custom browser experience.</p>
      <button class="cta-btn" onclick="openBrowser()">EXPLORE WORK</button>
    </section>

    <section id="about" class="section">
      <h2>WHY I MADE THIS WEBSITE</h2>
      <h4>Built from scratch and hosted live in the cloud.</h4>

      <div class="forest-card">
        <h2>ACCESS HELPFUL SITES RESPONSIBLY</h2>
        <p>Use the built-in browser to explore educational resources, search the web, and test how proxy servers work while following your local network rules and staying safe online.</p>
        <button class="cta-btn" onclick="openBrowser()">LAUNCH</button>
      </div>
    </section>

    <footer>://onrender.com</footer>
  </div>

  <!-- Built-in Proxy Browser View -->
  <div id="browser-view">
    <div id="top-bar">
      <button class="b-btn" onclick="closeBrowser()">← Back to Adeon</button>
      <button class="b-btn" onclick="go('https://wikipedia.org')">Wiki</button>
      <button class="b-btn" onclick="go('https://duckduckgo.com')">Search</button>
      <input id="u" placeholder="Search anything or type yt.com, wiki, example.com..." onkeydown="if(event.key==='Enter')go()" />
      <button id="go-btn" onclick="go()">Go</button>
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

    function openBrowser() {
      document.getElementById('site-view').style.display = 'none';
      document.getElementById('browser-view').style.display = 'flex';
    }

    function closeBrowser() {
      document.getElementById('browser-view').style.display = 'none';
      document.getElementById('site-view').style.display = 'block';
    }

    function go(preset) {
      let raw = (preset || document.getElementById('u').value).trim();
      if (!raw) return;
      let lower = raw.toLowerCase();
      let target = shortcuts[lower]
        ? shortcuts[lower]
        : (raw.includes('.') && !raw.includes(' ')
            ? (raw.startsWith('http') ? raw : 'https://' + raw)
            : 'https://duckduckgo.com?q=' + encodeURIComponent(raw));

      document.getElementById('u').value = target;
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
