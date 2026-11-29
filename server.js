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
      background: #f4f4f5; color: #09090b;
      font-family: 'Inter', sans-serif;
      min-height: 100vh; overflow-x: hidden;
      /* Nothing OS Dot Matrix Grid on White */
      background-image: radial-gradient(rgba(0, 0, 0, 0.22) 1.25px, transparent 1.25px);
      background-size: 22px 22px;
    }

    /* Bold Shapes Behind Glass So Blur Is Super Visible */
    .shape {
      position: fixed; pointer-events: none; z-index: 0;
    }
    .orange-blob {
      width: 320px; height: 320px; border-radius: 50%;
      background: #ff4d00;
      top: 14%; right: 16%;
      opacity: 0.75;
    }
    .black-ring {
      width: 260px; height: 260px; border-radius: 50%;
      border: 36px solid #09090b;
      bottom: 12%; left: 14%;
      opacity: 0.85;
    }
    .orange-pill {
      width: 220px; height: 90px; border-radius: 999px;
      background: #ff4d00;
      top: 52%; left: 42%;
      transform: rotate(-18deg);
      opacity: 0.65;
    }

    /* Frosted Glass Top Nav */
    nav {
      position: sticky; top: 18px; z-index: 100;
      max-width: 920px; margin: 0 auto;
      display: flex; justify-content: space-between; align-items: center;
      padding: 14px 24px; border-radius: 999px;
      background: rgba(255, 255, 255, 0.55);
      backdrop-filter: blur(24px); -webkit-backdrop-filter: blur(24px);
      border: 1.5px solid rgba(0, 0, 0, 0.15);
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
    }
    .brand {
      font-family: 'Space Mono', monospace; font-weight: 700;
      font-size: 17px; letter-spacing: 3px; color: #09090b;
      display: flex; align-items: center; gap: 10px; cursor: pointer;
    }
    .dot {
      width: 10px; height: 10px; border-radius: 50%; background: #ff4d00;
      box-shadow: 0 0 10px #ff4d00;
    }
    .status-pill {
      font-family: 'Space Mono', monospace; font-size: 11px; font-weight: 700;
      color: #fff; background: #09090b;
      padding: 6px 14px; border-radius: 999px;
    }

    /* Center Hero & Frosted Card */
    main {
      position: relative; z-index: 1;
      min-height: calc(100vh - 90px);
      display: flex; flex-direction: column; justify-content: center; align-items: center;
      padding: 40px 20px; text-align: center;
    }

    .glass-panel {
      width: 100%; max-width: 720px;
      padding: 48px 32px; border-radius: 32px;
      background: rgba(255, 255, 255, 0.52);
      backdrop-filter: blur(28px) saturate(160%);
      -webkit-backdrop-filter: blur(28px) saturate(160%);
      border: 1.5px solid rgba(255, 255, 255, 0.85);
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.12);
    }

    .tag {
      font-family: 'Space Mono', monospace; font-size: 12px; font-weight: 700;
      letter-spacing: 2px; color: #ff4d00; margin-bottom: 10px;
    }
    h1 {
      font-family: 'Space Mono', monospace;
      font-size: clamp(50px, 9vw, 84px);
      font-weight: 700; letter-spacing: 10px; color: #09090b;
      margin-bottom: 10px;
    }
    .sub {
      color: #3f3f46; font-size: 15px; max-width: 460px; margin: 0 auto 30px; font-weight: 500;
    }

    /* Search Capsule */
    .search-box {
      width: 100%; max-width: 580px; margin: 0 auto;
      display: flex; align-items: center; gap: 8px;
      padding: 8px 8px 8px 20px; border-radius: 999px;
      background: rgba(255, 255, 255, 0.78);
      backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);
      border: 2px solid #09090b;
      box-shadow: 0 12px 30px rgba(0, 0, 0, 0.08);
      transition: border-color 0.2s, box-shadow 0.2s;
    }
    .search-box:focus-within {
      border-color: #ff4d00;
      box-shadow: 0 0 0 4px rgba(255, 77, 0, 0.2);
    }
    .search-box input {
      flex: 1; background: transparent; border: none; outline: none;
      color: #09090b; font-size: 16px; font-weight: 600; font-family: 'Inter', sans-serif;
    }
    .search-box input::placeholder { color: #71717a; font-weight: 400; }
    .launch-btn {
      padding: 12px 24px; border-radius: 999px; border: none;
      background: #09090b; color: #fff;
      font-family: 'Space Mono', monospace; font-weight: 700; font-size: 13px;
      letter-spacing: 1px; cursor: pointer; transition: 0.15s;
    }
    .launch-btn:hover { background: #ff4d00; color: #fff; }

    /* Quick App Tabs (YouTube, Discord, TikTok, Wikipedia) */
    .widgets {
      display: flex; gap: 10px; flex-wrap: wrap; justify-content: center;
      margin-top: 26px;
    }
    .widget {
      padding: 10px 18px; border-radius: 999px;
      background: rgba(9, 9, 11, 0.88);
      backdrop-filter: blur(12px);
      border: 1.5px solid #09090b;
      color: #fff; font-family: 'Space Mono', monospace; font-size: 12px; font-weight: 700;
      cursor: pointer; transition: 0.15s; display: flex; align-items: center; gap: 7px;
    }
    .widget span {
      width: 7px; height: 7px; border-radius: 50%; background: #ff4d00;
    }
    .widget:hover {
      background: #ff4d00; border-color: #ff4d00; color: #fff; transform: translateY(-2px);
    }
    .widget:hover span { background: #fff; }

    /* Fullscreen Proxy Browser Overlay */
    #browser-view {
      display: none; position: fixed; inset: 0; z-index: 999;
      background: #f4f4f5; flex-direction: column;
    }
    #top-bar {
      display: flex; align-items: center; gap: 8px; padding: 10px 14px;
      background: rgba(255, 255, 255, 0.8);
      backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);
      border-bottom: 1.5px solid rgba(0, 0, 0, 0.15);
      overflow-x: auto;
    }
    .b-btn {
      padding: 8px 13px; border-radius: 999px; white-space: nowrap;
      border: 1.5px solid #09090b;
      background: #fff; color: #09090b;
      font-family: 'Space Mono', monospace; font-size: 12px; font-weight: 700;
      cursor: pointer; transition: 0.15s;
    }
    .b-btn:hover { background: #09090b; color: #fff; }
    .b-btn.home-b { background: #09090b; color: #fff; }
    .b-btn.home-b:hover { background: #ff4d00; border-color: #ff4d00; }
    #u {
      flex: 1; min-width: 160px; padding: 9px 16px; border-radius: 999px;
      border: 1.5px solid #09090b;
      background: rgba(255, 255, 255, 0.9); color: #09090b; font-size: 14px; font-weight: 600; outline: none;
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

  <!-- Background Shapes for Frosted Blur -->
  <div class="shape orange-blob"></div>
  <div class="shape black-ring"></div>
  <div class="shape orange-pill"></div>

  <!-- Landing Page -->
  <div id="site-view">
    <nav>
      <div class="brand" onclick="location.reload()">
        <span class="dot"></span> ADEON
      </div>
      <div class="status-pill">ADEON // OS 1.0</div>
    </nav>

    <main>
      <div class="glass-panel">
        <div class="tag">[ PRIVATE WEB PORTAL ]</div>
        <h1>ADEON</h1>
        <p class="sub">Search anything directly or tap a quick tab below—no full URL needed.</p>

        <div class="search-box">
          <input id="home-q" placeholder="Search anything or type yt, discord, tiktok, wiki..." onkeydown="if(event.key==='Enter')searchFromHome()" autofocus />
          <button class="launch-btn" onclick="searchFromHome()">SEARCH</button>
        </div>

        <div class="widgets">
          <button class="widget" onclick="go('https://youtube.com')"><span></span>YouTube</button>
          <button class="widget" onclick="go('https://discord.com')"><span></span>Discord</button>
          <button class="widget" onclick="go('https://tiktok.com')"><span></span>TikTok</button>
          <button class="widget" onclick="go('https://wikipedia.org')"><span></span>Wikipedia</button>
        </div>
      </div>
    </main>
  </div>

  <!-- Built-In Browser View -->
  <div id="browser-view">
    <div id="top-bar">
      <button class="b-btn home-b" onclick="closeBrowser()">← ADEON</button>
      <button class="b-btn" onclick="go('https://youtube.com')">YT</button>
      <button class="b-btn" onclick="go('https://discord.com')">DISCORD</button>
      <button class="b-btn" onclick="go('https://tiktok.com')">TIKTOK</button>
      <button class="b-btn" onclick="go('https://wikipedia.org')">WIKI</button>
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
      'discord': 'https://discord.com',
      'dc': 'https://discord.com',
      'tiktok': 'https://tiktok.com',
      'tt': 'https://tiktok.com',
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
