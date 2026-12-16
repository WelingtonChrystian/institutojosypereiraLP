import { useEffect, useRef, useState } from 'react'

type Props = { src: string; poster: string; className?: string }

// Vídeo de fundo decorativo: sem som, em loop, só toca quando a seção está na tela.
// Com "reduzir movimento" ligado, fica parado no primeiro quadro.
export function BackgroundVideo({ src, poster, className = '' }: Props) {
  const ref = useRef<HTMLVideoElement>(null)
  const [reduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    const video = ref.current
    if (!video || reduced) return
    video.playbackRate = 1
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {})
        else video.pause()
      },
      { rootMargin: '200px' },
    )
    io.observe(video)
    return () => io.disconnect()
  }, [reduced])

  return (
    <div className={`bg-video ${className}`} aria-hidden="true">
      <video
        ref={ref}
        src={reduced ? undefined : src}
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        disablePictureInPicture
        tabIndex={-1}
      />
      <div className="bg-video__shade" />
    </div>
  )
}
