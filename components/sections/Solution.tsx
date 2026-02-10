import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight } from 'lucide-react';

const benefits = [
  "Faster 'Time-to-Certainty' on land",
  "Increased builder confidence & bandwidth",
  "Supply unlocked without subsidies",
  "No drop in regulatory standards"
];

export const Solution: React.FC = () => {
  return (
    <section className="min-h-screen bg-gradient-to-b from-[#0f2e35] to-[#0f172a] py-24 px-6 flex items-center">
      <div className="max-w-6xl mx-auto w-full">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex flex-col justify-center"
          >
            <div className="inline-block px-4 py-1 bg-teal-900/50 text-teal-300 rounded-full text-xs font-bold tracking-widest mb-6 w-fit border border-teal-700">
              THE THIRD PATH
            </div>
            <h2 className="text-5xl md:text-7xl font-bold text-white mb-8">
              We Are The <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-emerald-400">
                Accelerant.
              </span>
            </h2>
            <p className="text-xl text-slate-300 leading-relaxed mb-8">
              At InfoScout, we reject the trilemma. We are building the intelligence layer for housing development. We turn years of analog discovery into weeks of digital certainty.
            </p>

            <ul className="space-y-4">
              {benefits.map((benefit, i) => (
                <motion.li 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 + 0.5 }}
                  className="flex items-center text-slate-200"
                >
                  <CheckCircle2 className="w-6 h-6 text-teal-400 mr-4" />
                  <span className="text-lg">{benefit}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative h-full min-h-[400px] bg-slate-900 rounded-2xl overflow-hidden border border-slate-700 shadow-2xl flex items-center justify-center group"
          >
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-40 group-hover:scale-105 transition-transform duration-700 grayscale"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent"></div>
            
            <div className="relative z-10 text-center p-8">
               <div className="w-20 h-20 bg-teal-500 rounded-full mx-auto mb-6 flex items-center justify-center shadow-[0_0_30px_rgba(20,184,166,0.5)]">
                 <ArrowRight className="w-10 h-10 text-white" />
               </div>
               <h3 className="text-2xl font-bold text-white">Digital Certainty</h3>
               <p className="text-slate-400 mt-2">De-risking the pre-construction phase.</p>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
};