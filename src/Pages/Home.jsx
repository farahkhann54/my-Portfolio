import React from 'react'
import { PiGithubLogoThin, PiLinkedinLogoThin } from "react-icons/pi";
import '../index.css'; 
import { motion } from 'framer-motion';

const Home = () => {
  // Animation Variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  return (
    <div className='grid grid-cols-1 lg:grid-cols-2 min-h-screen w-full bg-black text-white overflow-x-hidden'>
      
      {/* ------- Left Side ------- */}
      <motion.div 
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className='flex flex-col items-center lg:items-start justify-center px-6 lg:pl-24 py-10'
      >
        <motion.h1 variants={fadeInUp} className='text-sm font-bold tracking-widest mb-2 opacity-80'>
          👋😊 HELLO, I AM
        </motion.h1>

        <motion.h1 
          variants={fadeInUp}
          whileHover={{ x: 10 }}
          className='text-5xl md:text-7xl font-bold text-indigo-500 mb-4 cursor-default'
        >
          Farah Khan
        </motion.h1>

        <motion.div variants={fadeInUp} className='mb-6 w-fit'>
          <h1 className='text-2xl md:text-5xl font-bold typewriter'>
            Frontend Web Developer
          </h1>
        </motion.div>

        <motion.p 
          variants={fadeInUp}
          className='max-w-md lg:text-left text-center mb-8 text-gray-400 leading-relaxed text-lg'
        >
          Passionate MERN Stack Developer specializing in building exceptional digital experiences. 
          I create scalable web applications using modern technologies.
        </motion.p>

        {/* Social Links */}
        <motion.div variants={fadeInUp} className='flex gap-5'>
          <motion.a 
            whileHover={{ y: -5, backgroundColor: "#4f46e5" }}
            href="#" 
            className='h-12 w-12 border flex items-center justify-center rounded border-gray-700 bg-gray-950 transition-colors duration-300'
          >
            <PiGithubLogoThin size={28} />
          </motion.a>
          <motion.a 
            whileHover={{ y: -5, backgroundColor: "#2563eb" }}
            href="#" 
            className='h-12 w-12 border flex items-center justify-center rounded border-gray-700 bg-gray-950 transition-colors duration-300'
          >
            <PiLinkedinLogoThin size={28} />
          </motion.a>
        </motion.div>
      </motion.div>
      

      {/* ------- Right Side ------- */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className='flex items-center justify-center p-10'
      >
        <div className='relative'>
          
          {/* Profile picture with existing Float CSS */}
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className='h-[400px] w-[280px] md:h-[500px] md:w-[350px] rounded-xl flex items-center justify-center float-slow'
          >
            <img 
              src="https://i.pinimg.com/736x/55/93/59/559359b44d3a314c6fbc0072d3185c8d.jpg" 
              alt="Farah Khan" 
              className='h-full w-full object-cover rounded-xl border-8 border-gray-800 shadow-[0_20px_50px_rgba(79,70,229,0.2)]'
            />
          </motion.div>

          {/* Floating Emojis pinned to image */}
          <motion.div 
            drag
            dragConstraints={{ top: 0, left: 0, right: 0, bottom: 0 }}
            whileHover={{ scale: 1.2 }}
            className='h-14 w-14 bg-gray-800/90 absolute -top-5 -right-5 rounded-full text-2xl flex items-center justify-center float-mid border border-gray-600 shadow-xl cursor-grab active:cursor-grabbing'
          >
            🚀
          </motion.div>

          <motion.div 
            drag
            dragConstraints={{ top: 0, left: 0, right: 0, bottom: 0 }}
            whileHover={{ scale: 1.2 }}
            className='h-14 w-14 bg-gray-800/90 absolute -bottom-5 -left-5 rounded-full text-2xl flex items-center justify-center float-mid border border-gray-600 shadow-xl cursor-grab active:cursor-grabbing'
            style={{ animationDelay: '1s' }}
          >
            ⚡
          </motion.div>
        </div>
      </motion.div>
    </div>
  )
}

export default Home