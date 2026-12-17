import { Logo } from './Logo'

// Selo oficial da marca (arquivo de logotipo): "MÉTODO JOSY PEREIRA" e "DETOX CORPO E MENTE"
// em volta do logotipo, separados por dois losangos.
export function Seal({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 200 200" role="img" aria-label="Selo: Método Josy Pereira, Detox Corpo e Mente" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <path id="seal-top" d="M36 100 A64 64 0 0 1 164 100" />
        <path id="seal-bottom" d="M27 100 A73 73 0 0 0 173 100" />
      </defs>
      <g fill="currentColor" fontFamily="'Roboto Condensed', sans-serif" fontWeight="300" fontSize="11.5" letterSpacing="3.4">
        <text textAnchor="middle"><textPath href="#seal-top" startOffset="50%">MÉTODO JOSY PEREIRA</textPath></text>
        <text textAnchor="middle"><textPath href="#seal-bottom" startOffset="50%">DETOX CORPO E MENTE</textPath></text>
        <path d="M31.5 96.6 34.9 100 31.5 103.4 28.1 100Z" />
        <path d="M168.5 96.6 171.9 100 168.5 103.4 165.1 100Z" />
      </g>
      <Logo x={62} y={83.1} width={76} height={33.8} title="" />
    </svg>
  )
}
