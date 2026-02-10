import React from 'react';
import { motion } from 'framer-motion';
import { Scale, HeartHandshake } from 'lucide-react';

export const CallToAction: React.FC = () => {
  return (
    <section className="min-h-screen bg-slate-950 flex flex-col justify-center items-center py-24 px-6 relative overflow-hidden">
      
      {/* Texture */}
      <div className="absolute inset-0 z-0 opacity-20">
         <img src="https://picsum.photos/1920/1080?grayscale" alt="University Texture" className="w-full h-full object-cover" />
         <div className="absolute inset-0 bg-slate-950/90"></div>
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <div className="flex justify-center mb-6">
            <Scale className="w-16 h-16 text-slate-300" />
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 tracking-tight">
            THE LAW IS THE <br/>
            ARCHITECTURE OF SOCIETY.
          </h2>
          <p className="text-2xl text-slate-400 serif italic">
            Help us renovate it.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="bg-slate-900/80 backdrop-blur-md p-10 rounded-xl border border-slate-800 shadow-2xl"
        >
          <p className="text-lg text-slate-300 leading-relaxed mb-8">
            The friction we are fighting is fundamentally legal. It is buried in deeds, zoning ordinances, and municipal codes. 
            You are at Yale because you understand that the law is a tool. It can be a weapon of exclusion, or a shelter for the many.
          </p>
          
          <div className="mb-10">
             <h3 className="text-xl font-bold text-white mb-2">Our Ask</h3>
             <p className="text-slate-400">
               We are seeking pro bono legal partners to help InfoScout navigate the very complexities we are trying to streamline for others.
             </p>
          </div>

          <button className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white transition-all duration-200 bg-white/10 font-pj rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900 hover:bg-white/20 border border-white/20">
            <HeartHandshake className="w-6 h-6 mr-3 text-teal-400 group-hover:scale-110 transition-transform" />
            PARTNER WITH INFOSCOUT
            <div className="absolute -inset-3 rounded-full bg-teal-400 opacity-20 group-hover:opacity-40 blur-lg transition-opacity duration-200" />
          </button>
        </motion.div>

        <footer className="mt-24 text-slate-600 text-sm">
          <p>© 2024 InfoScout. Built for the Yale Law School Community.</p>
        </footer>
      </div>
    </section>
  );
};