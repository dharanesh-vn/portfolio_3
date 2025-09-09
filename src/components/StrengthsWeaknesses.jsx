import React from 'react';
import { portfolioData } from '../data/portfolioData';

const StrengthsWeaknesses = ({ id, activeSection, setActiveSection }) => {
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
      <div className="strengths-weaknesses-container">
        <div className="column">
          <h2>STRENGTHS</h2>
          <ul>
            {portfolioData.strengths.map((strength, index) => (
              <li key={index}>{strength}</li>
            ))}
          </ul>
        </div>
        <div className="column">
          <h2>WEAKNESSES</h2>
          <ul>
            {portfolioData.weaknesses.map((weakness, index) => (
              <li key={index}>{weakness}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default StrengthsWeaknesses;