import React from 'react';
// import { motion } from 'framer-motion';
import '../App.css';
import { motion } from 'framer-motion';
const Technologies = () => {
  const techs = ["JavaScript", "React.js", "Next.js", "React Native", "Tailwind CSS", "Django", "PostgreSQL"];

  return (
    <div className='w-full bg-black py-16 overflow-hidden'>
      <div className='max-w-7xl mx-auto flex flex-col gap-10 items-center justify-center relative px-4'>
        
        <h1 className='text-gray-400 uppercase tracking-[0.3em] text-sm font-semibold'>
          Technologies I work with
        </h1>

        <div className='w-full relative overflow-hidden'>
          {/* Left and Right Fades for the "Glass" effect */}
          <div className="absolute left-0 top-0 w-20 md:w-40 h-full bg-gradient-to-r from-black to-transparent z-10"></div>
          <div className="absolute right-0 top-0 w-20 md:w-40 h-full bg-gradient-to-l from-black to-transparent z-10"></div>

          {/* Framer Motion Wrapper */}
          <motion.div 
            className='flex whitespace-nowrap'
            animate={{ x: [0, -1000] }} // Adjust -1000 based on total width
            transition={{ 
              repeat: Infinity, 
              duration: 20, 
              ease: "linear" 
            }}
          >
            {/* First Set */}
            <ul className='flex gap-4 md:gap-8 font-bold text-gray-300 px-4'>
              {techs.map((item, index) => (
                <li key={index} className='h-16 w-40 md:h-20 md:w-56 bg-gray-900/50 border border-gray-800 rounded-xl text-lg md:text-2xl flex items-center justify-center hover:border-indigo-500 hover:text-white transition-colors duration-300 cursor-default'>
                  {item}
                </li>
              ))}
            </ul>

            {/* Duplicated Set for Seamless Loop */}
            <ul className='flex gap-4 md:gap-8 font-bold text-gray-300 px-4'>
              {techs.map((item, index) => (
                <li key={`dup-${index}`} className='h-16 w-40 md:h-20 md:w-56 bg-gray-900/50 border border-gray-800 rounded-xl text-lg md:text-2xl flex items-center justify-center hover:border-indigo-500 hover:text-white transition-colors duration-300 cursor-default'>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Technologies;
