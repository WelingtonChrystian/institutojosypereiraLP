import { useEffect } from 'react'
import { LEGAL_PAGES, LEGAL_UPDATED, privacidade, termos } from '../legal'
import { whatsappLink } from '../config'
import { Logo } from './Logo'

export function LegalPage({ slug }: { slug: string }) {
  const doc = LEGAL_PAGES[slug]
  useEffect(() => {
    document.title = `${doc.title} | Instituto Josy Pereira`
    window.scrollTo(0, 0)
  }, [doc])
  const other = doc.slug === termos.slug ? privacidade : termos

  return (
    <div className="legal">
      <header className="legal__bar">
        <a href="/" className="legal__brand" aria-label="Voltar para a página inicial">
          <Logo className="legal__logo" />
        </a>
        <a href="/" className="legal__back">Voltar ao site</a>
      </header>
      <main className="legal__main">
        <p className="legal__kicker">Instituto Josy Pereira</p>
        <h1 className="legal__title">{doc.title}</h1>
        <p className="legal__intro">{doc.intro}</p>
        {doc.sections.map((s) => (
          <section className="legal__section" key={s.title}>
            <h2>{s.title}</h2>
            {s.paragraphs?.map((p) => <p key={p}>{p}</p>)}
            {s.items && <ul>{s.items.map((i) => <li key={i}>{i}</li>)}</ul>}
          </section>
        ))}
        <p className="legal__updated">Última atualização: {LEGAL_UPDATED}.</p>
        <nav className="legal__links" aria-label="Outras páginas">
          <a href={`/${other.slug}`}>{other.title}</a>
          <a href={whatsappLink('Olá! Tenho uma dúvida sobre os termos e a privacidade do site.')} target="_blank" rel="noopener">Falar pelo WhatsApp</a>
        </nav>
      </main>
    </div>
  )
}
