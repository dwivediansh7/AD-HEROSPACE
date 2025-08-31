import React from 'react';
import { motion } from 'framer-motion';
import '../styles/Home.css';

const Home = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        when: 'beforeChildren',
        staggerChildren: 0.2,
        duration: 0.5
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { duration: 0.5 }
    }
  };

  return (
    <motion.section 
      className="home-section"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <div className="home-content">
        <motion.p 
          className="intro"
          variants={itemVariants}
        >
          Hi, my name is
        </motion.p>

        <motion.h1 
          className="name"
          variants={itemVariants}
        >
          Ansh Dwivedi.
        </motion.h1>

        <motion.h2 
          className="tagline"
          variants={itemVariants}
        >
          Building elegant solutions for complex problems.
        </motion.h2>

        <motion.p 
          className="description"
          variants={itemVariants}
        >
          I'm a web developer specializing in building (and occasionally designing) 
          exceptional digital experiences. Currently, I'm focused on building accessible, 
          human-centered products.
        </motion.p>

        {/* Subtle Social Media Icons */}
        <motion.div 
          className="social-links-home"
          variants={itemVariants}
        >
          <a href="https://github.com/dwivediansh7" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <i className="fab fa-github"></i>
          </a>
          <a href="https://www.linkedin.com/in/ansh-dwivedi-7a006a295/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <i className="fab fa-linkedin-in"></i>
          </a>
          <a href="#" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
            <i className="fab fa-twitter"></i>
          </a>
          <a href="#" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <i className="fab fa-instagram"></i>
          </a>
          <a href="#" target="_blank" rel="noopener noreferrer" aria-label="CodePen">
            <i className="fab fa-codepen"></i>
          </a>
        </motion.div>

        <motion.div 
          className="cta-buttons"
          variants={itemVariants}
        >
          <a href="#projects" className="btn" onClick={(e) => {
            e.preventDefault();
            document.getElementById('projects').scrollIntoView({ behavior: 'smooth' });
          }}>
            View My Work
          </a>
          <a href="#contact" className="btn btn-secondary" onClick={(e) => {
            e.preventDefault();
            document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
          }}>
            Get In Touch
          </a>
        </motion.div>
      </div>

      <motion.div 
        className="scroll-indicator"
        animate={{ 
          y: [0, 10, 0],
          opacity: [0.3, 1, 0.3]
        }}
        transition={{ 
          repeat: Infinity, 
          duration: 1.5 
        }}
      >
        <span>Scroll Down</span>
        <i className="fas fa-chevron-down"></i>
      </motion.div>
    </motion.section>
  );
};

export default Home;
