import React from 'react';
import { Mail, Phone, MapPin, Send, Github, Linkedin, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';


const ContactSection = () => {
  return (
    <div className="bg-[#0a0a0a] min-h-screen py-12 md:py-20 px-4 md:px-6 font-sans">
      {/* Heading Section */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12 md:mb-16"
      >
        <h1 className="text-white text-4xl md:text-5xl font-bold mb-4">Let's Work Together</h1>
        <div className="w-20 md:w-24 h-1.5 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full mb-6"></div>
        <p className="text-gray-400 max-w-xl mx-auto text-sm md:text-base">
          Have a project in mind? I'd love to hear from you. Let's discuss how we can bring your ideas to life.
        </p>
      </motion.div>

      {/* Grid: 1 column on mobile, 2 columns on Large screens */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
        
        {/* --- Left Column: Contact Info --- */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6 md:space-y-8 order-2 lg:order-1"
        >
          <div>
            <h2 className="text-white text-xl md:text-2xl font-bold mb-4">Get in Touch</h2>
            <p className="text-gray-400 text-sm md:text-base mb-6 md:mb-8">
              I'm always open to discussing new opportunities, creative projects, or potential collaborations.
            </p>
          </div>

          <div className="space-y-4">
            <ContactInfo icon={<Mail />} title="Email" detail="farahkhann7382@gmail.com" href="mailto:farahkhann7382@gmail.com" />
            <ContactInfo icon={<Phone />} title="Phone" detail="+92 307 0215509" href="tel:+923070215509" />
            <ContactInfo icon={<MapPin />} title="Location" detail="Bahawalpur, Punjab" />
          </div>

          {/* Social Icons */}
          <div className="pt-6 md:pt-8">
            <h3 className="text-white font-bold mb-4 text-sm uppercase tracking-wider">Connect with me</h3>
            <div className="flex flex-wrap gap-3 md:gap-4">
              <SocialIcon icon={<MessageCircle />} color="hover:text-green-500" href="https://wa.me/923070215509" label="WhatsApp" />
              <SocialIcon icon={<Linkedin />} color="hover:text-blue-500" href="https://www.linkedin.com/in/farah-khan-793a99392/" label="LinkedIn" />
              <SocialIcon icon={<Github />} color="hover:text-purple-500" href="https://github.com/farahkhann54" label="GitHub" />
            </div>
          </div>
        </motion.div>

        {/* --- Right Column: Contact Form --- */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-[#111] border border-gray-800 p-6 md:p-10 rounded-3xl order-1 lg:order-2"
        >
          <h2 className="text-white text-xl md:text-2xl font-bold mb-6">Send me a message</h2>
          <form className="space-y-4" action="mailto:farahkhann7382@gmail.com" method="post" encType="text/plain">
            <div className="space-y-2">
              <label className="text-gray-400 text-[10px] md:text-xs font-bold uppercase">Full Name *</label>
              <input name="name" required type="text" placeholder="Enter your full name" className="w-full bg-[#1a1a1a] border border-gray-800 rounded-xl p-3 md:p-4 text-white focus:border-blue-500 outline-none transition-all text-sm" />
            </div>

            <div className="space-y-2">
              <label className="text-gray-400 text-[10px] md:text-xs font-bold uppercase">Email Address *</label>
              <input name="email" required type="email" placeholder="Enter your email address" className="w-full bg-[#1a1a1a] border border-gray-800 rounded-xl p-3 md:p-4 text-white focus:border-blue-500 outline-none transition-all text-sm" />
            </div>

            {/* Nested Grid: 1 col on mobile, 2 col on md+ */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-gray-400 text-[10px] md:text-xs font-bold uppercase">Phone Number</label>
                <input name="phone" type="text" placeholder="Enter phone" className="w-full bg-[#1a1a1a] border border-gray-800 rounded-xl p-3 md:p-4 text-white focus:border-blue-500 outline-none transition-all text-sm" />
              </div>
              <div className="space-y-2">
                <label className="text-gray-400 text-[10px] md:text-xs font-bold uppercase">Company (Optional)</label>
                <input name="company" type="text" placeholder="Enter company name" className="w-full bg-[#1a1a1a] border border-gray-800 rounded-xl p-3 md:p-4 text-white focus:border-blue-500 outline-none transition-all text-sm" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-gray-400 text-[10px] md:text-xs font-bold uppercase">Message *</label>
              <textarea name="message" required rows="4" placeholder="Tell me about your project..." className="w-full bg-[#1a1a1a] border border-gray-800 rounded-xl p-3 md:p-4 text-white focus:border-blue-500 outline-none transition-all resize-none text-sm"></textarea>
            </div>

            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 md:py-4 rounded-xl flex items-center justify-center gap-2 transition-colors mt-4 text-sm md:text-base"
            >
              <Send className="w-4 h-4 md:w-5 md:h-5" /> Send Message
            </motion.button>
          </form>
        </motion.div>

      </div>
    </div>
  );
};

// Helper Components
const ContactInfo = ({ icon, title, detail, href }) => (
  <div className="flex items-center gap-4 bg-[#111] p-4 md:p-5 rounded-2xl border border-gray-800 hover:border-blue-500/50 transition-all group">
    <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-blue-600/10 flex items-center justify-center text-blue-500 group-hover:scale-110 transition-transform flex-shrink-0">
      {React.cloneElement(icon, { size: 20 })}
    </div>
    <div className="min-w-0">
      <h4 className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">{title}</h4>
      {href ? <a href={href} className="text-white font-medium text-sm md:text-base truncate hover:text-blue-400">{detail}</a> : <p className="text-white font-medium text-sm md:text-base truncate">{detail}</p>}
    </div>
  </div>
);

const SocialIcon = ({ icon, color, href, label }) => (
  <a href={href} target="_blank" rel="noreferrer" aria-label={label} className={`w-10 h-10 md:w-12 md:h-12 rounded-xl bg-[#111] border border-gray-800 flex items-center justify-center text-gray-400 cursor-pointer transition-all ${color} hover:border-current flex-shrink-0`}>
    {React.cloneElement(icon, { size: 20 })}
  </a>
);

export default ContactSection;
