import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import '../styles/Experience.css';
import '../styles/TechSkills.css';

const Experience = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });
  
  // State to control showing all skills or just featured ones
  const [showAllSkills, setShowAllSkills] = useState(false);

  // Featured/primary skills to show initially
  const featuredSkills = [
    { name: 'Python', type: 'language', icon: '🐍' },
    { name: 'JavaScript', type: 'language', icon: '🟨' },
    { name: 'ReactJS', type: 'framework', icon: '⚛️' },
    { name: 'NodeJS', type: 'framework', icon: '🟢' },
    { name: 'MongoDB', type: 'database', icon: '🍃' },
    { name: 'Git', type: 'tool', icon: '📊' }
  ];
  
  // Complete skills collection
  const allSkills = [
    { name: 'Python', type: 'language', icon: '🐍' },
    { name: 'JavaScript', type: 'language', icon: '🟨' },
    { name: 'HTML/CSS', type: 'language', icon: '🌐' },
    { name: 'ReactJS', type: 'framework', icon: '⚛️' },
    { name: 'C++', type: 'language', icon: '⚙️' },
    { name: 'NodeJS', type: 'framework', icon: '🟢' },
    { name: 'FastAPI', type: 'framework', icon: '⚡' },
    { name: 'MongoDB', type: 'database', icon: '🍃' },
    { name: 'NumPy', type: 'library', icon: '🔢' },
    { name: 'Pandas', type: 'library', icon: '🐼' },
    { name: 'Git', type: 'tool', icon: '📊' },
    { name: 'GitHub', type: 'tool', icon: '🐙' },
    { name: 'Figma', type: 'tool', icon: '🎨' },
    { name: 'VSCode', type: 'tool', icon: '💻' },
    { name: 'KiCad', type: 'tool', icon: '🔌' },
    { name: 'AutoCAD', type: 'tool', icon: '📐' }
  ];
  
  // Toggle between showing all skills and just featured ones
  const toggleSkillsDisplay = () => {
    setShowAllSkills(!showAllSkills);
  };

  return (
    <section className="experience-section">
      <motion.div 
        className="section-header"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <span className="section-number">02.</span>
        <h2>Tech Stack</h2>
        <div className="section-line"></div>
      </motion.div>

      <motion.div 
        ref={ref}
        className="tech-circuit-board"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="circuit-lines"></div>
        
        <AnimatePresence>
          {/* Display either featured skills or all skills based on state */}
          <motion.div className="skills-container">
            {(showAllSkills ? allSkills : featuredSkills).map((skill, index) => (
              <motion.div
                key={`${skill.name}-${index}`}
                className={`tech-node ${skill.type}`}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ 
                  opacity: 1, 
                  scale: 1,
                  transition: { 
                    delay: index * 0.08, 
                    type: 'spring', 
                    stiffness: 150 
                  }
                }}
                exit={{ opacity: 0, scale: 0, transition: { duration: 0.2 } }}
                whileHover={{ 
                  scale: 1.15, 
                  boxShadow: '0 0 25px rgba(100, 255, 218, 0.5)',
                  transition: { duration: 0.2 }
                }}
              >
                <div className="node-content">
                  <span className="skill-icon">{skill.icon}</span>
                  <span className="skill-name">{skill.name}</span>
                </div>
                <div className="node-connector"></div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
        
        <motion.button
          className="show-more-button"
          onClick={toggleSkillsDisplay}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="button-text">
            {showAllSkills ? 'Show Less' : 'Show More'}
          </span>
          <span className="button-icon">
            {showAllSkills ? '↑' : '↓'}
          </span>
        </motion.button>
      </motion.div>
    </section>
  );
};

export default Experience;
