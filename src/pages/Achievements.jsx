import React from 'react';
import { motion } from 'framer-motion';
import { Check, Star, Smile, Camera, MapPin, Briefcase, Ruler, Heart } from 'lucide-react';
import { profileData } from '../data/profile';
import GlassCard from '../components/GlassCard';
import SectionTitle from '../components/SectionTitle';

const Achievements = () => {
  const categories = [
    { name: "Physical Attributes", items: Object.entries(profileData.physicalAttributes).map(([k, v]) => `${k}: ${v}`), icon: <Ruler size={24} /> },
    { name: "Special Skills", items: profileData.modellingProfile.specialSkills, icon: <Star size={24} /> },
    { name: "Modelling Categories", items: profileData.modellingProfile.categories, icon: <Briefcase size={24} /> },
    { name: "Shoot Comfort", items: profileData.additionalInfo.shootComfort, icon: <Camera size={24} /> },
    { name: "Hobbies & Interests", items: profileData.additionalInfo.hobbies, icon: <Heart size={24} /> },
  ];

  return (
    <div className="pt-32 pb-20 px-6 relative overflow-hidden bg-black">
      {/* Background Animated Glows Layers */}
      <div className="bg-ambient-glow">
        <div className="glow-circle top-40 -left-60 w-[700px] h-[700px] opacity-25" />
        <div className="glow-circle bottom-40 -right-60 w-[800px] h-[800px] opacity-15" />
      </div>

      <div className="container mx-auto max-w-7xl relative z-10">
        <SectionTitle 
          title="Talent Capabilities" 
          subtitle="Versatility & Performance"
          centered
        />

        {/* Featured Profile Showcase */}
        <motion.div
           initial={{ opacity: 0, scale: 0.98, y: 30 }}
           whileInView={{ opacity: 1, scale: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 1.2, ease: "easeOut" }}
           className="mb-16 p-10 md:p-16 border border-white/25 rounded-[70px] bg-black/60 backdrop-blur-xl silver-glow overflow-hidden relative shadow-[0_45px_120px_rgba(255,255,255,0.06)]"
        >
          <div className="absolute top-0 right-0 p-14 text-[10vw] font-editorial text-white/5 uppercase select-none leading-none tracking-tighter opacity-10">
            Portfolio
          </div>
          <div className="flex flex-col lg:flex-row gap-16 items-center relative z-10">
            <div className="w-full lg:w-1/2">
              <h3 className="text-[40px] md:text-[48px] font-editorial silver-text-gradient uppercase mb-8 tracking-[0.05em] leading-tight font-medium">Emerging Creative Profile & Style Focus</h3>
              <p className="text-[18px] text-[#cfcfcf] leading-[2] tracking-[0.25em] uppercase mb-10 font-light border-l-2 border-white/30 pl-8">
                Shreyas is a highly dedicated professional athlete and emerging talent. 
                Focused on delivering high-end aesthetic value, his profile represents a fusion of intensity and sophistication.
              </p>
              <div className="flex flex-wrap gap-8">
                 <div className="px-8 py-4 bg-white/10 border border-white/30 rounded-full flex items-center gap-5 hover:bg-white/20 transition-all shadow-premium">
                   <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse shadow-[0_0_20px_rgba(34,197,94,0.6)]" />
                   <span className="text-[13px] tracking-[0.6em] text-white uppercase font-black italic">BOOKING OPEN</span>
                 </div>
              </div>
            </div>

            <div className="w-full lg:w-1/2 grid grid-cols-1 md:grid-cols-2 gap-6">
               {[
                 { label: 'STANDARD', value: 'High-Fashion Readiness' },
                 { label: 'LOCATION', value: 'Global Flexible Base' },
                 { label: 'SHOOT COMFORT', value: 'Indoor & Professional' },
                 { label: 'BACKGROUND', value: 'Dedicated Fitness build' }
               ].map((item, idx) => (
                 <div key={idx} className="p-10 border border-white/10 rounded-3xl bg-white/5 hover:bg-white/10 hover:border-white/40 transition-all duration-500 group shadow-premium">
                    <h4 className="text-[11px] tracking-[0.6em] uppercase text-[#cfcfcf] mb-4 group-hover:text-white transition-all font-bold opacity-70">{item.label}</h4>
                    <p className="text-[17px] text-white uppercase font-black tracking-widest leading-none">{item.value}</p>
                 </div>
               ))}
            </div>
          </div>
        </motion.div>

        {/* Global Capabilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
           {categories.map((cat, i) => (
             <GlassCard key={cat.name} className="!p-12 hover:-translate-y-5 transition-all duration-700 hover:shadow-[0_25px_90px_rgba(255,255,255,0.18)] border-white/20">
               <div className="flex items-center gap-6 mb-8 silver-text-gradient group-hover:scale-105 transition-transform origin-left">
                 {cat.icon}
                 <h3 className="card-heading !mb-0 uppercase tracking-widest">{cat.name}</h3>
               </div>
               <ul className="space-y-6">
                 {cat.items.map((item, idx) => (
                   <li key={idx} className="flex items-start gap-5 group/item">
                     <Check size={18} className="text-white/40 mt-1 shrink-0 group-hover/item:text-white transition-colors" />
                     <span className="text-[15px] md:text-[16px] uppercase tracking-[0.35em] text-[#d1d5db] group-hover/item:text-white group-hover/item:translate-x-3 transition-all duration-400 font-medium">
                        {item}
                     </span>
                   </li>
                 ))}
               </ul>
             </GlassCard>
           ))}

           {/* Global Accessibility Card */}
           <GlassCard className="bg-silver-gradient md:col-span-2 lg:col-span-1 border-white/40 text-black flex flex-col justify-between shadow-[0_0_80px_rgba(255,255,255,0.2)]">
             <div>
               <div className="flex items-center gap-6 mb-10 text-black font-black">
                 <MapPin size={28} color="black" />
                 <h3 className="card-heading !text-black !mb-0 text-[18px]">Global Coverage</h3>
               </div>
               <p className="text-[18px] md:text-[20px] uppercase tracking-widest font-black mb-10 leading-[1.8] text-black">
                 Available for direct bookings across India and international fashion markets. 
                 Current Base: {profileData.city}.
               </p>
             </div>
             <motion.button 
                whileHover={{ scale: 1.02 }}
                whileActive={{ scale: 0.98 }}
                className="w-full py-6 bg-black text-white hover:text-silver-accent uppercase tracking-[1em] font-black rounded-2xl shadow-premium hover:shadow-[0_15px_50px_rgba(255,255,255,0.5)] transition-all duration-300 transform"
             >
               INQUIRE
             </motion.button>
           </GlassCard>
        </div>

        {/* Narrative Closing */}
        <section className="mt-40 text-center max-w-5xl mx-auto border-t border-white/10 pt-16 pb-12">
           <h3 className="text-3xl font-editorial silver-text-gradient uppercase mb-8 tracking-[0.25em] leading-tight opacity-90">Building Aesthetic Legacies</h3>
           <p className="text-[13px] md:text-[15px] text-[#cfcfcf] leading-loose tracking-[0.8em] uppercase font-bold opacity-70">
             PROFESSIONAL • DEDICATED • VERSATILE • AESTHETIC FOCUS
           </p>
        </section>
      </div>
    </div>
  );
};

export default Achievements;
