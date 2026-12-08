import { Award, Code2, ExternalLink } from 'lucide-react';
import { cpStats, profile } from '../data/portfolioData';

export default function Achievements() {
  return (
    <section id="achievements" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">02 · Competitive Programming &amp; ICPC</span>
          <h2 className="section-title">Algorithmic Problem Solving</h2>
          <p className="section-subtitle">
            Daily competitive programming practice across Codeforces, LeetCode, CSES, and CodeChef
            — reinforced by a Daily LeetCode accountability group.
          </p>
        </div>

        <div className="four-col-grid" style={{ marginBottom: '20px' }}>
          {cpStats.metrics.map((item) => (
            <div key={item.platform} className="card cp-metric-card">
              <div className="cp-platform">{item.platform}</div>
              <div className="cp-value">{item.metric}</div>
              <p className="cp-detail">{item.detail}</p>
            </div>
          ))}
        </div>

        <div className="two-col-grid">
          <div className="card">
            <div className="skill-card-head">
              <div className="skill-icon">
                <Award size={18} />
              </div>
              <h3 className="skill-card-title">Core &amp; Advanced DSA Toolkit</h3>
            </div>
            <div className="chip-row">
              {cpStats.topics.map((topic) => (
                <span key={topic} className="chip chip-mono">
                  {topic}
                </span>
              ))}
            </div>
          </div>

          <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '16px' }}>
            <div>
              <div className="skill-card-head">
                <div className="skill-icon">
                  <Code2 size={18} />
                </div>
                <h3 className="skill-card-title">Active Platforms &amp; Profiles</h3>
              </div>
              <p className="project-desc">
                Regularly competing in rated rounds and maintaining custom C++ contest templates in
                VS Code (CPH) for fast debugging under contest time limits.
              </p>
              <div className="chip-row">
                {cpStats.platforms.map((platform) => (
                  <span key={platform} className="chip chip-accent">
                    {platform}
                  </span>
                ))}
              </div>
            </div>

            <div className="hero-cta-row" style={{ marginBottom: 0 }}>
              <a
                href={profile.links.leetcode}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
              >
                <span>LeetCode ({profile.links.leetcodeHandle})</span>
                <ExternalLink size={15} />
              </a>
              {profile.links.codeforces && (
                <a
                  href={profile.links.codeforces}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary"
                >
                  <span>Codeforces</span>
                  <ExternalLink size={15} />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
