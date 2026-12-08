// Vector illustration of a home service booking (no external image needed)
export default function HeroArt() {
  return (
    <svg viewBox="0 0 520 420" className="h-auto w-full" role="img" aria-label="Illustration of a home service booking">
      <defs>
        <linearGradient id="ha-house" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5B50E8" />
          <stop offset="1" stopColor="#2E2A8C" />
        </linearGradient>
        <linearGradient id="ha-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FF8A5B" />
          <stop offset="1" stopColor="#FFC2A5" />
        </linearGradient>
        <radialGradient id="ha-bg" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#E6E4FF" />
          <stop offset="1" stopColor="#F7F6FF" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="260" cy="210" r="200" fill="url(#ha-bg)" />

      <g className="animate-float">
        <path d="M120 236 L260 122 L400 236 V352 H120 Z" fill="url(#ha-house)" />
        <path d="M96 244 L260 110 L424 244" fill="none" stroke="#FF8A5B" strokeWidth="12" strokeLinejoin="round" strokeLinecap="round" />
        <rect x="232" y="268" width="58" height="84" rx="12" fill="#FF8A5B" />
        <rect x="146" y="258" width="58" height="48" rx="10" fill="#E6E4FF" />
        <rect x="316" y="258" width="58" height="48" rx="10" fill="#E6E4FF" />
        <circle cx="280" cy="312" r="4" fill="#13122B" />
      </g>

      <g className="animate-float" style={{ animationDelay: "-2s" }}>
        <rect x="292" y="34" width="200" height="124" rx="20" fill="#ffffff" stroke="#E2E8F0" />
        <circle cx="324" cy="78" r="18" fill="#FFEADF" />
        <path d="M316 80 l6 6 l12 -12" fill="none" stroke="#5B50E8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="352" y="66" width="110" height="10" rx="5" fill="#13122B" />
        <rect x="352" y="84" width="72" height="8" rx="4" fill="#CBD5E1" />
        <rect x="312" y="122" width="160" height="6" rx="3" fill="#E2E8F0" />
        <rect x="312" y="122" width="96" height="6" rx="3" fill="#5B50E8" />
        <circle cx="312" cy="142" r="5" fill="#5B50E8" />
        <circle cx="338" cy="142" r="5" fill="#5B50E8" />
        <circle cx="364" cy="142" r="5" fill="#5B50E8" />
        <circle cx="390" cy="142" r="5" fill="#CBD5E1" />
        <circle cx="416" cy="142" r="5" fill="#CBD5E1" />
        <circle cx="442" cy="142" r="5" fill="#CBD5E1" />
      </g>

      <g className="animate-float" style={{ animationDelay: "-4s" }}>
        <circle cx="104" cy="110" r="36" fill="url(#ha-gold)" />
        <path d="M90 110 l10 10 l20 -22" fill="none" stroke="#13122B" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      <circle cx="462" cy="336" r="10" fill="#FF8A5B" />
      <circle cx="70" cy="330" r="6" fill="#5B50E8" />
    </svg>
  );
}
