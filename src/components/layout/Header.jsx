import { useState } from 'react'
import { navLinks, profile } from '../../data/profile.js'
import ResumeSelector from '../ui/ResumeSelector.jsx'
import useScrollHeader from '../../hooks/useScrollHeader.js'
import useActiveSection from '../../hooks/useActiveSection.js'

const sectionIds = ['overview', 'philosophy', 'projects', 'stack', 'experience', 'contact']

function scrollToSection(id) {
  const el = document.getElementById(id)
  if (!el) return
  const headerOffset = 80
  const top = el.getBoundingClientRect().top + window.pageYOffset - headerOffset
  window.scrollTo({ top, behavior: 'smooth' })
}

export default function Header({ theme, onToggleTheme }) {
  const scrolled = useScrollHeader()
  const active = useActiveSection(sectionIds)
  const [menuOpen, setMenuOpen] = useState(false)

  const handleNavClick = (e, id) => {
    e.preventDefault()
    scrollToSection(id)
    setMenuOpen(false)
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 w-full z-50 transition-all duration-300 ${scrolled
          ? 'bg-surface/90 backdrop-blur-md shadow-[0_1px_8px_rgba(0,0,0,0.06)] border-b border-surface-variant/50 py-3.5'
          : 'bg-surface/80 backdrop-blur-sm py-5'
        }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between xl:grid xl:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] xl:gap-x-4">
        {/* Brand */}
        <div className="flex items-center gap-4">
          <a
            href="#overview"
            onClick={(e) => handleNavClick(e, 'overview')}
            className="group flex flex-col"
          >
            <span className="font-headline-md text-2xl lg:text-[28px] font-bold text-on-surface tracking-tight leading-none group-hover:text-primary transition-colors">
              {profile.name}
            </span>
            <span className="font-label-sm text-[11px] text-on-surface-variant tracking-wider uppercase mt-1">
              {profile.titleSnippet}
            </span>
          </a>

          <div className="hidden 2xl:flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container border border-surface-variant">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-container opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            <span className="font-label-sm text-label-sm text-on-surface">Available for work</span>
          </div>
        </div>

        {/* Desktop Navigation Pill */}
        <nav className="hidden xl:flex items-center justify-self-center gap-3 px-3 py-1.5 rounded-full bg-surface-container-low border border-surface-container-high/60">
          {navLinks.map((link) => {
            const isActive = active === link.id || (link.id === 'overview' && (!active || active === 'home'))
            return (
              <a
                key={link.id}
                href={link.path}
                onClick={(e) => handleNavClick(e, link.id)}
                className={`px-2.5 py-1.5 text-center transition-all text-xs font-medium rounded-full ${isActive
                    ? 'bg-primary-container text-on-primary-container font-semibold shadow-xs'
                    : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container'
                  }`}
              >
                {link.label}
              </a>
            )
          })}
        </nav>

        {/* Header Action Buttons */}
        <div className="flex items-center justify-self-end gap-3">
          <div className="hidden sm:block">
            <ResumeSelector />
          </div>

          <button
            type="button"
            className="theme-toggle inline-flex items-center justify-center"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            aria-pressed={theme === 'dark'}
            title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            <span className="material-symbols-outlined text-xl" aria-hidden="true">
              {theme === 'dark' ? 'light_mode' : 'dark_mode'}
            </span>
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="xl:hidden p-2 rounded-lg text-on-surface hover:bg-surface-container"
            aria-label="Toggle navigation menu"
          >
            <span className="material-symbols-outlined text-2xl">
              {menuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="xl:hidden bg-surface-container-lowest border-b border-surface-variant px-6 py-4 mt-2 space-y-2 shadow-lg">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.path}
              onClick={(e) => handleNavClick(e, link.id)}
              className="block py-2 px-4 rounded-xl text-sm font-medium text-on-surface hover:bg-primary-container hover:text-on-primary-container transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-3 border-t border-surface-variant flex flex-col gap-2">
            <ResumeSelector compact />
          </div>
        </div>
      )}
    </header>
  )
}
