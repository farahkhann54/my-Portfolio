import React from 'react';
import { motion } from 'framer-motion';

const experiences = [
  {
    title: 'Frontend Engineer (Full-Time)',
    company: 'Enigmatix · Bahawalpur, Punjab',
    date: 'Jan 2025 — Present',
    description: 'Build production-ready React and Next.js interfaces, integrate APIs and Stripe, and optimize performance and SEO. Since October 2025, I have also contributed to selected Django, PostgreSQL, and REST API tasks alongside my frontend work.',
    tags: ['React.js', 'Next.js', 'Tailwind CSS', 'API Integration', 'Django'],
  },
  {
    title: 'Frontend Developer Intern',
    company: 'Enigmatix · Bahawalpur, Punjab',
    date: 'Jul 2024 — Jan 2025',
    description: 'Built dynamic React interfaces, integrated APIs for real-time data, improved performance and usability, and worked within an agile team workflow.',
    tags: ['React.js', 'JavaScript', 'REST APIs', 'Git'],
  },
  {
    title: 'Frontend Developer Intern',
    company: 'Code Lab · Bahawalpur, Punjab',
    date: 'Jan 2024 — Jun 2024',
    description: 'Developed responsive pages from design layouts, created reusable UI components, resolved cross-browser issues, and collaborated through Git and GitHub.',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
  },
];

const ProfessionalJourney = () => (
  <section className="bg-[#050505] py-24 px-6 overflow-hidden">
    <div className="max-w-5xl mx-auto">
      <motion.div initial={{ opacity: 0, y: -20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
        <h2 className="text-indigo-500 font-mono text-xs tracking-[0.5em] uppercase mb-3">Experience</h2>
        <h1 className="text-white text-4xl md:text-5xl font-bold">Professional Journey</h1>
      </motion.div>

      <div className="grid gap-6">
        {experiences.map((experience, index) => (
          <motion.article
            key={`${experience.company}-${experience.date}`}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55, delay: index * 0.08 }}
            className="bg-[#0d0d0d] border border-white/5 p-7 md:p-9 rounded-[2rem] hover:border-indigo-500/30 transition-colors"
          >
            <span className="text-indigo-400 font-mono text-xs font-bold tracking-widest uppercase">{experience.date}</span>
            <h3 className="text-white text-xl md:text-2xl font-bold mt-3">{experience.title}</h3>
            <p className="text-gray-400 text-sm font-medium mt-1">{experience.company}</p>
            <p className="text-gray-400 leading-relaxed mt-5">{experience.description}</p>
            <div className="flex flex-wrap gap-2 mt-6">
              {experience.tags.map((tag) => (
                <span key={tag} className="px-3 py-1 bg-indigo-500/5 text-indigo-300 text-[10px] uppercase tracking-wider font-bold rounded-lg border border-indigo-500/10">{tag}</span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

export default ProfessionalJourney;
