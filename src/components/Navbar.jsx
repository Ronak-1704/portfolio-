import { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { FiSun, FiMoon, FiMenu, FiX } from 'react-icons/fi';
import clsx from 'clsx';

const navItems = [
  { name: 'Home', to: 'home' },
  { name: 'Projects', to: 'projects' },
  { name: 'Skills', to: 'skills' },
  { name: 'Experience', to: 'experience' },
];

const Navbar = ({ darkMode, setDarkMode }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={clsx(
        "fixed w-full z-50 transition-all duration-300 border-b",
        scrolled 
          ? "bg-white/80 dark:bg-black/80 backdrop-blur-md border-slate-200 dark:border-slate-800 py-4" 
          : "bg-transparent border-transparent py-6"
      )}
    >
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        <Link 
          to="home" 
          smooth={true} 
          duration={500} 
          className="text-lg font-bold text-slate-900 dark:text-white cursor-pointer"
        >
          Ronak.
        </Link>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          <div className="flex space-x-6">
            {navItems.map((item) => (
              <Link 
                key={item.name} 
                to={item.to} 
                smooth={true} 
                duration={500}
                className="cursor-pointer text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </div>
          
          <div className="flex items-center gap-4 pl-6 border-l border-slate-200 dark:border-slate-800">
            <button 
              onClick={() => setDarkMode(!darkMode)}
              className="text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors"
              aria-label="Toggle dark mode"
            >
              {darkMode ? <FiSun size={18} /> : <FiMoon size={18} />}
            </button>
            <a 
              href="/resume.pdf" 
              target="_blank"
              rel="noreferrer"
              className="text-sm font-medium text-slate-900 dark:text-white hover:underline"
            >
              Resume
            </a>
          </div>
        </div>
        
        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center gap-4">
          <button onClick={() => setDarkMode(!darkMode)} className="text-slate-600 dark:text-slate-400">
            {darkMode ? <FiSun size={20} /> : <FiMoon size={20} />}
          </button>
          <button onClick={() => setIsOpen(!isOpen)} className="text-slate-900 dark:text-white">
            {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>
      
      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white dark:bg-black border-b border-slate-200 dark:border-slate-800 flex flex-col py-4 px-6 shadow-xl">
          {navItems.map((item) => (
            <Link 
              key={item.name} 
              to={item.to} 
              smooth={true} 
              duration={500}
              onClick={() => setIsOpen(false)}
              className="py-3 text-sm font-medium text-slate-600 dark:text-slate-300 border-b border-slate-100 dark:border-slate-900"
            >
              {item.name}
            </Link>
          ))}
          <a 
            href="/resume.pdf" 
            target="_blank"
            rel="noreferrer"
            className="py-3 text-sm font-medium text-slate-900 dark:text-white"
          >
            Resume
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
