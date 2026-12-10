import { useState } from 'react'
import '../styles/CvSection.css'

export function CvSection({ id, title, fields, onSubmit }) {
  const [details, setDetails] = useState({})
  const [isEditing, setIsEditing] = useState(true)

  function handleChange(event) {
    const { name, value } = event.target
    setDetails((current) => ({ ...current, [name]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    onSubmit(details)
    setIsEditing(false)
  }

  return (
    <section className="cv-section" aria-labelledby={id + '-title'}>
      <header className="cv-section-header">
        <h2 id={id + '-title'}>{title}</h2>
        {!isEditing && (
          <button
            type="button"
            className="edit-button"
            aria-label={'Edit ' + title.toLowerCase()}
            onClick={() => setIsEditing(true)}
          >
            Edit
          </button>
        )}
      </header>

      {isEditing && (
        <form className="section-form" onSubmit={handleSubmit}>
          {fields.map(({ name, label, type = 'text', autoComplete, minFrom, wide }) => (
            <label key={name} className={wide ? 'field field-wide' : 'field'}>
              <span>{label}</span>
              {type === 'textarea' ? (
                <textarea name={name} value={details[name] ?? ''} onChange={handleChange} rows={4} required />
              ) : (
                <input
                  type={type}
                  name={name}
                  value={details[name] ?? ''}
                  onChange={handleChange}
                  autoComplete={autoComplete}
                  min={minFrom ? details[minFrom] : undefined}
                  required
                />
              )}
            </label>
          ))}
          <button type="submit" className="submit-button" aria-label={'Submit ' + title.toLowerCase()}>
            Submit
          </button>
        </form>
      )}
    </section>
  )
}
