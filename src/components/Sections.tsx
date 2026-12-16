import { ctaFinal, faq, garantia, imagine, nav, numeros, paraQuem, pilares, quemSou, resultados } from '../content'
import { INSTAGRAM_URL, YOUTUBE_URL, whatsappLink } from '../config'
import { AmbientVideo } from './AmbientVideo'
import { BackgroundVideo } from './BackgroundVideo'
import { ArrowIcon, CapIcon, ClockIcon, MassageIcon, MindHeartIcon, PlusIcon, StarIcon, TagIcon, WaveIcon, WhatsIcon } from './Icons'
import { TestimonialCarousel } from './TestimonialCarousel'
import { Ticker } from './Ticker'
import { VideoCard } from './VideoCard'

export function Nav() {
  return (
    <header className="nav" data-nav>
      <div className="nav__inner">
        <a className="nav__brand" href="#topo" aria-label="Instituto Josy Pereira, voltar ao topo">
          <strong>Josy Pereira</strong>
          <span>Instituto</span>
        </a>
        <nav aria-label="Seções da página">
          <ul className="nav__links">
            {nav.map((item) => (
              <li key={item.href}><a href={item.href}>{item.label}</a></li>
            ))}
          </ul>
        </nav>
        <a className="btn btn--whats" href={whatsappLink()} target="_blank" rel="noopener">
          <WhatsIcon /> <span>WhatsApp</span>
        </a>
      </div>
    </header>
  )
}

const cardIcons = [ClockIcon, WaveIcon, StarIcon, TagIcon]
const pillarIcons = [CapIcon, MassageIcon, MindHeartIcon]

export function ParaQuem() {
  return (
    <section className="section" aria-labelledby="para-quem-title">
      <div className="container">
        <div className="section-head">
          <h2 className="h2" id="para-quem-title" data-split>{paraQuem.title}</h2>
          <p className="lead" data-rise="50">{paraQuem.lead}</p>
        </div>
        <div className="cards-4" data-rise="50" data-stagger>
          {paraQuem.cards.map((card, i) => {
            const Icon = cardIcons[i]
            return (
              <article className="card" key={card.title}>
                <span className="card__icon"><Icon /></span>
                <h3 className="h3">{card.title}</h3>
                <p className="body">{card.text}</p>
              </article>
            )
          })}
        </div>
      </div>
      <Ticker items={paraQuem.ticker} className="ticker--inline" duration={45} />
    </section>
  )
}

