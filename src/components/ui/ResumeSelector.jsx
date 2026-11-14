import { useId, useState } from 'react'
import { profile } from '../../data/profile.js'

export default function ResumeSelector({ compact = false }) {
  const [selectedUrl, setSelectedUrl] = useState(profile.resumes[0].url)
  const selectId = useId()

  return (
    <div className={`inline-flex items-center gap-2 ${compact ? 'w-full' : ''}`}>
      <label htmlFor={selectId} className="sr-only">
        Resume type
      </label>
      <select
        id={selectId}
        value={selectedUrl}
        onChange={(event) => setSelectedUrl(event.target.value)}
        className={`rounded-full border border-surface-variant bg-surface-container-lowest text-on-surface text-xs font-medium focus:outline-none focus:ring-2 focus:ring-primary ${
          compact ? 'flex-1 px-3 py-2.5' : 'px-3 py-2'
        }`}
      >
        {profile.resumes.map((resume) => (
          <option key={resume.url} value={resume.url}>
            {resume.label}
          </option>
        ))}
      </select>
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
