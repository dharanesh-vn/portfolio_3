import React from 'react';
import { portfolioData } from '../data/portfolioData';

const AreaOfInterest = ({ id, activeSection, setActiveSection }) => {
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
      <h2>AREA OF INTEREST</h2>
      <ul>
        {portfolioData.areaOfInterest.map((interest, index) => (
          <li key={index}>{interest}</li>
        ))}
      </ul>
    </section>
  );
};

export default AreaOfInterest;