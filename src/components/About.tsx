import { useTranslation } from 'react-i18next'
import { GraduationCap, Languages } from 'lucide-react'

function About() {
  const { t } = useTranslation()

  return (
    <section id="about" className="wrap section">
      <h2 className="display">{t('about.title')}</h2>
      <div className="about">
        <figure className="portrait">
          <img src="/portrait.webp" srcSet="/portrait-640.webp 640w, /portrait.webp 1271w" sizes="(max-width: 58rem) 24rem, 28rem" alt={t('about.photo')} width={1271} height={1362} loading="lazy" />
        </figure>
        <p className="statement">{t('about.body')}</p>
        <div className="fact fact-years">
          <strong>{t('about.years')}</strong>
          <p>{t('about.yearsLabel')}</p>
        </div>
        <div className="fact fact-school">
          <GraduationCap aria-hidden="true" />
          <h3>{t('about.educationTitle')}</h3>
          <p><b>{t('about.degree')}</b><br />{t('about.school')}</p>
        </div>
        <div className="fact fact-langs">
          <Languages aria-hidden="true" />
          <h3>{t('about.languagesTitle')}</h3>
          <dl>
            <div><dt>{t('about.spanish')}</dt><dd>{t('about.native')}</dd></div>
            <div><dt>{t('about.english')}</dt><dd>C1+</dd></div>
          </dl>
        </div>
      </div>
    </section>
  )
}

export default About
