import { useTranslation } from 'react-i18next'
import Header from './components/Header'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Skills from './components/Skills'
import About from './components/About'
import Contact, { EMAIL } from './components/Contact'

function App() {
  const { t } = useTranslation()

  return (
    <>
      <a className="skip-link" href="#main">{t('skip')}</a>
      <Header />
      <main id="main">
        <Hero />
        <Projects />
        <Experience />
        <Skills />
        <About />
        <Contact />
      </main>
      <footer className="footer wrap">
        <span translate="no">Manuel Damián</span>
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        <a href="https://github.com/ManuelDamian" translate="no">GitHub</a>
        <a href="https://www.linkedin.com/in/manuel-damian" translate="no">LinkedIn</a>
      </footer>
    </>
  )
}

export default App
