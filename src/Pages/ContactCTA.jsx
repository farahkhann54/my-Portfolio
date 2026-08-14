import React from 'react';
import { Github, Mail, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';


const ContactCTA = () => {
  return (
    <div className="bg-[#050505] py-12 px-6 flex justify-center items-center overflow-hidden">
      
      {/* 1. Scaled down from max-w-4xl to max-w-2xl */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-2xl w-full bg-[#0d0d0d] border border-white/10 rounded-[2rem] p-8 md:p-12 text-center relative overflow-hidden group shadow-2xl"
      >
        {/* Compressed Glow Effects */}
        <div className="absolute -top-12 -right-12 w-32 h-32 bg-indigo-600/10 blur-[60px] rounded-full group-hover:bg-indigo-500/20 transition-all duration-700"></div>

        {/* Status Badge - Reduced Size */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/5 border border-indigo-500/10 text-indigo-400 text-[9px] font-bold uppercase tracking-[0.2em] mb-6">
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-indigo-500"></span>
          </span>
          Let's Talk
        </div>

        <h2 className="text-white text-2xl md:text-3xl font-bold mb-4 tracking-tight">
          Interested in <span className="text-indigo-400">Collaborating?</span>
        </h2>
        
        <p className="text-gray-500 text-sm md:text-base mb-8 max-w-md mx-auto leading-relaxed">
          I'm currently open to new opportunities and projects. Let's create something amazing together.
        </p>

        {/* Buttons Group - Smaller Padding & Text */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
          
          <motion.a
            href="mailto:farahkhann7382@gmail.com"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full sm:w-auto px-7 py-3 bg-indigo-600 text-white text-sm font-bold rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-indigo-900/20"
          >
            <Mail className="w-4 h-4" />
            Get In Touch
          </motion.a>

          <motion.a
            href="#projects"
            whileHover={{ backgroundColor: "rgba(255,255,255,0.05)" }}
            whileTap={{ scale: 0.98 }}
            className="w-full sm:w-auto px-7 py-3 bg-transparent border border-white/10 text-white text-sm font-bold rounded-xl flex items-center justify-center gap-2 transition-all"
          >
            <Github className="w-4 h-4 text-gray-400" />
            Projects
          </motion.a>

        </div>

      </motion.div>
    </div>
  );
};

export default ContactCTA;
