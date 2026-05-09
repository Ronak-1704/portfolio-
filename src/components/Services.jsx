import { motion } from 'framer-motion';
import { Cloud, Terminal, Cpu, Container } from 'lucide-react';

const services = [
  {
    title: 'Cloud Architecture',
    description: 'Designing scalable and highly available infrastructure using AWS (EC2, S3, RDS, IAM).',
    icon: <Cloud size={32} strokeWidth={1.5} />,
    color: 'from-orange-400 to-red-500'
  },
  {
    title: 'DevOps & CI/CD',
    description: 'Automating deployment pipelines to ensure rapid, reliable, and secure software delivery.',
    icon: <Cpu size={32} strokeWidth={1.5} />,
    color: 'from-blue-400 to-indigo-500'
  },
  {
    title: 'Containerization',
    description: 'Packaging applications using Docker and orchestrating them with Kubernetes.',
    icon: <Container size={32} strokeWidth={1.5} />,
    color: 'from-cyan-400 to-blue-500'
  },
  {
    title: 'Linux Administration',
    description: 'Managing servers, shell scripting, and ensuring robust system security and performance.',
    icon: <Terminal size={32} strokeWidth={1.5} />,
    color: 'from-emerald-400 to-teal-500'
  }
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-slate-50 dark:bg-dark-bg relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-500/5 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">What I Do</h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Focusing on modern infrastructure and continuous delivery to build better software ecosystems.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="glass-card rounded-2xl p-8 group hover:-translate-y-2 transition-transform duration-300 relative overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-white/0 dark:from-white/5 dark:to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 bg-gradient-to-br ${service.color} text-white shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform duration-300`}>
                {service.icon}
              </div>
              
              <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-3">{service.title}</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
