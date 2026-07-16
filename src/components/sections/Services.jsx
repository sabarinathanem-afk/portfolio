import React from 'react';
import { servicesData } from '../../data/portfolioData';
import { Globe, Cpu, Layout, Trello, Layers, Smartphone, Figma, UploadCloud } from 'lucide-react';
import { motion } from 'framer-motion';

// Map icon names to Lucide icons
const iconMap = {
  Globe: Globe,
  Cpu: Cpu,
  Layout: Layout,
  Trello: Trello,
  Layers: Layers,
  Smartphone: Smartphone,
  Figma: Figma,
  UploadCloud: UploadCloud
};

export const Services = () => {
  return (
    <section id="services" className="relative py-24 px-6 bg-dark-200">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full glow-blob" />

      <div className="max-w-7xl mx-auto relative z-10 font-outfit">
        
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-xs uppercase tracking-widest font-black text-accent-cyan mb-2">Offerings</h2>
          <h3 className="text-3xl md:text-5xl font-black text-white">Services Provided</h3>
          <div className="w-16 h-1 bg-gradient-to-r from-accent-cyan to-primary mx-auto mt-4 rounded-full" />
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {servicesData.map((svc, idx) => {
            const IconComp = iconMap[svc.icon] || Globe;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="glass-panel p-6 rounded-2xl glow-border hover:shadow-2xl hover:shadow-primary/5 transition-all group overflow-hidden flex flex-col relative"
              >
                {/* Background glow on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent-cyan/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                {/* Service Icon */}
                <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 text-accent-cyan flex items-center justify-center mb-6 group-hover:bg-primary/20 group-hover:text-white transition-all">
                  <IconComp size={22} className="group-hover:scale-110 transition-transform" />
                </div>

                {/* Service Info */}
                <h4 className="text-base font-bold text-white mb-3 group-hover:text-accent-cyan transition-colors">
                  {svc.title}
                </h4>
                
                <p className="text-xs text-gray-400 font-sans leading-relaxed flex-grow">
                  {svc.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
