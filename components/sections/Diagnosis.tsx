import React from 'react';
import { motion } from 'framer-motion';
import { DollarSign, ShieldAlert, Ban } from 'lucide-react';

const levers = [
  {
    icon: <DollarSign className="w-12 h-12 mb-4" />,
    title: "CAPITAL",
    subtitle: "The Subsidy Approach",
    desc: "Throw public money at private gaps. Politically popular, mathematically impossible at scale. Treats the symptom, not the disease."
  },
  {
    icon: <Ban className="w-12 h-12 mb-4" />,
    title: "DEREGULATION",
    subtitle: "The Libertarian Fantasy",
    desc: "Burn the code works. A non-starter. We will not sacrifice public safety or environmental integrity to build the present."
  },
  {
    icon: <ShieldAlert className="w-12 h-12 mb-4" />,
    title: "STATUS QUO",
    subtitle: "Accept the Shortage",
    desc: "Accepting that speed, quality, and affordability are an impossible trinity. The path of least resistance and highest suffering."
  }
];

export const Diagnosis: React.FC = () => {
  return (
    <section className="min-h-screen bg-slate-900 py-24 px-6 flex flex-col justify-center">
      <div className="max-w-6xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">The Conventional Wisdom Trilemma</h2>
          <div className="h-1 w-24 bg-slate-700"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {levers.map((lever, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="bg-slate-800/50 border border-slate-700 p-8 hover:bg-slate-800 transition-colors duration-300 group"
            >
              <div className="text-slate-400 group-hover:text-white transition-colors duration-300">
                {lever.icon}
              </div>
              <h3 className="text-2xl font-bold text-white mb-1">{lever.title}</h3>
              <p className="text-sm text-slate-400 uppercase tracking-wider mb-6">{lever.subtitle}</p>
              <p className="text-slate-300 leading-relaxed">
                {lever.desc}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="mt-16 text-center"
        >
          <p className="text-xl text-slate-500 italic serif">
            Most experts believe you cannot solve for all three.
          </p>
        </motion.div>
      </div>
    </section>
  );
};