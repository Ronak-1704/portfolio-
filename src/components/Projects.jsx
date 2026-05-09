import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink } from 'react-icons/fi';
import { Cloud } from 'lucide-react';

const Projects = () => {
  return (
    <section id="projects" className="py-24 bg-slate-50 dark:bg-[#0a0a0a] border-y border-slate-200 dark:border-dark-border">
      <div className="container mx-auto px-6 md:px-12 max-w-6xl">
        <motion.div 
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title mb-4">Featured Work</h2>
          <p className="text-slate-600 dark:text-slate-400">Deep dive into my flagship project combining AI, Cloud, and DevOps.</p>
        </motion.div>

        {/* CloudSkillForge Showcase */}
        <motion.div 
          className="minimal-card overflow-hidden"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="grid lg:grid-cols-2 gap-0">
            {/* Project Content */}
            <div className="p-8 md:p-12 flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center border border-slate-200 dark:border-slate-700">
                  <Cloud className="text-slate-800 dark:text-slate-200" size={20} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white">CloudSkillForge</h3>
                  <p className="text-sm text-slate-500 font-medium">AI-Powered AWS & Docker Learning Platform</p>
                </div>
              </div>
              
              <div className="prose dark:prose-invert prose-sm md:prose-base text-slate-600 dark:text-slate-400 mb-8 max-w-none">
                <p>
                  CloudSkillForge is an AI-powered learning platform designed to make cloud and DevOps learning simple, interactive, and practical for beginners. 
                  The platform includes AI-based learning assistance, dynamic practice test generation, progress tracking, revision support, and cloud-integrated deployment architecture.
                </p>
                <p className="mt-4">
                  Its main goal is to provide a hands-on learning experience for users who want to improve their understanding of AWS cloud services and Docker technologies using AI-driven workflows and modern cloud infrastructure.
                </p>
              </div>

              <div className="mb-8">
                <h4 className="text-xs font-semibold text-slate-900 dark:text-slate-200 uppercase tracking-wider mb-3">Technologies</h4>
                <div className="flex flex-wrap gap-2">
                  {["Next.js 15", "TypeScript", "Tailwind CSS", "Gemini API", "DynamoDB", "Docker", "AWS ECS Fargate", "Auth.js"].map(tag => (
                    <span key={tag} className="px-3 py-1 rounded-md bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-medium text-slate-700 dark:text-slate-300">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex gap-4 mt-auto">
                <a href="https://github.com/Ronak-1704" target="_blank" rel="noopener noreferrer" className="btn-primary flex items-center gap-2">
                  <FiGithub /> View Code
                </a>
                <a href="#" className="btn-outline flex items-center gap-2">
                  Live Demo <FiExternalLink />
                </a>
              </div>
            </div>

            {/* Architecture / Screenshot Area */}
            <div className="bg-slate-100 dark:bg-black/50 p-8 md:p-12 border-t lg:border-t-0 lg:border-l border-slate-200 dark:border-slate-800 flex flex-col justify-center items-center relative overflow-hidden">
              {/* Fake UI Wireframe / Screenshot placeholder */}
              <div className="w-full max-w-md aspect-[4/3] rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0a0a0a] shadow-xl overflow-hidden flex flex-col">
                {/* Browser bar */}
                <div className="h-8 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-black flex items-center px-3 gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-700"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-700"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-700"></div>
                </div>
                <div className="flex-1 p-4 flex flex-col gap-3">
                  <div className="h-6 w-1/3 bg-slate-100 dark:bg-slate-900 rounded"></div>
                  <div className="h-4 w-2/3 bg-slate-50 dark:bg-slate-900/50 rounded"></div>
                  <div className="grid grid-cols-2 gap-3 mt-4">
                    <div className="h-20 bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-900/30 rounded-lg"></div>
                    <div className="h-20 bg-purple-50 dark:bg-purple-900/10 border border-purple-100 dark:border-purple-900/30 rounded-lg"></div>
                  </div>
                  <div className="flex-1 bg-slate-50 dark:bg-slate-900/30 rounded border border-slate-100 dark:border-slate-800 mt-2"></div>
                </div>
              </div>
              
              {/* Architecture Tags */}
              <div className="absolute top-8 right-8 px-3 py-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-full text-xs font-mono shadow-sm">AWS ECS Deployment</div>
              <div className="absolute bottom-8 left-8 px-3 py-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-full text-xs font-mono shadow-sm">AI Powered Assesments</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
