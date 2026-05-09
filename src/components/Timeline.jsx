import { motion } from 'framer-motion';

const Timeline = () => {
  return (
    <section id="experience" className="py-24 bg-slate-50 dark:bg-[#0a0a0a] border-y border-slate-200 dark:border-dark-border">
      <div className="container mx-auto px-6 md:px-12 max-w-4xl">
        <motion.div 
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title mb-4">Experience & Journey</h2>
          <p className="text-slate-600 dark:text-slate-400">Professional experience and learning timeline.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Work Experience */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-6 uppercase tracking-wider text-sm">Experience</h3>
            
            <div className="minimal-card p-6 border-l-2 border-l-slate-900 dark:border-l-white">
              <div className="flex justify-between items-start mb-2">
                <h4 className="text-xl font-bold text-slate-900 dark:text-white">Cloud & DevOps Intern</h4>
                <span className="text-xs font-mono text-slate-500 bg-slate-100 dark:bg-slate-900 px-2 py-1 rounded">Sep 2025 – Present</span>
              </div>
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-4">Regex Software Services</p>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Learning AWS cloud services, Docker containerization, Linux systems, Kubernetes fundamentals, deployment workflows, and DevOps practices through practical implementation and real-world cloud projects.
              </p>
            </div>
          </motion.div>

          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-6 uppercase tracking-wider text-sm">Certifications</h3>
            
            <div className="space-y-4">
              <a 
                href="https://archive.nptel.ac.in/noc/Ecertificate/?q=NPTEL25CS11S105940008004248521" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="minimal-card p-4 flex justify-between items-center group block"
              >
                <div>
                  <h4 className="font-semibold text-slate-900 dark:text-slate-100 group-hover:text-primary-600 transition-colors">NPTEL Cloud Computing</h4>
                  <p className="text-xs text-slate-500 mt-1">2025</p>
                </div>
                <div className="w-8 h-8 rounded-full border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-400 group-hover:bg-slate-900 group-hover:text-white group-hover:border-slate-900 dark:group-hover:bg-white dark:group-hover:text-black transition-colors transform group-hover:translate-x-1">→</div>
              </a>
              <a 
                href="https://archive.nptel.ac.in/noc/Ecertificate/?q=NPTEL24HS124S65180354204247225" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="minimal-card p-4 flex justify-between items-center group block"
              >
                <div>
                  <h4 className="font-semibold text-slate-900 dark:text-slate-100 group-hover:text-primary-600 transition-colors">NPTEL Soft Skills</h4>
                  <p className="text-xs text-slate-500 mt-1">2025</p>
                </div>
                <div className="w-8 h-8 rounded-full border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-400 group-hover:bg-slate-900 group-hover:text-white group-hover:border-slate-900 dark:group-hover:bg-white dark:group-hover:text-black transition-colors transform group-hover:translate-x-1">→</div>
              </a>
              <a 
                href="https://drive.google.com/file/d/11hxKZuDFrOKaJ9ltwaOBW0cIiMNLVHen/view" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="minimal-card p-4 flex justify-between items-center group block"
              >
                <div>
                  <h4 className="font-semibold text-slate-900 dark:text-slate-100 group-hover:text-primary-600 transition-colors">Infosys Cloud Computing</h4>
                  <p className="text-xs text-slate-500 mt-1">2024</p>
                </div>
                <div className="w-8 h-8 rounded-full border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-400 group-hover:bg-slate-900 group-hover:text-white group-hover:border-slate-900 dark:group-hover:bg-white dark:group-hover:text-black transition-colors transform group-hover:translate-x-1">→</div>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Journey Timeline */}
        <motion.div 
          className="mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-6 uppercase tracking-wider text-sm">Timeline</h3>
          
          <div className="relative border-l border-slate-200 dark:border-slate-800 ml-2">
            {[
              "Started BCA at JECRC University",
              "Learned Programming Fundamentals",
              "Started AWS Cloud Learning",
              "Learned Docker & Containerization",
              "Joined Regex Software Services Internship",
              "Building AI + Cloud Projects"
            ].map((item, i) => (
              <div key={i} className="mb-8 pl-6 relative">
                <div className="absolute w-2 h-2 bg-slate-300 dark:bg-slate-700 rounded-full -left-[4.5px] top-2"></div>
                <p className="text-slate-700 dark:text-slate-300 font-medium">{item}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Timeline;
