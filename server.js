import express from 'express';
import { createProxyMiddleware } from 'http-proxy-middleware';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static('public'));

// Block local network / localhost requests for basic safety
const isBlockedHost = (hostname) =>
  ['localhost', '127.0.0.1', '0.0.0.0', '::1'].includes(hostname) ||
  hostname.startsWith('192.168.') ||
  hostname.startsWith('10.');

// Reusable proxy instance
const proxy = createProxyMiddleware({
  changeOrigin: true,
  followRedirects: true,
  router: (req) => new URL(req.query.url).origin,
  pathRewrite: (_path, req) => {
    const parsed = new URL(req.query.url);
    return parsed.pathname + parsed.search;
  },
  on: {
    proxyRes: (proxyRes) => {
      // Strip headers that prevent sites from loading inside your iframe
      delete proxyRes.headers['x-frame-options'];
      delete proxyRes.headers['content-security-policy'];
      delete proxyRes.headers['content-security-policy-report-only'];
    },
    error: (err, _req, res) => {
      if (!res.headersSent) {
        res.status(502).json({ error: 'Proxy request failed', details: err.message });
      }
    },
  },
});

// Validate the URL before passing to the proxy
app.use('/proxy', (req, res, next) => {
  const target = req.query.url;
  if (!target) return res.status(400).json({ error: 'Missing "url" parameter.' });

  try {
    const parsed = new URL(target);
    if (!['http:', 'https:'].includes(parsed.protocol)) {
      return res.status(400).json({ error: 'Only HTTP and HTTPS protocols are allowed.' });
    }
    if (isBlockedHost(parsed.hostname)) {
      return res.status(403).json({ error: 'Access to local network addresses is blocked.' });
    }
    next();
  } catch {
    res.status(400).json({ error: 'Invalid URL. Make sure to include http:// or https://' });
  }
}, proxy);

app.listen(PORT, () => {
  console.log(`Proxy server running at http://localhost:${PORT}`);
});
