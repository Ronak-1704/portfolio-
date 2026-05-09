import { motion } from 'framer-motion';
import { FaGraduationCap } from 'react-icons/fa';

const Education = () => {
  return (
    <section id="education" className="py-24 bg-slate-50 dark:bg-dark-bg relative overflow-hidden">
      <div className="absolute top-1/2 right-0 w-[800px] h-[800px] bg-indigo-500/5 rounded-full blur-[120px] pointer-events-none -translate-y-1/2"></div>
      
      <div className="container mx-auto px-6 md:px-12 max-w-4xl relative z-10">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">Academic Background</h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Formal education laying the foundation for software engineering and cloud technologies.
          </p>
        </motion.div>

        <motion.div 
          className="glass-card p-8 md:p-10 rounded-3xl border-l-4 border-l-primary-500 relative overflow-hidden group hover:shadow-2xl hover:shadow-primary-500/10 transition-all duration-500"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 group-hover:scale-110 transition-all duration-500">
            <FaGraduationCap size={120} />
          </div>
          
          <div className="relative z-10">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-4">
              <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100">
                Bachelor of Computer Applications (BCA)
              </h3>
              <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm font-semibold whitespace-nowrap w-max">
                2022 – 2025
              </span>
            </div>
            
            <div className="text-xl text-primary-600 dark:text-primary-400 font-medium mb-6">
              JECRC University
            </div>
            
            <div className="bg-white/50 dark:bg-slate-800/50 rounded-2xl p-6 border border-slate-100 dark:border-slate-700/50 backdrop-blur-sm inline-block">
              <div className="text-slate-500 dark:text-slate-400 text-sm uppercase tracking-wider font-semibold mb-1">Current Academic Standing</div>
              <div className="text-3xl font-bold text-slate-800 dark:text-slate-100">
                CGPA: <span className="text-primary-500">7.0</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
