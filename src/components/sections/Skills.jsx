import { useState } from 'react';
import {
  FiCode,
  FiCpu,
  FiBarChart2,
  FiLayers,
  FiGlobe,
  FiPenTool,
  FiRotateCw,
} from 'react-icons/fi';
import Reveal from '../ui/Reveal.jsx';
import SectionHeading from '../ui/SectionHeading.jsx';
const skills = [
  [
    FiCode,
    'Programming & analytics',
    'From raw data to a clear direction.',
    ['Python', 'Pandas', 'NumPy', 'SQL', 'MySQL'],
  ],
  [
    FiCpu,
    'Machine learning & AI',
    'Finding patterns. Building possibilities.',
    ['Scikit-learn', 'NLP', 'Regression', 'Predictive modeling', 'Hypothesis testing'],
  ],
  [
    FiBarChart2,
    'Business intelligence',
    'Making the numbers tell their story.',
    ['Power BI', 'Tableau', 'Excel', 'DAX', 'Data visualization'],
  ],
  [
    FiLayers,
    'Tools & infrastructure',
    'The foundations that bring ideas to life.',
    ['GitHub', 'Firebase', 'AWS', 'PyMuPDF', 'OCR'],
  ],
  [
    FiGlobe,
    'Web development',
    'Thoughtful, responsive digital experiences.',
    ['React', 'JavaScript', 'HTML', 'CSS'],
  ],
  [
    FiPenTool,
    'Creative & design',
    'A little visual thinking goes a long way.',
    ['Figma', 'Canva', 'Adobe Lightroom', 'Adobe Rush'],
  ],
];
export default function Skills() {
  const [flippedCards, setFlippedCards] = useState(() => new Set());

  const toggleCard = (title) => {
    setFlippedCards((current) => {
      const next = new Set(current);
      if (next.has(title)) next.delete(title);
      else next.add(title);
      return next;
    });
  };

  return (
    <section id="skills" className="section container">
      <SectionHeading
        number="03"
        label="WHAT I BRING TO THE TABLE"
        title={
          <>
            The right tools.
            <br />
            <span className="serif-accent">A curious mindset.</span>
          </>
        }
      >
        <p>
          Technical depth meets creative thinking. Here’s what I work with to turn a good question
          into a great solution.
        </p>
      </SectionHeading>
      <div className="skills-grid">
        {skills.map(([Icon, title, description, tags], index) => (
          <Reveal className="skill-card-wrap" key={title} delay={(index % 3) * 0.06}>
            <button
              type="button"
              className={`skill-card${flippedCards.has(title) ? ' is-flipped' : ''}`}
              aria-pressed={flippedCards.has(title)}
              aria-label={`${flippedCards.has(title) ? 'Show overview for' : 'Show tools for'} ${title}`}
              onClick={() => toggleCard(title)}
            >
              <span className="skill-card-inner">
                <span className="skill-card-face skill-card-front">
                  <span className="skill-top">
                    <Icon />
                    <span className="mono">0{index + 1}</span>
                  </span>
                  <span className="skill-card-title">{title}</span>
                  <span className="skill-card-description">{description}</span>
                  <span className="skill-card-hint">
                    Explore tools <FiRotateCw aria-hidden="true" />
                  </span>
                </span>
                <span className="skill-card-face skill-card-back">
                  <span className="skill-card-backtop">
                    <span className="eyebrow">MY TOOLKIT</span>
                    <span className="mono">0{index + 1}</span>
                  </span>
                  <span className="skill-card-title">{title}</span>
                  <span className="tags">
                    {tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </span>
                  <span className="skill-card-hint">
                    Flip back <FiRotateCw aria-hidden="true" />
                  </span>
                </span>
              </span>
            </button>
          </Reveal>
        ))}
      </div>
      <Reveal className="soft-skills">
        <span className="eyebrow">BEYOND THE TECH</span>
        <p>
          Analytical thinking <span>✳</span> Clear communication <span>✳</span> Collaboration{' '}
          <span>✳</span> Attention to detail
        </p>
      </Reveal>
    </section>
  );
}
