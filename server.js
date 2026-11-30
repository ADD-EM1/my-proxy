const express = require('express');
const path = require('path');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();
const PORT = 3000;

// 1. Serve index.html and frontend files
app.use(express.static(__dirname));

// 2. Dynamic proxy route: /proxy?target=https://example.com
app.use('/proxy', (req, res, next) => {
  const targetUrl = req.query.target;
  if (!targetUrl) {
    return res.status(400).send('Missing ?target= parameter');
  }

  return createProxyMiddleware({
    target: targetUrl,
    changeOrigin: true,
    pathRewrite: { '^/proxy': '' },
  })(req, res, next);
});

app.listen(PORT, () => {
  console.log(`Spring Liquid Glass Proxy running at http://localhost:${PORT}`);
});
