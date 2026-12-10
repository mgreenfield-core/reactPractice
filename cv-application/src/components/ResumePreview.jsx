import '../styles/ResumePreview.css'

const dateFormatter = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeZone: 'UTC' })

function formatDate(date) {
  const parsed = new Date(date)
  return Number.isNaN(parsed.getTime()) ? date : dateFormatter.format(parsed)
}

export function ResumePreview({ cv: { general, education, experience } }) {
  return (
    <section className="preview" aria-labelledby="preview-title">
      <h2 id="preview-title">Résumé preview</h2>
      <article className="resume">
        <header className="resume-header">
          <h3>{general?.fullName || 'Your name'}</h3>
          {general && (
            <div className="contact-details">
              <span>{general.email}</span>
              <span>{general.phone}</span>
            </div>
          )}
        </header>

        <section className="resume-section">
          <h4>Education</h4>
          {education ? (
            <>
              <p className="entry-title">{education.study}</p>
              <p>{education.school}</p>
              <p className="entry-date">
                <time dateTime={education.date}>{formatDate(education.date)}</time>
              </p>
            </>
          ) : (
            <p className="empty-section">Submitted education details will appear here.</p>
          )}
        </section>

        <section className="resume-section">
          <h4>Work experience</h4>
          {experience ? (
            <>
              <p className="entry-title">{experience.position}</p>
              <p>{experience.company}</p>
              <p className="entry-date">
                <time dateTime={experience.start}>{formatDate(experience.start)}</time>
                {' – '}
                <time dateTime={experience.end}>{formatDate(experience.end)}</time>
              </p>
              <p className="responsibilities">{experience.responsibilities}</p>
            </>
          ) : (
            <p className="empty-section">Submitted work details will appear here.</p>
          )}
        </section>
      </article>
    </section>
  )
}
