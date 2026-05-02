import React from 'react';
import { Link } from 'react-router-dom';
import { profileData } from '../data/profile';

const Footer = () => {
  return (
    <footer className="py-24 mt-40 border-t border-white/10 bg-black/80 backdrop-blur-md relative overflow-hidden">
      {/* Subtle Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-white/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container px-10 mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row items-center lg:items-end justify-between gap-16">

          <div className="text-center lg:text-left">
            <h2 className="text-4xl md:text-5xl font-editorial tracking-[0.4em] silver-text-gradient mb-6 uppercase font-bold">
              {profileData.firstName}
            </h2>
            <p className="text-[12px] text-text-secondary tracking-[0.8em] uppercase font-light">
              {profileData.subtitle} • Professional Portfolio
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-10 md:gap-16">
            {['Home', 'Achievements', 'Contact'].map((item) => (
              <Link
                key={item}
                to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                className="text-[11px] uppercase tracking-[0.5em] text-text-secondary hover:text-white transition-all duration-300 transform hover:-translate-y-1 font-bold"
              >
                {item}
              </Link>
            ))}
          </div>

          <div className="text-center lg:text-right">
            <div className="mb-6 space-y-2">
              <p className="text-[10px] text-text-secondary/40 uppercase tracking-[0.4em]">Official Agentic Production</p>
              <p className="text-[11px] text-text-secondary/60 uppercase tracking-[0.2em]">© 2026 Pavan  ALL RIGHTS RESERVED.</p>
            </div>
          </div>
        </div>

        <div className="mt-20 pt-10 border-t border-white/5 text-center">
          <p className="text-[9px] text-white/10 uppercase tracking-[1em] select-none">Bangalore • High Fashion • Fitness • Editorial</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
