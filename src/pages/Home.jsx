import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronRight, ArrowRight, User, Ruler, Award, CheckCircle } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import SectionTitle from '../components/SectionTitle';
import PortfolioGallery from '../components/PortfolioGallery';
import portraitImg from '../assets/portrait.jpeg';
import { profileData } from '../data/profile';
import { Link } from 'react-router-dom';

const Home = () => {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scaleScroll = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  // Unified stagger variants for hero items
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

  const cardLeftVariants = {
    initial: { x: -100, opacity: 0 },
    animate: {
      x: 0,
      opacity: 1,
      transition: { duration: 1.2, ease: "easeOut", delay: 0.6 }
    }
  };

  const cardRightVariants = {
    initial: { x: 100, opacity: 0 },
    animate: {
      x: 0,
      opacity: 1,
      transition: { duration: 1.2, ease: "easeOut", delay: 0.6 }
    }
  };

  return (
    <div className="relative overflow-hidden">
      {/* Background Ambience Layers */}
      <div className="bg-ambient-glow">
        <div className="glow-circle top-20 -left-40 w-[600px] h-[600px] scale-150" />
        <div className="glow-circle bottom-20 -right-40 w-[500px] h-[500px] scale-125" style={{ animationDelay: '5s' }} />
      </div>

      {/* HERO SECTION - Optimized Spacing */}
      <section className="relative min-h-[80vh] pt-[120px] pb-[60px] flex items-start justify-center px-6 overflow-hidden">

        {/* Main Hero Wrapper */}
        <motion.div
          style={{ opacity, scale: scaleScroll }}
          variants={containerVariants}
          initial="initial"
          animate="animate"
          className="container relative z-10 max-w-[1400px] mx-auto border border-white/10 rounded-[60px] overflow-hidden bg-black/40 backdrop-blur-md silver-glow shadow-[0_30px_100px_rgba(255,255,255,0.05)] p-12 md:p-20 flex flex-col md:flex-row items-start justify-between gap-20"
        >

          {/* Main Title Background Text */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.02]">
            <h1 className="text-[35vw] font-editorial tracking-tighter uppercase whitespace-nowrap text-white">
              {profileData.firstName}
            </h1>
          </div>

          {/* Left Side: Stats & Info Cards */}
          <div className="w-full md:w-[28%] z-20 flex flex-col gap-10 mt-10">
            <motion.div variants={cardLeftVariants}>
              <GlassCard className="!p-10 !bg-white/10 border-white/25">
                <div className="flex items-center gap-4 mb-6 text-white font-bold">
                  <Award size={22} className="text-white" />
                  <span className="text-[12px] tracking-[0.5em] uppercase">Experience</span>
                </div>
                <h3 className="card-heading silver-text-gradient mb-4 uppercase">{profileData.modellingProfile.experience}</h3>
                <p className="text-[14px] uppercase tracking-[0.3em] font-medium leading-relaxed italic opacity-80 text-[#cfcfcf]">
                  Emerging Talent • Professional
                </p>
              </GlassCard>
            </motion.div>

            <motion.div variants={cardLeftVariants}>
              <GlassCard className="!p-10">
                <div className="flex items-center gap-4 mb-8 text-white font-bold">
                  <CheckCircle size={22} className="text-white" />
                  <span className="text-[12px] tracking-[0.5em] uppercase">Special Skills</span>
                </div>
                <div className="grid grid-cols-1 gap-5">
                  {profileData.modellingProfile.specialSkills.slice(0, 3).map(skill => (
                    <div key={skill} className="flex items-center justify-between group cursor-default">
                      <span className="text-[14px] text-[#cfcfcf] uppercase tracking-widest transition-all group-hover:text-white group-hover:translate-x-2">{skill}</span>
                      <div className="w-2 h-2 bg-white/20 rounded-full group-hover:bg-white transition-all shadow-[0_0_15px_rgba(255,255,255,0.6)]" />
                    </div>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          </div>

          {/* Center: Hero Portrait Area */}
          <div className="relative w-full md:w-[40%] flex flex-col items-center justify-center pt-10">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] bg-white/5 rounded-full blur-[120px] pointer-events-none" />

            <motion.div
              variants={portraitVariants}
              className="relative w-full max-w-[500px] aspect-[4/5] rounded-[300px] overflow-hidden border-2 border-white/25 shadow-[0_0_100px_rgba(255,255,255,0.1)] bg-black group"
            >
              <img
                src={portraitImg}
                alt={profileData.name}
                className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:scale-110 group-hover:grayscale-0 brightness-[1.05] contrast-[1.12]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-70" />
            </motion.div>

            {/* Main Name & Title Overlay */}
            <div className="text-center mt-12 z-30">
              <motion.div variants={itemFadeUp}>
                <h1 className="hero-name silver-text-gradient mb-6">
                  {profileData.firstName}
                </h1>
              </motion.div>

              <motion.div
                variants={itemFadeUp}
                className="flex items-center justify-center gap-8 mb-12"
              >
                <div className="h-px w-14 md:w-24 bg-gradient-to-r from-transparent to-white/40" />
                <p className="text-[14px] md:text-[18px] tracking-[0.8em] text-[#cfcfcf] uppercase font-light">
                  {profileData.subtitle}
                </p>
                <div className="h-px w-14 md:w-24 bg-gradient-to-l from-transparent to-white/40" />
              </motion.div>

              <Link to="/contact">
                <motion.button
                  variants={itemFadeUp}
                  whileHover={{ scale: 1.05, boxShadow: "0 0 50px rgba(255, 255, 255, 0.4)" }}
                  whileActive={{ scale: 0.95 }}
                  className="btn-premium cta-glow-effect px-16 py-6 shadow-[0_15px_50px_rgba(255,255,255,0.2)] text-[16px] font-black"
                >
                  Book Professional Shoot
                </motion.button>
              </Link>
            </div>
          </div>

          {/* Right Side: Metrics */}
          <div className="w-full md:w-[28%] z-20 flex flex-col gap-10 mt-10">
            <motion.div variants={cardRightVariants}>
              <GlassCard className="!p-10 !bg-white/10 border-white/25">
                <div className="flex items-center gap-4 mb-8 text-white font-bold">
                  <Ruler size={22} className="text-white" />
                  <span className="text-[12px] tracking-[0.5em] uppercase">Metric Specification</span>
                </div>
                <div className="grid grid-cols-2 gap-y-8 gap-x-10">
                  <div className="space-y-1">
                    <p className="text-[11px] text-[#cfcfcf] uppercase tracking-widest opacity-80">Height</p>
                    <p className="text-[16px] text-white uppercase font-bold tracking-widest">{profileData.physicalAttributes.height}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[11px] text-[#cfcfcf] uppercase tracking-widest opacity-80">Weight</p>
                    <p className="text-[16px] text-white uppercase font-bold tracking-widest">{profileData.physicalAttributes.weight}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[11px] text-[#cfcfcf] uppercase tracking-widest opacity-80">Waist</p>
                    <p className="text-[16px] text-white uppercase font-bold tracking-widest">{profileData.physicalAttributes.waist}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[11px] text-[#cfcfcf] uppercase tracking-widest opacity-80">Skin</p>
                    <p className="text-[16px] text-white uppercase font-bold tracking-widest">{profileData.physicalAttributes.skinTone}</p>
                  </div>
                </div>
              </GlassCard>
            </motion.div>

            <motion.div variants={cardRightVariants}>
              <GlassCard className="!p-10">
                <div className="flex items-center gap-4 mb-8 text-white font-bold">
                  <User size={22} className="text-white" />
                  <span className="text-[12px] tracking-[0.5em] uppercase">Professional Status</span>
                </div>
                <p className="text-[16px] text-white font-bold leading-relaxed uppercase tracking-widest mb-6 border-l-2 border-white/30 pl-5">
                  {profileData.additionalInfo.availability.split(',')[0]}
                </p>
                <p className="text-[12px] text-[#cfcfcf] uppercase tracking-[0.6em] font-light leading-loose">
                  Open for high-end editorials & fashion collaborations.
                </p>
              </GlassCard>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* PORTFOLIO GALLERY SECTION */}
      <section className="py-20 px-6 container mx-auto">
        <PortfolioGallery />
      </section>

      {/* Categories Strip */}
      <section className="py-20 px-6 relative bg-[#050505] border-y border-white/10">
        <div className="container mx-auto">
          <SectionTitle
            title="Aesthetic Expertise"
            subtitle="Core Focus"
            centered
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
            {profileData.modellingProfile.categories.map((cat, i) => (
              <motion.div
                key={cat}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.8 }}
                className="group p-10 border border-white/10 bg-white/5 rounded-3xl text-center hover:-translate-y-3 transition-all duration-500 shadow-premium"
              >
                <h3 className="text-[16px] tracking-[0.6em] text-[#cfcfcf] uppercase group-hover:text-white transition-all font-bold">
                  {cat}
                </h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Narrative Section - Optimized Padding */}
      <section className="py-24 px-6 border-b border-white/10 relative">
        <div className="container mx-auto max-w-7xl">
          <div className="flex flex-col lg:flex-row gap-20 items-center">

            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2 }}
              className="w-full lg:w-1/2"
            >
              <SectionTitle
                title="The Essence of Versatility"
                subtitle="Biography"
              />
              <p className="text-white text-[24px] md:text-[28px] md:leading-relaxed tracking-wider mb-8 font-editorial italic lg:pr-12">
                "Modelling is the art of storytelling through precision, movement, and a deep understanding of visual narrative."
              </p>
              <p className="text-[#cfcfcf] text-[18px] leading-[2] tracking-widest uppercase mb-12 font-light">
                Based in {profileData.city}, Shreyas embodies the perfect blend of athletic build and sophisticated style.
                With a {profileData.physicalAttributes.height} frame, he offers a wide creative spectrum.
              </p>
              <Link to="/achievements">
                <button className="flex items-center gap-6 group text-[14px] tracking-[0.8em] uppercase border-b border-white/40 pb-4 hover:border-white transition-all duration-400 font-black">
                  EXPLORE FULL TALENT <ArrowRight size={22} className="group-hover:translate-x-5 transition-transform" />
                </button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2 }}
              className="w-full lg:w-1/2 grid grid-cols-1 md:grid-cols-2 gap-8"
            >
              {[
                { label: 'FRAME HEIGHT', value: profileData.physicalAttributes.height },
                { label: 'CHEST WIDTH', value: profileData.physicalAttributes.chest },
                { label: 'WAIST LINE', value: profileData.physicalAttributes.waist },
                { label: 'SKIN TONE', value: profileData.physicalAttributes.skinTone }
              ].map((item, idx) => (
                <GlassCard key={idx} className="!p-10 !bg-white/5 border-white/15 flex flex-col justify-center items-center text-center">
                  <p className="text-[12px] text-[#cfcfcf] uppercase tracking-[0.6em] mb-4 font-modern opacity-70">{item.label}</p>
                  <h4 className="text-[34px] font-editorial silver-text-gradient uppercase tracking-widest font-bold">{item.value}</h4>
                </GlassCard>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* FINAL PROJECT CTA - Optimized Padding */}
      <section className="py-24 px-6 relative overflow-hidden bg-black">
        <div className="bg-glow top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[700px] opacity-15" />
        <div className="container mx-auto text-center relative z-10">
          <SectionTitle
            title="Design Your Creative Vision"
            subtitle="Availability"
            centered
          />
          <Link to="/contact">
            <motion.button
              whileHover={{ scale: 1.1, boxShadow: "0 0 60px rgba(255, 255, 255, 0.45)" }}
              whileActive={{ scale: 0.95 }}
              className="btn-premium px-24 py-8 text-[18px] font-black group mt-10"
            >
              SECURE BOOKING NOW <ChevronRight size={22} className="inline-block ml-2 group-hover:translate-x-3 transition-transform" />
            </motion.button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
