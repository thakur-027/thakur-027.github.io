import { useEffect, useId, useRef, useState } from 'react'
import { profile } from '../../data/profile.js'

export default function ResumeSelector({ compact = false }) {
  const [selectedUrl, setSelectedUrl] = useState(profile.resumes[0].url)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef(null)
  const selectId = useId()
  const selected = profile.resumes.find((resume) => resume.url === selectedUrl) || profile.resumes[0]

  useEffect(() => {
    const closeMenu = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false)
      }
    }
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    document.addEventListener('mousedown', closeMenu)
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.removeEventListener('mousedown', closeMenu)
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [])

  return (
    <div ref={menuRef} className={`resume-selector inline-flex items-center gap-2 ${compact ? 'w-full' : ''}`}>
      <div className={`resume-menu-wrap relative ${compact ? 'flex-1' : ''}`}>
        <label id={`${selectId}-label`} className="sr-only">Resume type</label>
        <button
          type="button"
          aria-labelledby={`${selectId}-label`}
          aria-haspopup="listbox"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
          className={`resume-trigger flex items-center justify-between gap-3 bg-surface-container-lowest text-on-surface text-xs font-medium ${
            compact ? 'w-full px-3 py-2.5' : 'px-3 py-2'
          }`}
        >
          <span>{selected.label}</span>
          <span className={`material-symbols-outlined text-sm transition-transform ${menuOpen ? 'rotate-180' : ''}`}>
            expand_more
          </span>
        </button>

        {menuOpen && (
          <div
            role="listbox"
            aria-label="Resume type"
            className="resume-options absolute right-0 z-[70] mt-2 min-w-full"
          >
            {profile.resumes.map((resume) => (
              <button
                type="button"
                role="option"
                aria-selected={resume.url === selectedUrl}
                key={resume.url}
                onClick={() => {
                  setSelectedUrl(resume.url)
                  setMenuOpen(false)
                }}
                className={`resume-option flex w-full items-center justify-between px-3 py-2 text-left text-xs ${
                  resume.url === selectedUrl ? 'is-selected' : ''
                }`}
              >
                <span>{resume.label}</span>
                {resume.url === selectedUrl && (
                  <span className="material-symbols-outlined text-sm">check</span>
                )}
              </button>
            ))}
          </div>
        )}
      </div>
      <a
        href={selectedUrl}
        target="_blank"
        rel="noreferrer"
        className={`inline-flex items-center justify-center gap-2 rounded-full bg-inverse-surface text-inverse-on-surface hover:bg-primary hover:text-on-primary transition-all shadow-xs ${
          compact ? 'flex-1 px-4 py-2.5 text-xs' : 'px-4 py-2 text-sm'
        }`}
      >
        <span className="material-symbols-outlined text-sm">description</span>
        <span>{compact ? 'Download Resume' : 'Resume'}</span>
      </a>
    </div>
  )
}
