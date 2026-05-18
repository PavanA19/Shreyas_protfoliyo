import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionTitle from '../components/SectionTitle';
import Gallery from '../components/Gallery';

const Portfolio = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, filter: 'blur(10px)' }}
      animate={{ opacity: 1, filter: 'blur(0px)' }}
      exit={{ opacity: 0, filter: 'blur(10px)' }}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      className="pt-32 pb-24 px-6 relative overflow-hidden bg-black min-h-screen"
    >
      {/* Sticky Cinematic Back Navigation */}
      <div className="fixed top-24 left-8 md:left-12 z-50 pointer-events-none">
        <Link to="/" className="pointer-events-auto">
          <motion.div 
            whileHover="hover"
            className="flex items-center gap-4 group cursor-pointer"
          >
            <motion.div
              variants={{
                hover: { x: -8 }
              }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="p-3 bg-white/5 backdrop-blur-xl border border-white/10 rounded-full text-white/40 group-hover:text-white transition-colors"
            >
              <ArrowLeft size={18} />
            </motion.div>
            <span className="text-[11px] tracking-[0.6em] font-bold text-white/20 group-hover:text-white transition-all duration-700 uppercase">
              RETURN HOME
            </span>
          </motion.div>
        </Link>
      </div>

      {/* Background Ambience */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 -left-40 w-[600px] h-[600px] bg-white/5 rounded-full blur-[150px] scale-150 animate-pulse" />
        <div className="absolute bottom-20 -right-40 w-[500px] h-[500px] bg-[#d4af37]/5 rounded-full blur-[150px] scale-125 animate-pulse" style={{ animationDelay: '5s' }} />
      </div>

      <div className="container mx-auto max-w-7xl relative z-10">
        <SectionTitle
          title="Full Archive"
          subtitle="Portfolio Discovery"
          centered
        />
        
        <div className="mt-16">
          <Gallery />
        </div>
      </div>
    </motion.div>
  );
};

export default Portfolio;
