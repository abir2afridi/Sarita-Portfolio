import React from 'react';
import { motion } from 'framer-motion';

interface SectionLayoutProps {
  id: string;
  title: string;
  children: React.ReactNode;
  scrollToSection: (id: string) => void;
  className?: string;
}

const SectionLayout: React.FC<SectionLayoutProps> = ({ id, title, children, className = "" }) => {
  return (
    <section id={id} className={`min-h-screen w-full flex flex-col justify-center p-8 md:p-12 lg:p-20 relative bg-gray-100 ${className}`}>
        <div className="max-w-5xl mx-auto w-full">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="flex items-center gap-4 mb-12"
            >
                <div className="h-1 w-12 bg-dark"></div>
                <h2 className="text-4xl md:text-5xl font-black text-dark uppercase tracking-tighter">{title}</h2>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              {children}
            </motion.div>
        </div>
    </section>
  );
};

export default SectionLayout;