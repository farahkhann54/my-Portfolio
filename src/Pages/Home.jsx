import React from 'react'
import { PiGithubLogoThin, PiLinkedinLogoThin } from "react-icons/pi";
import { ArrowRight, Code2, Database, Layers3, Smartphone } from 'lucide-react';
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
        <motion.div variants={fadeInUp} className='hero-availability'>
          <span /> Available for opportunities
        </motion.div>

        <motion.h1 
          variants={fadeInUp}
          whileHover={{ x: 10 }}
          className='hero-name text-5xl md:text-7xl font-bold mb-4 cursor-default'
        >
          Farah Khan
        </motion.h1>

        <motion.div variants={fadeInUp} className='mb-6 w-fit'>
          <h1 className='text-2xl md:text-5xl font-bold typewriter'>
            Frontend-Focused Full Stack Developer
          </h1>
        </motion.div>

        <motion.p 
          variants={fadeInUp}
          className='max-w-xl lg:text-left text-center mb-8 text-gray-400 leading-relaxed text-lg'
        >
          I build responsive web and mobile experiences with React, Next.js, and React Native,
          with practical backend exposure in Django, PostgreSQL, and REST APIs.
        </motion.p>

        <motion.div variants={fadeInUp} className="hero-actions">
          <a href="#projects" className="primary-action">View my work <ArrowRight size={18} /></a>
          <a href="mailto:farahkhann7382@gmail.com" className="secondary-action">Let&apos;s talk</a>
        </motion.div>

        {/* Social Links */}
        <motion.div variants={fadeInUp} className='flex gap-4 mt-7'>
          <motion.a 
            whileHover={{ y: -5, backgroundColor: "#4f46e5" }}
            href="https://github.com/farahkhann54"
            target="_blank"
            rel="noreferrer"
            aria-label="Farah Khan on GitHub"
            className='h-12 w-12 border flex items-center justify-center rounded border-gray-700 bg-gray-950 transition-colors duration-300'
          >
            <PiGithubLogoThin size={28} />
          </motion.a>
          <motion.a 
            whileHover={{ y: -5, backgroundColor: "#2563eb" }}
            href="https://www.linkedin.com/in/farah-khan-793a99392/"
            target="_blank"
            rel="noreferrer"
            aria-label="Farah Khan on LinkedIn"
            className='h-12 w-12 border flex items-center justify-center rounded border-gray-700 bg-gray-950 transition-colors duration-300'
          >
            <PiLinkedinLogoThin size={28} />
          </motion.a>
        </motion.div>
      </motion.div>
      

      {/* ------- Right Side: Technology Console ------- */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className='flex items-center justify-center p-6 lg:p-10'
      >
        <div className="tech-console float-slow">
          <div className="console-bar">
            <div><i /><i /><i /></div>
            <span>farah.dev</span>
            <span className="console-live">● LIVE</span>
          </div>
          <div className="console-body">
            <div className="console-kicker">FRONTEND-FOCUSED</div>
            <h2>Building digital products that feel <span>fast & intuitive.</span></h2>
            <div className="console-code">
              <p><b>const</b> developer = {'{'}</p>
              <p>&nbsp;&nbsp;name: <em>&apos;Farah Khan&apos;</em>,</p>
              <p>&nbsp;&nbsp;focus: <em>&apos;Frontend & Mobile&apos;</em>,</p>
              <p>&nbsp;&nbsp;learning: <em>&apos;Backend&apos;</em></p>
              <p>{'};'}</p>
            </div>
            <div className="console-stack">
              <span><Code2 /> React.js</span>
              <span><Layers3 /> Next.js</span>
              <span><Smartphone /> React Native</span>
              <span><Database /> Django</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default Home
