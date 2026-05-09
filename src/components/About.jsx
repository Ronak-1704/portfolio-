import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-20 bg-white dark:bg-slate-900/50">
      <div className="container mx-auto px-6 md:px-12">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          About Me
        </motion.h2>
        
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <motion.div 
            className="w-full md:w-1/2"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="glass-card rounded-2xl p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary-500/10 rounded-bl-full"></div>
              <h3 className="text-2xl font-semibold mb-4 text-slate-800 dark:text-slate-100">My Journey</h3>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                I am currently doing an internship at <span className="font-semibold text-primary-600 dark:text-primary-400">Regex Software Services</span> in Jaipur, Rajasthan. I completed my BCA from JECRC University and I am learning AWS Cloud and DevOps technologies with a strong focus on Docker, Linux, and deployment practices.
              </p>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                As a motivated cloud and DevOps learner, I have hands-on experience in AWS and Docker. I possess a continuous learning mindset and a deep passion for cloud technologies, aiming to build automated, scalable, and secure infrastructures.
              </p>
            </div>
          </motion.div>
          
          <motion.div 
            className="w-full md:w-1/2 grid grid-cols-2 gap-6"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="glass-card p-6 rounded-xl flex flex-col items-center text-center justify-center transform hover:-translate-y-2 transition-transform">
              <div className="text-4xl font-bold text-primary-600 dark:text-primary-400 mb-2">1+</div>
              <div className="text-sm text-slate-500 dark:text-slate-400 uppercase tracking-wider font-medium">Years Experience</div>
            </div>
            <div className="glass-card p-6 rounded-xl flex flex-col items-center text-center justify-center transform hover:-translate-y-2 transition-transform">
              <div className="text-4xl font-bold text-primary-600 dark:text-primary-400 mb-2">5+</div>
              <div className="text-sm text-slate-500 dark:text-slate-400 uppercase tracking-wider font-medium">Projects Completed</div>
            </div>
            <div className="glass-card p-6 rounded-xl flex flex-col items-center text-center justify-center transform hover:-translate-y-2 transition-transform">
              <div className="text-4xl font-bold text-primary-600 dark:text-primary-400 mb-2">3+</div>
              <div className="text-sm text-slate-500 dark:text-slate-400 uppercase tracking-wider font-medium">Certifications</div>
            </div>
            <div className="glass-card p-6 rounded-xl flex flex-col items-center text-center justify-center transform hover:-translate-y-2 transition-transform">
              <div className="text-4xl font-bold text-primary-600 dark:text-primary-400 mb-2">24/7</div>
              <div className="text-sm text-slate-500 dark:text-slate-400 uppercase tracking-wider font-medium">Learning Drive</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
