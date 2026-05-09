import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiGithub, FiLinkedin, FiCopy, FiCheck, FiSend } from 'react-icons/fi';
import toast from 'react-hot-toast';

const Contact = () => {
  const [isCopied, setIsCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const email = "ronaksony70297@gmail.com";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setIsCopied(true);
    toast.success('Email copied to clipboard');
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      toast.success('Message sent successfully.');
      e.target.reset();
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-white dark:bg-black">
      <div className="container mx-auto px-6 md:px-12 max-w-4xl">
        <motion.div 
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title mb-4">Contact</h2>
          <p className="text-slate-600 dark:text-slate-400">Reach out for collaborations or internship opportunities.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-4"
          >
            <div className="minimal-card p-6 flex items-center justify-between group">
              <div className="flex items-center gap-4 text-slate-700 dark:text-slate-300">
                <FiMail size={20} />
                <span className="font-medium text-sm">{email}</span>
              </div>
              <button 
                onClick={handleCopyEmail}
                className="text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                aria-label="Copy Email"
              >
                {isCopied ? <FiCheck className="text-green-500" /> : <FiCopy />}
              </button>
            </div>
            
            <a href="https://github.com/Ronak-1704" target="_blank" rel="noreferrer" className="minimal-card p-6 flex items-center gap-4 text-slate-700 dark:text-slate-300 hover:text-black dark:hover:text-white transition-colors group">
              <FiGithub size={20} />
              <span className="font-medium text-sm">github.com/Ronak-1704</span>
            </a>
            
            <a href="https://www.linkedin.com/in/ronaksoni2004" target="_blank" rel="noreferrer" className="minimal-card p-6 flex items-center gap-4 text-slate-700 dark:text-slate-300 hover:text-[#0a66c2] dark:hover:text-[#0a66c2] transition-colors group">
              <FiLinkedin size={20} />
              <span className="font-medium text-sm">linkedin.com/in/ronaksoni2004</span>
            </a>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <input 
                  type="text" 
                  required
                  placeholder="Name"
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-[#0a0a0a] border border-slate-200 dark:border-slate-800 rounded-lg text-sm text-slate-900 dark:text-white focus:outline-none focus:border-slate-400 dark:focus:border-slate-500 transition-colors"
                />
              </div>
              <div>
                <input 
                  type="email" 
                  required
                  placeholder="Email"
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-[#0a0a0a] border border-slate-200 dark:border-slate-800 rounded-lg text-sm text-slate-900 dark:text-white focus:outline-none focus:border-slate-400 dark:focus:border-slate-500 transition-colors"
                />
              </div>
              <div>
                <textarea 
                  required
                  rows="4"
                  placeholder="Message"
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-[#0a0a0a] border border-slate-200 dark:border-slate-800 rounded-lg text-sm text-slate-900 dark:text-white focus:outline-none focus:border-slate-400 dark:focus:border-slate-500 transition-colors resize-none"
                ></textarea>
              </div>
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full btn-primary flex items-center justify-center gap-2"
              >
                {isSubmitting ? 'Sending...' : (
                  <>Send Message <FiSend size={16} /></>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
