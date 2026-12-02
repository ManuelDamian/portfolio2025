import type { CSSProperties, ElementType } from 'react'
import { useTranslation } from 'react-i18next'
import { Cloud, Database, MonitorSmartphone } from 'lucide-react'
import { SiCss3, SiGit, SiHtml5, SiJavascript, SiNodedotjs, SiPostman, SiReact, SiTypescript } from 'react-icons/si'

// El orden y el tamaño arman un mosaico sin huecos en 4 y en 2 columnas
const SKILLS: { id: string; name: string; Icon: ElementType; color: string; size?: 'big' | 'wide' | 'banner' }[] = [
  { id: 'react', name: 'React', Icon: SiReact, color: 'blue', size: 'big' },
  { id: 'ts', name: 'TypeScript', Icon: SiTypescript, color: 'purple', size: 'wide' },
  { id: 'js', name: 'JavaScript', Icon: SiJavascript, color: 'yellow', size: 'wide' },
  { id: 'node', name: 'Node.js', Icon: SiNodedotjs, color: 'green', size: 'wide' },
  { id: 'sql', name: 'SQL', Icon: Database, color: 'orange' },
  { id: 'postman', name: 'Postman', Icon: SiPostman, color: 'red' },
  { id: 'html', name: 'HTML5', Icon: SiHtml5, color: 'orange' },
  { id: 'css', name: 'CSS3', Icon: SiCss3, color: 'blue' },
  { id: 'git', name: 'Git', Icon: SiGit, color: 'red' },
  { id: 'responsive', name: '', Icon: MonitorSmartphone, color: 'green' },
  { id: 'aws', name: 'AWS', Icon: Cloud, color: 'orange', size: 'banner' },
]

function Skills() {
  const { t } = useTranslation()

  return (
    <section id="skills" className="band">
      <div className="wrap section">
        <h2 className="display">{t('skills.title')}</h2>
        <ul className="bento">
          {SKILLS.map(({ id, name, Icon, color, size }) => (
            <li key={id} className={size} style={{ '--c': `var(--${color})` } as CSSProperties}>
              <Icon className="bento-mark" aria-hidden="true" />
              <Icon className="bento-icon" aria-hidden="true" />
              <div>
                <h3>{name || t('skills.responsive')}</h3>
                <p>{t(`skills.use.${id}`)}</p>
              </div>
              {id === 'aws' && <span className="badge">{t('skills.inProgress')}</span>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Skills
