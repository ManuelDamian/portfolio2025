import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'react-minimal-terminal/dist/style.css'
import './styles.scss'
import './i18n'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
