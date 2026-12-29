import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/roboto-condensed/latin-300.css'
import '@fontsource/roboto-condensed/latin-400.css'
import '@fontsource/roboto-condensed/latin-500.css'
import '@fontsource/roboto-condensed/latin-600.css'
import './styles.css'
import App from './App'
import { LegalPage } from './components/LegalPage'
import { LEGAL_PAGES } from './legal'

// Páginas legais usam a mesma base do site, sem as animações da página inicial
const slug = window.location.pathname.replace(/^\/|\/$/g, '')
const legal = slug in LEGAL_PAGES

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {legal ? <LegalPage slug={slug} /> : <App />}
  </StrictMode>,
)
