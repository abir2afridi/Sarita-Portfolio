import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PERSONAL_INFO } from '../../constants';
import { motion } from 'framer-motion';

interface HeroProps {
  scrollToSection: (id: string) => void;
}

const Hero: React.FC<HeroProps> = ({ scrollToSection }) => {
  return (
    <section id="hero" className="min-h-screen w-full relative flex items-center bg-white p-6 md:p-12 lg:p-20">
      <div className="w-full max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
        
        {/* Text Content */}
        <div className="md:w-1/2 text-center md:text-left order-2 md:order-1">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-primary text-xl font-bold uppercase tracking-widest mb-2 inline-block rounded">
              Hi There!
            </span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-5xl md:text-7xl font-black text-dark mb-4 leading-tight"
          >
            I'M <span className="text-primary">SARITA</span>
          </motion.h1>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-sm font-bold bg-dark text-white inline-block px-3 py-1 mb-6 uppercase tracking-wider"
          >
            {PERSONAL_INFO.role}
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="block mb-8"
          >
            <span className="bg-gray-100 text-dark text-xs font-bold px-4 py-2 rounded-sm border-l-4 border-primary">
              READY TO HANDLE YOUR NEW PROJECT
            </span>
          </motion.div>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="text-gray-600 mb-8 max-w-md mx-auto md:mx-0 leading-relaxed"
          >
            {PERSONAL_INFO.longBio.substring(0, 150)}...
          </motion.p>

          <motion.button 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1 }}
            onClick={() => scrollToSection('about')}
            className="bg-black text-white px-8 py-3 rounded-full font-bold text-sm tracking-wide hover:bg-gray-800 transition-colors inline-flex items-center gap-2 group"
          >
            MORE ABOUT ME
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </div>

        {/* Image Content */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="md:w-1/2 flex justify-center items-center relative order-1 md:order-2"
        >
          <motion.div 
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full border-[10px] border-white shadow-2xl overflow-hidden relative z-10 bg-gray-200"
          >
             <img 
               src="https://picsum.photos/600/600?random=99" 
               alt="Sarita" 
               className="w-full h-full object-cover"
             />
          </motion.div>
          
          {/* Decorative Elements */}
          <div className="absolute -z-0 right-0 top-0 w-full h-full opacity-10 pointer-events-none">
             <div className="absolute right-10 top-10 w-20 h-20 bg-primary rounded-full blur-xl"></div>
             <div className="absolute left-10 bottom-10 w-32 h-32 bg-yellow-200 rounded-full blur-xl"></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;