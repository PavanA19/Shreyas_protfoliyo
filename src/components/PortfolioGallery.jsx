import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import SectionTitle from './SectionTitle';

// Portfolio Data
import fashion1 from '../assets/portfolio/4.jpeg';
import fitness1 from '../assets/portfolio/5.jpeg';
import commercial1 from '../assets/portfolio/6.jpeg';
import editorial1 from '../assets/portfolio/2.jpeg';

const portfolioItems = [
  { id: 1, src: fashion1, category: 'Street Fashion', title: 'Urban Confidence' },
  { id: 2, src: fitness1, category: 'Ethnic Fashion', title: 'Royal Elegance' },
  { id: 3, src: commercial1, category: 'Lifestyle Branding', title: 'Refined Living' },
  { id: 4, src: editorial1, category: 'Luxury Editorial', title: 'Timeless Elegance' },
];

const PortfolioGallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const openImage = (index) => {
    setSelectedImage(portfolioItems[index]);
    setCurrentIndex(index);
    document.body.style.overflow = 'hidden';
  };

  const closeImage = () => {
    setSelectedImage(null);
    document.body.style.overflow = 'auto';
  };

  const nextImage = (e) => {
    e.stopPropagation();
    const nextIdx = (currentIndex + 1) % portfolioItems.length;
    setCurrentIndex(nextIdx);
    setSelectedImage(portfolioItems[nextIdx]);
  };

  const prevImage = (e) => {
    e.stopPropagation();
    const prevIdx = (currentIndex - 1 + portfolioItems.length) % portfolioItems.length;
    setCurrentIndex(prevIdx);
    setSelectedImage(portfolioItems[prevIdx]);
  };

  return (
    <section id="portfolio" className="py-44 px-6 container mx-auto">
      <SectionTitle
        title="Portfolio Gallery"
        subtitle="Visual Narrative"
        centered
      />

      {/* Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {portfolioItems.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.15, duration: 0.8 }}
            whileHover={{ scale: 1.03, transition: { duration: 0.4 } }}
            className="group relative h-[500px] overflow-hidden rounded-[40px] cursor-pointer shadow-premium border border-white/5 bg-black/40"
            onClick={() => openImage(index)}
          >
            {/* Image Fade-In on Load Styling */}
            <motion.img
              src={item.src}
              alt={item.title}
              className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-110 active:scale-95"
              initial={{ scale: 1.1, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
            />

            {/* Hover Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-10">
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                whileHover={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.4 }}
              >
                <p className="text-[12px] tracking-[0.5em] text-white/70 uppercase mb-3 font-bold">{item.category}</p>
                <h3 className="text-2xl font-editorial text-white uppercase tracking-widest">{item.title}</h3>
                <div className="mt-8 flex items-center gap-4 text-white uppercase tracking-[0.4em] text-[10px] font-black group-hover:text-silver-accent transition-colors">
                  View Project <Maximize2 size={16} />
                </div>
              </motion.div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Fullscreen Modal Portal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/95 backdrop-blur-[20px] p-10 md:p-20"
            onClick={closeImage}
          >
            {/* Close Button */}
            <motion.button
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileActive={{ scale: 0.9 }}
              className="absolute top-10 right-10 z-[1001] p-5 bg-white/10 border border-white/20 rounded-full text-white hover:bg-white/20 transition-all shadow-[0_0_50px_rgba(255,255,255,0.2)]"
              onClick={closeImage}
            >
              <X size={32} />
            </motion.button>

            {/* Navigation Arrows */}
            <button
              className="absolute left-10 p-5 text-white/50 hover:text-white transition-all transform hover:scale-125 hover:-translate-x-3 hidden md:block"
              onClick={prevImage}
            >
              <ChevronLeft size={60} strokeWidth={1} />
            </button>

            <button
              className="absolute right-10 p-5 text-white/50 hover:text-white transition-all transform hover:scale-125 hover:translate-x-3 hidden md:block"
              onClick={nextImage}
            >
              <ChevronRight size={60} strokeWidth={1} />
            </button>

            {/* Centered Large Image with Scale Animation */}
            <motion.div
              layoutId={`image-${selectedImage.id}`}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="relative max-w-6xl w-full h-full flex flex-col justify-center items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImage.src}
                alt={selectedImage.title}
                className="max-w-full max-h-[85vh] object-contain rounded-2xl shadow-[0_40px_100px_rgba(255,255,255,0.15)] border-2 border-white/10"
              />

              {/* Modal Title Overlay */}
              <div className="mt-12 text-center">
                <p className="text-[14px] text-white/40 tracking-[0.8em] uppercase mb-4 font-black">{selectedImage.category}</p>
                <h2 className="text-4xl md:text-5xl font-editorial silver-text-gradient uppercase tracking-[0.2em]">{selectedImage.title}</h2>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default PortfolioGallery;
