import React from 'react';
import { portfolioData } from '../data/portfolioData';

const Header = () => {
  const { name, contact } = portfolioData;

  return (
    <header className="header card">
      <h1>{name}</h1>
      <div className="contact-info">
        <a href={`mailto:${contact.email}`}>{contact.email}</a>
        <span> | </span>
        <a href={`tel:${contact.phone}`}>{contact.phone}</a>
        <span> | </span>
        <span>{contact.location}</span>
        <div className="social-links">
          <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <span> | </span>
          <a href={contact.github} target="_blank" rel="noopener noreferrer">GitHub</a>
        </div>
      </div>
    </header>
  );
};

export default Header;