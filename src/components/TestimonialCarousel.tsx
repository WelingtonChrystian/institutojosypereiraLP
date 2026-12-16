import { useCallback, useRef, useState } from 'react'
import type { CSSProperties, KeyboardEvent, PointerEvent } from 'react'
import { ArrowIcon, PlayIcon } from './Icons'

type Item = { src: string; poster: string; label: string }
type Props = { items: Item[] }

// Carrossel 3D de depoimentos: o vídeo da frente fica reto, os vizinhos
// giram para trás dos lados. Setas, pontos, teclado e arrastar trocam o depoimento.
export function TestimonialCarousel({ items }: Props) {
  const n = items.length
  const [active, setActive] = useState(0)
  const [playing, setPlaying] = useState(false)
  const drag = useRef<{ x: number; id: number } | null>(null)

  const go = useCallback(
    (next: number) => {
      setPlaying(false)
      setActive(((next % n) + n) % n)
    },
    [n],
  )

  // distância circular até o ativo, entre -n/2 e n/2
  const offsetOf = (i: number) => {
    let d = i - active
    if (d > n / 2) d -= n
    if (d < -n / 2) d += n
    return d
  }

  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(active + 1) }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(active - 1) }
  }

  const onPointerDown = (e: PointerEvent) => {
    if (e.pointerType === 'mouse') return
    drag.current = { x: e.clientX, id: e.pointerId }
  }
  const onPointerUp = (e: PointerEvent) => {
    const start = drag.current
    drag.current = null
    if (!start || start.id !== e.pointerId) return
    const dx = e.clientX - start.x
    if (Math.abs(dx) > 40) go(active + (dx < 0 ? 1 : -1))
  }

  return (
    <div
      className="tcar"
      role="region"
      aria-roledescription="carrossel"
      aria-label="Depoimentos de alunas e alunos"
      onKeyDown={onKey}
    >
      <div className="tcar__stage" onPointerDown={onPointerDown} onPointerUp={onPointerUp} onPointerCancel={() => (drag.current = null)}>
        {items.map((item, i) => {
          const off = offsetOf(i)
          const abs = Math.abs(off)
          const isActive = off === 0
          const style = {
            '--off': off,
            '--abs': abs,
            zIndex: 10 - abs,
            opacity: abs > 2 ? 0 : 1,
            pointerEvents: abs > 2 ? 'none' : undefined,
          } as CSSProperties
          return (
            <figure
              key={item.src}
              className={`tcar__card${isActive ? ' is-active' : ''}`}
              style={style}
              role="group"
              aria-roledescription="depoimento"
              aria-label={`${i + 1} de ${n}: ${item.label}`}
              aria-hidden={!isActive}
              onClick={isActive ? undefined : () => go(i)}
            >
              {isActive && playing ? (
                <video src={item.src} poster={item.poster} controls autoPlay playsInline onEnded={() => go(active + 1)} />
              ) : (
                <>
                  <img src={item.poster} alt="" loading="lazy" decoding="async" width={576} height={1024} draggable={false} />
                  {isActive && (
                    <button type="button" className="tcar__play" onClick={() => setPlaying(true)} aria-label={`Assistir: ${item.label}`}>
                      <span className="tcar__play-btn"><PlayIcon /></span>
                    </button>
                  )}
                </>
              )}
            </figure>
          )
        })}
      </div>

      <div className="tcar__controls">
        <button type="button" className="tcar__arrow tcar__arrow--prev" onClick={() => go(active - 1)} aria-label="Depoimento anterior">
          <ArrowIcon />
        </button>
        <div className="tcar__meta">
          <p className="tcar__label" aria-live="polite">{items[active].label}</p>
          <div className="tcar__dots">
            {items.map((item, i) => (
              <button
                key={item.src}
                type="button"
                className={i === active ? 'is-active' : ''}
                onClick={() => go(i)}
                aria-label={`Ir para o depoimento ${i + 1}`}
                aria-current={i === active}
              />
            ))}
          </div>
        </div>
        <button type="button" className="tcar__arrow" onClick={() => go(active + 1)} aria-label="Próximo depoimento">
          <ArrowIcon />
        </button>
      </div>
    </div>
  )
}
