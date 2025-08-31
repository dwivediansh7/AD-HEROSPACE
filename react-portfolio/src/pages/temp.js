import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import '../styles/Experience.css';

const Experience = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const skillCategories = [
    {
      id: 'languages',
      title: 'Programming Languages',
      skills: [
        'Python',
        'JavaScript',
        'HTML/CSS',
        'ReactJS',
        'C++'
      ]
    },
    {
      id: 'frameworks',
      title: 'Frameworks & Libraries',
      skills: [
        'NodeJS',
        'FastAPI',
        'MongoDB',
        'NumPy',
        'Pandas'
      ]
    },
    {
      id: 'tools',
      title: 'Tools & Software',
      skills: [
        'Git',
        'GitHub',
        'Figma',
        'VSCode',
        'KiCad',
        'AutoCAD'
      ]
    }
  ];

  return (
    <section className="experience-section">
      <motion.div 
        className="section-header"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <span className="section-number">02.</span>
        <h2>Web Development Skills</h2>
        <div className="section-line"></div>
      </motion.div>

      <motion.div 
        ref={ref}
        className="skills-grid-container"
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.5 }}
      >
        {skillCategories.map((category, categoryIndex) => (
          <motion.div
            key={category.id}
            className="skill-category"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: categoryIndex * 0.1 }}
          >
            <h3 className="category-title">{category.title}</h3>
            <ul className="skills-list skills-column">
              {category.skills.map((skill, skillIndex) => (
                <motion.li 
                  key={`${category.id}-${skillIndex}`}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: categoryIndex * 0.1 + skillIndex * 0.05 }}
                >
                  <span className="skill-bullet">&#9658;</span>{skill}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Experience;
