import React from 'react';
import { motion } from 'framer-motion';
import '../styles/Loader.css';

const Loader = () => {
  return (
    <div className="loader-container">
      <motion.div 
        className="loader"
      >
        <svg width="60" height="60" viewBox="0 0 60 60">
          {/* Elegant circular loader */}
          <motion.path
            fill="none"
            strokeWidth="2"
            stroke="var(--green)"
            strokeLinecap="round"
            d="M 30, 5 a 25, 25 0 1,0 0,50 a 25, 25 0 1,0 0,-50"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.2, ease: "easeInOut", repeat: Infinity }}
          />
          {/* Subtle AD initials */}
          <motion.path
            fill="none"
            strokeWidth="1.5"
            stroke="var(--lightest-slate)"
            strokeLinecap="round"
            d="M 23 38 L 26 22 L 29 38 M 24 32 L 28 32 M 33 38 L 33 22 L 36 22 Q 39 25 39 30 Q 39 35 36 38 L 33 38"
            initial={{ opacity: 0, pathLength: 0 }}
            animate={{ opacity: 1, pathLength: 1 }}
            transition={{ delay: 0.5, duration: 1, ease: "easeOut" }}
          />
        </svg>
      </motion.div>
      <motion.div className="loader-text-container">
        <motion.p
          className="loader-text"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.5 }}
        >
          WELCOME TO AD WORKSPACE
        </motion.p>
      </motion.div>
    </div>
  );
};

export default Loader;
