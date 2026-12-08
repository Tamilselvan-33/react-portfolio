import { Cpu, Database, Layout, Server, Terminal, Wrench } from 'lucide-react';
import { skillGroups } from '../data/portfolioData';

const ICON_MAP = {
  Terminal,
  Layout,
  Server,
  Database,
  Cpu,
  Wrench,
};

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">03 · Technical Stack</span>
          <h2 className="section-title">Full-Stack Software Meets Embedded Hardware</h2>
          <p className="section-subtitle">
            Technologies spanning competitive C++, React/Node/FastAPI web architectures, cloud
            telemetry, dual-ESP32 robotics, and 3D CAD prototyping.
          </p>
        </div>

        <div className="three-col-grid">
          {skillGroups.map((group) => {
            const Icon = ICON_MAP[group.icon] || Terminal;
            return (
              <div key={group.title} className="card">
                <div className="skill-card-head">
                  <div className="skill-icon">
                    <Icon size={18} />
                  </div>
                  <h3 className="skill-card-title">{group.title}</h3>
                </div>
                <div className="chip-row">
                  {group.items.map((item) => (
                    <span key={item} className="chip">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