export function Numeros() {
  return (
    <section className="section section--video" id="metodo" aria-labelledby="numeros-title">
      <BackgroundVideo src={numeros.background.src} poster={numeros.background.poster} />
      <div className="container">
        <div className="section-head">
          <h2 className="h2" id="numeros-title" data-split>{numeros.title}</h2>
        </div>
        <div className="numbers" data-rise="50">
          {numeros.items.map((item) => (
            <div className="number" key={item.label}>
              <p className="number__value">
                {item.prefix && <small>{item.prefix.trim()}</small>}
                <span data-count={item.value}>{item.value}</span>
                {item.suffix && <span className="number__suffix">{item.suffix}</span>}
              </p>
              <p className="number__unit">{item.unit}</p>
              <p className="number__label">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Imagine() {
  const g = imagine.gallery
  const cols = [g.slice(0, 3), g.slice(3, 5), g.slice(5, 8)]
  return (
    <section className="imagine" aria-labelledby="imagine-title" data-imagine>
      <div className="imagine__sticky">
        <div className="grain" aria-hidden="true" />
        <div className="imagine__inner" data-imagine-title>
          <h2 className="h2-large imagine__title" id="imagine-title">{imagine.title}</h2>
          {imagine.paragraphs.map((t) => (
            <p className="lead" key={t}>{t}</p>
          ))}
          <a className="btn btn--dark" href={whatsappLink()} target="_blank" rel="noopener">
            <WhatsIcon /> {imagine.cta}
          </a>
        </div>
        <PlusIcon className="imagine__plus imagine__plus--l" />
        <PlusIcon className="imagine__plus imagine__plus--r" />
      </div>
      <div className="imagine__visual">
        <div className="imagine__grid" data-imagine-grid>
          {cols.map((col, c) => (
            <div className="imagine__col" key={c} data-imagine-col={c}>
              {c === 1 && <AmbientVideo {...imagine.video} className="imagine__video" />}
              {col.map((photo) => (
                <figure className="photo-card" key={photo.src}>
                  <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" width={720} height={720} />
                </figure>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="imagine__spacer" aria-hidden="true" />
    </section>
  )
}

export function Pilares() {
  return (
    <section className="section section--cream" aria-labelledby="pilares-title">
      <div className="container">
        <div className="section-head">
          <h2 className="h2" id="pilares-title" data-split>{pilares.title}</h2>
          <p className="lead" data-rise="50">{pilares.lead}</p>
        </div>
        <div className="pillars">
          <div className="pillar-list">
            {pilares.items.map((p, i) => {
              const Icon = pillarIcons[i]
              return (
              <article className="pillar" key={p.n} data-rise="20">
                <span className="pillar__icon" aria-hidden="true"><Icon /></span>
                <div>
                  <h3 className="h3">{p.title}</h3>
                  {p.paragraphs.map((t) => (
                    <p className="body" key={t}>{t}</p>
                  ))}
                  {p.highlight && <p className="pillar__highlight">{p.highlight}</p>}
                </div>
              </article>
              )
            })}
            <a className="btn btn--dark pillars__cta" href={whatsappLink()} target="_blank" rel="noopener" data-rise="20">
              <WhatsIcon /> {pilares.cta}
            </a>
          </div>
          <div data-fade>
            <VideoCard {...pilares.video} />
          </div>
        </div>
      </div>
    </section>
  )
}

export function Resultados() {
  return (
    <section className="section" id="resultados" aria-labelledby="resultados-title">
      <div className="container">
        <div className="section-head">
          <h2 className="h2" id="resultados-title" data-split>{resultados.title}</h2>
          <p className="lead" data-rise="50">{resultados.lead}</p>
        </div>
        <div className="results">
          <div className="results__list" data-rise="50" data-stagger>
            {resultados.items.map((r, i) => (
              <article className="result" key={i}>
                <div className="result__side">
                  <span>Antes</span>
                  <p className="result__before">{r.before}</p>
                </div>
                <span className="result__arrow" aria-hidden="true"><ArrowIcon /></span>
                <div className="result__side">
                  <span>Depois</span>
                  <p className="result__after">{r.after}<em>{r.label}</em></p>
                </div>
              </article>
            ))}
          </div>
          <div data-fade>
            <TestimonialCarousel items={resultados.depoimentos} />
          </div>
          <p className="results__note">{resultados.note}</p>
        </div>
      </div>
    </section>
  )
}

export function QuemSou() {
  return (
    <section className="section section--cream" id="quem-sou" aria-labelledby="quem-sou-title">
      <div className="container about">
        <figure className="about__photo" data-fade>
          <img src={quemSou.photo.src} alt={quemSou.photo.alt} loading="lazy" decoding="async" width={576} height={720} />
        </figure>
        <div className="about__text">
          <h2 className="h2" id="quem-sou-title" data-split>{quemSou.title}</h2>
          {quemSou.paragraphs.map((p) => (
            <p key={p} data-rise="20">{p}</p>
          ))}
          <div className="about__video" data-rise="20">
            <VideoCard {...quemSou.video} />
            <p>Assista: por que valor percebido muda o preço da sua sessão</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Garantia() {
  return (
    <section className="section section--deep" aria-labelledby="garantia-title">
      <div className="container guarantee">
        <div className="seal" data-fade aria-hidden="true">
          <svg className="seal__ring" viewBox="0 0 200 200">
            <defs>
              <path id="seal-path" d="M100,100 m-82,0 a82,82 0 1,1 164,0 a82,82 0 1,1 -164,0" />
            </defs>
            <text fill="#fcf8ef" fontSize="13" fontWeight="600" textLength="505" lengthAdjust="spacing">
              <textPath href="#seal-path">GARANTIA DE 7 DIAS · SEU DINHEIRO DE VOLTA ·</textPath>
            </text>
          </svg>
          <div className="seal__core">
            <strong>7</strong>
            <span>dias</span>
          </div>
        </div>
        <div className="guarantee__body">
          <h2 className="h2" id="garantia-title" data-split>{garantia.title}</h2>
          {garantia.paragraphs.map((t) => (
            <p className="lead" data-rise="20" key={t}>{t}</p>
          ))}
          <div className="guarantee__extras" data-rise="50">
            {garantia.extras.map((e) => (
              <article className="card" key={e.title}>
                <h3 className="h3">{e.title}</h3>
                <p className="body">{e.text}</p>
              </article>
            ))}
          </div>
          <a className="btn btn--whats" href={whatsappLink()} target="_blank" rel="noopener" data-rise="20">
            <WhatsIcon /> {garantia.cta}
          </a>
        </div>
      </div>
    </section>
  )
}

export function Faq() {
  return (
    <section className="section" id="duvidas" aria-labelledby="faq-title">
      <div className="container faq">
        <div className="section-head">
          <h2 className="h2" id="faq-title" data-split>{faq.title}</h2>
          <a className="btn btn--whats" href={whatsappLink('Olá! Tenho uma dúvida sobre o curso do Instituto Josy Pereira.')} target="_blank" rel="noopener" data-rise="20">
            <WhatsIcon /> {faq.cta}
          </a>
        </div>
        <div className="faq__list">
          {faq.items.map((item, i) => (
            <details key={item.q} data-fade data-delay={i * 0.08} open={i === 0}>
              <summary>
                {item.q}
                <span className="faq__icon" aria-hidden="true"><PlusIcon /></span>
              </summary>
              <p className="faq__answer">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Final() {
  return (
    <footer className="final">
      <Ticker items={ctaFinal.ticker} className="ticker--band" duration={35} />
      <div className="final__cta">
        <div className="grain" aria-hidden="true" />
        <h2 className="h2 final__title" data-split>{ctaFinal.title}</h2>
        <p className="lead final__lead" data-rise="20">{ctaFinal.lead}</p>
        <a className="btn btn--whats" href={whatsappLink()} target="_blank" rel="noopener" data-rise="20">
          <WhatsIcon /> {ctaFinal.cta}
        </a>
      </div>
      <div className="footer">
        <div className="footer__inner">
          <p>© {new Date().getFullYear()} {ctaFinal.footer}</p>
          <ul className="footer__links">
            <li><a href={INSTAGRAM_URL} target="_blank" rel="noopener">Instagram</a></li>
            <li><a href={YOUTUBE_URL} target="_blank" rel="noopener">YouTube</a></li>
            <li><a href={whatsappLink()} target="_blank" rel="noopener">WhatsApp</a></li>
          </ul>
        </div>
        <p className="footer__credit">
          Ícones de <a href="https://www.flaticon.com/br/icones-gratis/massagem" target="_blank" rel="noopener" title="massagem ícones">massagem</a> e{' '}
          <a href="https://www.flaticon.com/br/icones-gratis/inteligencia-emocional" target="_blank" rel="noopener" title="inteligencia emocional ícones">inteligência emocional</a> criados por Magnific - Flaticon
        </p>
      </div>
    </footer>
  )
}

export function WhatsFloat() {
  return (
    <a className="whats-float" href={whatsappLink()} target="_blank" rel="noopener" aria-label="Falar com a equipe no WhatsApp" data-whats-float>
      <WhatsIcon />
    </a>
  )
}
