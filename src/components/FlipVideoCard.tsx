import { useRef, useState } from 'react'
import { PlayIcon } from './Icons'

type Props = {
  photo: { src: string; alt: string }
  video: { src: string; poster: string; label: string }
  caption: string
}

// Foto com botão de play: ao apertar, o card vira e o vídeo começa no verso.
export function FlipVideoCard({ photo, video, caption }: Props) {
  const [flipped, setFlipped] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  const playRef = useRef<HTMLButtonElement>(null)

  const open = () => {
    setFlipped(true)
    const v = videoRef.current
    if (!v) return
    v.currentTime = 0
    // play() dentro do clique, para o navegador liberar o som
    v.play().catch(() => {})
  }

  const close = () => {
    videoRef.current?.pause()
    setFlipped(false)
    playRef.current?.focus({ preventScroll: true })
  }

  return (
    <figure className="about__media" data-fade>
      <div className={flipped ? 'flip is-flipped' : 'flip'}>
        <div className="flip__inner">
          <div className="flip__face flip__front" inert={flipped}>
            <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" width={576} height={720} />
            <button ref={playRef} type="button" className="flip__play" onClick={open} aria-label={`Assistir o vídeo: ${video.label}`}>
              <span className="video-card__btn"><PlayIcon /></span>
            </button>
          </div>
          <div className="flip__face flip__back" inert={!flipped}>
            <div className="flip__backdrop" style={{ backgroundImage: `url(${video.poster})` }} aria-hidden="true" />
            <video
              ref={videoRef}
              src={video.src}
              poster={video.poster}
              preload="none"
              playsInline
              controls={flipped}
              onEnded={close}
              aria-label={video.label}
            />
            <button type="button" className="flip__close" onClick={close} aria-label="Fechar o vídeo e voltar para a foto">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>
        </div>
      </div>
      <figcaption className="about__caption">{caption}</figcaption>
    </figure>
  )
}
