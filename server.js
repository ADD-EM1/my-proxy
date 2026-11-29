const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const app = express();

app.get('/', (req, res) => {
  res.set('Cache-Control', 'no-store');
  res.send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>ADEON // WHITE OS</title>
  <link href="https://googleapis.com" rel="stylesheet">
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      background: #ffffff;
      color: #000000;
      font-family: 'Inter', sans-serif;
      min-height: 100vh;
      overflow-x: hidden;
      background-image: radial-gradient(#000000 1.4px, transparent 1.4px);
      background-size: 24px 24px;
    }
    .bg-shape { position: fixed; pointer-events: none; z-index: 0; }
    .s-orange-1 {
      width: 340px; height: 340px; border-radius: 50%;
      background: #ff4d00; top: 10%; right: 14%;
      animation: floatA 8s ease-in-out infinite alternate;
    }
    .s-black-1 {
      width: 280px; height: 280px; border-radius: 40px;
      background: #000000; bottom: 10%; left: 12%;
      transform: rotate(15deg);
      animation: floatB 9s ease-in-out infinite alternate;
    }
    .s-orange-2 {
      width: 200px; height: 200px; border-radius: 50%;
      background: #ff4d00; bottom: 22%; right: 26%;
    }
    @keyframes floatA {
      from { transform: translate(0, 0); }
      to { transform: translate(-25px, 25px); }
    }
    @keyframes floatB {
      from { transform: rotate(15deg) translate(0, 0); }
      to { transform: rotate(25deg) translate(20px, -20px); }
    }
    nav {
      position: sticky; top: 18px; z-index: 100;
      max-width: 900px; margin: 0 auto;
      display: flex; justify-content: space-between; align-items: center;
      padding: 14px 24px; border-radius: 999px;
      background: rgba(255, 255, 255, 0.55);
      backdrop-filter: blur(28px) saturate(180%);
      -webkit-backdrop-filter: blur(28px) saturate(180%);
      border: 2px solid #000000;
      box-shadow: 0 12px 30px rgba(0, 0, 0, 0.08);
    }
    .brand {
      font-family: 'Space Mono', monospace; font-weight: 700;
      font-size: 18px; letter-spacing: 3px; color: #000000;
      display: flex; align-items: center; gap: 10px; cursor: pointer;
    }
    .dot {
      width: 11px; height: 11px; border-radius: 50%; background: #ff4d00;
      box-shadow: 0 0 10px #ff4d00;
    }
    .badge {
      font-family: 'Space Mono', monospace; font-size: 11px; font-weight: 700;
      background: #000000; color: #ffffff;
      padding: 6px 14px; border-radius: 999px;
    }
    main {
      position: relative; z-index: 1;
      min-height: calc(100vh - 90px);
      display: flex; justify-content: center; align-items: center;
      padding: 32px 18px;
    }
    .glass-card {
      width: 100%; max-width: 740px;
      padding: 52px 32px; border-radius: 36px; text-align: center;
      background: rgba(255, 255, 255, 0.58);
      backdrop-filter: blur(32px) saturate(180%);
      -webkit-backdrop-filter: blur(32px) saturate(180%);
      border: 2px solid rgba(0, 0, 0, 0.85);
      box-shadow: 0 25px 60px rgba(0, 0, 0, 0.14);
    }
    .tag {
      font-family: 'Space Mono', monospace; font-size: 12px; font-weight: 700;
      letter-spacing: 2px; color: #ff4d00; margin-bottom: 10px;
    }
    h1 {
      font-family: 'Space Mono', monospace;
      font-size: clamp(52px, 9vw, 86px);
      font-weight: 700; letter-spacing: 10px; color: #000000;
      margin-bottom: 12px;
    }
    .sub {
      color: #27272a; font-size: 15px; font-weight: 500;
      max-width: 470px; margin: 0 auto 30px;
    }
    .search-wrap {
      width: 100%; max-width: 580px; margin: 0 auto;
      display: flex; align-items: center; gap: 8px;
      padding: 8px 8px 8px 20px; border-radius: 999px;
      background: rgba(255, 255, 255, 0.85);
      backdrop-filter: blur(20px);
      border: 2px solid #000000;
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
    }
    .search-wrap:focus-within {
      border-color: #ff4d00;
      box-shadow: 0 0 0 4px rgba(255, 77, 0, 0.22);
    }
    .search-wrap input {
      flex: 1; border: none; background: transparent; outline: none;
      color: #000000; font-size: 16px; font-weight: 600;
    }
    .search-wrap input::placeholder { color: #71717a; font-weight: 400; }
    .search-btn {
      padding: 12px 24px; border-radius: 999px; border: none;
      background: #000000; color: #ffffff;
      font-family: 'Space Mono', monospace; font-weight: 700; font-size: 13px;
      cursor: pointer; transition: 0.15s;
    }
    .search-btn:hover { background: #ff4d00; }
    .tabs-row {
      display: flex; gap: 10px; flex-wrap: wrap; justify-content: center;
      margin-top: 26px;
    }
    .tab-pill {
      padding: 10px 18px; border-radius: 999px;
      background: #000000; color: #ffffff; border: 2px solid #000000;
      font-family: 'Space Mono', monospace; font-size: 12px; font-weight: 700;
      cursor: pointer; display: flex; align-items: center; gap: 8px;
      transition: 0.15s;
    }
    .tab-pill .o-dot {
      width: 7px; height: 7px; border-radius: 50%; background: #ff4d00;
    }
    .tab-pill:hover {
      background: #ff4d00; border-color: #ff4d00; color: #ffffff;
      transform: translateY(-2px);
    }
    .tab-pill:hover .o-dot { background: #ffffff; }
    #browser-view {
      display: none; position: fixed; inset: 0; z-index: 999;
      background: #ffffff; flex-direction: column;
    }
    #top-bar {
      display: flex; align-items: center; gap: 8px; padding: 10px 14px;
      background: rgba(255, 255, 255, 0.78);
      backdrop-filter: blur(24px); -webkit-backdrop-filter: blur(24px);
      border-bottom: 2px solid #000000;
      overflow-x: auto;
    }
    .b-btn {
      padding: 8px 14px; border-radius: 999px; white-space: nowrap;
      border: 1.5px solid #000000; background: #ffffff; color: #000000;
      font-family: 'Space Mono', monospace; font-size: 12px; font-weight: 700;
      cursor: pointer; transition: 0.15s;
    }
    .b-btn:hover { background: #000000; color: #ffffff; }
    .b-btn.back { background: #000000; color: #ffffff; }
    .b-btn.back:hover { background: #ff4d00; border-color: #ff4d00; }
    #u {
      flex: 1; min-width: 150px; padding: 9px 16px; border-radius: 999px;
      border: 1.5px solid #000000; background: #ffffff; color: #000000;
      font-size: 14px; font-weight: 600; outline: none;
    }
    #u:focus { border-color: #ff4d00; }
    #go-btn {
      padding: 9px 20px; border-radius: 999px; border: none;
      background: #ff4d00; color: #ffffff;
      font-family: 'Space Mono', monospace; font-weight: 700; font-size: 12px;
      cursor: pointer;
    }
    iframe { flex: 1; border: none; background: #ffffff; width: 100%; }
  </style>
</head>
<body>
  <div class="bg-shape s-orange-1"></div>
  <div class="bg-shape s-black-1"></div>
  <div class="bg-shape s-orange-2"></div>

  <div id="site-view">
    <nav>
      <div class="brand" onclick="location.reload()">
        <span class="dot"></span> ADEON
      </div>
      <div class="badge">WHITE // OS</div>
    </nav>

    <main>
      <div class="glass-card">
        <div class="tag">[ PRIVATE WEB PORTAL ]</div>
        <h1>ADEON</h1>
        <p class="sub">Search anything without a URL or tap a quick tab below.</p>

        <div class="search-wrap">
          <input id="home-q" placeholder="Search anything or type yt, discord, tiktok, wiki..." onkeydown="if(event.key==='Enter')searchFromHome()" autofocus />
          <button class="search-btn" onclick="searchFromHome()">SEARCH</button>
        </div>

        <div class="tabs-row">
          <button class="tab-pill" onclick="go('https://youtube.com')"><span class="o-dot"></span>YouTube</button>
          <button class="tab-pill" onclick="go('https://discord.com')"><span class="o-dot"></span>Discord</button>
          <button class="tab-pill" onclick="go('https://tiktok.com')"><span class="o-dot"></span>TikTok</button>
          <button class="tab-pill" onclick="go('https://wikipedia.org')"><span class="o-dot"></span>Wikipedia</button>
        </div>
      </div>
    </main>
  </div>

  <div id="browser-view">
    <div id="top-bar">
      <button class="b-btn back" onclick="closeBrowser()">← ADEON</button>
      <button class="b-btn" onclick="go('https://youtube.com')">YOUTUBE</button>
      <button class="b-btn" onclick="go('https://discord.com')">DISCORD</button>
      <button class="b-btn" onclick="go('https://tiktok.com')">TIKTOK</button>
      <button class="b-btn" onclick="go('https://wikipedia.org')">WIKIPEDIA</button>
      <input id="u" placeholder="Search anything or type site..." onkeydown="if(event.key==='Enter')go()" />
      <button id="go-btn" onclick="go()">GO</button>
    </div>
    <iframe id="f"></iframe>
  </div>

  <script>
    const shortcuts = {
      'yt': 'https://youtube.com',
      'yt.com': 'https://youtube.com',
      'youtube': 'https://youtube.com',
      'discord': 'https://discord.com',
      'dc': 'https://discord.com',
      'tiktok': 'https://tiktok.com',
      'tt': 'https://tiktok.com',
      'wiki': 'https://wikipedia.org',
      'wikipedia': 'https://wikipedia.org',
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

