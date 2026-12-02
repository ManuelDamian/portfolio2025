import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Check, Copy } from 'lucide-react'

const INSTALL = 'pnpm add react-minimal-terminal'

function Projects() {
  const { t } = useTranslation()
  const [status, setStatus] = useState<'idle' | 'copied' | 'copyFail'>('idle')

  const copy = () =>
    navigator.clipboard.writeText(INSTALL).then(
      () => setStatus('copied'),
      () => setStatus('copyFail'),
    )

  return (
    <section id="projects" className="band band-projects">
      <div className="wrap section">
        <h2 className="display">{t('projects.title')}</h2>
        <div>
          <h3 className="project-name" translate="no">react-minimal-terminal</h3>
          <p className="lead">{t('projects.summary')}</p>
          <div className="install">
            <code translate="no">{INSTALL}</code>
            <button type="button" className="icon-btn" onClick={copy} aria-label={t('projects.copy')}>
              {status === 'copied' ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
            </button>
          </div>
          <p className="status" role="status">{status !== 'idle' && t(`projects.${status}`)}</p>
          <div className="actions">
            <a className="btn" href="https://www.npmjs.com/package/react-minimal-terminal">{t('projects.npm')}</a>
            <a className="btn btn-ghost" href="https://github.com/ManuelDamian/react-minimal-terminal">{t('projects.github')}</a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Projects
