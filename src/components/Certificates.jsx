import React from 'react';
import { portfolioData } from '../data/portfolioData';

const Certificates = ({ id, activeSection, setActiveSection }) => {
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
      <h2>CERTIFICATES</h2>
      <ul>
        {portfolioData.certificates.map((cert, index) => (
          <li key={index}>{cert}</li>
        ))}
      </ul>
    </section>
  );
};

export default Certificates;