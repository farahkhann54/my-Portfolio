import React, { useEffect } from 'react';
import { useMotionValue, useTransform, animate } from 'framer-motion';
import { FaCode } from "react-icons/fa6";
import { TbRocket, TbTrophy } from "react-icons/tb";
import { LuUsers } from "react-icons/lu";
import { motion } from 'framer-motion';
// 1. Counter Component
const Counter = ({ value }) => {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));
  const numericValue = parseInt(value);

  useEffect(() => {
    const animation = animate(count, numericValue, { duration: 2, ease: "easeOut" });
    return animation.stop;
  }, [numericValue, count]);

  return <motion.span>{rounded}</motion.span>;
};

const About = () => {
  const fadeIn = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };

  return (
    <div className='min-h-screen bg-black flex flex-col items-center text-white py-16 md:py-24 px-6 md:px-12 font-sans overflow-hidden'>
      
      {/* Header Section */}
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeIn}
        className='flex justify-center items-center flex-col gap-4 mb-16 text-center'
      >
        <h1 className="text-4xl md:text-6xl font-bold relative inline-block">
          About Me
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: '100%' }}
            transition={{ duration: 1, delay: 0.5 }}
            className="h-1.5 bg-purple-500 mt-2 rounded-full"
          />
        </h1>
        <p className='max-w-2xl text-gray-400 text-lg md:text-xl'>
          I turn complex problems into simple, beautiful, and intuitive solutions.
        </p>
      </motion.div>

      <div className='max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-start'>
        
        {/* Left Column: Info & Expertise */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
          className='flex flex-col'
        >
          <h2 className='text-3xl md:text-4xl font-bold'>
            Hello!, I'm <span className='text-purple-500'>Farah Khan</span>
          </h2>
          <div className='space-y-6 text-gray-300 mt-6 leading-relaxed text-lg'>
            <p>
              I’m a frontend-focused developer with professional experience building responsive applications using React.js and Next.js. I also work with React Native and contribute to selected backend tasks using Python, Django, PostgreSQL, and REST APIs while continuing to deepen my backend knowledge.
            </p>
          </div>

          <h3 className='text-2xl font-bold mt-12 mb-6 border-l-4 border-purple-500 pl-4'>Areas of Expertise</h3>
          <motion.ul 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className='grid grid-cols-1 sm:grid-cols-2 gap-4'
          >
            {["Frontend Engineering (React, Next.js)", "Mobile Development (React Native)", "API Integration", "Performance & SEO"].map((skill, index) => (
              <motion.li 
                key={index}
                variants={fadeIn}
                whileHover={{ scale: 1.03, x: 5, backgroundColor: "rgba(168, 85, 247, 0.1)" }}
                className='p-4 border bg-gray-950/50 border-gray-800 rounded-xl cursor-default transition-all duration-300 list-none text-gray-200'
              >
                {skill}
              </motion.li>
            ))}
          </motion.ul>

          <motion.a
            href="mailto:farahkhann7382@gmail.com"
            whileHover={{ scale: 1.05, boxShadow: "0px 0px 25px rgba(168, 85, 247, 0.6)" }}
            whileTap={{ scale: 0.95 }}
            className='h-14 w-full sm:w-56 mt-12 bg-purple-600 hover:bg-purple-500 text-white rounded-2xl font-bold text-lg shadow-lg transition-all flex items-center justify-center'
          >
            Let&apos;s Connect
          </motion.a>
        </motion.div>

        {/* Right Column: Stats Cards */}
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className='grid grid-cols-1 sm:grid-cols-2 gap-6'
        >
          <StatCard icon={<FaCode />} count="6" suffix="+" title="Projects" desc="Selected work" />
          <StatCard icon={<TbRocket />} count="2" suffix="+" title="Experience" desc="Professional years" />
          <StatCard icon={<LuUsers />} count="3" suffix="" title="Roles" desc="Internships & full-time" />
          <StatCard icon={<TbTrophy />} count="2" suffix="" title="Focus Areas" desc="Web & mobile" />
        </motion.div>

      </div>
    </div>
  );
};

// Reusable Stat Card Component
const StatCard = ({ icon, count, suffix, title, desc }) => (
  <motion.div 
    variants={{
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    }}
    whileHover={{ y: -12, borderColor: "rgba(168, 85, 247, 0.4)" }}
    className='border border-gray-800 bg-gray-950/40 p-8 rounded-3xl flex flex-col items-center text-center backdrop-blur-md group transition-all duration-300'
  >
    <div className='text-3xl h-16 w-16 rounded-2xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center mb-6 shadow-xl shadow-purple-500/20 group-hover:rotate-12 transition-transform duration-500'>
      {icon}
    </div>
    <h1 className='text-4xl md:text-5xl font-extrabold tracking-tight'>
        <Counter value={count} />{suffix}
    </h1>
    <h2 className='text-xl font-bold mt-2 text-purple-400'>{title}</h2>
    <p className='text-gray-500 mt-1'>{desc}</p>
  </motion.div>
);

export default About;
