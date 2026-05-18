import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { profileData } from '../data/profile';
import HeroSection from '../components/HeroSection';
import FeaturedSlider from '../components/FeaturedSlider';
import SectionTitle from '../components/SectionTitle';
import GlassCard from '../components/GlassCard';

const Home = () => {
  return (
    <div className="bg-black">
      {/* Cinematic Hero */}
      <HeroSection />

      {/* Featured Cinematic Showcase */}
      <section className="py-32 bg-black overflow-hidden">
        <div className="container mx-auto px-6">
          <SectionTitle
            title="Professional Showcase"
            subtitle="Featured Collections"
            centered
          />
          <FeaturedSlider />
        </div>
      </section>

      {/* Narrative Section */}
      <section className="py-32 px-6 border-y border-white/5 relative bg-[#050505]">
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
                title="The Art of Presence"
                subtitle="Philosophy"
              />
              <p className="text-white text-3xl md:text-4xl leading-tight tracking-tight mb-8 font-editorial italic lg:pr-12">
                "Modelling is the art of storytelling through precision, movement, and a deep understanding of visual narrative."
              </p>
              <p className="text-white/50 text-[16px] leading-loose tracking-[0.2em] uppercase mb-12 font-light">
                Based in {profileData.city}, Shreyas embodies the perfect blend of athletic build and sophisticated style.
                With a {profileData.physicalAttributes.height} frame, he offers a wide creative spectrum for global brands.
              </p>
              <Link to="/contact">
                <button className="flex items-center gap-6 group text-[12px] tracking-[0.5em] uppercase border-b border-white/20 pb-4 hover:border-[#d4af37] hover:text-[#d4af37] transition-all duration-500 font-bold">
                  Start a Collaboration <ArrowRight size={18} className="group-hover:translate-x-4 transition-transform" />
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
                <GlassCard key={idx} className="!p-10 !bg-white/[0.02] border-white/10 flex flex-col justify-center items-center text-center group hover:border-[#d4af37]/30 transition-colors duration-700">
                  <p className="text-[10px] text-white/30 uppercase tracking-[0.4em] mb-4 font-bold opacity-70 group-hover:text-[#d4af37] transition-colors">{item.label}</p>
                  <h4 className="text-4xl font-editorial text-white uppercase tracking-wider font-bold">{item.value}</h4>
                </GlassCard>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-40 px-6 relative overflow-hidden bg-[#0a0a0a]">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[600px] bg-[#d4af37]/5 blur-[150px] opacity-20 pointer-events-none" />
        <div className="container mx-auto text-center relative z-10">
          <SectionTitle
            title="Design Your Creative Vision"
            subtitle="Direct Booking"
            centered
          />
          <Link to="/contact">
            <motion.button
              whileHover={{ scale: 1.05, backgroundColor: '#ffffff', color: '#000000' }}
              whileActive={{ scale: 0.95 }}
              className="px-20 py-8 border border-white/20 rounded-full text-[16px] font-bold tracking-[0.4em] uppercase transition-all duration-700 bg-transparent text-white mt-12"
            >
              Secure Session <ChevronRight size={20} className="inline-block ml-4 group-hover:translate-x-3 transition-transform" />
            </motion.button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
