import React from 'react';
import { motion } from 'framer-motion';
import { Clock, FileSearch, Building2 } from 'lucide-react';

export const Blueprint: React.FC = () => {
  return (
    <section className="min-h-screen bg-[#001529] relative overflow-hidden py-24 px-6 border-t border-cyan-900">
      {/* Blueprint Grid Background */}
      <div 
        className="absolute inset-0 opacity-10 pointer-events-none" 
        style={{ 
          backgroundImage: 'linear-gradient(rgba(6,182,212,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(6,182,212,0.3) 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }} 
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <div>
            <motion.h2 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-cyan-400 font-mono text-sm tracking-widest mb-4"
            >
              // SYSTEM DIAGNOSTIC
            </motion.h2>
            <motion.h3
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold text-white mb-8"
            >
              The "Time-to-Certainty" Gap
            </motion.h3>
            
            <div className="space-y-8 text-slate-300">
              <motion.p 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-lg leading-relaxed"
              >
                We interviewed dozens of major homebuilders. They have the capital. They have the demand.
              </motion.p>
              <motion.p 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="text-lg leading-relaxed"
              >
                What they lack is bandwidth to navigate the <span className="text-white font-semibold">Kafkaesque labyrinth</span> of identifying feasible land. Up to 30% of a home's cost is tied purely to regulatory delays.
              </motion.p>
            </div>
          </div>

          {/* Visualization */}
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-[#002b4d] border border-cyan-800 p-8 rounded-sm shadow-2xl"
            >
              <h4 className="text-cyan-400 font-mono text-xs uppercase mb-8 border-b border-cyan-900 pb-2">Development Cycle Timeline</h4>
              
              {/* Bar 1: Construction */}
              <div className="mb-8">
                <div className="flex justify-between text-xs text-slate-400 mb-2">
                  <span>Actual Construction</span>
                  <span>12-18 Months</span>
                </div>
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: '30%' }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className="h-4 bg-cyan-600/50 rounded-sm relative"
                >
                   <Building2 className="absolute -right-6 -top-1 w-4 h-4 text-cyan-400" />
                </motion.div>
              </div>

              {/* Bar 2: Discovery */}
              <div>
                <div className="flex justify-between text-xs text-slate-400 mb-2">
                  <span className="text-red-400 font-semibold">Discovery & Entitlement</span>
                  <span className="text-red-400 font-semibold">24-60+ Months</span>
                </div>
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: '100%' }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
                  className="h-12 bg-gradient-to-r from-red-900/40 to-red-600/60 rounded-sm relative flex items-center overflow-hidden border border-red-900"
                >
                  <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')] opacity-20"></div>
                  <span className="ml-4 text-xs font-mono text-red-200 animate-pulse">CRITICAL BOTTLENECK</span>
                  <FileSearch className="absolute right-4 w-5 h-5 text-red-300" />
                </motion.div>
              </div>

              <div className="mt-8 pt-6 border-t border-cyan-900/50">
                <div className="flex items-start space-x-4">
                  <div className="bg-cyan-900/30 p-2 rounded">
                    <Clock className="w-6 h-6 text-cyan-400" />
                  </div>
                  <div>
                    <h5 className="text-white text-sm font-semibold">The Entitlement Tar Pit</h5>
                    <p className="text-xs text-slate-400 mt-1">
                      Where potential housing projects go to die before a single shovel hits the ground.
                    </p>
                  </div>
                </div>
              </div>

            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};