import { motion } from 'framer-motion';
import { FaAws, FaDocker, FaPython, FaLinux, FaWindows, FaCode } from 'react-icons/fa';
import { SiKubernetes, SiGithubactions, SiGit } from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';

const skillCategories = [
  {
    title: "Cloud",
    skills: [
      { name: "AWS EC2", icon: <FaAws /> },
      { name: "AWS S3", icon: <FaAws /> },
      { name: "AWS IAM", icon: <FaAws /> },
      { name: "AWS ECS", icon: <FaAws /> },
      { name: "DynamoDB", icon: <FaAws /> },
    ]
  },
  {
    title: "DevOps",
    skills: [
      { name: "Docker", icon: <FaDocker /> },
      { name: "Kubernetes", icon: <SiKubernetes /> },
      { name: "GitHub Actions", icon: <SiGithubactions /> },
    ]
  },
  {
    title: "Programming",
    skills: [
      { name: "Python", icon: <FaPython /> },
      { name: "C", icon: <FaCode /> },
    ]
  },
  {
    title: "Tools & OS",
    skills: [
      { name: "Git", icon: <SiGit /> },
      { name: "VS Code", icon: <VscVscode /> },
      { name: "Linux", icon: <FaLinux /> },
      { name: "Windows", icon: <FaWindows /> },
    ]
  }
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 bg-white dark:bg-black border-y border-slate-200 dark:border-dark-border">
      <div className="container mx-auto px-6 md:px-12 max-w-4xl">
        <motion.div 
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title mb-4">Technical Stack</h2>
          <p className="text-slate-600 dark:text-slate-400">Core technologies I use to build and deploy applications.</p>
        </motion.div>

        <div className="space-y-12">
          {skillCategories.map((category, index) => (
            <motion.div 
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-4">
                {category.title}
                <div className="flex-1 h-px bg-slate-200 dark:bg-slate-800"></div>
              </h3>
              
              <div className="flex flex-wrap gap-3">
                {category.skills.map(skill => (
                  <div 
                    key={skill.name} 
                    className="flex items-center gap-2 px-4 py-2 rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0a0a0a] text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-600 transition-all hover:-translate-y-0.5 hover:shadow-sm group cursor-default"
                  >
                    <span className="text-slate-500 dark:text-slate-400 group-hover:text-primary-500 transition-colors">{skill.icon}</span>
                    <span className="text-sm font-medium">{skill.name}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
