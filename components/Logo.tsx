export default function Logo() {
  return (
    <div className="flex items-center gap-2">
      {/* Logo SVG */}
      <svg width="32" height="32" viewBox="0 0 32 32" className="text-primary" fill="none">
        {/* Brain/AI symbol - two interconnected nodes */}
        <g>
          {/* Left node */}
          <circle cx="10" cy="16" r="5" stroke="currentColor" strokeWidth="1.5" />
          {/* Right node */}
          <circle cx="22" cy="16" r="5" stroke="currentColor" strokeWidth="1.5" />
          {/* Connecting line - curved upward */}
          <path
            d="M 15 12 Q 16 6 17 12"
            stroke="currentColor"
            strokeWidth="1.5"
            fill="none"
            strokeLinecap="round"
          />
          {/* Connecting line - center */}
          <line x1="15" y1="16" x2="17" y2="16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          {/* Connecting line - curved downward */}
          <path
            d="M 15 20 Q 16 26 17 20"
            stroke="currentColor"
            strokeWidth="1.5"
            fill="none"
            strokeLinecap="round"
          />
          {/* Central glow dot */}
          <circle cx="16" cy="16" r="1.5" fill="currentColor" />
        </g>
      </svg>

      {/* Text Logo */}
      <span className="font-bold text-xl text-primary font-display">Aigenwerk</span>
    </div>
  )
}
