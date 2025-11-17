import React from 'react';
import './styles.css';

function App() {
  const logoSvg = (
    <div className='logo'>
      <svg width="120" height="120" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#667eea;stop-opacity:1" />
            <stop offset="100%" style="stop-color:#764ba2;stop-opacity:1" />
          </linearGradient>
        </defs>
        <circle cx="60" cy="60" r="55" fill="url(#logoGrad)"/>
        <text x="60" y="75" font-family="Arial, sans-serif" font-size="40" font-weight="bold" 
              fill="white" text-anchor="middle">IW</text>
      </svg>
    </div>
  );

  return (
    <div className="app-container">
      <div className="background-gradient"></div>

      <header className="hero-section">
        <div className="hero-content">
          {logoSvg}
          <h1 className="hero-title">Celestial Chronicles</h1>
          <p className="hero-subtitle">Unveiling the Stars: Achievements, Films & Legacy</p>
        </div>
      </header>

      <main className="main-content">
        <section className="profile-hero glassmorphism-card neon-border slide-in">
          <div className="profile-header">
            <div className="profile-avatar"></div>
            <h2 className="profile-name">Vivid Star</h2>
            <p className="profile-bio">A multi-talented artist known for captivating performances and significant contributions to cinema. A true icon, shaping trends and inspiring millions.</p>
          </div>
        </section>

        <section className="info-grid">
          <div className="glassmorphism-card neon-border fade-in">
            <h3>Achievements</h3>
            <ul>
              <li>Breakthrough Artist Award (2015)</li>
              <li>Global Icon of the Year (2019)</li>
              <li>Philanthropic Leadership Award (2022)</li>
            </ul>
          </div>

          <div className="glassmorphism-card neon-border fade-in delay-1">
            <h3>Notable Movies</h3>
            <ul>
              <li>The Lumina Chronicles (2018) - Lead Role</li>
              <li>Whispers of Eternity (2020) - Supporting</li>
              <li>Echoes of Valor (2023) - Lead Role</li>
            </ul>
          </div>

          <div className="glassmorphism-card neon-border fade-in delay-2">
            <h3>Awards & Nominations</h3>
            <ul>
              <li>Academy Award Nominee - Best Actress</li>
              <li>Golden Globe Winner - Best Supporting Actress</li>
              <li>BAFTA Award - Rising Star</li>
            </ul>
          </div>

          <div className="glassmorphism-card neon-border fade-in delay-3">
            <h3>Career Highlights</h3>
            <div className="hit-flop-list">
              <span className="hit">The Lumina Chronicles - Hit</span>
              <span className="flop">Shadow's Embrace - Flop</span>
              <span className="hit">Echoes of Valor - Hit</span>
              <span className="hit">Starlight Symphony - Hit</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} Celestial Chronicles. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
