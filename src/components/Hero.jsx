import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { FiDownload, FiMail } from 'react-icons/fi';
import { FaAws, FaDocker } from 'react-icons/fa';
import { SiKubernetes } from 'react-icons/si';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20 bg-white dark:bg-black">
      {/* Extremely subtle background gradient, Vercel style */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-[400px] bg-gradient-to-b from-slate-100 dark:from-slate-900 to-transparent blur-3xl opacity-50 pointer-events-none"></div>
      
      <div className="container mx-auto px-6 md:px-12 z-10 text-center flex flex-col items-center justify-center max-w-4xl">
        
        {/* Availability Badge */}
        <motion.div 
          className="inline-flex items-center mb-8 px-3 py-1 rounded-full border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-xs font-medium text-slate-600 dark:text-slate-300"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="w-2 h-2 rounded-full bg-emerald-500 mr-2 animate-pulse"></span>
          Available for Internship & Opportunities
        </motion.div>
        
        <motion.h1 
          className="text-5xl md:text-7xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-slate-900 to-slate-500 dark:from-white dark:to-slate-400 tracking-tight"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
        >
          Ronak Soni
        </motion.h1>
        
        <motion.h2 
          className="text-xl md:text-2xl font-medium mb-8 text-slate-600 dark:text-slate-400"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          AWS Cloud & DevOps Intern
        </motion.h2>

        <motion.p 
          className="text-base md:text-lg text-slate-500 dark:text-slate-400 mb-12 max-w-2xl leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          “I am a Cloud & DevOps intern currently working in Regex Software Services, Jaipur. I enjoy building practical cloud-based applications using AWS, Docker, AI integration, and modern DevOps workflows.”
        </motion.p>
        
        <motion.div 
          className="flex flex-wrap gap-4 justify-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <Link to="projects" smooth={true} duration={500} className="btn-primary cursor-pointer">
            View Project
          </Link>
          <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="btn-outline flex items-center gap-2">
            <FiDownload /> View Resume
          </a>
          <Link to="contact" smooth={true} duration={500} className="btn-outline cursor-pointer text-slate-600 dark:text-slate-400 border-transparent hover:border-slate-200 dark:hover:border-slate-800">
            Contact Me
          </Link>
        </motion.div>

        {/* Minimal Stats */}
        <motion.div 
          className="grid grid-cols-3 gap-4 md:gap-12 pt-8 border-t border-slate-200 dark:border-slate-800 w-full max-w-2xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          <div className="text-center">
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">Cloud & DevOps</p>
            <p className="text-xs text-slate-500 mt-1">Intern</p>
          </div>
          <div className="text-center border-l border-r border-slate-200 dark:border-slate-800">
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">AI + Cloud</p>
            <p className="text-xs text-slate-500 mt-1">Project</p>
          </div>
          <div className="text-center">
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">AWS & Docker</p>
            <p className="text-xs text-slate-500 mt-1">Learning</p>
          </div>
        </motion.div>
        
        {/* Subtle Tech Icons Floating */}
        <div className="absolute left-10 md:left-32 top-1/3 opacity-20 hidden md:block animate-float">
          <FaAws size={48} className="text-slate-400" />
        </div>
        <div className="absolute right-10 md:right-32 top-1/4 opacity-20 hidden md:block animate-float-delayed">
          <FaDocker size={48} className="text-slate-400" />
        </div>
        <div className="absolute right-20 md:right-40 bottom-1/4 opacity-20 hidden md:block animate-float">
          <SiKubernetes size={40} className="text-slate-400" />
        </div>

      </div>
    </section>
  );
};

export default Hero;
