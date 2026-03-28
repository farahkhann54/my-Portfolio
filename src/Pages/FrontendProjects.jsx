import React from 'react';
// Removed unused import
import { Globe, Palette, Layout, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';


const FrontendProjects = () => {
  const projects = [
    {
      title: "OMS B2B Platform",
      year: "2024",
      status: "Completed",
      desc: "Comprehensive Order Management System for B2B operations with inventory tracking and automated workflows.",
      features: ["Real-time order tracking", "Supplier management", "Inventory automation"],
      tech: ["Next.js", "Tailwind CSS", "Redux"],
      icon: <Globe className="w-10 h-10 md:w-12 md:h-12 text-blue-400" />,
      color: "from-blue-500/20"
    },
    {
      title: "Refocusai",
      year: "2023",
      status: "Completed",
      desc: "AI-powered productivity platform that helps users refocus and optimize their workflow using modern UI/UX.",
      features: ["AI focus tracking", "Productivity analytics", "Smart notifications"],
      tech: ["React.js", "TypeScript", "Framer Motion"],
      icon: <Layout className="w-10 h-10 md:w-12 md:h-12 text-purple-400" />,
      color: "from-purple-500/20"
    },
    {
      title: "5Buckcharlie",
      year: "2023",
      status: "Completed",
      desc: "Modern e-commerce platform with dynamic pricing, product catalog management, and seamless checkout.",
      features: ["Dynamic pricing engine", "Catalog management", "Secure payment"],
      tech: ["React.js", "Redux Toolkit", "Stripe"],
      icon: <Palette className="w-10 h-10 md:w-12 md:h-12 text-orange-400" />,
      color: "from-orange-500/20"
    }
  ];

  return (
    <div className="bg-[#050505] min-h-screen py-24 px-6 font-sans">
      {/* Smart Heading */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-20"
      >
        <h2 className="text-indigo-500 font-mono text-xs tracking-[0.5em] uppercase mb-3">Portfolio</h2>
        <h1 className="text-white text-4xl md:text-6xl font-bold mb-6 tracking-tight">Featured Projects</h1>
        <div className="w-16 h-1 bg-indigo-600 mx-auto rounded-full"></div>
      </motion.div>

      {/* Projects Grid: Smart Responsive Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-7xl mx-auto">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
            viewport={{ once: true }}
            whileHover={{ y: -10 }}
            className="group bg-[#0d0d0d] rounded-[2.5rem] border border-white/5 overflow-hidden flex flex-col transition-all duration-500 hover:border-indigo-500/30 hover:shadow-[0_20px_40px_-15px_rgba(79,70,229,0.2)]"
          >
            {/* Visual Header */}
            <div className={`h-48 md:h-56 bg-gradient-to-br ${project.color} to-transparent flex items-center justify-center relative p-8`}>
              {/* Year & Status Badges */}
              <div className="absolute top-6 left-6 flex items-center gap-2">
                 <span className="bg-white/5 backdrop-blur-md text-[10px] text-gray-300 px-3 py-1 rounded-full border border-white/10">
                  {project.year}
                </span>
              </div>
              
              <div className="bg-black/20 backdrop-blur-xl p-6 rounded-3xl border border-white/5 group-hover:scale-110 transition-transform duration-700">
                {project.icon}
              </div>

              {/* External Link Icon - Smart Reveal */}
              <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all duration-300">
                <ArrowUpRight className="text-white w-6 h-6" />
              </div>
            </div>

            {/* Content Section */}
            <div className="p-8 flex flex-col flex-grow">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-white text-2xl font-bold tracking-tight group-hover:text-indigo-400 transition-colors">
                  {project.title}
                </h3>
                <span className="text-green-500 text-[9px] font-black uppercase tracking-[0.2em] border border-green-500/30 px-2 py-0.5 rounded">
                  {project.status}
                </span>
              </div>

              <p className="text-gray-500 text-sm mb-6 leading-relaxed line-clamp-3">
                {project.desc}
              </p>

              {/* Key Features: Smart Minimalist List */}
              <div className="mb-8">
                <div className="flex flex-col gap-2">
                  {project.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-1 h-1 bg-indigo-500 rounded-full" />
                      <span className="text-gray-400 text-xs font-medium">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack: Micro-Tags */}
              <div className="mt-auto flex flex-wrap gap-2 pt-6 border-t border-white/5">
                {project.tech.map((t, i) => (
                  <span key={i} className="px-3 py-1 bg-indigo-500/5 text-indigo-300/80 text-[10px] font-bold uppercase tracking-wider rounded-lg border border-indigo-500/10 transition-colors group-hover:bg-indigo-500/10">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default FrontendProjects;