import React, { useEffect, useState, useRef } from 'react';
import { personalInfo } from '../../data/portfolioData';
import { GraduationCap, Award, CheckCircle2 } from 'lucide-react';
import { motion, useInView } from 'framer-motion';

// Count-up helper component
const Counter = ({ value, duration = 2 }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;
    
    let startTime = null;
    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      setCount(Math.floor(progress * value));
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    requestAnimationFrame(animate);
  }, [isInView, value, duration]);

  return <span ref={ref}>{count}</span>;
};

export const About = () => {
  return (
    <section id="about" className="relative py-24 px-6 bg-dark-200">
      <div className="max-w-7xl mx-auto relative z-10 font-outfit">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs uppercase tracking-widest font-black text-accent-cyan mb-2"
          >
            About Me
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-black text-white"
          >
            My Story & Academic Journey
          </motion.h3>
          <div className="w-16 h-1 bg-gradient-to-r from-accent-cyan to-primary mx-auto mt-4 rounded-full" />
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
          
          {/* Left Bio Card & Stats */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-panel p-8 rounded-2xl glow-border relative"
            >
              <h4 className="text-xl font-bold text-white mb-4">Professional Biography</h4>
              <p className="text-gray-400 font-sans leading-relaxed mb-6">
                {personalInfo.bio}
              </p>
              
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 border-t border-white/5">
                {[
                  { label: "Completed Projects", val: personalInfo.stats.projects, suffix: "+" },
                  { label: "Technologies Used", val: personalInfo.stats.technologies, suffix: "" },
                  { label: "Ongoing projects", val: personalInfo.stats.clients, suffix: "+" },
                  { label: "Experience Months", val: personalInfo.stats.experienceMonths, suffix: "+" }
                ].map((stat, idx) => (
                  <div key={idx} className="text-center sm:text-left">
                    <h5 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-accent-cyan to-primary mb-1">
                      <Counter value={stat.val} />{stat.suffix}
                    </h5>
                    <p className="text-[10px] text-gray-500 uppercase tracking-wider font-bold">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {personalInfo.highlights.map((highlight, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="glass-panel-light p-5 rounded-xl border border-white/5 flex gap-4 hover:border-primary/20 transition-colors"
                >
                  <CheckCircle2 className="text-accent-cyan shrink-0 mt-0.5" size={18} />
                  <div>
                    <h5 className="text-sm font-bold text-white mb-1">{highlight.title}</h5>
                    <p className="text-xs text-gray-400 font-sans leading-relaxed">{highlight.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Education Card & Photo */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            {/* Visual avatar card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative aspect-video sm:aspect-square rounded-2xl overflow-hidden group shadow-2xl shadow-black/40"
            >
              <img
                src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=800&auto=format&fit=crop"
                alt="SABARI NATHAN M rofile"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-[0.8] group-hover:brightness-[0.95]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-300 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-primary/20 backdrop-blur-md flex items-center justify-center border border-white/10 text-accent-cyan">
                  <Award size={18} />
                </span>
                <div>
                  <h4 className="text-sm font-bold text-white">SABARI NATHAN M</h4>
                  <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">B.Tech IT Student</p>
                </div>
              </div>
            </motion.div>

            {/* Education Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-panel p-6 rounded-2xl glow-border flex gap-4"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20 text-primary shrink-0">
                <GraduationCap size={24} />
              </div>
              <div className="flex flex-col">
                <span className="text-[9px] tracking-widest text-accent-cyan uppercase font-bold mb-1">
                  Active Education
                </span>
                <h4 className="text-base font-bold text-white">
                  {personalInfo.education.degree}
                </h4>
                <p className="text-xs text-gray-400 mt-0.5">
                  {personalInfo.education.institution}
                </p>
                <div className="flex items-center gap-4 mt-4">
                  <span className="text-xs font-semibold text-gray-300 bg-white/5 px-2.5 py-1 rounded-full border border-white/5">
                    {personalInfo.education.duration}
                  </span>
                  <span className="text-xs font-bold text-accent-cyan">
                    {personalInfo.education.gpa}
                  </span>
                </div>
              </div>
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
};
