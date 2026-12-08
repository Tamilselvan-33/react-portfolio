import { useState } from 'react';
import { Check, Code2, Copy, Github, GraduationCap, Linkedin, Mail, MapPin, Send } from 'lucide-react';
import { education, profile } from '../data/portfolioData';

export default function EducationAndContact() {
  const [senderName, setSenderName] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCopy = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleDraftAction = (event) => {
    event.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${senderName || 'Visitor'}`);
    const body = encodeURIComponent(message || 'Hi Tamilselvan, I saw your portfolio...');

    if (profile.links.email) {
      window.location.href = `mailto:${profile.links.email}?subject=${subject}&body=${body}`;
      return;
    }

    const formatted = `To: ${profile.name} (${profile.links.github})\nFrom: ${senderName || 'Visitor'}\n\n${message}`;
    handleCopy(formatted);
  };

  return (
    <>
      <section id="education" className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">05 · Education</span>
            <h2 className="section-title">Academic Background</h2>
          </div>

          <div className="card">
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                gap: '12px',
                marginBottom: '14px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div className="skill-icon">
                  <GraduationCap size={20} />
                </div>
                <div>
                  <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.2rem' }}>
                    {education.institution}
                  </h3>
                  <p style={{ margin: '2px 0 0', color: 'var(--accent-secondary)', fontWeight: 500 }}>
                    {education.degree}
                  </p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
                <span className="chip chip-accent chip-mono">{education.period}</span>
                {education.cgpa && <span className="chip chip-mono">CGPA: {education.cgpa}</span>}
              </div>
            </div>

            <p className="project-desc">{education.priorSchooling}</p>

            <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '0.96rem', margin: '16px 0 10px' }}>
              Relevant Coursework
            </h4>
            <div className="chip-row">
              {education.coursework.map((course) => (
                <span key={course} className="chip">
                  {course}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">06 · Contact</span>
            <h2 className="section-title">Let&apos;s Build Something Together</h2>
            <p className="section-subtitle">
              Open to Software Development Engineer internships, Google STEP / GSoC collaborations,
              competitive programming discussions, and embedded/full-stack builds.
            </p>
          </div>

          <div className="card contact-card">
            <div>
              <h3 style={{ fontFamily: 'var(--font-display)', marginTop: 0 }}>Direct Profiles</h3>
              <p className="project-desc">
                Pure static frontend portfolio — links open directly in your browser or mail client
                with zero backend required.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '18px' }}>
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary"
                  style={{ justifyContent: 'flex-start' }}
                >
                  <Github size={17} />
                  <span>github.com/{profile.handle}</span>
                </a>

                <a
                  href={profile.links.leetcode}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary"
                  style={{ justifyContent: 'flex-start' }}
                >
                  <Code2 size={17} />
                  <span>LeetCode · {profile.links.leetcodeHandle}</span>
                </a>

                {profile.links.linkedin && (
                  <a
                    href={profile.links.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-secondary"
                    style={{ justifyContent: 'flex-start' }}
                  >
                    <Linkedin size={17} />
                    <span>LinkedIn · {profile.name}</span>
                  </a>
                )}

                {profile.links.email && (
                  <button
                    type="button"
                    className="btn btn-secondary"
                    style={{ justifyContent: 'space-between' }}
                    onClick={() => handleCopy(profile.links.email)}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                      <Mail size={17} />
                      <span>{profile.links.email}</span>
                    </span>
                    {copied ? <Check size={16} /> : <Copy size={16} />}
                  </button>
                )}
              </div>

              <div className="hero-meta-row">
                <span className="hero-meta-item">
                  <MapPin size={15} />
                  {profile.location}
                </span>
              </div>
            </div>

            <form onSubmit={handleDraftAction}>
              <h3 style={{ fontFamily: 'var(--font-display)', marginTop: 0 }}>
                {profile.links.email ? 'Send an Email Draft' : 'Prepare a Message'}
              </h3>
              <div className="form-field">
                <label htmlFor="contact-name">Your Name</label>
                <input
                  id="contact-name"
                  type="text"
                  placeholder="Recruiter / Teammate Name"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-msg">Message</label>
                <textarea
                  id="contact-msg"
                  rows={4}
                  placeholder="Hi Tamilselvan, reaching out regarding..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary">
                {profile.links.email ? <Send size={16} /> : copied ? <Check size={16} /> : <Copy size={16} />}
                <span>
                  {profile.links.email
                    ? 'Open in Mail App'
                    : copied
                      ? 'Message Copied to Clipboard'
                      : 'Copy Formatted Message'}
                </span>
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
