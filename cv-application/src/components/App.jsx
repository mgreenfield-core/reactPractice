import { useState } from 'react'
import { CvSection } from './CvSection.jsx'
import { ResumePreview } from './ResumePreview.jsx'
import '../styles/App.css'

const sections = [
  {
    id: 'general',
    title: 'General information',
    fields: [
      { name: 'fullName', label: 'Full name', autoComplete: 'name', wide: true },
      { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
      { name: 'phone', label: 'Phone number', type: 'tel', autoComplete: 'tel' },
    ],
  },
  {
    id: 'education',
    title: 'Education',
    fields: [
      { name: 'school', label: 'School name', wide: true },
      { name: 'study', label: 'Title of study' },
      { name: 'date', label: 'Date of study', type: 'date' },
    ],
  },
  {
    id: 'experience',
    title: 'Work experience',
    fields: [
      { name: 'company', label: 'Company name' },
      { name: 'position', label: 'Position title' },
      { name: 'start', label: 'Start date', type: 'date' },
      { name: 'end', label: 'End date', type: 'date', minFrom: 'start' },
      { name: 'responsibilities', label: 'Main responsibilities', type: 'textarea', wide: true },
    ],
  },
]

export function App() {
  const [cv, setCv] = useState({})

  return (
    <main className="cv-builder">
      <header className="page-header">
        <h1>CV Builder</h1>
        <p>Submit each section to add it to your résumé.</p>
      </header>
      <div className="workspace">
        <div className="editor">
          {sections.map(({ id, title, fields }) => (
            <CvSection
              key={id}
              id={id}
              title={title}
              fields={fields}
              onSubmit={(details) => setCv((current) => ({ ...current, [id]: details }))}
            />
          ))}
        </div>
        <ResumePreview cv={cv} />
      </div>
    </main>
  )
}
