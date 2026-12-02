import { useTranslation } from 'react-i18next'

interface Job {
  company: string
  role: string
  points: string[]
}

function Experience() {
  const { t } = useTranslation()
  const jobs = t('experience.jobs', { returnObjects: true }) as Job[]

  return (
    <section id="experience" className="wrap section">
      <h2 className="display">{t('experience.title')}</h2>
      <ol className="jobs">
        {jobs.map((job, i) => (
          <li key={job.company} style={{ '--i': i } as React.CSSProperties}>
            <div>
              <h3 translate="no">{job.company}</h3>
              <p className="job-role">{job.role}</p>
            </div>
            <ul>
              {job.points.map((point) => <li key={point}>{point}</li>)}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default Experience
