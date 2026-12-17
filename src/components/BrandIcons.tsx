// Ícones próprios da marca: traço arredondado e curvas suaves, com motivos do Manual
// (gota de óleo, folha de monstera, mãos em concha, losango do selo).
type P = { className?: string }

const base = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
}

// Muito atendimento: ampulheta de curvas suaves
export function HourglassIcon({ className }: P) {
  return (
    <svg className={className} {...base}>
      <path d="M8 3.5h8M8 20.5h8M8.5 3.5c0 4.2 7 5 7 8.5s-7 4.3-7 8.5M15.5 3.5c0 4.2-7 5-7 8.5s7 4.3 7 8.5" />
    </svg>
  )
}

// Alívio momentâneo: gota
export function DropIcon({ className }: P) {
  return (
    <svg className={className} {...base}>
      <path d="M12 3.5c3 3.6 5.5 6.2 5.5 9.2a5.5 5.5 0 0 1-11 0c0-3 2.5-5.6 5.5-9.2Z" />
      <path d="M9.6 13.6a2.7 2.7 0 0 0 2.1 2.2" />
    </svg>
  )
}

// Valorização: losango do selo
export function DiamondIcon({ className }: P) {
  return (
    <svg className={className} {...base}>
      <path d="M12 3.5 20.5 12 12 20.5 3.5 12Z" />
      <path d="M12 8.2 15.8 12 12 15.8 8.2 12Z" />
    </svg>
  )
}

// Preço: moeda com cifra de curva suave
export function CoinIcon({ className }: P) {
  return (
    <svg className={className} {...base}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M9 14.6c.8 1.1 1.9 1.6 3.1 1.6 1.4 0 2.5-.7 2.5-1.8 0-2.5-5.3-1.3-5.3-4 0-1.1 1-1.8 2.4-1.8 1.2 0 2.1.5 2.7 1.4M12 6.6v1.3M12 16.2v1.2" />
    </svg>
  )
}

// Formação online e presencial: tela com play
export function ScreenPlayIcon({ className }: P) {
  return (
    <svg className={className} {...base}>
      <path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 13.5Z" />
      <path d="M10.4 8.5v3.9l3.3-1.95ZM9 20h6M12 16v4" />
    </svg>
  )
}

// Técnica exclusiva: gota de óleo nas mãos em concha
export function OilHandsIcon({ className }: P) {
  return (
    <svg className={className} {...base}>
      <path d="M12 2.8c1.8 2.1 3.1 3.6 3.1 5.3a3.1 3.1 0 0 1-6.2 0c0-1.7 1.3-3.2 3.1-5.3Z" />
      <path d="M3.5 14.6c2.3 2.7 5 4 8.5 4s6.2-1.3 8.5-4M6.4 12.6c1.5 1.5 3.4 2.3 5.6 2.3s4.1-.8 5.6-2.3" />
    </svg>
  )
}

// Inteligência emocional: folha de monstera
export function LeafIcon({ className }: P) {
  return (
    <svg className={className} {...base}>
      <path d="M12 20.5C6 18.5 3.8 13.5 5 8.2 5.6 5.6 8 4 12 3.5c4 .5 6.4 2.1 7 4.7 1.2 5.3-1 10.3-7 12.3ZM12 20.5V9" />
      <path d="M12 13l-3.2-1.5M12 13l3.2-1.5M12 16.6l-2.4-1M12 16.6l2.4-1" />
    </svg>
  )
}
