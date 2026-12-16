import { useEffect, useRef, useState } from 'react'
import { PlayIcon, SoundIcon } from './Icons'

type Props = { src: string; poster: string; label: string; place?: string; className?: string }

// Vídeo que toca sem som enquanto está na tela; um toque liga o som.
// Com "reduzir movimento" ligado, não toca sozinho: espera o clique.
export function AmbientVideo({ src, poster, label, place, className = '' }: Props) {
  const ref = useRef<HTMLVideoElement>(null)
  const [muted, setMuted] = useState(true)
  const [playing, setPlaying] = useState(false)
  const [reduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    const video = ref.current
    if (!video || reduced) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {})
        else video.pause()
      },
      { rootMargin: '100px' },
    )
    io.observe(video)
    return () => io.disconnect()
  }, [reduced])

  const toggleSound = () => {
    const video = ref.current
    if (!video) return
    const next = !muted
    video.muted = next
    setMuted(next)
    if (!next) {
      video.currentTime = 0
      video.play().catch(() => {})
    }
  }

  return (
    <figure className={`ambient-video ${className}`}>
      <video
        ref={ref}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload={reduced ? 'none' : 'metadata'}
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      {place && <span className="ambient-video__place">{place}</span>}
      {reduced && !playing ? (
        <button type="button" className="ambient-video__btn" onClick={() => { const v = ref.current; if (v) { v.muted = false; setMuted(false); v.play().catch(() => {}) } }}>
          <PlayIcon /> Assistir com som
        </button>
      ) : (
        <button type="button" className="ambient-video__btn" onClick={toggleSound} aria-pressed={!muted}>
          <SoundIcon muted={muted} /> {muted ? 'Ouvir a Josy' : 'Sem som'}
        </button>
      )}
    </figure>
  )
}
