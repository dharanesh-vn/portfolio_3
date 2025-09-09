import React from 'react';
import { portfolioData } from '../data/portfolioData';

const CoCurricular = ({ id, activeSection, setActiveSection }) => {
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
      <h2>CO-CURRICULAR ACTIVITIES</h2>
      {portfolioData.coCurricular.map((item, index) => (
        <div className="co-curricular-item" key={index}>
          <h3>{item.type}</h3>
          <p>{item.activity}</p>
        </div>
      ))}
    </section>
  );
};

export default CoCurricular;