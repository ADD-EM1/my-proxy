import express from 'express';
import * as cheerio from 'cheerio';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static('public'));

const isBlockedHost = (hostname) =>
  ['localhost', '127.0.0.1', '0.0.0.0', '::1'].includes(hostname) ||
  hostname.startsWith('192.168.') ||
  hostname.startsWith('10.');

const proxyWrap = (targetUrl, baseUrl) => {
  try {
    if (!targetUrl || targetUrl.startsWith('data:') || targetUrl.startsWith('javascript:') || targetUrl.startsWith('#')) {
      return targetUrl;
    }
    const resolved = new URL(targetUrl, baseUrl).href;
    return `/proxy?url=${encodeURIComponent(resolved)}`;
  } catch {
    return targetUrl;
  }
};

app.get('/proxy', async (req, res) => {
  const target = req.query.url;
  if (!target) return res.status(400).send('Missing URL');

  let parsed;
  try {
    parsed = new URL(target);
    if (!['http:', 'https:'].includes(parsed.protocol)) {
      return res.status(400).send('Invalid protocol');
    }
    if (isBlockedHost(parsed.hostname)) {
      return res.status(403).send('Blocked local address');
    }
  } catch {
    return res.status(400).send('Invalid URL format');
  }

  try {
    const response = await fetch(parsed.href, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.9'
      },
      redirect: 'follow'
    });

    const finalUrl = response.url || parsed.href;
    const contentType = response.headers.get('content-type') || '';

    // Rewrite HTML pages so links, images, CSS, and forms stay inside Adeon
    if (contentType.includes('text/html')) {
      const html = await response.text();
      const $ = cheerio.load(html);

      $('a[href]').each((_, el) => $(el).attr('href', proxyWrap($(el).attr('href'), finalUrl)));
      $('img[src], script[src], iframe[src], source[src]').each((_, el) => $(el).attr('src', proxyWrap($(el).attr('src'), finalUrl)));
      $('link[href]').each((_, el) => $(el).attr('href', proxyWrap($(el).attr('href'), finalUrl)));
      $('form[action]').each((_, el) => $(el).attr('action', proxyWrap($(el).attr('action'), finalUrl)));

      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      return res.send($.html());
    }

    // Pass through images, CSS, JS, JSON, etc.
    if (contentType) res.setHeader('Content-Type', contentType);
    const buffer = Buffer.from(await response.arrayBuffer());
    res.send(buffer);
  } catch (err) {
    res.status(502).send(`<h2 style="font-family:sans-serif;padding:2rem;">Failed to load ${parsed.hostname}: ${err.message}</h2>`);
  }
});

app.listen(PORT, () => {
  console.log(`Adeon running at http://localhost:${PORT}`);
});
