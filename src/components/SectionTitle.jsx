import React from 'react';
import { motion } from 'framer-motion';

const SectionTitle = ({ title, subtitle, centered = false }) => {
  return (
    <div className={`mb-20 ${centered ? 'text-center' : 'text-left'}`}>
      <motion.p
        initial={{ opacity: 0, x: -20, letterSpacing: "1em" }}
        whileInView={{ opacity: 1, x: 0, letterSpacing: "0.8em" }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="text-[12px] md:text-[15px] uppercase text-[#cfcfcf] mb-8 font-black opacity-80"
      >
        {subtitle}
      </motion.p>
      
      <motion.h2
        initial={{ opacity: 0, y: 30, letterSpacing: "0.1em" }}
        whileInView={{ opacity: 1, y: 0, letterSpacing: "0.3em" }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
        className="section-heading !mb-0"
      >
        {title}
      </motion.h2>
      
      <motion.div 
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, delay: 0.5, ease: "easeInOut" }}
        className={`h-[2px] w-32 bg-gradient-to-r from-transparent via-white/50 to-transparent mt-12 ${centered ? 'mx-auto' : ''}`}
      />
    </div>
  );
};

export default SectionTitle;
