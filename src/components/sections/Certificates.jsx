import React, { useState } from 'react';
import { certificatesData } from '../../data/portfolioData';
import { Award, ChevronLeft, ChevronRight, Eye, X, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Certificates = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [lightboxImg, setLightboxImg] = useState(null);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % certificatesData.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + certificatesData.length) % certificatesData.length);
  };

  return (
    <section id="certificates" className="relative py-24 px-6 bg-dark-300">
      <div className="max-w-7xl mx-auto relative z-10 font-outfit">
        
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-xs uppercase tracking-widest font-black text-accent-cyan mb-2">Qualifications</h2>
          <h3 className="text-3xl md:text-5xl font-black text-white">Certifications & Achievements</h3>
          <div className="w-16 h-1 bg-gradient-to-r from-accent-cyan to-primary mx-auto mt-4 rounded-full" />
        </div>

        {/* Carousel Slider Panel */}
        <div className="relative max-w-4xl mx-auto flex items-center justify-center gap-6">
          
          {/* Arrow Left */}
          <button
            onClick={handlePrev}
            className="p-3 rounded-full bg-white/5 text-gray-400 hover:text-white border border-white/5 hover:border-primary/30 transition-all shrink-0 hover:scale-115 active:scale-95"
            data-cursor-text="PREV"
          >
            <ChevronLeft size={20} />
          </button>

          {/* Carousel Slide Card Container */}
          <div className="w-full overflow-hidden relative min-h-[360px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4 }}
                className="w-full max-w-md bg-dark-200 border border-white/5 rounded-2xl overflow-hidden glow-border shadow-2xl flex flex-col"
              >
                {/* Certificate Thumbnail image */}
                <div className="relative aspect-[4/3] w-full overflow-hidden group">
                  <img
                    src={certificatesData[currentIndex].image}
                    alt={certificatesData[currentIndex].title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <button
                      onClick={() => setLightboxImg(certificatesData[currentIndex].image)}
                      className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-accent-cyan text-dark-300 text-xs font-bold shadow-lg hover:scale-105 active:scale-95 transition-all uppercase"
                    >
                      <Eye size={14} />
                      Preview
                    </button>
                  </div>
                </div>

                {/* Details info */}
                <div className="p-6 flex flex-col">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] uppercase font-bold tracking-widest text-accent-cyan">
                      {certificatesData[currentIndex].issuer}
                    </span>
                    <div className="flex items-center gap-1 text-[10px] text-gray-500 font-sans">
                      <Calendar size={10} />
                      <span>{certificatesData[currentIndex].date}</span>
                    </div>
                  </div>
                  <h4 className="text-base font-bold text-white mb-4">
                    {certificatesData[currentIndex].title}
                  </h4>
                  <button
                    onClick={() => setLightboxImg(certificatesData[currentIndex].image)}
                    className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-bold text-gray-200 hover:text-white transition-all uppercase border border-white/5 hover:border-primary/20"
                  >
                    View Full Certificate
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Arrow Right */}
          <button
            onClick={handleNext}
            className="p-3 rounded-full bg-white/5 text-gray-400 hover:text-white border border-white/5 hover:border-primary/30 transition-all shrink-0 hover:scale-115 active:scale-95"
            data-cursor-text="NEXT"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Carousel indicator dots */}
        <div className="flex items-center justify-center gap-2 mt-8">
          {certificatesData.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                idx === currentIndex ? 'w-6 bg-accent-cyan' : 'bg-white/10'
              }`}
            />
          ))}
        </div>

        {/* Lightbox / View Preview */}
        <AnimatePresence>
          {lightboxImg && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div
                className="fixed inset-0 bg-black/95 backdrop-blur-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setLightboxImg(null)}
              />
              <motion.div
                className="relative max-w-4xl max-h-[85vh] z-10"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
              >
                <button
                  onClick={() => setLightboxImg(null)}
                  className="absolute top-[-40px] right-0 text-gray-400 hover:text-white p-2"
                >
                  <X size={24} />
                </button>
                <img
                  src={lightboxImg}
                  alt="Certificate Full View"
                  className="max-w-full max-h-[80vh] object-contain rounded-lg border border-white/10 shadow-2xl"
                />
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};
