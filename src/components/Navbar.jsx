import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { profileData } from '../data/profile';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Achievements', path: '/achievements' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ${
        scrolled ? 'bg-black/60 backdrop-blur-xl border-b border-white/10 py-6' : 'bg-transparent py-10'
      }`}
    >
      <div className="container px-10 mx-auto flex items-center justify-between">
        <Link to="/" className="text-3xl font-editorial tracking-[0.4em] silver-text-gradient font-bold hover:scale-105 transition-transform">
          {profileData.firstName}
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-16">
          {navLinks.map((link) => (
            <Link 
              key={link.path} 
              to={link.path}
              className={`text-[12px] uppercase tracking-[0.6em] font-black transition-all duration-300 hover:text-white ${
                location.pathname === link.path ? 'text-white border-b border-white pb-1' : 'text-text-secondary/60 hover:text-white'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white p-2 hover:bg-white/10 rounded-full transition-all"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            className="fixed inset-0 top-0 left-0 w-screen h-screen bg-black/95 backdrop-blur-2xl z-[90] md:hidden flex flex-col justify-center items-center"
          >
            <div className="flex flex-col items-center space-y-12">
              {navLinks.map((link) => (
                <Link 
                  key={link.path} 
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`text-3xl font-editorial uppercase tracking-[0.4em] transition-all duration-300 ${
                    location.pathname === link.path ? 'text-white silver-text-gradient' : 'text-text-secondary hover:text-white'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <button 
                onClick={() => setIsOpen(false)}
                className="mt-20 p-4 border border-white/20 rounded-full text-white/50 hover:text-white hover:border-white transition-all"
              >
                <X size={40} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
