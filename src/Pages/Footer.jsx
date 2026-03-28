import React from 'react';
import { motion } from 'framer-motion';


const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0a0a0a] border-t border-gray-800/50 py-8 px-6">
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        /* Changed flex-row to flex-col on mobile, md:flex-row on desktop */
        className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 md:gap-4"
      >
        {/* Left Side: Copyright */}
        <p className="text-gray-500 text-sm font-medium tracking-tight text-center md:text-left">
          © {currentYear} <span className="text-gray-300">Farah Khan™</span>. All Rights Reserved.
        </p>

        {/* Right Side: Quick Links - Adjusted gap for mobile */}
        <div className="flex items-center gap-6 md:gap-8">
          {['Home', 'Services', 'Contact'].map((item) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase()}`}
              whileHover={{ color: '#3b82f6', y: -2 }}
              className="text-gray-500 hover:text-blue-500 text-sm font-semibold transition-colors duration-300"
            >
              {item}
            </motion.a>
          ))}
        </div>
      </motion.div>
    </footer>
  );
};

export default Footer;