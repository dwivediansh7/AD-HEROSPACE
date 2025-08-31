import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import '../styles/Projects.css';

const Projects = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });
  


  const featuredProjects = [
    {
      title: 'Carbon C70',
      description: 'Developed a React+Node web app for carbon-emission management in coal mining operations. Trained a Random Forest classifier on custom data to estimate machinery emissions. Integrated a fine-tuned LLM to suggest tailored carbon-offset strategies. Employed MongoDB for secure storage and Instamojo API for carbon credit transactions.',
      tech: ['React', 'Node.js', 'MongoDB', 'Random Forest', 'LLM', 'Instamojo API'],
      links: {
        github: 'https://github.com/Niranjani-sharma/Carbon-C70',
        external: '#'
      },
      image: 'https://placehold.co/600x400/1a2a3a/ccffff?text=Carbon+C70',
      category: 'College',
      featured: true
    },
    {
      title: 'NSUT Hydroponics Lab Website',
      description: 'Built a responsive showcase platform using TypeScript, TailwindCSS and React. Implemented dynamic pages for detailed system insights and lab updates. Enhanced user engagement with clean UI/UX and performance optimisation.',
      tech: ['TypeScript', 'TailwindCSS', 'React', 'UI/UX Design', 'Performance Optimization'],
      links: {
        github: 'https://github.com/dwivediansh7/Hydroponics-Lab-2',
        external: 'https://may-hydroponics-changes.vercel.app/'
      },
      image: 'https://placehold.co/600x400/003300/ccffcc?text=Hydroponics+Lab',
      category: 'College',
      featured: true
    },
    {
      title: 'Farm AI',
      description: 'A one-stop solution to the challenges farmers face, offering features that address each of these issues. Integrated a Logistic Regression Classifier for the crop recommendation system. Developed the frontend using React.js and implemented the backend using Node.js and FastAPI.',
      tech: ['React.js', 'Node.js', 'FastAPI', 'Logistic Regression', 'Machine Learning'],
      links: {
        github: 'https://github.com/dwivediansh7/FARM-AI',
        external: '#'
      },
      image: 'https://placehold.co/600x400/332211/ffffcc?text=Farm+AI',
      category: 'College',
      featured: true
    }
  ];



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

  return (
    <section className="projects-section">
      <motion.div 
        className="section-header"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <span className="section-number">03.</span>
        <h2>Some Things I've Built</h2>
        <div className="section-line"></div>
      </motion.div>

      <motion.div 
        ref={ref}
        className="featured-projects"
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        variants={containerVariants}
      >
        {featuredProjects.map((project, index) => (
          <motion.div 
            key={index}
            className={`project-card featured ${index % 2 === 1 ? 'reverse' : ''}`}
            variants={itemVariants}
          >
            <div className="project-content">
              <p className="project-overline">Featured Project</p>
              <h3 className="project-title">{project.title}</h3>
              <div className="project-description">
                <p>{project.description}</p>
              </div>
              <ul className="project-tech-list">
                {project.tech.map((tech, i) => (
                  <li key={i}>{tech}</li>
                ))}
              </ul>
              <div className="project-links">
                <motion.a 
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Link"
                  whileHover={{ y: -5 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <i className="fab fa-github"></i>
                </motion.a>
                <motion.a 
                  href={project.links.external}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="External Link"
                  whileHover={{ y: -5 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <i className="fas fa-external-link-alt"></i>
                </motion.a>
              </div>
            </div>
            <motion.div 
              className="project-image"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <img src={project.image} alt={project.title} />
            </motion.div>
          </motion.div>
        ))}
      </motion.div>


    </section>
  );
};

export default Projects;
