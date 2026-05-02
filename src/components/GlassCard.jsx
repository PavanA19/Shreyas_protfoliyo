import React from 'react';
import { motion } from 'framer-motion';

const GlassCard = ({ children, className = '', tilt = false }) => {
  const cardVariants = {
    initial: { opacity: 0, y: 40 },
    animate: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    },
    hover: { 
      scale: 1.03, 
      y: -8, 
      transition: { 
        type: "spring", 
        stiffness: 300, 
        damping: 20 
      },
      boxShadow: "0 25px 60px rgba(255, 255, 255, 0.15)",
      borderColor: "rgba(255, 255, 255, 0.35)",
    }
  };

  return (
    <motion.div
      variants={cardVariants}
      initial="initial"
      whileInView="animate"
      whileHover="hover"
      viewport={{ once: true, margin: "-100px" }}
      className={`glass-card p-10 md:p-12 border border-white/20 backdrop-blur-xl bg-white/6 rounded-3xl transition-all duration-300 ${className}`}
    >
      {children}
    </motion.div>
  );
};

export default GlassCard;
