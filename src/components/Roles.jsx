import React from 'react';
import { portfolioData } from '../data/portfolioData';

const Roles = ({ id, activeSection, setActiveSection }) => {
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
      <h2>ROLES</h2>
      {portfolioData.roles.map((role, index) => (
        <div className="role-item" key={index}>
          <h3>{role.role}</h3>
          <p>{role.organization}</p>
        </div>
      ))}
    </section>
  );
};

export default Roles;