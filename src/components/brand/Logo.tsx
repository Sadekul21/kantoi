// The KANTOI! logo: Kancil's face in an orange box + the colourful word mark.

type LogoProps = {
  onDark?: boolean;
  size?: number;
};

const lightColors = ["#0E7490", "#E8590C", "#15803D", "#9D174D", "#B45309", "#0E7490", "#E8590C"];
const darkColors = ["#5EEAD4", "#FF8A4C", "#BEF264", "#F9A8D4", "#FFD23F", "#5EEAD4", "#FF8A4C"];

export function LogoMark({ size = 44 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <radialGradient id="logoFur" cx="40%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#FBBF6B" />
          <stop offset="100%" stopColor="#D97706" />
        </radialGradient>
      </defs>
      <rect width="64" height="64" rx="18" fill="#FF6B2C" />
      <ellipse cx="20" cy="22" rx="6" ry="11" fill="url(#logoFur)" transform="rotate(-25 20 22)" />
      <ellipse cx="44" cy="22" rx="6" ry="11" fill="url(#logoFur)" transform="rotate(25 44 22)" />
      <ellipse cx="32" cy="36" rx="18" ry="16" fill="url(#logoFur)" />
      <ellipse cx="32" cy="43" rx="10" ry="7" fill="#FFF1DC" />
      <circle cx="25" cy="33" r="4.5" fill="#fff" />
      <circle cx="39" cy="33" r="4.5" fill="#fff" />
      <circle cx="25.8" cy="33.6" r="2.6" fill="#0B1F24" />
      <circle cx="39.8" cy="33.6" r="2.6" fill="#0B1F24" />
      <ellipse cx="32" cy="40" rx="3" ry="2.2" fill="#3B2314" />
      <circle cx="47" cy="47" r="7" fill="none" stroke="#FFD23F" strokeWidth="3" />
      <line x1="52" y1="52" x2="57" y2="57" stroke="#FFD23F" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}

export default function Logo({ onDark = false, size = 44 }: LogoProps) {
  const colors = onDark ? darkColors : lightColors;
  const letters = "KANTOI!".split("");

  return (
    <span className="flex items-center gap-2.5">
      <LogoMark size={size} />
      <span className="font-logo text-[28px] font-bold leading-none tracking-wide">
        {letters.map((letter, index) => (
          <span key={index} style={{ color: colors[index] }}>
            {letter}
          </span>
        ))}
      </span>
    </span>
  );
}
