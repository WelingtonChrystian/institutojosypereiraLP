import { useState } from 'react'
import { PlayIcon } from './Icons'

type Props = { src: string; poster: string; label: string; className?: string }

export function VideoCard({ src, poster, label, className = '' }: Props) {
  const [playing, setPlaying] = useState(false)
  return (
    <figure className={`video-card ${className}`}>
      {playing ? (
        <video src={src} poster={poster} controls autoPlay playsInline aria-label={label} />
      ) : (
        <>
          <img src={poster} alt="" loading="lazy" decoding="async" width={576} height={1024} />
          <button type="button" className="video-card__play" onClick={() => setPlaying(true)} aria-label={`Assistir: ${label}`}>
            <span className="video-card__btn"><PlayIcon /></span>
            <span className="video-card__label">{label}</span>
          </button>
        </>
      )}
    </figure>
  )
}
