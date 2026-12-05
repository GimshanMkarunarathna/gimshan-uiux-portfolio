import { FaBriefcase } from "react-icons/fa";
import { experience } from "@/data";

export default function Experience() {
  return (
    <section id="experience" className="sec exp">
      <div className="section-head">
        <span className="eyebrow">JOURNEY</span>
        <h2>Experience &amp; <span>milestones</span></h2>
        <p className="section-lead">
          The work and learning that shape how I approach design and development.
        </p>
      </div>
      <ol className="timeline">
        {experience.map((item) => (
          <li key={`${item.role}-${item.org}`} className="timeline-item">
            <span className="timeline-dot" aria-hidden="true" />
            <div className="timeline-card glass">
              <div className="timeline-meta">
                <span className={`timeline-period${item.current ? " now" : ""}`}>{item.period}</span>
                {item.current && <span className="timeline-badge">Current</span>}
              </div>
              <h3>{item.role}</h3>
              <p className="timeline-org">
                <FaBriefcase aria-hidden="true" /> {item.org}
              </p>
              <p className="timeline-summary">{item.summary}</p>
              <ul className="timeline-tags" aria-label="Focus areas">
                {item.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
      <p className="timeline-note">
        Open to internships, freelance projects, and design collaborations.
      </p>
    </section>
  );
}
