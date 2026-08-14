import React from 'react';
import { BriefcaseBusiness, Building2, ChartNoAxesCombined, Globe, ShoppingCart, Store } from 'lucide-react';
import { motion } from 'framer-motion';

const projects = [
  {
    title: 'NexSaaS', icon: <Globe className="w-11 h-11 text-blue-400" />,
    desc: 'Responsive SaaS dashboards and customer workflows built at Enigmatix. I worked primarily on the frontend and contributed to selected Django API and PostgreSQL tasks under team guidance.',
    features: ['Dashboard workflows', 'API integration', 'Authentication and subscriptions'],
    tech: ['React.js', 'Next.js', 'Django', 'PostgreSQL'], color: 'from-blue-500/20',
  },
  {
    title: 'Office Management System', icon: <Building2 className="w-11 h-11 text-purple-400" />,
    desc: 'An internal operations platform covering attendance, leave management, task assignment, role-based access, notifications, and reporting.',
    features: ['Employee attendance', 'Role-based dashboard', 'Reports and activity logs'],
    tech: ['React.js', 'Next.js', 'REST APIs'], color: 'from-purple-500/20',
  },
  {
    title: 'B2B MarketHub', icon: <BriefcaseBusiness className="w-11 h-11 text-cyan-400" />,
    desc: 'A responsive marketplace experience connecting businesses and suppliers through product, supplier, order, authentication, search, and filtering workflows.',
    features: ['Buyer and seller roles', 'Product discovery', 'Order workflows'],
    tech: ['React.js', 'Next.js', 'Responsive UI'], color: 'from-cyan-500/20',
  },
  {
    title: 'E-Commerce Application', icon: <ShoppingCart className="w-11 h-11 text-orange-400" />,
    desc: 'A responsive storefront with product listings, details, cart flows, Firebase authentication, and dynamic Firestore product data.',
    features: ['Product and cart screens', 'Secure authentication', 'Firestore data'],
    tech: ['React.js', 'Firebase', 'Firestore'], color: 'from-orange-500/20',
  },
  {
    title: 'Expensify', icon: <ChartNoAxesCombined className="w-11 h-11 text-green-400" />,
    desc: 'A component-based expense tracker supporting create, update, delete, authentication, and real-time data updates.',
    features: ['Expense management', 'Real-time updates', 'Component architecture'],
    tech: ['React.js', 'Firebase', 'JavaScript'], color: 'from-green-500/20',
  },
  {
    title: 'Portfolio Website', icon: <Store className="w-11 h-11 text-pink-400" />,
    desc: 'A responsive personal portfolio designed to present my experience, projects, skills, and contact details through an accessible interactive interface.',
    features: ['Responsive layout', 'Interactive sections', 'Performance-focused UI'],
    tech: ['React.js', 'Tailwind CSS', 'Framer Motion'], color: 'from-pink-500/20',
  },
];

const FrontendProjects = () => (
  <section id="projects" className="bg-[#050505] py-24 px-6 font-sans">
    <motion.div initial={{ opacity: 0, y: -20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
      <h2 className="text-indigo-500 font-mono text-xs tracking-[0.5em] uppercase mb-3">Portfolio</h2>
      <h1 className="text-white text-4xl md:text-6xl font-bold mb-6 tracking-tight">Selected Projects</h1>
      <div className="w-16 h-1 bg-indigo-600 mx-auto rounded-full" />
    </motion.div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 max-w-7xl mx-auto">
      {projects.map((project, index) => (
        <motion.article key={project.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: index * 0.08 }} viewport={{ once: true }} whileHover={{ y: -8 }} className="group bg-[#0d0d0d] rounded-[2.5rem] border border-white/5 overflow-hidden flex flex-col hover:border-indigo-500/30 transition-all">
          <div className={`h-40 bg-gradient-to-br ${project.color} to-transparent flex items-center justify-center`}>
            <div className="bg-black/20 p-6 rounded-3xl border border-white/5 group-hover:scale-110 transition-transform">{project.icon}</div>
          </div>
          <div className="p-8 flex flex-col flex-grow">
            <h3 className="text-white text-2xl font-bold group-hover:text-indigo-400 transition-colors">{project.title}</h3>
            <p className="text-gray-400 text-sm my-5 leading-relaxed">{project.desc}</p>
            <div className="space-y-2 mb-7">
              {project.features.map((feature) => <div key={feature} className="flex items-center gap-3"><span className="w-1 h-1 bg-indigo-500 rounded-full" /><span className="text-gray-400 text-xs">{feature}</span></div>)}
            </div>
            <div className="mt-auto flex flex-wrap gap-2 pt-5 border-t border-white/5">
              {project.tech.map((tech) => <span key={tech} className="px-3 py-1 bg-indigo-500/5 text-indigo-300/80 text-[10px] font-bold uppercase rounded-lg border border-indigo-500/10">{tech}</span>)}
            </div>
          </div>
        </motion.article>
      ))}
    </div>
  </section>
);

export default FrontendProjects;
