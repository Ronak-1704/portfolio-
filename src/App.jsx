import { useState, useEffect } from 'react'
import { Toaster } from 'react-hot-toast'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Terminal from './components/Terminal'
import Skills from './components/Skills'
import Timeline from './components/Timeline'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ScrollProgress from './components/ScrollProgress'

function App() {
  const [darkMode, setDarkMode] = useState(true)

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  return (
    <div className="font-sans antialiased selection:bg-slate-200 dark:selection:bg-slate-800">
      <ScrollProgress />
      <Toaster position="bottom-right" toastOptions={{
        className: 'dark:bg-slate-900 dark:text-white dark:border dark:border-slate-800',
        style: {
          background: darkMode ? '#000000' : '#fff',
          color: darkMode ? '#fff' : '#000000',
        },
      }} />
      
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      <main>
        <Hero />
        <Projects />
        <Terminal />
        <Skills />
        <Timeline />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
