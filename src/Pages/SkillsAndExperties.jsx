import React, { useEffect } from 'react'
import { useMotionValue, useTransform, animate } from 'framer-motion'
import { motion } from 'framer-motion';

// Optimized Counter Component
const SmartNumber = ({ value }) => {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));
  const numericValue = parseInt(value);

  useEffect(() => {
    const animation = animate(count, numericValue, { 
      duration: 2, 
      ease: [0.16, 1, 0.3, 1] // Custom "out-expo" for smoother finish
    });
    return animation.stop;
  }, [numericValue, count]);

  return <motion.span>{rounded}</motion.span>;
};

const SkillsAndExperties = () => {
  const stats = [
    { number: "2", suffix: "+", label: "Years Experience" },
    { number: "6", suffix: "+", label: "Selected Projects" },
    { number: "3", suffix: "", label: "Professional Roles" }
  ];

  return (
    <div className='w-full bg-[#050505] border-y border-white/5 py-8 md:py-12'>
      <div className='max-w-6xl mx-auto px-4'>
        {/* Perfect Alignment: flex-col on mobile, flex-row on md+ */}
        <div className='flex flex-col md:flex-row items-center justify-around gap-8 md:gap-0'>
          
          {stats.map((stat, index) => (
            <React.Fragment key={index}>
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className='flex flex-col items-center text-center'
              >
                {/* Number & Suffix Alignment */}
                <div className='flex items-baseline'>
                  <span className='text-4xl md:text-5xl font-bold tracking-tight text-white'>
                    <SmartNumber value={stat.number} />
                  </span>
                  <span className='text-2xl font-bold text-indigo-500 ml-1'>
                    {stat.suffix}
                  </span>
                </div>

                {/* Subtext with wide tracking for a modern feel */}
                <p className='text-[10px] md:text-xs uppercase tracking-[0.3em] text-gray-500 mt-2 font-medium'>
                  {stat.label}
                </p>
              </motion.div>

              {/* Smart Divider: Only shows between items on desktop */}
              {index !== stats.length - 1 && (
                <div className='hidden md:block h-10 w-[1px] bg-gradient-to-b from-transparent via-gray-800 to-transparent' />
              )}
            </React.Fragment>
          ))}
          
        </div>
      </div>
    </div>
  )
}

export default SkillsAndExperties
