import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowRight, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import { galleryData } from '../data/galleryData';

const FeaturedSlider = () => {
  const scrollRef = useRef(null);

  // Show only featured items on homepage (e.g., first 6 items)
  const featuredItems = galleryData.slice(0, 6);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth / 2 : scrollLeft + clientWidth / 2;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <div className="relative group/slider mt-12">
      {/* Navigation Arrows */}
      <div className="absolute top-1/2 -left-8 -translate-y-1/2 z-30 opacity-0 group-hover/slider:opacity-100 transition-opacity duration-700 hidden lg:block">
        <button 
          onClick={() => scroll('left')}
          className="p-5 bg-black/20 backdrop-blur-3xl border border-white/5 rounded-full text-white/50 hover:text-white hover:bg-black/60 transition-all duration-700"
        >
          <ChevronLeft size={24} />
        </button>
      </div>
      
      <div className="absolute top-1/2 -right-8 -translate-y-1/2 z-30 opacity-0 group-hover/slider:opacity-100 transition-opacity duration-700 hidden lg:block">
        <button 
          onClick={() => scroll('right')}
          className="p-5 bg-black/20 backdrop-blur-3xl border border-white/5 rounded-full text-white/50 hover:text-white hover:bg-black/60 transition-all duration-700"
        >
          <ChevronRight size={24} />
        </button>
      </div>

      {/* Horizontal Scroll Container */}
      <div 
        ref={scrollRef}
        className="flex gap-12 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-16 px-4"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {featuredItems.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="min-w-[280px] md:min-w-[420px] aspect-[3/4] relative group cursor-pointer snap-center overflow-hidden rounded-[28px] border border-white/5 bg-black"
          >
            <Link to="/portfolio" className="block w-full h-full">
              {/* Background Media */}
              <div className="w-full h-full overflow-hidden flex items-start">
                <img 
                  src={(item.type === 'video' || item.src?.includes('.mp4') || item.src?.includes('video')) ? item.poster : item.src} 
                  alt={item.title}
                  className="w-full h-full object-contain object-center transition-transform duration-[1.5s] ease-out group-hover:scale-105 grayscale group-hover:grayscale-0 brightness-90 group-hover:brightness-105"
                />
              </div>

              {/* Video Indicator - Refined */}
              {(item.type === 'video' || item.src?.includes('.mp4') || item.src?.includes('video')) && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="bg-black/20 backdrop-blur-xl p-5 rounded-full border border-white/10 text-white/60 opacity-40 group-hover:opacity-100 transition-all duration-1000 transform scale-75 group-hover:scale-100">
                    <Play fill="white" size={24} />
                  </div>
                </div>
              )}

              {/* Luxury Cinematic Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-40 group-hover:opacity-80 transition-opacity duration-1000" />

              {/* Minimal Text Overlay */}
              <div className="absolute inset-x-0 bottom-0 p-10 translate-y-2 group-hover:translate-y-0 transition-transform duration-700">
                <div className="flex justify-between items-end border-b border-white/5 pb-5">
                   <h3 className="text-2xl font-editorial text-white tracking-[0.2em] uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-1000">
                    {item.title}
                  </h3>
                  <span className="text-[9px] text-white/20 tracking-[0.4em] font-bold uppercase mb-1">CINEMATIC</span>
                </div>
              </div>

              {/* Subtle Glow on Hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-1000 bg-[radial-gradient(circle_at_center,_#d4af37_0%,_transparent_70%)]" />
            </Link>
          </motion.div>
        ))}
      </div>

      {/* More Button */}
      <div className="mt-8 flex justify-center">
        <Link to="/portfolio">
          <motion.button
            whileHover={{ scale: 1.05, backgroundColor: '#ffffff', color: '#000000' }}
            whileActive={{ scale: 0.95 }}
            className="px-16 py-6 border border-white/5 rounded-full text-[13px] font-bold tracking-[0.4em] uppercase transition-all duration-[1s] bg-transparent text-white/60 hover:text-white flex items-center gap-5 group"
          >
            MORE... <ArrowRight size={18} className="group-hover:translate-x-3 transition-transform duration-700" />
          </motion.button>
        </Link>
      </div>
    </div>
  );
};

export default FeaturedSlider;
