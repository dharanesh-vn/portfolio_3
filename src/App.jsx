import React, { useState } from 'react';
import Header from './components/Header';
import Profile from './components/Profile';
import Projects from './components/Projects';
import Education from './components/Education';
import Skills from './components/Skills';
import Certificates from './components/Certificates';
import StrengthsWeaknesses from './components/StrengthsWeaknesses';
import CoCurricular from './components/CoCurricular';
import Roles from './components/Roles';
import AreaOfInterest from './components/AreaOfInterest';
import Footer from './components/Footer';
import './styles/App.css';

function App() {
  const [activeSection, setActiveSection] = useState(null);
  const sectionProps = { activeSection, setActiveSection };

  return (
    // Add the 'section-active' class here to trigger the overlay
    <div className={`App ${activeSection ? 'section-active' : ''}`}>
      
      {/* This overlay div is controlled by the CSS */}
      <div className="overlay" onClick={() => setActiveSection(null)}></div>

      <Header />

      <div className="main-layout">
        <main className="main-content">
          <Profile id="profile" {...sectionProps} />
          <Projects id="projects" {...sectionProps} />
          <Education id="education" {...sectionProps} />
          <CoCurricular id="co-curricular" {...sectionProps} />
        </main>

        <aside className="sidebar">
          <Skills id="skills" {...sectionProps} />
          <Certificates id="certificates" {...sectionProps} />
          <Roles id="roles" {...sectionProps} />
          <StrengthsWeaknesses id="strengths-weaknesses" {...sectionProps} />
          <AreaOfInterest id="area-of-interest" {...sectionProps} />
        </aside>
      </div>
      
      <Footer />
    </div>
  );
}

export default App;