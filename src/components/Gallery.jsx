import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { galleryData } from '../data/galleryData';
import MediaCard from './MediaCard';
import LightboxViewer from './LightboxViewer';

const Gallery = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleMediaClick = (photo) => {
    const index = galleryData.findIndex(item => item.id === photo.id);
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  return (
    <div className="min-h-screen">
      <div className="min-h-[600px] mt-24 mb-32">
        <AnimatePresence mode="wait">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20 lg:gap-32">
            {galleryData.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (index % 2) * 0.2, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                className={`relative w-full ${index % 3 === 0 ? 'md:col-span-2 max-w-[1000px] mx-auto' : ''}`}
              >
                <MediaCard 
                  photo={item}
                  onClick={handleMediaClick} 
                  className="w-full aspect-[3/4]"
                />
              </motion.div>
            ))}
          </div>
        </AnimatePresence>
      </div>

      <LightboxViewer
        open={lightboxOpen}
        close={() => setLightboxOpen(false)}
        slides={galleryData}
        index={currentIndex}
      />
    </div>
  );
};

export default Gallery;
