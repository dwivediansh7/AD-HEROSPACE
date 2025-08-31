import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import '../styles/About.css';

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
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

  // Skills removed and moved to Tech Stack section

  return (
    <section className="about-section">
      <motion.div 
        className="section-header"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <span className="section-number">01.</span>
        <h2>About Me</h2>
        <div className="section-line"></div>
      </motion.div>

      <motion.div 
        ref={ref}
        className="about-content"
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        variants={containerVariants}
      >
        <motion.div 
          className="about-text"
          variants={itemVariants}
        >
          <p>
            Hello! My name is <span className="highlight">Ansh Dwivedi</span> and I enjoy creating things that live on the internet. 
            My interest in web development started back in college when I decided to try customizing 
            a website template — turns out hacking together a custom button taught me a lot about HTML & CSS!
          </p>
          <p>
            Fast-forward to today, and I've had the privilege of working at a 
            <a href="javascript:void(0)" className="text-highlight">tech company</a>, 
            <a href="javascript:void(0)" className="text-highlight">start-up</a>, and 
            <a href="javascript:void(0)" className="text-highlight">corporation</a>. 
            My main focus these days is building accessible, inclusive products and digital 
            experiences for a variety of clients.
          </p>
        </motion.div>

        <motion.div 
          className="about-image"
          variants={itemVariants}
        >
          <div className="image-wrapper">
            <img src="/assets/profile.jpg" alt="Your Name" />
          </div>
        </motion.div>
      </motion.div>


    </section>
  );
};

export default About;
