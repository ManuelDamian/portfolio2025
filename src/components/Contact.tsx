import { useState, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react'
import { SiGithub } from 'react-icons/si'
import { FaLinkedinIn } from 'react-icons/fa6'

export const EMAIL = 'manueldamianforjob@gmail.com'
// Access key pública de Web3Forms: está pensada para ir en el cliente
const ACCESS_KEY = '9c0f888c-e607-47a9-9638-a614ddf99a36'

function Contact() {
  const { t } = useTranslation()
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle')

  const [copied, setCopied] = useState(false)
  const [length, setLength] = useState(0)

  const copy = () => navigator.clipboard.writeText(EMAIL).then(() => setCopied(true), () => setCopied(false))

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const body = new FormData(form)
    body.append('access_key', ACCESS_KEY)
    setStatus('sending')
    try {
      const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { Accept: 'application/json' }, body })
      if (!(await res.json()).success) throw new Error()
      form.reset()
      setLength(0)
      setStatus('ok')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="band band-contact">
      <div className="wrap section contact">
        <div className="contact-info">
          <h2 className="display">{t('contact.title')}</h2>
          <p className="lead">{t('contact.body')}</p>
          <h3>{t('contact.direct')}</h3>
          <ul className="channels">
            <li>
              <a href={`mailto:${EMAIL}`}>
                <Mail aria-hidden="true" />
                <span><b>{t('contact.mail')}</b>{EMAIL}</span>
              </a>
              <button type="button" className="icon-btn" onClick={copy} aria-label={t('contact.copyMail')}>
                {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
              </button>
              <span className="sr-only" role="status">{copied && t('projects.copied')}</span>
            </li>
            <li>
              <a href="https://www.linkedin.com/in/manuel-damian">
                <FaLinkedinIn aria-hidden="true" />
                <span translate="no"><b>LinkedIn</b>in/manuel-damian</span>
                <ArrowUpRight className="go" aria-hidden="true" />
              </a>
            </li>
            <li>
              <a href="https://github.com/ManuelDamian">
                <SiGithub aria-hidden="true" />
                <span translate="no"><b>GitHub</b>ManuelDamian</span>
                <ArrowUpRight className="go" aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>
        <form className="form" onSubmit={onSubmit}>
          <p className="form-bar"><i aria-hidden="true" />{t('contact.formTitle')}</p>
          <div className="form-body">
            <label>{t('contact.name')}<input name="name" autoComplete="name" enterKeyHint="next" required /></label>
            <label>{t('contact.email')}<input name="email" type="email" autoComplete="email" autoCapitalize="none" enterKeyHint="next" spellCheck={false} required /></label>
            <label>{t('contact.message')}<textarea name="message" autoComplete="off" maxLength={3000} onChange={(e) => setLength(e.target.value.length)} required /></label>
            <p className="count" aria-hidden="true">{length} / 3000</p>
            <button className="btn" disabled={status === 'sending'}>
              {t(status === 'sending' ? 'contact.sending' : 'contact.send')}
            </button>
            <p className={`status ${status}`} role="status">
              {(status === 'ok' || status === 'error') && t(`contact.${status}`)}
            </p>
          </div>
        </form>
      </div>
    </section>
  )
}

export default Contact
