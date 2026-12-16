type Props = { items: string[]; className?: string; duration?: number }

export function Ticker({ items, className = '', duration = 40 }: Props) {
  const row = (hidden: boolean) => (
    <div className="ticker__track" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <span className="ticker__item" key={item}>{item}</span>
      ))}
    </div>
  )
  return (
    <div className={`ticker ${className}`} style={{ ['--ticker-dur' as string]: `${duration}s` }}>
      {row(false)}
      {row(true)}
      {row(true)}
    </div>
  )
}
