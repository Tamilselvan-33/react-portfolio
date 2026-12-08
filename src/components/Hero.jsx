import { ArrowRight, Code2, Github, MapPin, Terminal } from 'lucide-react';
import { heroHighlights, profile } from '../data/portfolioData';

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <div>
          <div className="status-pill">
            <span className="status-dot" aria-hidden="true" />
            <span>{profile.availability}</span>
          </div>

          <h1 className="hero-title">
            Hi, I&apos;m <span className="hero-gradient">{profile.name}</span>.
          </h1>
          <p className="hero-role">{profile.headline}</p>
          <p className="hero-summary">{profile.summary}</p>

          <div className="hero-cta-row">
            <a href="#projects" className="btn btn-primary">
              <span>Explore Projects</span>
              <ArrowRight size={17} />
            </a>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary"
            >
              <Github size={17} />
              <span>GitHub</span>
            </a>
            <a
              href={profile.links.leetcode}
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary"
            >
              <Code2 size={17} />
              <span>LeetCode</span>
            </a>
          </div>

          <div className="hero-meta-row">
            <span className="hero-meta-item">
              <MapPin size={15} />
              {profile.location} (from {profile.hometown})
            </span>
            <span className="hero-meta-item">
              <Terminal size={15} />
              {profile.shortRole}
            </span>
          </div>
        </div>

        <aside className="terminal-card" aria-label="Competitive programming snapshot">
          <div className="terminal-top">
            <div className="terminal-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <span className="terminal-title">tamilselvan@sece:~/metrics</span>
          </div>

          <div className="terminal-body">
            <div className="stats-mini-grid">
              {heroHighlights.map((item) => (
                <div key={item.label} className="stat-tile">
                  <div className="stat-tile-label">{item.label}</div>
                  <div className="stat-tile-value">{item.value}</div>
                  <div className="stat-tile-sub">{item.sub}</div>
                </div>
              ))}
            </div>

            <blockquote className="terminal-quote">
              &ldquo;{profile.tagline}&rdquo;
            </blockquote>
          </div>
        </aside>
      </div>
    </section>
  );
}
