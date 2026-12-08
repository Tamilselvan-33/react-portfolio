import { Compass, Flame, Target } from 'lucide-react';
import { aboutStory } from '../data/portfolioData';

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">01 · About</span>
          <h2 className="section-title">From Biology to Algorithms, Full-Stack &amp; Robotics</h2>
          <p className="section-subtitle">
            How self-taught C++ after high school grew into ICPC problem-solving, full-stack
            platforms, and custom hardware systems.
          </p>
        </div>

        <div className="two-col-grid">
          <div className="card">
            <div className="skill-card-head">
              <div className="skill-icon">
                <Compass size={18} />
              </div>
              <h3 className="skill-card-title">Engineering Journey</h3>
            </div>
            <div className="journey-list">
              {aboutStory.journey.map((step) => (
                <div key={step.phase} className="journey-item">
                  <div className="journey-phase">{step.phase}</div>
                  <p className="journey-text">{step.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div className="card">
              <div className="skill-card-head">
                <div className="skill-icon">
                  <Flame size={18} />
                </div>
                <h3 className="skill-card-title">Developer Philosophy</h3>
              </div>
              <ul className="bullet-list">
                {aboutStory.philosophy.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="card">
              <div className="skill-card-head">
                <div className="skill-icon">
                  <Target size={18} />
                </div>
                <h3 className="skill-card-title">Current Focus &amp; Targets</h3>
              </div>
              <ul className="bullet-list">
                {aboutStory.goals.map((goal) => (
                  <li key={goal}>{goal}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
