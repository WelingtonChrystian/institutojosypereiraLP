import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { CustomEase } from 'gsap/CustomEase'
import { useGSAP } from '@gsap/react'
import Lenis from 'lenis'
import { Hero } from './components/Hero'
import { Logo } from './components/Logo'
import { Faq, Final, Garantia, Imagine, Nav, Numeros, ParaQuem, Pilares, QuemSou, Resultados, WhatsFloat } from './components/Sections'

gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase, useGSAP)

// Curvas tiradas do template Sensoria (Framer)
CustomEase.create('sensoria', 'M0,0 C0.44,0 0.13,0.96 1,1')
CustomEase.create('heroReveal', 'M0,0 C0,1.07 0.25,0.98 1,1')

const ONCE = { start: 'top 85%', once: true } as const

export default function App() {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const nav = q('[data-nav]')[0] as HTMLElement
      const float = q('[data-whats-float]')[0] as HTMLElement
      const lightSections = q('.section--cream') as HTMLElement[]

      // Navbar: some ao rolar para baixo, volta ao rolar para cima; fica sólida depois do topo
      ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate(self) {
          const y = self.scroll()
          nav.classList.toggle('is-solid', y > 220)
          nav.classList.toggle('is-hidden', self.direction === 1 && y > 400)
          float.classList.toggle('is-visible', y > window.innerHeight * 0.6)
          // Botão flutuante: sálvia quando o centro dele está sobre uma seção creme claro
          const fr = float.getBoundingClientRect()
          const cy = fr.top + fr.height / 2
          const onLight = lightSections.some((sec) => {
            const r = sec.getBoundingClientRect()
            return r.top <= cy && r.bottom >= cy
          })
          float.classList.toggle('is-on-light', onLight)
        },
      })

      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const lenis = new Lenis({ autoRaf: false, anchors: { offset: -80 } })
        lenis.on('scroll', ScrollTrigger.update)
        const raf = (time: number) => lenis.raf(time * 1000)
        gsap.ticker.add(raf)
        gsap.ticker.lagSmoothing(0)

        // Abertura: preloader sobe, foto assenta e o texto desce em cascata
        const pre = q('[data-preloader]')[0]
        const intro = gsap.timeline()
        intro
          .from(pre.querySelector('p'), { autoAlpha: 0, y: 12, duration: 0.6, ease: 'sensoria' })
          .to(pre, { yPercent: -100, duration: 0.9, ease: 'expo.inOut' }, '+=0.25')
          .set(pre, { display: 'none' })
          .from(q('[data-hero="media"]'), { scale: 1.5, y: -200, duration: 1.7, ease: 'heroReveal' }, '<-0.55')
          .from(q('[data-hero="text"]'), { autoAlpha: 0, y: -40, duration: 1, ease: 'expo.out', stagger: 0.12 }, '<0.35')
          .from(q('[data-hero="wordmark"]'), { autoAlpha: 0, y: 40, duration: 1.2, ease: 'expo.out' }, '<0.1')
          .from(q('[data-hero="badge"]'), { autoAlpha: 0, duration: 1 }, '<0.3')

        // Parallax do hero ao sair da tela
        gsap.to(q('[data-hero="media"]'), {
          yPercent: 18,
          ease: 'none',
          scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
        })

        // Títulos: palavra por palavra
        q('[data-split]').forEach((el) => {
          SplitText.create(el, {
            type: 'words',
            wordsClass: 'word',
            autoSplit: true,
            onSplit(self) {
              return gsap.from(self.words, {
                autoAlpha: 0,
                y: 10,
                duration: 0.9,
                ease: 'sensoria',
                stagger: 0.02,
                scrollTrigger: { trigger: el, ...ONCE },
              })
            },
          })
        })

        // Blocos sobem ao entrar
        q('[data-rise]').forEach((el) => {
          const y = Number(el.getAttribute('data-rise')) || 50
          const targets = el.hasAttribute('data-stagger') ? el.children : el
          gsap.from(targets, {
            autoAlpha: 0,
            y,
            duration: 1.1,
            ease: 'expo.out',
            stagger: 0.1,
            scrollTrigger: { trigger: el, ...ONCE },
          })
        })

        // Cards aparecem suaves, com atraso escalonado
        q('[data-fade]').forEach((el) => {
          gsap.from(el, {
            autoAlpha: 0,
            duration: 1.2,
            ease: 'sensoria',
            delay: Number(el.getAttribute('data-delay')) || 0,
            scrollTrigger: { trigger: el, ...ONCE },
          })
        })

        // Números contam ao entrar
        q('[data-count]').forEach((el) => {
          const end = Number(el.getAttribute('data-count'))
          if (!end) return
          const obj = { v: 0 }
          gsap.to(obj, {
            v: end,
            duration: 1.6,
            ease: 'expo.out',
            onUpdate: () => { el.textContent = String(Math.round(obj.v)) },
            scrollTrigger: { trigger: el, ...ONCE },
          })
        })

        // Imagine: título cresce enquanto o bloco fixo entra; galeria endireita em 3D
        const section = q('[data-imagine]')[0]
        gsap.fromTo(
          q('[data-imagine-title]'),
          { scale: 0.35, autoAlpha: 0 },
          { scale: 1, autoAlpha: 1, ease: 'none', scrollTrigger: { trigger: section, start: 'top 85%', end: 'top 5%', scrub: 0.6 } },
        )
        gsap.fromTo(
          q('[data-imagine-grid]'),
          { rotateX: 12, y: 80 },
          { rotateX: 0, y: 0, ease: 'none', scrollTrigger: { trigger: q('[data-imagine-grid]')[0], start: 'top bottom', end: 'top 25%', scrub: 0.6 } },
        )
        q('[data-imagine-col]').forEach((col) => {
          const c = Number(col.getAttribute('data-imagine-col'))
          gsap.to(col, {
            yPercent: c === 1 ? -12 : 6,
            ease: 'none',
            scrollTrigger: { trigger: q('[data-imagine-grid]')[0], start: 'top bottom', end: 'bottom top', scrub: true },
          })
        })

        return () => {
          gsap.ticker.remove(raf)
          lenis.destroy()
        }
      })

      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set(q('[data-preloader]'), { display: 'none' })
      })
    },
    { scope: root },
  )

  return (
    <div ref={root}>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <div className="preloader" data-preloader aria-hidden="true">
        <Logo className="preloader__logo" />
      </div>
      <Nav />
      <main id="conteudo">
        <Hero />
        <ParaQuem />
        <Numeros />
        <Imagine />
        <Pilares />
        <Resultados />
        <QuemSou />
        <Garantia />
        <Faq />
      </main>
      <Final />
      <WhatsFloat />
    </div>
  )
}
