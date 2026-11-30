const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve your public/index.html page
app.use(express.static(path.join(__dirname, 'public')));

// Route proxy traffic dynamically
app.use('/proxy', (req, res, next) => {
  const targetUrl = req.query.url;
  if (!targetUrl) {
    return res.status(400).send('Please provide a URL.');
  }

  createProxyMiddleware({
    target: targetUrl,
    changeOrigin: true,
    pathRewrite: { '^/proxy': '' },
  })(req, res, next);
});

app.listen(PORT, () => {
  console.log(`Web proxy running on port ${PORT}`);
});
