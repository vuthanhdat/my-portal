export type ChibiStickerKind =
  | 'neko'
  | 'teru'
  | 'dango'
  | 'matcha'
  | 'sakura'
  | 'daruma'
  | 'shiba'
  | 'onigiri'

export interface ChibiStickerCatalogItem {
  kind: ChibiStickerKind
  label: string
}

export const CHIBI_STICKER_CATALOG: ChibiStickerCatalogItem[] = [
  { kind: 'neko', label: 'Mèo Neko' },
  { kind: 'shiba', label: 'Cún Shiba' },
  { kind: 'dango', label: 'Bánh Dango' },
  { kind: 'matcha', label: 'Trà Matcha' },
  { kind: 'teru', label: 'Teru Bōzu' },
  { kind: 'sakura', label: 'Hoa Sakura' },
  { kind: 'daruma', label: 'Daruma' },
  { kind: 'onigiri', label: 'Cơm Onigiri' },
]

export function ChibiArtwork({
  kind,
  className = 'w-16 h-16',
}: {
  kind: ChibiStickerKind
  className?: string
}) {
  switch (kind) {
    case 'neko':
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none">
          {/* Die-cut sticker backing */}
          <g filter="drop-shadow(0 4px 8px rgba(0,0,0,0.16))">
            <path
              d="M24,38 L19,14 L42,27 Q50,25 58,27 L81,14 L76,38 C83,46 84,60 79,71 C73,83 62,87 50,87 C38,87 27,83 21,71 C16,60 17,46 24,38 Z"
              fill="#ffffff"
              stroke="#ffffff"
              strokeWidth="8"
              strokeLinejoin="round"
            />
            <path d="M24,38 L19,14 L42,27 Z" fill="#fffbeb" stroke="#292524" strokeWidth="2.8" strokeLinejoin="round" />
            <path d="M76,38 L81,14 L58,27 Z" fill="#fffbeb" stroke="#292524" strokeWidth="2.8" strokeLinejoin="round" />
            <path d="M26,33 L24,21 L35,28 Z" fill="#fda4af" />
            <path d="M74,33 L76,21 L65,28 Z" fill="#fda4af" />
            <ellipse cx="50" cy="56" rx="30" ry="27" fill="#fffbeb" stroke="#292524" strokeWidth="2.8" />
            {/* Forehead stripes */}
            <path d="M44,31 L44,38 M50,30 L50,39 M56,31 L56,38" stroke="#f59e0b" strokeWidth="2.6" strokeLinecap="round" />
            {/* Happy eyes */}
            <path d="M34,53 Q38,47 42,53" stroke="#292524" strokeWidth="2.8" strokeLinecap="round" />
            <path d="M58,53 Q62,47 66,53" stroke="#292524" strokeWidth="2.8" strokeLinecap="round" />
            {/* Rosy cheeks */}
            <ellipse cx="30" cy="60" rx="5" ry="2.8" fill="#fb7185" opacity="0.55" />
            <ellipse cx="70" cy="60" rx="5" ry="2.8" fill="#fb7185" opacity="0.55" />
            {/* Nose & mouth */}
            <path d="M45,60 Q47.5,64 50,60 Q52.5,64 55,60" stroke="#292524" strokeWidth="2.4" strokeLinecap="round" />
            {/* Red collar & gold bell */}
            <path d="M30,78 Q50,86 70,78" stroke="#ef4444" strokeWidth="5" strokeLinecap="round" />
            <circle cx="50" cy="83" r="6" fill="#fbbf24" stroke="#292524" strokeWidth="2.2" />
            <circle cx="50" cy="84" r="1.4" fill="#292524" />
          </g>
        </svg>
      )

    case 'shiba':
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none">
          <g filter="drop-shadow(0 4px 8px rgba(0,0,0,0.16))">
            <path
              d="M22,40 L18,16 L40,28 Q50,25 60,28 L82,16 L78,40 C85,49 85,64 78,74 C71,84 61,88 50,88 C39,88 29,84 22,74 C15,64 15,49 22,40 Z"
              fill="#ffffff"
              stroke="#ffffff"
              strokeWidth="8"
              strokeLinejoin="round"
            />
            <path d="M23,40 L18,16 L41,28 Z" fill="#f59e0b" stroke="#292524" strokeWidth="2.8" strokeLinejoin="round" />
            <path d="M77,40 L82,16 L59,28 Z" fill="#f59e0b" stroke="#292524" strokeWidth="2.8" strokeLinejoin="round" />
            <path d="M25,35 L23,23 L34,29 Z" fill="#fef3c7" />
            <path d="M75,35 L77,23 L66,29 Z" fill="#fef3c7" />
            <ellipse cx="50" cy="57" rx="31" ry="27" fill="#f59e0b" stroke="#292524" strokeWidth="2.8" />
            {/* Cream lower cheeks */}
            <path
              d="M21,60 Q32,48 45,56 Q50,59 55,56 Q68,48 79,60 C77,76 65,84 50,84 C35,84 23,76 21,60 Z"
              fill="#fffbeb"
            />
            {/* Cute Shiba eyebrows */}
            <ellipse cx="38" cy="44" rx="4" ry="2.2" fill="#fffbeb" />
            <ellipse cx="62" cy="44" rx="4" ry="2.2" fill="#fffbeb" />
            {/* Eyes */}
            <circle cx="37" cy="54" r="3.4" fill="#292524" />
            <circle cx="63" cy="54" r="3.4" fill="#292524" />
            <circle cx="36" cy="52.8" r="1.2" fill="#ffffff" />
            <circle cx="62" cy="52.8" r="1.2" fill="#ffffff" />
            {/* Blush */}
            <ellipse cx="29" cy="61" rx="4.8" ry="2.5" fill="#fb7185" opacity="0.55" />
            <ellipse cx="71" cy="61" rx="4.8" ry="2.5" fill="#fb7185" opacity="0.55" />
            {/* Nose & happy smile */}
            <ellipse cx="50" cy="59" rx="4" ry="2.8" fill="#292524" />
            <path d="M44,65 Q47,69 50,65 Q53,69 56,65" stroke="#292524" strokeWidth="2.4" strokeLinecap="round" />
          </g>
        </svg>
      )

    case 'dango':
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none">
          <g filter="drop-shadow(0 4px 8px rgba(0,0,0,0.16))">
            <g transform="rotate(-24 50 50)">
              <line x1="50" y1="8" x2="50" y2="94" stroke="#ffffff" strokeWidth="12" strokeLinecap="round" />
              <circle cx="50" cy="24" r="15" fill="#ffffff" stroke="#ffffff" strokeWidth="7" />
              <circle cx="50" cy="48" r="15" fill="#ffffff" stroke="#ffffff" strokeWidth="7" />
              <circle cx="50" cy="72" r="15" fill="#ffffff" stroke="#ffffff" strokeWidth="7" />
              {/* Skewer */}
              <line x1="50" y1="10" x2="50" y2="94" stroke="#b45309" strokeWidth="4" strokeLinecap="round" />
              {/* Pink mochi */}
              <circle cx="50" cy="24" r="14" fill="#fbcfe8" stroke="#292524" strokeWidth="2.6" />
              <circle cx="45" cy="23" r="1.8" fill="#292524" />
              <circle cx="55" cy="23" r="1.8" fill="#292524" />
              <path d="M48,26 Q50,28.5 52,26" stroke="#292524" strokeWidth="1.8" strokeLinecap="round" />
              {/* White mochi */}
              <circle cx="50" cy="48" r="14" fill="#fffbeb" stroke="#292524" strokeWidth="2.6" />
              <path d="M43,47 Q45.5,44 48,47 M52,47 Q54.5,44 57,47" stroke="#292524" strokeWidth="2" strokeLinecap="round" />
              <ellipse cx="42" cy="50" rx="2.4" ry="1.3" fill="#fb7185" opacity="0.6" />
              <ellipse cx="58" cy="50" rx="2.4" ry="1.3" fill="#fb7185" opacity="0.6" />
              {/* Matcha mochi */}
              <circle cx="50" cy="72" r="14" fill="#a7f3d0" stroke="#292524" strokeWidth="2.6" />
              <circle cx="45" cy="71" r="1.8" fill="#292524" />
              <circle cx="55" cy="71" r="1.8" fill="#292524" />
              <path d="M48,74 Q50,76.5 52,74" stroke="#292524" strokeWidth="1.8" strokeLinecap="round" />
            </g>
          </g>
        </svg>
      )

    case 'matcha':
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none">
          <g filter="drop-shadow(0 4px 8px rgba(0,0,0,0.16))">
            <rect x="20" y="36" width="60" height="48" rx="16" fill="#ffffff" stroke="#ffffff" strokeWidth="8" />
            {/* Steam wisps */}
            <path d="M38,26 Q35,19 39,13" stroke="#a7f3d0" strokeWidth="3" strokeLinecap="round" />
            <path d="M50,23 Q47,16 51,10" stroke="#6ee7b7" strokeWidth="3" strokeLinecap="round" />
            <path d="M62,26 Q59,19 63,13" stroke="#a7f3d0" strokeWidth="3" strokeLinecap="round" />
            {/* Ceramic cup */}
            <path
              d="M22,38 L78,38 L74,73 C73,81 65,86 50,86 C35,86 27,81 26,73 Z"
              fill="#f5f5f4"
              stroke="#292524"
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
            {/* Matcha rim */}
            <ellipse cx="50" cy="38" rx="28" ry="8" fill="#34d399" stroke="#292524" strokeWidth="2.8" />
            <ellipse cx="50" cy="38" rx="16" ry="3.8" fill="#a7f3d0" opacity="0.65" />
            {/* Kawaii face */}
            <circle cx="40" cy="60" r="2.6" fill="#292524" />
            <circle cx="60" cy="60" r="2.6" fill="#292524" />
            <ellipse cx="34" cy="65" rx="4" ry="2" fill="#fb7185" opacity="0.55" />
            <ellipse cx="66" cy="65" rx="4" ry="2" fill="#fb7185" opacity="0.55" />
            <path d="M46,64 Q50,68 54,64" stroke="#292524" strokeWidth="2.2" strokeLinecap="round" />
          </g>
        </svg>
      )

    case 'teru':
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none">
          <g filter="drop-shadow(0 4px 8px rgba(0,0,0,0.16))">
            <path
              d="M50,12 C62,12 71,21 71,33 C71,41 67,47 62,50 L74,86 Q63,79 56,87 Q50,80 44,87 Q37,79 26,86 L38,50 C33,47 29,41 29,33 C29,21 38,12 50,12 Z"
              fill="#ffffff"
              stroke="#ffffff"
              strokeWidth="8"
              strokeLinejoin="round"
            />
            <line x1="50" y1="4" x2="50" y2="14" stroke="#f43f5e" strokeWidth="2.6" strokeLinecap="round" />
            <path
              d="M38,49 L27,85 Q37,78 44,86 Q50,79 56,86 Q63,78 73,85 L62,49 Z"
              fill="#ffffff"
              stroke="#292524"
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
            <circle cx="50" cy="33" r="19" fill="#ffffff" stroke="#292524" strokeWidth="2.8" />
            <path d="M36,50 Q50,55 64,50" stroke="#f43f5e" strokeWidth="4.2" strokeLinecap="round" />
            <circle cx="43" cy="32" r="2.4" fill="#292524" />
            <circle cx="57" cy="32" r="2.4" fill="#292524" />
            <ellipse cx="38" cy="37" rx="3.8" ry="2" fill="#fb7185" opacity="0.6" />
            <ellipse cx="62" cy="37" rx="3.8" ry="2" fill="#fb7185" opacity="0.6" />
            <path d="M46,37 Q50,41 54,37" stroke="#292524" strokeWidth="2.2" strokeLinecap="round" />
          </g>
        </svg>
      )

    case 'sakura':
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none">
          <g filter="drop-shadow(0 4px 8px rgba(0,0,0,0.16))">
            <circle cx="50" cy="50" r="36" fill="#ffffff" stroke="#ffffff" strokeWidth="6" />
            {[0, 72, 144, 216, 288].map((deg) => (
              <path
                key={deg}
                d="M50,48 C38,34 36,18 45,13 L50,20 L55,13 C64,18 62,34 50,48 Z"
                fill="#fbcfe8"
                stroke="#292524"
                strokeWidth="2.4"
                strokeLinejoin="round"
                transform={`rotate(${deg} 50 50)`}
              />
            ))}
            <circle cx="50" cy="50" r="14" fill="#fef08a" stroke="#292524" strokeWidth="2.4" />
            <circle cx="45" cy="49" r="2" fill="#292524" />
            <circle cx="55" cy="49" r="2" fill="#292524" />
            <path d="M47,53 Q50,56 53,53" stroke="#292524" strokeWidth="1.8" strokeLinecap="round" />
          </g>
        </svg>
      )

    case 'daruma':
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none">
          <g filter="drop-shadow(0 4px 8px rgba(0,0,0,0.16))">
            <ellipse cx="50" cy="52" rx="33" ry="35" fill="#ffffff" stroke="#ffffff" strokeWidth="8" />
            <ellipse cx="50" cy="52" rx="32" ry="34" fill="#ef4444" stroke="#292524" strokeWidth="2.8" />
            {/* Face area */}
            <ellipse cx="50" cy="42" rx="20" ry="15" fill="#fffbeb" stroke="#292524" strokeWidth="2.4" />
            {/* Bold brows */}
            <path d="M35,34 Q41,30 46,35" stroke="#292524" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M65,34 Q59,30 54,35" stroke="#292524" strokeWidth="3.2" strokeLinecap="round" />
            {/* Eyes */}
            <circle cx="41" cy="43" r="4" fill="#292524" />
            <circle cx="59" cy="43" r="4" fill="#292524" />
            <circle cx="40" cy="41.8" r="1.3" fill="#ffffff" />
            <circle cx="58" cy="41.8" r="1.3" fill="#ffffff" />
            {/* Mustache */}
            <path d="M40,51 Q50,47 60,51" stroke="#292524" strokeWidth="2.4" strokeLinecap="round" />
            {/* Gold belly accents */}
            <path d="M32,68 Q50,76 68,68" stroke="#fbbf24" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M38,76 Q50,82 62,76" stroke="#fbbf24" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        </svg>
      )

    case 'onigiri':
    default:
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none">
          <g filter="drop-shadow(0 4px 8px rgba(0,0,0,0.16))">
            <path
              d="M50,14 C64,14 84,56 84,72 C84,82 74,86 50,86 C26,86 16,82 16,72 C16,56 36,14 50,14 Z"
              fill="#ffffff"
              stroke="#ffffff"
              strokeWidth="8"
              strokeLinejoin="round"
            />
            <path
              d="M50,15 C64,15 83,56 83,71 C83,81 73,85 50,85 C27,85 17,81 17,71 C17,56 36,15 50,15 Z"
              fill="#fafaf9"
              stroke="#292524"
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
            {/* Nori seaweed wrap */}
            <path
              d="M35,62 L65,62 L67,84 C61,85 56,85 50,85 C44,85 39,85 33,84 Z"
              fill="#1c1917"
            />
            {/* Kawaii face */}
            <circle cx="40" cy="49" r="2.8" fill="#292524" />
            <circle cx="60" cy="49" r="2.8" fill="#292524" />
            <ellipse cx="33" cy="54" rx="4.2" ry="2.2" fill="#fb7185" opacity="0.6" />
            <ellipse cx="67" cy="54" rx="4.2" ry="2.2" fill="#fb7185" opacity="0.6" />
            <path d="M46,53 Q50,57 54,53" stroke="#292524" strokeWidth="2.2" strokeLinecap="round" />
          </g>
        </svg>
      )
  }
}
