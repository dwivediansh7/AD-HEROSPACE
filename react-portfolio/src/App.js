import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Loader from './components/Loader';
import CursorEffect from './components/CursorEffect';

// Pages as Sections
import Home from './pages/Home';
import About from './pages/About';
import Experience from './pages/Experience';
import Projects from './pages/Projects';
import Contact from './pages/Contact';

function App() {
  const [loading, setLoading] = useState(true);
  const location = useLocation();
  
  // Create refs for each section
  const homeRef = useRef(null);
  const aboutRef = useRef(null);
  const experienceRef = useRef(null);
  const projectsRef = useRef(null);
  const contactRef = useRef(null);
  
  // Function to scroll to a section
  const scrollToSection = (sectionRef) => {
    if (sectionRef && sectionRef.current) {
      sectionRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    // Simulate loading time (reduced for better UX)
    setTimeout(() => {
      setLoading(false);
    }, 1500);
    
    // Handle navigation from URL path
    const path = location.pathname;
    setTimeout(() => {
      if (path === '/about') scrollToSection(aboutRef);
      else if (path === '/experience') scrollToSection(experienceRef);
      else if (path === '/projects') scrollToSection(projectsRef);
      else if (path === '/contact') scrollToSection(contactRef);
    }, 100);
  }, [location.pathname]);

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="app">
      <div className="noise"></div>
      <CursorEffect />
      <Navbar scrollToSection={scrollToSection} refs={{ homeRef, aboutRef, experienceRef, projectsRef, contactRef }} />
      <main className="main-content">
        <section id="home" ref={homeRef}>
          <Home />
        </section>
        <section id="about" ref={aboutRef}>
          <About />
        </section>
        <section id="experience" ref={experienceRef}>
          <Experience />
        </section>
        <section id="projects" ref={projectsRef}>
          <Projects />
        </section>
        <section id="contact" ref={contactRef}>
          <Contact />
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;
