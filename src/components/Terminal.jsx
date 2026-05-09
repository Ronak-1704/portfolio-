import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const commands = [
  { cmd: 'docker build -t cloudskillforge .', output: 'Sending build context to Docker daemon...\nStep 1/10 : FROM node:18-alpine\n...\nSuccessfully built 8a9b3c4d5e6f' },
  { cmd: 'kubectl get pods -n production', output: 'NAME                                READY   STATUS    RESTARTS   AGE\ncloudskillforge-web-7f8d9b-4j2kl    1/1     Running   0          2d\ncloudskillforge-api-5c6a8f-9m3np    1/1     Running   0          2d' },
  { cmd: 'aws ecs update-service --cluster prod-cluster --service api', output: '{\n  "service": {\n    "serviceArn": "arn:aws:ecs:us-east-1:1234567890:service/prod-cluster/api",\n    "status": "ACTIVE",\n    "runningCount": 3\n  }\n}' },
  { cmd: 'git push origin main', output: 'Enumerating objects: 15, done.\nCounting objects: 100% (15/15), done.\nDelta compression using up to 8 threads\nCompressing objects: 100% (8/8), done.\nWriting objects: 100% (8/8), 1.2 KiB | 1.2 MiB/s, done.\nTo https://github.com/Ronak-1704/CloudSkillForge.git\n   a1b2c3d..e4f5g6h  main -> main' }
];

const Terminal = () => {
  const [currentCommand, setCurrentCommand] = useState(0);
  const [text, setText] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const [showOutput, setShowOutput] = useState(false);

  useEffect(() => {
    let timeout;
    
    if (isTyping) {
      const fullCmd = commands[currentCommand].cmd;
      if (text.length < fullCmd.length) {
        timeout = setTimeout(() => {
          setText(fullCmd.slice(0, text.length + 1));
        }, Math.random() * 50 + 50); // Random typing speed
      } else {
        timeout = setTimeout(() => {
          setIsTyping(false);
          setShowOutput(true);
        }, 500); // Wait before showing output
      }
    } else if (showOutput) {
      timeout = setTimeout(() => {
        setShowOutput(false);
        setIsTyping(true);
        setText('');
        setCurrentCommand((prev) => (prev + 1) % commands.length);
      }, 3000); // Wait before next command
    }

    return () => clearTimeout(timeout);
  }, [text, isTyping, showOutput, currentCommand]);

  return (
    <section className="py-24 bg-white dark:bg-dark-bg border-y border-slate-200 dark:border-dark-border">
      <div className="container mx-auto px-6 md:px-12 max-w-4xl">
        <motion.div 
          className="text-center md:text-left mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title mb-4">DevOps Workflow</h2>
          <p className="text-slate-600 dark:text-slate-400">Automating deployments and managing infrastructure through code.</p>
        </motion.div>

        <motion.div 
          className="w-full rounded-xl overflow-hidden shadow-2xl bg-[#0d1117] border border-slate-800"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {/* Terminal Header */}
          <div className="bg-[#161b22] px-4 py-3 flex items-center gap-2 border-b border-slate-800">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
              <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
              <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
            </div>
            <div className="mx-auto text-slate-400 text-xs font-mono select-none">ronak@macbook-pro:~</div>
          </div>
          
          {/* Terminal Body */}
          <div className="p-6 font-mono text-sm min-h-[300px] text-slate-300">
            <div className="flex items-start gap-2 mb-2">
              <span className="text-emerald-400">➜</span>
              <span className="text-cyan-400">~</span>
              <span className="text-slate-300">{text}</span>
              {isTyping && <span className="w-2 h-4 bg-slate-300 animate-pulse inline-block ml-1 align-middle"></span>}
            </div>
            
            {showOutput && (
              <div className="whitespace-pre-wrap text-slate-400 mt-2 pl-4 leading-relaxed opacity-80">
                {commands[currentCommand].output}
              </div>
            )}
            
            {!isTyping && showOutput && (
              <div className="flex items-start gap-2 mt-4">
                <span className="text-emerald-400">➜</span>
                <span className="text-cyan-400">~</span>
                <span className="w-2 h-4 bg-slate-300 animate-pulse inline-block ml-1 align-middle"></span>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Terminal;
