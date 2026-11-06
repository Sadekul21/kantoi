// Kancil, our mousedeer detective (inspired by Sang Kancil from Malay folk tales).
// `mood` changes his face: "happy" for normal, "wow" when you catch a lie, "oops" when you miss.

type MascotProps = {
  size?: number;
  mood?: "happy" | "wow" | "oops";
  className?: string;
};

export default function Mascot({ size = 380, mood = "happy", className = "" }: MascotProps) {
  const height = Math.round((size * 400) / 360);

  return (
    <svg
      width={size}
      height={height}
      viewBox="0 0 360 400"
      role="img"
      aria-label="Kancil, the mousedeer detective"
      className={className}
    >
      <defs>
        <radialGradient id="kFur" cx="40%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#FCC77C" />
          <stop offset="60%" stopColor="#E8902F" />
          <stop offset="100%" stopColor="#B9611C" />
        </radialGradient>
        <radialGradient id="kBelly" cx="50%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#FFFAF0" />
          <stop offset="100%" stopColor="#F3D1A2" />
        </radialGradient>
        <linearGradient id="kHat" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FF8A4C" />
          <stop offset="100%" stopColor="#C2410C" />
        </linearGradient>
        <radialGradient id="kLens" cx="35%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#5EEAD4" stopOpacity="0.55" />
        </radialGradient>
      </defs>

      {/* shadow, body and legs */}
      <ellipse cx="180" cy="378" rx="110" ry="14" fill="#000" opacity="0.18" />
      <ellipse cx="180" cy="300" rx="96" ry="72" fill="url(#kFur)" />
      <ellipse cx="180" cy="316" rx="56" ry="46" fill="url(#kBelly)" />
      <rect x="128" y="340" width="20" height="34" rx="10" fill="#B9611C" />
      <rect x="212" y="340" width="20" height="34" rx="10" fill="#B9611C" />

      {/* ears */}
      <ellipse cx="104" cy="112" rx="24" ry="50" fill="url(#kFur)" transform="rotate(-32 104 112)" />
      <ellipse cx="104" cy="114" rx="11" ry="32" fill="#F9A8B8" transform="rotate(-32 104 114)" />
      <ellipse cx="256" cy="112" rx="24" ry="50" fill="url(#kFur)" transform="rotate(32 256 112)" />
      <ellipse cx="256" cy="114" rx="11" ry="32" fill="#F9A8B8" transform="rotate(32 256 114)" />

      {/* head and detective hat */}
      <ellipse cx="180" cy="178" rx="94" ry="84" fill="url(#kFur)" />
      <path d="M92 128 Q180 34 268 128 Q180 108 92 128 Z" fill="url(#kHat)" />
      <path d="M92 128 Q180 108 268 128" fill="none" stroke="#0E3B43" strokeWidth="9" strokeLinecap="round" />
      <circle cx="180" cy="66" r="9" fill="#0E3B43" />

      {/* face */}
      <ellipse cx="180" cy="216" rx="50" ry="38" fill="url(#kBelly)" />
      <circle cx="146" cy="170" r="24" fill="#fff" />
      <circle cx="214" cy="170" r="24" fill="#fff" />
      <circle cx="150" cy="174" r={mood === "wow" ? 16 : 14} fill="#0B1F24" />
      <circle cx="218" cy="174" r={mood === "wow" ? 16 : 14} fill="#0B1F24" />
      <circle cx="155" cy="168" r="5" fill="#fff" />
      <circle cx="223" cy="168" r="5" fill="#fff" />

      {mood === "oops" ? (
        <>
          <path d="M126 136 Q146 146 166 140" fill="none" stroke="#7C3F12" strokeWidth="5" strokeLinecap="round" />
          <path d="M196 140 Q214 146 234 136" fill="none" stroke="#7C3F12" strokeWidth="5" strokeLinecap="round" />
        </>
      ) : (
        <>
          <path d="M126 142 Q146 132 166 142" fill="none" stroke="#7C3F12" strokeWidth="5" strokeLinecap="round" />
          <path d="M196 138 Q214 130 234 136" fill="none" stroke="#7C3F12" strokeWidth="5" strokeLinecap="round" />
        </>
      )}

      <ellipse cx="180" cy="200" rx="15" ry="11" fill="#3B2314" />
      <ellipse cx="175" cy="196" rx="5" ry="3" fill="#fff" opacity="0.6" />

      {mood === "wow" && <ellipse cx="180" cy="234" rx="12" ry="10" fill="#3B2314" />}
      {mood === "oops" && (
        <path d="M162 236 Q180 226 200 236" fill="none" stroke="#3B2314" strokeWidth="5" strokeLinecap="round" />
      )}
      {mood === "happy" && (
        <path d="M160 228 Q180 244 202 226" fill="none" stroke="#3B2314" strokeWidth="5" strokeLinecap="round" />
      )}

      <circle cx="118" cy="206" r="12" fill="#F472B6" opacity="0.35" />
      <circle cx="242" cy="206" r="12" fill="#F472B6" opacity="0.35" />

      {/* arm holding the magnifying glass */}
      <ellipse cx="262" cy="282" rx="18" ry="30" fill="url(#kFur)" transform="rotate(-35 262 282)" />
      <line x1="306" y1="300" x2="336" y2="338" stroke="#7C3F12" strokeWidth="12" strokeLinecap="round" />
      <circle cx="286" cy="268" r="42" fill="url(#kLens)" stroke="#FFD23F" strokeWidth="11" />
      <path d="M266 252 Q276 242 290 242" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity="0.9" />
    </svg>
  );
}
