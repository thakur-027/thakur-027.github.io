import { useEffect, useState } from 'react'
import AnimatedBackground from './components/layout/AnimatedBackground.jsx'
import Header from './components/layout/Header.jsx'
import Footer from './components/layout/Footer.jsx'
import Hero from './components/sections/Hero.jsx'
import About from './components/sections/About.jsx'
import Projects from './components/sections/Projects.jsx'
import Skills from './components/sections/Skills.jsx'
import Experience from './components/sections/Experience.jsx'
import Contact from './components/sections/Contact.jsx'

export default function App() {
  const [theme, setTheme] = useState(() =>
    window.localStorage.getItem('portfolio-theme') === 'dark' ? 'dark' : 'light',
  )

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    window.localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  return (
    <div
      data-theme={theme}
      className="minecraft-app min-h-screen bg-background font-body-md text-on-surface antialiased flex flex-col selection:bg-primary-container selection:text-on-primary-fixed"
    >
      <AnimatedBackground />
      <Header
        theme={theme}
        onToggleTheme={() => setTheme((current) => (current === 'light' ? 'dark' : 'light'))}
      />
      <main className="w-full pt-20 relative">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
