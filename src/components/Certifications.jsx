import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';
import { Award, ExternalLink } from 'lucide-react';

const certifications = [
  {
    title: "Infosys Cloud Computing",
    issuer: "Infosys Springboard",
    date: "2023",
    icon: "☁️",
    color: "from-blue-500 to-cyan-400"
  },
  {
    title: "NPTEL Cloud Computing",
    issuer: "IIT Kharagpur",
    date: "2023",
    icon: "🎓",
    color: "from-indigo-500 to-purple-500"
  },
  {
    title: "NPTEL Soft Skills",
    issuer: "IIT Roorkee",
    date: "2022",
    icon: "🗣️",
    color: "from-emerald-500 to-teal-400"
  }
];

const Certifications = () => {
  return (
    <section id="certifications" className="py-24 bg-white dark:bg-slate-900/50">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">Licenses & Certifications</h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Professional certifications validating my knowledge in cloud technologies and communication.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.5 }}
            >
              <Tilt 
                tiltMaxAngleX={10} 
                tiltMaxAngleY={10} 
                scale={1.02} 
                transitionSpeed={2000}
                className="h-full"
              >
                <div className="glass-card rounded-2xl p-8 h-full flex flex-col relative overflow-hidden group border-white/50 dark:border-white/10 hover:border-primary-500/50 transition-colors">
                  <div className={`absolute -right-10 -top-10 w-32 h-32 bg-gradient-to-br ${cert.color} rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-500`}></div>
                  
                  <div className="text-4xl mb-6">{cert.icon}</div>
                  
                  <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-2 leading-tight flex-grow">{cert.title}</h3>
                  
                  <div className="mt-auto pt-6 border-t border-slate-200 dark:border-slate-800 flex justify-between items-center">
                    <div>
                      <p className="text-sm font-semibold text-primary-600 dark:text-primary-400">{cert.issuer}</p>
                      <p className="text-xs text-slate-500">{cert.date}</p>
                    </div>
                    <button className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 hover:text-primary-500 transition-colors">
                      <Award size={16} />
                    </button>
                  </div>
                </div>
              </Tilt>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
