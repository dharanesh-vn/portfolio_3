import React from 'react';
import { portfolioData } from '../data/portfolioData';

const Education = ({ id, activeSection, setActiveSection }) => {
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
      <h2>EDUCATION</h2>
      {portfolioData.education.map((edu, index) => (
        <div className="education-item" key={index}>
          <h3>{edu.degree}</h3>
          <p className="institution">{edu.institution}</p>
          <p className="period">{edu.period}</p>
          <p className="details">{edu.details}</p>
        </div>
      ))}
    </section>
  );
};

export default Education;