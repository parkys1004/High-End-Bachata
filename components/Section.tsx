import React from 'react';
import { motion } from 'framer-motion';

interface SectionProps {
  id: string;
  title: string;
  children: React.ReactNode;
  delay?: number;
}

const Section: React.FC<SectionProps> = ({ id, title, children, delay = 0 }) => {
  return (
    <motion.section 
      id={id}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      className="mb-16 lg:mb-24 scroll-mt-24 relative"
    >
      <h2 className="text-2xl lg:text-3xl font-bold text-white mb-6 pb-4 border-b border-border flex items-center gap-3">
        <span className="w-2 h-6 lg:h-8 bg-accent rounded-full inline-block"></span>
        {title}
      </h2>
      <div className="text-gray-300 leading-loose">
        {children}
      </div>
    </motion.section>
  );
};

export default Section;
