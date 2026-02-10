import React from 'react';
import { motion } from 'framer-motion';

export const ThePivot: React.FC = () => {
  return (
    <section className="h-[80vh] bg-black flex flex-col justify-center items-center relative overflow-hidden px-6">
      {/* The Electric Line */}
      <motion.div
        className="absolute w-full h-1 bg-cyan-500 shadow-[0_0_20px_rgba(6,182,212,0.8)]"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
      />
      
      <div className="relative z-10 text-center bg-black/80 p-8 backdrop-blur-sm">
        <motion.h2
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-4xl md:text-6xl font-bold text-white tracking-tighter mb-4"
        >
          THEY MISSED THE FOURTH LEVER
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1 }}
          className="text-xl md:text-2xl text-cyan-400 font-mono mt-4"
        >
          The constraint is TIME.
        </motion.p>
      </div>
    </section>
  );
};