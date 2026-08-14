import React from 'react';
import { motion } from 'framer-motion';

const LearningSection = () => {
  const currentInterests = ["React Native", "Django REST APIs", "PostgreSQL"];

  return (
    <div className="bg-[#050505] py-12 flex items-center justify-center px-6 overflow-hidden">
      
      {/* Reduced max-width and y-offset for a "smarter" feel */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-2xl w-full relative group"
      >
        
        {/* Sharper, more concentrated glow */}
        <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500/20 to-purple-600/20 rounded-2xl blur-md opacity-0 group-hover:opacity-100 transition duration-700"></div>

        <div className="relative bg-[#0d0d0d] border border-white/10 rounded-2xl p-6 md:p-10 overflow-hidden">
          
          {/* Header Area - Tightened spacing */}
          <div className="flex items-center gap-3 mb-6">
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500/20 border border-red-500/40" />
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/20 border border-yellow-500/40" />
              <div className="w-2.5 h-2.5 rounded-full bg-green-500/20 border border-green-500/40" />
            </div>
            <div className="h-[1px] flex-1 bg-white/5" />
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
              </span>
              <span className="text-[9px] uppercase tracking-[0.3em] text-gray-500 font-bold">In Progress</span>
            </div>
          </div>

          {/* Content Body - Scaled down for "Smart" look */}
          <div className="space-y-4">
            <motion.h2 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-white text-2xl md:text-3xl font-bold tracking-tight"
            >
              Always Learning & <span className="text-indigo-400">Evolving.</span>
            </motion.h2>

            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-gray-400 text-sm md:text-base leading-relaxed max-w-lg"
            >
              Currently strengthening mobile development with React Native and building deeper backend knowledge through Django REST APIs and PostgreSQL.
            </motion.p>

            {/* Smart "Tags" - Smaller and more refined */}
            <div className="flex flex-wrap gap-2 pt-2">
              {currentInterests.map((interest, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 + (idx * 0.1) }}
                  whileHover={{ y: -2, backgroundColor: "rgba(99, 102, 241, 0.1)" }}
                  className="px-3 py-1 rounded-md border border-white/5 bg-white/[0.03] text-indigo-300 text-[11px] font-mono tracking-tighter transition-all cursor-default"
                >
                  {interest}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Decorative Corner Glow - More subtle */}
          <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-indigo-500/5 blur-[30px] rounded-full" />
        </div>
      </motion.div>
    </div>
  );
};

export default LearningSection;
