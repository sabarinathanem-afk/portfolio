import React, { useState, useEffect, useRef } from 'react';
import { skillsData } from '../../data/portfolioData';
import { Search, Flame, Code, Database, Compass, Check } from 'lucide-react';
import { motion, useInView } from 'framer-motion';

// Progressive Skill Bar
const SkillBar = ({ percent, name }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (isInView) {
      setWidth(percent);
    }
  }, [isInView, percent]);

  return (
    <div className="w-full flex flex-col font-sans" ref={ref}>
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-xs font-bold text-gray-300 tracking-wide uppercase">{name}</span>
        <span className="text-xs font-semibold text-accent-cyan">{percent}%</span>
      </div>
      <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden border border-white/5 relative">
        <div
          className="h-full bg-gradient-to-r from-accent-cyan to-primary transition-all duration-1000 ease-out rounded-full"
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  );
};

export const Skills = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = ["All", "Frontend", "Backend", "Database", "Tools"];

  // Flat skills list for search
  const allSkills = skillsData.flatMap(cat => 
    cat.skills.map(s => ({ ...s, category: cat.category }))
  );

  // Filter skills
  const filteredSkills = allSkills.filter(skill => {
    const matchesCategory = activeCategory === "All" || skill.category === activeCategory;
    const matchesSearch = skill.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="skills" className="relative py-24 px-6 bg-dark-300">
      <div className="max-w-7xl mx-auto relative z-10 font-outfit">
        
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-xs uppercase tracking-widest font-black text-accent-cyan mb-2">Skills</h2>
          <h3 className="text-3xl md:text-5xl font-black text-white">Technological Toolkit</h3>
          <div className="w-16 h-1 bg-gradient-to-r from-accent-cyan to-primary mx-auto mt-4 rounded-full" />
        </div>

        {/* Filter & Search Panel */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12 glass-panel p-4 rounded-2xl max-w-4xl mx-auto">
          {/* Categories */}
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                  activeCategory === cat
                    ? 'bg-gradient-to-r from-primary to-accent-purple text-white shadow-md'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search bar */}
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search skill (e.g. React)..."
              className="w-full bg-white/5 border border-white/5 text-xs text-white pl-10 pr-4 py-2.5 rounded-xl placeholder-gray-500 focus:outline-none focus:border-primary/50 transition-colors"
            />
          </div>
        </div>

        {/* Skills Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-6xl mx-auto"
        >
          {filteredSkills.length > 0 ? (
            filteredSkills.map((skill, idx) => (
              <motion.div
                layout
                key={skill.name}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="glass-panel p-6 rounded-2xl border border-white/5 hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5 transition-all group relative overflow-hidden"
              >
                {/* Glow mouse effect inside container */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent-cyan/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center text-accent-cyan group-hover:text-primary transition-colors text-xs font-black">
                    {skill.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white uppercase tracking-wider">{skill.name}</h4>
                    <span className="text-[9px] text-gray-500 font-bold uppercase">{skill.category}</span>
                  </div>
                </div>

                <SkillBar percent={skill.percent} name={skill.name} />
              </motion.div>
            ))
          ) : (
            <div className="col-span-full text-center py-12 text-gray-500">
              No skills found matching "{searchQuery}"
            </div>
          )}
        </motion.div>

      </div>
    </section>
  );
};
