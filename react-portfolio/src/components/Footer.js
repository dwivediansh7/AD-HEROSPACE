import React from 'react';
import { motion } from 'framer-motion';
import '../styles/Footer.css';

const Footer = () => {
  const socialLinks = [
    { name: 'GitHub', icon: 'fab fa-github', url: 'https://github.com/dwivediansh7' },
    { name: 'LinkedIn', icon: 'fab fa-linkedin-in', url: 'https://www.linkedin.com/in/ansh-dwivedi-7a006a295/' },
    { name: 'Twitter', icon: 'fab fa-twitter', url: '#' },
    { name: 'Instagram', icon: 'fab fa-instagram', url: '#' },
    { name: 'CodePen', icon: 'fab fa-codepen', url: '#' },
  ];

  return (
    <footer className="footer">
      <motion.div 
        className="social-links"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        {socialLinks.map((link, index) => (
          <motion.a
            key={link.name}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={link.name}
            whileHover={{ y: -5, color: 'var(--green)' }}
            whileTap={{ scale: 0.9 }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * index }}
          >
            <i className={link.icon}></i>
          </motion.a>
        ))}
      </motion.div>
      <motion.div 
        className="footer-text"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <p>Designed & Built by Ansh Dwivedi</p>
        <p className="copyright">&copy; {new Date().getFullYear()} All Rights Reserved</p>
      </motion.div>
    </footer>
  );
};

export default Footer;
