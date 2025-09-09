import React from 'react';
import { portfolioData } from '../data/portfolioData';

// This is the corrected version with the interactive logic
const Projects = ({ id, activeSection, setActiveSection }) => {
  const isMaximized = activeSection === id;

  const handleCardClick = () => {
    // Only maximize if it's not already maximized
    if (!isMaximized) {
      setActiveSection(id);
    }
  };

  const handleCloseClick = (e) => {
    // Stop the click from propagating to the card's onClick
    e.stopPropagation();
    setActiveSection(null);
  };

  return (
    <section 
      id={id} 
      // Apply the 'maximized' class when this section is active
      className={`card ${isMaximized ? 'maximized' : ''}`}
      // Add the click handler to the section
      onClick={handleCardClick}
    >
      {/* The Close Button */}
      <button className="close-btn" onClick={handleCloseClick}>&times;</button>
      
      <h2>PROJECTS</h2>
      {portfolioData.projects.map((project, index) => (
        <div className="project" key={index}>
          <h3>{project.title}</h3>
          <p className="stack"><strong>Tech Stack:</strong> {project.stack}</p>
          <p>{project.description}</p>
        </div>
      ))}
    </section>
  );
};

export default Projects;