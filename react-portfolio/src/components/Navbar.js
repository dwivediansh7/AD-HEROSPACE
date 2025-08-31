import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import '../styles/Navbar.css';

const Navbar = ({ scrollToSection, refs }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 50;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [scrolled]);

  useEffect(() => {
    // Close menu when route changes
    setMenuOpen(false);
  }, [location]);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
    if (!menuOpen) {
      document.body.classList.add('menu-open');
    } else {
      document.body.classList.remove('menu-open');
    }
  };

  // Add scroll detection to update active section
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100; // Offset for navbar height
      
      // Check which section is in view
      if (refs.contactRef.current && scrollPosition >= refs.contactRef.current.offsetTop) {
        setActiveSection('contact');
      } else if (refs.projectsRef.current && scrollPosition >= refs.projectsRef.current.offsetTop) {
        setActiveSection('projects');
      } else if (refs.experienceRef.current && scrollPosition >= refs.experienceRef.current.offsetTop) {
        setActiveSection('experience');
      } else if (refs.aboutRef.current && scrollPosition >= refs.aboutRef.current.offsetTop) {
        setActiveSection('about');
      } else {
        setActiveSection('home');
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [refs]);
  
  const navLinks = [
    { name: 'Home', sectionRef: refs.homeRef, id: 'home', number: '00' },
    { name: 'About', sectionRef: refs.aboutRef, id: 'about', number: '01' },
    { name: 'Experience', sectionRef: refs.experienceRef, id: 'experience', number: '02' },
    { name: 'Projects', sectionRef: refs.projectsRef, id: 'projects', number: '03' },
    { name: 'Contact', sectionRef: refs.contactRef, id: 'contact', number: '04' },
  ];

  const navbarVariants = {
    hidden: { y: -100, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 120,
        damping: 20
      }
    }
  };

  const linkVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: i => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.5
      }
    })
  };

  return (
    <motion.header 
      className={`navbar ${scrolled ? 'scrolled' : ''}`}
      initial="hidden"
      animate="visible"
      variants={navbarVariants}
    >
      <nav className="nav-container">
        <a
          href="#home"
          className="logo"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection(refs.homeRef);
          }}
        >
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            AD
          </motion.div>
        </a>

        <div className={`nav-links ${menuOpen ? 'active' : ''}`}>
          <ul>
            {navLinks.map((link, index) => (
              <motion.li 
                key={link.name}
                custom={index}
                initial="hidden"
                animate="visible"
                variants={linkVariants}
              >
                <a
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(link.sectionRef);
                    setMenuOpen(false);
                  }}
                  className={activeSection === link.id ? 'active' : ''}
                >
                  <span>{link.number}.</span> {link.name}
                </a>
              </motion.li>
            ))}
          </ul>
          <motion.div 
            className="resume-button-container"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <motion.a 
              href="/resume.pdf" 
              target="_blank" 
              rel="noopener noreferrer"
              className="resume-btn"
              whileHover={{ 
                scale: 1.03,
                boxShadow: "0 0 8px rgba(100, 255, 218, 0.3)"
              }}
              whileTap={{ scale: 0.97 }}
            >
              <span className="btn-text">
                Resume
              </span>
            </motion.a>
          </motion.div>
        </div>

        <div 
          className={`mobile-menu-btn ${menuOpen ? 'open' : ''}`} 
          onClick={toggleMenu}
        >
          <motion.div
            whileTap={{ scale: 0.9 }}
          >
            <span></span>
            <span></span>
            <span></span>
          </motion.div>
        </div>
      </nav>

      {/* Mobile menu backdrop */}
      {menuOpen && (
        <motion.div 
          className="menu-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={toggleMenu}
        />
      )}
    </motion.header>
  );
};

export default Navbar;
