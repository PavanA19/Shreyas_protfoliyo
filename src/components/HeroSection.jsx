import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Award, CheckCircle, Ruler, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import GlassCard from './GlassCard';
import { profileData } from '../data/profile';
import portraitImg from '../assets/portrait.jpeg';

const HeroSection = () => {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scaleScroll = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  const containerVariants = {
    initial: { opacity: 0 },
    animate: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemFadeUp = {
    initial: { opacity: 0, y: 50 },
    animate: {
      opacity: 1,
      y: 0,
      transition: { duration: 1, ease: [0.16, 1, 0.3, 1] }
    }
  };

  const portraitVariants = {
    initial: { scale: 0.85, opacity: 0, y: 50 },
    animate: {
      scale: 1,
      opacity: 1,
      y: 0,
      transition: { duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.2 }
    }
  };

  return (
    <section className="relative min-h-[90vh] pt-[140px] pb-[80px] flex items-center justify-center px-6 overflow-hidden bg-black">
      {/* Background Ambience Layers */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 -left-40 w-[600px] h-[600px] bg-white/5 rounded-full blur-[150px] scale-150 animate-pulse" />
        <div className="absolute bottom-20 -right-40 w-[500px] h-[500px] bg-[#d4af37]/5 rounded-full blur-[150px] scale-125 animate-pulse" style={{ animationDelay: '5s' }} />
      </div>

      <motion.div
        style={{ opacity, scale: scaleScroll }}
        variants={containerVariants}
        initial="initial"
        animate="animate"
        className="container relative z-10 max-w-[1300px] mx-auto border border-white/5 rounded-[48px] overflow-hidden bg-black/20 backdrop-blur-3xl shadow-[0_40px_120px_rgba(0,0,0,0.5)] p-12 md:p-16 flex flex-col md:flex-row items-center justify-between gap-16"
      >
        {/* Main Title Background Text - Refined opacity */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.02]">
          <h1 className="text-[30vw] font-editorial tracking-tighter uppercase whitespace-nowrap text-white">
            {profileData.firstName}
          </h1>
        </div>

        {/* Left Side: Stats */}
        <div className="w-full md:w-[25%] z-20 flex flex-col gap-8">
          <motion.div variants={itemFadeUp}>
            <GlassCard className="!p-8 !bg-white/[0.02] border-white/5">
              <div className="flex items-center gap-3 mb-5 text-white/30">
                <Award size={16} />
                <span className="text-[9px] tracking-[0.4em] uppercase font-bold">Experience</span>
              </div>
              <h3 className="text-2xl font-editorial text-white mb-3 uppercase tracking-widest">{profileData.modellingProfile.experience}</h3>
              <p className="text-[11px] uppercase tracking-[0.2em] font-medium italic text-white/30">
                Professional Talent
              </p>
            </GlassCard>
          </motion.div>

          <motion.div variants={itemFadeUp}>
            <GlassCard className="!p-8 !bg-white/[0.02] border-white/5">
              <div className="flex items-center gap-3 mb-6 text-white/30">
                <CheckCircle size={16} />
                <span className="text-[9px] tracking-[0.4em] uppercase font-bold">Expertise</span>
              </div>
              <div className="space-y-3">
                {profileData.modellingProfile.specialSkills.slice(0, 3).map(skill => (
                  <div key={skill} className="flex items-center justify-between group cursor-default">
                    <span className="text-[11px] text-white/40 uppercase tracking-widest group-hover:text-white transition-colors">{skill}</span>
                    <div className="w-1 h-1 bg-[#d4af37]/20 rounded-full group-hover:bg-[#d4af37] transition-all" />
                  </div>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        </div>

        {/* Center: Portrait */}
        <div className="relative w-full md:w-[35%] flex flex-col items-center justify-center">
          <motion.div
            variants={portraitVariants}
            className="relative w-full max-w-[380px] aspect-[4/5] rounded-[190px] overflow-hidden border border-white/10 shadow-[0_0_60px_rgba(255,255,255,0.03)] bg-[#0a0a0a] group"
          >
            <img
              src={portraitImg}
              alt={profileData.name}
              className="w-full h-full object-cover grayscale transition-all duration-[2s] group-hover:scale-105 group-hover:grayscale-0 brightness-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-50" />
          </motion.div>

          <div className="text-center mt-10 z-30">
            <motion.h1 
              variants={itemFadeUp}
              className="text-6xl md:text-7xl font-editorial text-white mb-4 tracking-[-0.05em] uppercase"
            >
              {profileData.firstName}
            </motion.h1>

            <motion.div
              variants={itemFadeUp}
              className="flex items-center justify-center gap-4 mb-10"
            >
              <div className="h-px w-10 bg-white/10" />
              <p className="text-[11px] tracking-[0.8em] text-white/30 uppercase font-light pl-[0.8em]">
                {profileData.subtitle}
              </p>
              <div className="h-px w-10 bg-white/10" />
            </motion.div>

            <Link to="/contact">
              <motion.button
                variants={itemFadeUp}
                whileHover={{ scale: 1.05, backgroundColor: '#ffffff', color: '#000000' }}
                whileActive={{ scale: 0.95 }}
                className="px-10 py-4 border border-white/10 rounded-full text-[12px] font-bold tracking-[0.3em] uppercase transition-all duration-700 bg-transparent text-white/80"
              >
                Inquire
              </motion.button>
            </Link>
          </div>
        </div>

        {/* Right Side: Metrics */}
        <div className="w-full md:w-[25%] z-20 flex flex-col gap-8">
          <motion.div variants={itemFadeUp}>
            <GlassCard className="!p-8 !bg-white/[0.02] border-white/5">
              <div className="flex items-center gap-3 mb-6 text-white/30">
                <Ruler size={16} />
                <span className="text-[9px] tracking-[0.4em] uppercase font-bold">Metrics</span>
              </div>
              <div className="grid grid-cols-2 gap-6">
                {[
                  { label: 'Height', value: profileData.physicalAttributes.height },
                  { label: 'Weight', value: profileData.physicalAttributes.weight },
                  { label: 'Waist', value: profileData.physicalAttributes.waist },
                  { label: 'Skin', value: profileData.physicalAttributes.skinTone }
                ].map(metric => (
                  <div key={metric.label} className="space-y-1">
                    <p className="text-[9px] text-white/20 uppercase tracking-widest">{metric.label}</p>
                    <p className="text-[12px] text-white/80 font-bold tracking-widest uppercase">{metric.value}</p>
                  </div>
                ))}
              </div>
            </GlassCard>
          </motion.div>

          <motion.div variants={itemFadeUp}>
            <GlassCard className="!p-8 !bg-white/[0.02] border-white/5">
              <div className="flex items-center gap-3 mb-6 text-white/30">
                <User size={16} />
                <span className="text-[9px] tracking-[0.4em] uppercase font-bold">Status</span>
              </div>
              <p className="text-[12px] text-white/60 font-medium leading-relaxed uppercase tracking-widest mb-3 border-l border-[#d4af37] pl-4">
                {profileData.additionalInfo.availability.split(',')[0]}
              </p>
              <p className="text-[10px] text-white/20 uppercase tracking-[0.3em] font-light leading-loose">
                Available for high-end editorials.
              </p>
            </GlassCard>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
