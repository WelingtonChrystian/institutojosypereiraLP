import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { hero } from '../content'
import { whatsappLink } from '../config'
import { WhatsIcon } from './Icons'
import { Logo } from './Logo'

const LiquidCanvas = lazy(() => import('./LiquidCanvas'))

function canUseLiquid() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  // Aparelhos com pouca memória ficam só com a foto
  const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory
  if (mem !== undefined && mem < 2) return false
  try {
    const c = document.createElement('canvas')
    const gl = c.getContext('webgl2') ?? c.getContext('webgl')
    if (!gl) return false
    const info = gl.getExtension('WEBGL_debug_renderer_info')
    const renderer = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : ''
    // Renderização por software (sem GPU) deixa a página lenta: fica só a foto.
    return !/swiftshader|llvmpipe|software/i.test(renderer)
  } catch {
    return false
  }
}

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const [liquid, setLiquid] = useState(false)

  useEffect(() => {
    if (!canUseLiquid()) return
    const start = () => setLiquid(true)
    if (typeof window.requestIdleCallback === 'function') {
      const id = window.requestIdleCallback(start, { timeout: 2500 })
      return () => window.cancelIdleCallback(id)
    }
    const id = setTimeout(start, 1500)
    return () => clearTimeout(id)
  }, [])

  return (
    <section className="hero" ref={ref} id="topo" aria-labelledby="hero-title">
      <div className="hero__media" data-hero="media">
        <picture>
          <source media="(max-width: 809.98px)" srcSet="/img/hero-massagem-mobile.webp" />
          <img
          src="/img/hero-massagem.webp"
          alt="Cliente relaxada durante a Massagem Detox Corpo e Mente, com toalha sobre os olhos e as mãos da terapeuta nos ombros"
          fetchPriority="high"
          decoding="async"
          width={1600}
          height={900}
          />
        </picture>
        {liquid && (
          <Suspense fallback={null}>
            <LiquidCanvas src={window.matchMedia('(max-width: 809.98px)').matches ? '/img/hero-massagem-mobile.webp' : '/img/hero-massagem.webp'} container={ref} />
          </Suspense>
        )}
      </div>
      <div className="hero__shade" />

      <div className="hero__badge" data-hero="badge" aria-hidden="true">
        <span>{hero.badge[0]}</span>
        <span className="hero__ticks">{Array.from({ length: 11 }, (_, i) => <i key={i} />)}</span>
        <span>{hero.badge[1]}</span>
      </div>

      <div className="hero__content">
        <div className="hero__top">
          <div>
            <p className="hero__eyebrow" data-hero="text">{hero.eyebrow}</p>
            <h1 className="hero__title" id="hero-title" data-hero="text">{hero.title}</h1>
          </div>
          <div className="hero__aside" data-hero="text">
            <p className="hero__lead">{hero.lead}</p>
            <a className="btn btn--whats" href={whatsappLink()} target="_blank" rel="noopener">
              <WhatsIcon /> {hero.cta}
            </a>
          </div>
        </div>
        <Logo className="hero__wordmark" />
      </div>
    </section>
  )
}
