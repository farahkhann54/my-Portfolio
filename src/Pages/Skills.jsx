import React from 'react';
import { FaReact, FaJs, FaHtml5, FaCss3Alt } from 'react-icons/fa';
import { motion } from 'framer-motion';


const Skills = () => {
  const mySkills = [
    { name: "React.js", level: "95%", icon: <FaReact />, color: "text-blue-400", glow: "group-hover:shadow-blue-500/20" },
    { name: "JavaScript", level: "90%", icon: <FaJs />, color: "text-yellow-400", glow: "group-hover:shadow-yellow-500/20" },
    { name: "HTML5", level: "98%", icon: <FaHtml5 />, color: "text-orange-500", glow: "group-hover:shadow-orange-500/20" },
    { name: "CSS3", level: "85%", icon: <FaCss3Alt />, color: "text-blue-500", glow: "group-hover:shadow-blue-600/20" },
  ];

  // Container variants for staggered children
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <div className="bg-[#050505] min-h-screen text-white py-16 px-4 sm:px-10 font-sans overflow-hidden">
      
      {/* Heading Section */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="text-center mb-20"
      >
        <h2 className="text-sm uppercase tracking-[0.4em] text-indigo-500 font-semibold mb-2">My Talent</h2>
        <h1 className="text-4xl md:text-6xl font-bold mb-6">Skills & Expertise</h1>
        <div className="w-16 h-1 bg-indigo-600 mx-auto rounded-full"></div>
      </motion.div>

      {/* Skills Grid */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-6xl mx-auto"
      >
        {mySkills.map((skill, index) => (
          <motion.div 
            key={index} 
            variants={itemVariants}
            whileHover={{ y: -5 }}
            className={`group bg-[#0d0d0d] p-6 md:p-8 rounded-3xl border border-white/5 transition-all duration-500 hover:border-indigo-500/30 hover:shadow-2xl ${skill.glow}`}
          >
            
            {/* Header: Icon + Info */}
            <div className="flex justify-between items-start mb-8">
              <div className="flex items-center gap-5">
                <div className={`text-5xl ${skill.color} transition-transform duration-700 group-hover:rotate-[360deg] ease-in-out`}>
                  {skill.icon}
                </div>
                <div>
                  <h3 className="text-xl md:text-2xl font-bold tracking-tight">{skill.name}</h3>
                  <p className="text-gray-500 text-[10px] uppercase tracking-widest mt-1">Expertise Level</p>
                </div>
              </div>
              <div className="text-right">
                <span className="text-2xl font-black text-indigo-500/80 group-hover:text-indigo-400 transition-colors">
                  {skill.level}
                </span>
              </div>
            </div>

            {/* Progress Bar Container */}
            <div className="relative w-full bg-white/5 h-2.5 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                whileInView={{ width: skill.level }}
                transition={{ duration: 1.5, ease: "anticipate", delay: 0.2 }}
                viewport={{ once: true }}
                className="absolute top-0 left-0 bg-gradient-to-r from-indigo-600 to-blue-400 h-full rounded-full"
              >
                {/* Glossy overlay */}
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-white/20 to-transparent" />
              </motion.div>
            </div>

            {/* Footer Text: Reveal on Hover */}
            <motion.p className="mt-6 text-gray-500 text-sm leading-relaxed line-clamp-2 group-hover:text-gray-300 transition-colors duration-300">
              Specialized in building high-performance, accessible, and scalable user interfaces using modern {skill.name} patterns.
            </motion.p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default Skills;