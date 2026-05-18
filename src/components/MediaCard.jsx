import React from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';

const MediaCard = ({ photo, onClick, className = "" }) => {
  if (!photo) return null;
  const { type, src, poster, title } = photo;

  const isVideo = type === 'video' || src?.includes('.mp4') || src?.includes('video');

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      className={`relative group cursor-pointer overflow-hidden rounded-[28px] bg-black border border-white/5 shadow-2xl w-full ${className}`}
      onClick={() => onClick(photo)}
    >
      <div className="h-full w-full overflow-hidden flex items-start">
        {isVideo ? (
          <div className="relative h-full w-full">
            <img
              src={poster}
              alt={title}
              className="w-full h-full object-contain object-center transition-transform duration-[1.5s] ease-out group-hover:scale-105 brightness-90 group-hover:brightness-105"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileHover={{ scale: 1.1 }}
                className="bg-black/20 backdrop-blur-2xl p-6 rounded-full border border-white/10 text-white/60 opacity-60 group-hover:opacity-100 transition-all duration-700"
              >
                <Play fill="white" size={28} />
              </motion.div>
            </div>
          </div>
        ) : (
          <img
            src={src}
            alt={title}
            className="w-full h-full object-contain object-center transition-all duration-[1.5s] ease-out group-hover:scale-105 grayscale-[40%] group-hover:grayscale-0 brightness-90 group-hover:brightness-105"
          />
        )}
      </div>

      {/* Luxury Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-1000 flex flex-col justify-end p-10 md:p-14">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileHover={{ y: 0, opacity: 1 }}
          className="border-l-2 border-[#d4af37] pl-6 md:pl-8"
        >
          <h3 className="text-3xl md:text-4xl font-editorial text-white tracking-[0.2em] uppercase leading-tight">{title}</h3>
          <p className="text-[#d4af37] text-[10px] tracking-[0.6em] uppercase mt-4 font-bold">Cinematic Capture</p>
        </motion.div>
      </div>

      {/* Subtle Glow on Hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-1000 bg-[radial-gradient(circle_at_center,_#d4af37_0%,_transparent_70%)]"></div>
    </motion.div>
  );
};

export default MediaCard;
