<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>GitHub Repositories - Glassmorphism</title>
  <style>
    :root {
      --bg-color: #09090b;
      --glass-bg: rgba(255, 255, 255, 0.03);
      --glass-border: rgba(255, 255, 255, 0.08);
      --glass-hover: rgba(255, 255, 255, 0.07);
      --text-main: #f4f4f5;
      --text-muted: #a1a1aa;
      --accent: #38bdf8;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
    }

    body {
      background-color: var(--bg-color);
      color: var(--text-main);
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 40px 20px;
      overflow-x: hidden;
      position: relative;
    }

    /* Ambient Glowing Orbs behind the glass */
    .ambient-orb {
      position: fixed;
      border-radius: 50%;
      filter: blur(110px);
      z-index: -1;
      opacity: 0.45;
      animation: float 12s infinite alternate ease-in-out;
    }

    .orb-1 {
      width: 350px;
      height: 350px;
      background: #0284c7;
      top: 10%;
      left: 15%;
    }

    .orb-2 {
      width: 400px;
      height: 400px;
      background: #4f46e5;
      bottom: 10%;
      right: 15%;
      animation-delay: -6s;
    }

    @keyframes float {
      0% { transform: translate(0, 0) scale(1); }
      100% { transform: translate(30px, -40px) scale(1.1); }
    }

    .container {
      width: 100%;
      max-width: 1000px;
    }

    .header {
      margin-bottom: 32px;
      text-align: center;
    }

    .header h1 {
      font-size: 1.75rem;
      font-weight: 600;
      letter-spacing: -0.02em;
    }

    .header p {
      color: var(--text-muted);
      font-size: 0.95rem;
      margin-top: 6px;
    }

    /* Repository Grid */
    .repo-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
      gap: 20px;
    }

    /* Glass Card Styling */
    .repo-card {
      position: relative;
      background: var(--glass-bg);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border: 1px solid var(--glass-border);
      border-radius: 16px;
      padding: 24px;
      text-decoration: none;
      color: inherit;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), 
                  border-color 0.3s ease, 
                  background 0.3s ease;
      overflow: hidden;
    }

    /* Interactive Cursor Glow Layer */
    .repo-card::before {
      content: "";
      position: absolute;
      inset: 0;
      background: radial-gradient(
        400px circle at var(--mouse-x, 50%) var(--mouse-y, 50%),
        rgba(255, 255, 255, 0.08),
        transparent 40%
      );
      opacity: 0;
      transition: opacity 0.3s ease;
      pointer-events: none;
    }

    .repo-card:hover {
      transform: translateY(-4px);
      background: var(--glass-hover);
      border-color: rgba(255, 255, 255, 0.18);
    }

    .repo-card:hover::before {
      opacity: 1;
    }

    .repo-title {
      font-size: 1.1rem;
      font-weight: 600;
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 10px;
    }

    .repo-title svg {
      width: 16px;
      height: 16px;
      color: var(--text-muted);
      transition: transform 0.25s ease, color 0.25s ease;
    }

    .repo-card:hover .repo-title svg {
      transform: translate(3px, -3px);
      color: var(--accent);
    }

    .repo-desc {
      font-size: 0.875rem;
      color: var(--text-muted);
      line-height: 1.5;
      margin-bottom: 20px;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    .repo-meta {
      display: flex;
      align-items: center;
      gap: 16px;
      font-size: 0.8rem;
      color: var(--text-muted);
    }

    .meta-item {
      display: flex;
      align-items: center;
      gap: 5px;
    }

    .lang-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background-color: var(--accent);
    }

    /* Loading & Error States */
    .status-msg {
      grid-column: 1 / -1;
      text-align: center;
      color: var(--text-muted);
      padding: 40px;
    }
  </style>
</head>
<body>

  <!-- Background Blur Orbs -->
  <div class="ambient-orb orb-1"></div>
  <div class="ambient-orb orb-2"></div>

  <div class="container">
    <div class="header">
      <h1>Open Source & Projects</h1>
      <p>Explore the source code and proxy tools on GitHub</p>
    </div>

    <div class="repo-grid" id="repo-grid">
      <div class="status-msg">Fetching repositories...</div>
    </div>
  </div>

  <script>
    // REPLACE THIS WITH YOUR GITHUB USERNAME
    const GITHUB_USERNAME = 'torvalds'; 
    const MAX_REPOS = 6;

    const grid = document.getElementById('repo-grid');

    // Language badge colors
    const langColors = {
      JavaScript: '#f1e05a',
      TypeScript: '#3178c6',
      HTML: '#e34c26',
      CSS: '#563d7c',
      Python: '#3572A5',
      Go: '#00ADD8',
      Rust: '#dea584',
      Shell: '#89e051'
    };

    async function fetchRepos() {
      try {
        const response = await fetch(
          `https://github.com{GITHUB_USERNAME}/repos?sort=updated&per_page=${MAX_REPOS}`
        );
        
        if (!response.ok) throw new Error('User not found or API limit reached.');
        
        const repos = await response.json();
        grid.innerHTML = '';

        if (repos.length === 0) {
          grid.innerHTML = '<div class="status-msg">No public repositories found.</div>';
          return;
        }

        repos.forEach(repo => {
          const card = document.createElement('a');
          card.href = repo.html_url;
          card.target = '_blank';
          card.rel = 'noopener noreferrer';
          card.className = 'repo-card';

          const dotColor = langColors[repo.language] || '#38bdf8';

          card.innerHTML = `
            <div>
              <div class="repo-title">
                <span>${repo.name}</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M7 17L17 7M17 7H7M17 7V17"/>
                </svg>
              </div>
              <p class="repo-desc">${repo.description || 'No description provided for this repository.'}</p>
            </div>
            <div class="repo-meta">
              ${repo.language ? `
                <div class="meta-item">
                  <span class="lang-dot" style="background-color: ${dotColor}"></span>
                  <span>${repo.language}</span>
                </div>
              ` : ''}
              <div class="meta-item">
                <span>★ ${repo.stargazers_count}</span>
              </div>
              <div class="meta-item">
                <span>⑂ ${repo.forks_count}</span>
              </div>
            </div>
          `;

          // Interactive cursor spotlight effect
          card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
          });

          grid.appendChild(card);
        });
      } catch (err) {
        grid.innerHTML = `<div class="status-msg">${err.message}</div>`;
      }
    }

    fetchRepos();
  </script>
</body>
</html>
     
