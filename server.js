const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const app = express();

app.get('/', (req, res) => res.send(`
  <body style="margin:0;background:#111;display:flex;flex-direction:column;height:100vh">
    <div style="padding:10px;display:flex;gap:8px">
      <input id="u" placeholder="https://example.com" style="flex:1;padding:10px;font-size:16px">
      <button onclick="f.src='/p?u='+encodeURIComponent(u.value)" style="padding:10px 20px">Go</button>
    </div>
    <iframe id="f" style="flex:1;border:0;background:#fff"></iframe>
  </body>
`));

app.use('/p', (req, res, next) => {
  try {
    const u = new URL(req.query.u.startsWith('http') ? req.query.u : 'https://' + req.query.u);
    createProxyMiddleware({ target: u.origin, changeOrigin: true, pathRewrite: () => u.pathname + u.search,
      onProxyRes: p => { delete p.headers['x-frame-options']; delete p.headers['content-security-policy']; }
    })(req, res, next);
  } catch { res.send('Bad link'); }
});

app.listen(process.env.PORT || 3000);
