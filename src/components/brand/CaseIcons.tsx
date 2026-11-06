// Illustrated icons for the four cases. Each is a small, shaded drawing.

const shadow = { filter: "drop-shadow(0 6px 10px rgba(11,31,36,0.18))" };

function Shine() {
  return (
    <path d="M8 10 Q36 2 64 10" fill="none" stroke="#fff" strokeOpacity="0.25" strokeWidth="4" strokeLinecap="round" />
  );
}

export function RobotIcon({ size = 68 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 72 72" aria-hidden="true" style={shadow} className="shrink-0">
      <defs>
        <linearGradient id="iconRobotBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#22D3EE" />
          <stop offset="100%" stopColor="#0B5566" />
        </linearGradient>
        <linearGradient id="iconRobotHead" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#CBD5E1" />
        </linearGradient>
      </defs>
      <rect width="72" height="72" rx="20" fill="url(#iconRobotBg)" />
      <Shine />
      <line x1="36" y1="14" x2="36" y2="22" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
      <circle cx="36" cy="12" r="4" fill="#FF8A4C" />
      <rect x="12" y="22" width="48" height="38" rx="13" fill="url(#iconRobotHead)" />
      <rect x="8" y="34" width="5" height="12" rx="2.5" fill="#E2E8F0" />
      <rect x="59" y="34" width="5" height="12" rx="2.5" fill="#E2E8F0" />
      <circle cx="27" cy="39" r="7" fill="#fff" stroke="#0B1F24" strokeWidth="2.6" />
      <circle cx="45" cy="39" r="7" fill="#fff" stroke="#0B1F24" strokeWidth="2.6" />
      <line x1="34" y1="39" x2="38" y2="39" stroke="#0B1F24" strokeWidth="2.6" />
      <circle cx="28" cy="40" r="2.6" fill="#0B1F24" />
      <circle cx="46" cy="40" r="2.6" fill="#0B1F24" />
      <path d="M28 51 Q37 56 45 49" fill="none" stroke="#0B1F24" strokeWidth="2.6" strokeLinecap="round" />
      <ellipse cx="22" cy="27" rx="6" ry="2.5" fill="#fff" opacity="0.9" />
    </svg>
  );
}

export function PhoneIcon({ size = 68 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 72 72" aria-hidden="true" style={shadow} className="shrink-0">
      <defs>
        <linearGradient id="iconPhoneBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFB088" />
          <stop offset="100%" stopColor="#C2410C" />
        </linearGradient>
        <linearGradient id="iconPhoneScreen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#E2E8F0" />
        </linearGradient>
      </defs>
      <rect width="72" height="72" rx="20" fill="url(#iconPhoneBg)" />
      <Shine />
      <rect x="20" y="10" width="30" height="52" rx="7" fill="#0B1F24" />
      <rect x="23" y="15" width="24" height="42" rx="4" fill="url(#iconPhoneScreen)" />
      <rect x="26" y="20" width="15" height="6" rx="3" fill="#CBD5E1" />
      <rect x="26" y="29" width="18" height="6" rx="3" fill="#FED7AA" />
      <rect x="31" y="38" width="13" height="6" rx="3" fill="#99F6E4" />
      <circle cx="50" cy="16" r="9" fill="#DC2626" stroke="#fff" strokeWidth="2.5" />
      <rect x="49" y="10.5" width="2.4" height="7" rx="1.2" fill="#fff" />
      <circle cx="50.2" cy="20.5" r="1.4" fill="#fff" />
      <line x1="54" y1="40" x2="54" y2="46" stroke="#E2E8F0" strokeWidth="1.6" />
      <path d="M54 46 v8 a4 4 0 0 1 -8 0" fill="none" stroke="#FFD23F" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function NewsIcon({ size = 68 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 72 72" aria-hidden="true" style={shadow} className="shrink-0">
      <defs>
        <linearGradient id="iconNewsBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F9A8D4" />
          <stop offset="100%" stopColor="#831843" />
        </linearGradient>
      </defs>
      <rect width="72" height="72" rx="20" fill="url(#iconNewsBg)" />
      <Shine />
      <g transform="rotate(-6 36 36)">
        <rect x="14" y="14" width="44" height="44" rx="6" fill="#fff" />
        <rect x="19" y="19" width="34" height="6" rx="2" fill="#0B1F24" />
        <rect x="19" y="29" width="15" height="12" rx="2" fill="#FBCFE8" />
        <rect x="37" y="29" width="16" height="3" rx="1.5" fill="#CBD5E1" />
        <rect x="37" y="34" width="16" height="3" rx="1.5" fill="#CBD5E1" />
        <rect x="37" y="39" width="11" height="3" rx="1.5" fill="#CBD5E1" />
        <rect x="19" y="45" width="34" height="3" rx="1.5" fill="#CBD5E1" />
        <rect x="19" y="50" width="26" height="3" rx="1.5" fill="#CBD5E1" />
      </g>
      <g transform="rotate(-18 42 46)">
        <rect x="26" y="38" width="34" height="15" rx="3" fill="none" stroke="#DC2626" strokeWidth="2.6" />
        <text x="43" y="49.5" textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="900" fontSize="10" fill="#DC2626">
          AUTA
        </text>
      </g>
    </svg>
  );
}

export function ShieldIcon({ size = 72 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 72 72" aria-hidden="true" style={shadow} className="shrink-0">
      <defs>
        <linearGradient id="iconShieldBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#86EFAC" />
          <stop offset="100%" stopColor="#166534" />
        </linearGradient>
        <linearGradient id="iconShieldFace" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#DCFCE7" />
        </linearGradient>
      </defs>
      <rect width="72" height="72" rx="20" fill="url(#iconShieldBg)" />
      <Shine />
      <path d="M33 12 L52 19 V34 C52 46 44 54 33 58 C22 54 14 46 14 34 V19 Z" fill="url(#iconShieldFace)" />
      <path d="M24 35 L31 42 L43 28" fill="none" stroke="#15803D" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="58" y1="58" x2="64" y2="64" stroke="#7C3F12" strokeWidth="5" strokeLinecap="round" />
      <circle cx="52" cy="52" r="10" fill="#E0F2FE" fillOpacity="0.8" stroke="#FFD23F" strokeWidth="4" />
    </svg>
  );
}
