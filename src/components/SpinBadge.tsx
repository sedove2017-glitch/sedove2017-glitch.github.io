/** Круговой штамп «открыт для проектов» — медленно вращается. */
export function SpinBadge({ text = 'ОТКРЫТ ДЛЯ ПРОЕКТОВ · САЙТЫ · 2026 · ' }: { text?: string }) {
  return (
    <div className="relative h-20 w-20 md:h-24 md:w-24">
      <svg viewBox="0 0 120 120" className="h-full w-full animate-[spin-slow_28s_linear_infinite]">
        <defs>
          <path id="badge-circle" d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0" />
        </defs>
        <text
          fill="currentColor"
          className="font-mono text-mute"
          style={{ fontSize: '9px', letterSpacing: '0.2em' }}
        >
          <textPath href="#badge-circle">{text}</textPath>
        </text>
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <span className="block h-2 w-2 rounded-full bg-accent" />
      </div>
    </div>
  )
}
