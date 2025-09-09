import React from 'react';
import { portfolioData } from '../data/portfolioData';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <p>&copy; {currentYear} {portfolioData.name}. All rights reserved.</p>
    </footer>
  );
};

export default Footer;