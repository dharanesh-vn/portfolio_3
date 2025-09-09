import React from 'react';
import { portfolioData } from '../data/portfolioData';

const Skills = ({ id, activeSection, setActiveSection }) => {
  const isMaximized = activeSection === id;

  const handleCardClick = () => {
    if (!isMaximized) {
      setActiveSection(id);
    }
  };

  const handleCloseClick = (e) => {
    e.stopPropagation();
    setActiveSection(null);
  };

  return (
    <section 
      id={id} 
      className={`card ${isMaximized ? 'maximized' : ''}`}
      onClick={handleCardClick}
    >
      <button className="close-btn" onClick={handleCloseClick}>&times;</button>
      <h2>SKILLS</h2>
      <div className="skills-grid">
        {Object.entries(portfolioData.skills).map(([category, skillList]) => (
          <div className="skill-category" key={category}>
            <h3>{category}</h3>
            <ul>
              {skillList.map((skill, index) => (
                <li key={index}>{skill}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;