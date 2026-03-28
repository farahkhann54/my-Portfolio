import React from 'react';
// import { motion } from 'framer-motion';

const JourneyCard = ({ title, company, date, description, side, tags }) => {
  return (
    <div className={`mb-16 flex justify-between items-center w-full ${side === 'right' ? 'md:flex-row-reverse' : 'md:flex-row'} flex-col`}>
      
      {/* 1. Animation Logic: Slides from side on desktop, slides up on mobile */}
      <motion.div 
        initial={{ opacity: 0, x: side === 'left' ? -50 : 50, y: 20 }}
        whileInView={{ opacity: 1, x: 0, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="w-full md:w-[44%] relative"
      >
        <div className="bg-[#0d0d0d] border border-white/5 p-6 md:p-8 rounded-[2rem] shadow-2xl hover:border-indigo-500/30 transition-all duration-500 group relative overflow-hidden">
          {/* Subtle Inner Glow */}
          <div className="absolute -top-10 -left-10 w-32 h-32 bg-indigo-500/5 blur-[50px] group-hover:bg-indigo-500/10 transition-colors" />

          <span className="text-indigo-500 font-mono text-xs font-bold tracking-widest uppercase mb-2 block">
            {date}
          </span>
          
          <h3 className="text-white text-xl md:text-2xl font-bold mb-1 group-hover:text-indigo-400 transition-colors">
            {title}
          </h3>
          
          <p className="text-gray-400 text-sm font-medium mb-4 italic">{company}</p>
          
          <p className="text-gray-500 text-sm leading-relaxed mb-6">
            {description}
          </p>

          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span key={tag} className="px-3 py-1 bg-white/[0.03] text-gray-400 text-[10px] uppercase tracking-wider font-bold rounded-lg border border-white/5 group-hover:border-indigo-500/20 transition-colors">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* The Connector Dot (Mobile: Hidden, Desktop: Shown) */}
        <motion.div 
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          className={`hidden md:flex absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-indigo-500 border-4 border-[#050505] z-10 
            ${side === 'left' ? '-right-[6.5%]' : '-left-[6.5%]'}`} 
        />
      </motion.div>

      {/* Spacers for Desktop Alignment */}
      <div className="hidden md:block md:w-[44%]"></div>
    </div>
  );
};

const ProfessionalJourney = () => {
  return (
    <div className="bg-[#050505] min-h-screen py-24 px-6 overflow-hidden">
      <div className="max-w-5xl mx-auto relative">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h2 className="text-indigo-500 font-mono text-xs tracking-[0.5em] uppercase mb-3">Roadmap</h2>
          <h1 className="text-white text-4xl md:text-5xl font-bold">Professional Journey</h1>
        </motion.div>
        
        {/* The Animated Center Line */}
        <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 top-32 bottom-0 w-[1px]">
          <motion.div 
            initial={{ height: 0 }}
            whileInView={{ height: '100%' }}
            viewport={{ once: true }}
            transition={{ duration: 2, ease: "easeInOut" }}
            className="w-full bg-gradient-to-b from-indigo-500 via-purple-500 to-transparent"
          />
        </div>

        {/* Experience List */}
        <div className="relative z-0 mt-10 md:mt-0 pl-10 md:pl-0">
          <JourneyCard 
            side="left"
            title="Senior Frontend Engineer"
            company="Enigmatix"
            date="2022 - Present"
            description="Led frontend architecture and development for enterprise-grade platforms using Next.js and modern UI/UX. Mentored a team of developers and delivered high-performance, SEO-optimized web apps."
            tags={["Next.js", "React.js", "Tailwind"]}
          />



          <JourneyCard 
            side="left"
            title="UI/UX Designer"
            company="Creative Agency"
            date="2020 - 2021"
            description="Designed intuitive user journeys and developed custom component libraries used across 10+ active projects."
            tags={["Figma", "TypeScript", "Redux", "GSAP"]}
          />
        </div>

      </div>
    </div>
  );
};

export default ProfessionalJourney;