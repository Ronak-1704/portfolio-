const Footer = () => {
  return (
    <footer className="bg-slate-50 dark:bg-[#050505] py-8 border-t border-slate-200 dark:border-slate-900">
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-sm font-medium text-slate-800 dark:text-slate-200">
          © {new Date().getFullYear()} Ronak Soni. All rights reserved.
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-500 font-mono">
          Building practical cloud and DevOps skills through real-world projects.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
