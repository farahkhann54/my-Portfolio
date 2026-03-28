import React, { useEffect } from 'react';
import { useMotionValue, useTransform, animate } from 'framer-motion';
import { motion } from 'framer-motion';


// --- Smart Counter Component ---
const SmartNumber = ({ value }) => {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));
  const numericValue = parseInt(value);

  useEffect(() => {
    const animation = animate(count, numericValue, { 
      duration: 2, 
      ease: [0.16, 1, 0.3, 1] // Professional out-expo easing
    });
    return animation.stop;
  }, [numericValue, count]);

  return <motion.span>{rounded}</motion.span>;
};

const StatsSection = () => {
  const stats = [
    { icon: "🚀", count: "5", suffix: "+", label: "Years Experience" },
    { icon: "💼", count: "50", suffix: "+", label: "Projects Done" },
    { icon: "⚡", count: "15", suffix: "+", label: "Tech Mastered" },
    { icon: "😊", count: "25", suffix: "+", label: "Happy Clients" },
  ];

  // Container variant for staggering children
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 20 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      y: 0, 
      transition: { duration: 0.5, ease: "easeOut" } 
    }
  };

  return (
    <div className="bg-[#050505] py-16 px-6">
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8"
      >
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            whileHover={{ 
              y: -8, 
              backgroundColor: "rgba(255, 255, 255, 0.02)",
              borderColor: "rgba(99, 102, 241, 0.4)" 
            }}
            className="relative bg-[#0d0d0d] border border-white/5 rounded-[2rem] p-6 md:p-10 flex flex-col items-center text-center group transition-all duration-300"
          >
            {/* Hover Glow Effect */}
            <div className="absolute inset-0 bg-indigo-500/5 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            {/* Icon - Smart rotation on hover */}
            <div className="text-3xl md:text-5xl mb-5 transform group-hover:rotate-[15deg] group-hover:scale-110 transition-all duration-500">
              {stat.icon}
            </div>
            
            {/* Animated Count */}
            <div className="flex items-baseline text-white font-black text-3xl md:text-5xl mb-2">
              <SmartNumber value={stat.count} />
              <span className="text-indigo-500 ml-1">{stat.suffix}</span>
            </div>
            
            {/* Label - High-end typography */}
            <p className="text-gray-500 text-[10px] md:text-xs font-bold uppercase tracking-[0.3em] leading-tight">
              {stat.label}
            </p>

            {/* Bottom Accent Bar */}
            <motion.div 
              className="absolute bottom-4 w-2 h-1 bg-indigo-500 rounded-full group-hover:w-12 transition-all duration-500"
            />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default StatsSection;