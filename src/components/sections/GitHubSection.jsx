import React from 'react';
import { githubStats } from '../../data/portfolioData';
import { GitPullRequest, GitFork, Star, Eye, Calendar, Terminal } from 'lucide-react';
import { motion } from 'framer-motion';

// Generate mock contribution graph days
const generateContributionDays = () => {
  const days = [];
  const levels = [0, 0, 1, 0, 2, 0, 1, 3, 0, 1, 4, 2, 1, 3, 0, 0, 2, 0, 1, 2, 3];
  
  // Create ~160 cells (approx 23 weeks) for space savings on mobile/tablet
  for (let i = 0; i < 161; i++) {
    const randomLevel = levels[Math.floor(Math.random() * levels.length)];
    days.push(randomLevel);
  }
  return days;
};

export const GitHubSection = () => {
  const contributionDays = generateContributionDays();

  // Map levels to tailwind green/indigo tones
  const colorMap = {
    0: 'bg-white/[0.02]',
    1: 'bg-emerald-900/30',
    2: 'bg-emerald-800/60',
    3: 'bg-emerald-500/80',
    4: 'bg-emerald-400 text-black'
  };

  return (
    <section id="github" className="relative py-24 px-6 bg-dark-300">
      <div className="max-w-7xl mx-auto relative z-10 font-outfit">
        
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-xs uppercase tracking-widest font-black text-accent-cyan mb-2">Open Source</h2>
          <h3 className="text-3xl md:text-5xl font-black text-white">GitHub Contributions</h3>
          <div className="w-16 h-1 bg-gradient-to-r from-accent-cyan to-primary mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-6xl mx-auto">
          
          {/* Left Block: Stats & Language bars */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            
            {/* Main Stats Card */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-panel p-6 rounded-2xl glow-border"
            >
              <div className="flex items-center gap-3 mb-6">
                <Terminal className="text-accent-cyan" size={20} />
                <h4 className="text-base font-bold text-white uppercase tracking-wider">
                  @{githubStats.username} Stats
                </h4>
              </div>

              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between border-b border-white/5 pb-2">
                  <span className="text-xs text-gray-400">Total Contributions</span>
                  <span className="text-sm font-bold text-white">{githubStats.totalContributions}</span>
                </div>
                <div className="flex items-center justify-between border-b border-white/5 pb-2">
                  <span className="text-xs text-gray-400">Stars Gathered</span>
                  <span className="text-sm font-bold text-white">{githubStats.stars}</span>
                </div>
                <div className="flex items-center justify-between border-b border-white/5 pb-2">
                  <span className="text-xs text-gray-400">Repositories</span>
                  <span className="text-sm font-bold text-white">{githubStats.repositories.length}+</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-400">Main Focus</span>
                  <span className="text-xs font-bold text-accent-cyan uppercase bg-accent-cyan/10 px-2.5 py-0.5 rounded-full">Python / React</span>
                </div>
              </div>
            </motion.div>

            {/* Language Breakdown */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="glass-panel p-6 rounded-2xl border border-white/5"
            >
              <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Top Languages</h4>
              <div className="flex flex-col gap-4">
                {[
                  { name: "Python", percent: 45, color: "bg-accent-cyan" },
                  { name: "JavaScript / TypeScript", percent: 35, color: "bg-primary" },
                  { name: "CSS / Tailwind", percent: 15, color: "bg-accent-purple" },
                  { name: "Other", percent: 5, color: "bg-gray-700" }
                ].map((lang, idx) => (
                  <div key={idx} className="flex flex-col gap-1.5 font-sans">
                    <div className="flex justify-between text-xs font-semibold text-gray-400">
                      <span>{lang.name}</span>
                      <span>{lang.percent}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <div className={`h-full ${lang.color}`} style={{ width: `${lang.percent}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

          </div>

          {/* Right Block: Contribution Calendar & Repos */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            
            {/* Stylized Calendar Grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-panel p-6 rounded-2xl glow-border flex flex-col items-start"
            >
              <div className="flex items-center gap-2 mb-4 w-full justify-between">
                <div className="flex items-center gap-2">
                  <Calendar className="text-accent-cyan" size={16} />
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                    Contribution Board
                  </h4>
                </div>
                <span className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Past 6 Months</span>
              </div>

              {/* Grid Wrapper */}
              <div className="w-full overflow-x-auto scrollbar-thin pb-2">
                <div className="grid grid-flow-col grid-rows-7 gap-[3px] w-[600px] sm:w-full">
                  {contributionDays.map((level, idx) => (
                    <div
                      key={idx}
                      className={`aspect-square w-3.5 h-3.5 rounded-[2px] transition-all hover:scale-125 ${colorMap[level]}`}
                      title={`${level} activity units`}
                    />
                  ))}
                </div>
              </div>

              {/* Grid Legend */}
              <div className="flex items-center gap-1.5 text-[9px] text-gray-500 font-sans mt-3 self-end">
                <span>Less</span>
                <div className="w-2.5 h-2.5 rounded-[1px] bg-white/[0.02]" />
                <div className="w-2.5 h-2.5 rounded-[1px] bg-emerald-900/30" />
                <div className="w-2.5 h-2.5 rounded-[1px] bg-emerald-800/60" />
                <div className="w-2.5 h-2.5 rounded-[1px] bg-emerald-500/80" />
                <div className="w-2.5 h-2.5 rounded-[1px] bg-emerald-400" />
                <span>More</span>
              </div>
            </motion.div>

            {/* Repositories List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {githubStats.repositories.map((repo, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="glass-panel p-5 rounded-xl border border-white/5 hover:border-primary/20 transition-all hover:shadow-lg hover:shadow-primary/5 flex flex-col justify-between"
                >
                  <div>
                    <h5 className="text-sm font-bold text-white mb-1.5 font-mono">
                      {repo.name}
                    </h5>
                    <p className="text-xs text-gray-400 font-sans leading-relaxed mb-4">
                      {repo.desc}
                    </p>
                  </div>

                  <div className="flex items-center justify-between mt-auto pt-3 border-t border-white/5 font-sans">
                    <span className="text-[10px] text-accent-cyan font-bold uppercase">{repo.language}</span>
                    <div className="flex gap-3 text-[10px] text-gray-500 font-semibold">
                      <span className="flex items-center gap-1">
                        <Star size={10} />
                        {repo.stars}
                      </span>
                      <span className="flex items-center gap-1">
                        <GitFork size={10} />
                        {repo.forks}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
