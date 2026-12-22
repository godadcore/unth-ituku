import type { ReactNode } from "react";

type MarkProps = {
  name: string;
  className?: string;
};

function Frame({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 160 180" fill="none" aria-hidden>
      {children}
    </svg>
  );
}

export function ServiceMark({ name, className }: MarkProps) {
  const stroke = "#f4fff5";
  const fill = "rgba(232, 246, 234, 0.16)";

  if (name === "emergency") {
    return (
      <Frame className={className}>
        <rect x="28" y="62" width="104" height="58" rx="12" fill={fill} stroke={stroke} strokeWidth="2" />
        <path d="M48 62 V50 h40 v12" stroke={stroke} strokeWidth="2" />
        <circle cx="52" cy="128" r="10" stroke={stroke} strokeWidth="2" />
        <circle cx="112" cy="128" r="10" stroke={stroke} strokeWidth="2" />
        <path d="M80 74 v34 M63 91 h34" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
      </Frame>
    );
  }

  if (name === "cardiothoracic") {
    return (
      <Frame className={className}>
        <path
          d="M80 142 C42 112 28 88 40 66 C50 48 72 50 80 68 C88 50 110 48 120 66 C132 88 118 112 80 142 Z"
          fill={fill}
          stroke={stroke}
          strokeWidth="2"
        />
        <path d="M52 92 H68 L76 76 L88 112 L96 92 H112" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </Frame>
    );
  }

  if (name === "ophthalmology") {
    return (
      <Frame className={className}>
        <path d="M22 90 C46 52 114 52 138 90 C114 128 46 128 22 90 Z" fill={fill} stroke={stroke} strokeWidth="2" />
        <circle cx="80" cy="90" r="18" stroke={stroke} strokeWidth="2" />
        <circle cx="80" cy="90" r="7" fill={stroke} />
      </Frame>
    );
  }

  if (name === "paediatrics") {
    return (
      <Frame className={className}>
        <circle cx="80" cy="62" r="22" fill={fill} stroke={stroke} strokeWidth="2" />
        <path d="M42 142 C46 108 114 108 118 142" stroke={stroke} strokeWidth="2" />
        <path d="M68 62 h8 M84 62 h8" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
        <path d="M72 74 c6 6 12 6 16 0" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
      </Frame>
    );
  }

  if (name === "dentistry") {
    return (
      <Frame className={className}>
        <path
          d="M54 48 C54 34 106 34 106 48 C118 78 112 96 104 128 C100 142 90 142 86 124 L80 104 L74 124 C70 142 60 142 56 128 C48 96 42 78 54 48 Z"
          fill={fill}
          stroke={stroke}
          strokeWidth="2"
        />
      </Frame>
    );
  }

  if (name === "physiotherapy") {
    return (
      <Frame className={className}>
        <circle cx="80" cy="42" r="12" stroke={stroke} strokeWidth="2" />
        <path d="M80 54 V96" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M80 70 L52 86 M80 70 L112 58" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M80 96 L58 140 M80 96 L108 140" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" />
      </Frame>
    );
  }

  if (name === "pharmacy") {
    return (
      <Frame className={className}>
        <rect x="58" y="36" width="44" height="18" rx="4" stroke={stroke} strokeWidth="2" />
        <path d="M50 54 H110 V138 C110 148 50 148 50 138 Z" fill={fill} stroke={stroke} strokeWidth="2" />
        <path d="M80 78 v36 M62 96 h36" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" />
      </Frame>
    );
  }

  return (
    <Frame className={className}>
      <rect x="46" y="40" width="68" height="104" rx="8" fill={fill} stroke={stroke} strokeWidth="2" />
      <path d="M62 68 h36 M62 86 h36 M62 104 h24" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
      <circle cx="80" cy="128" r="5" fill={stroke} />
    </Frame>
  );
}

export function HeroMark() {
  return (
    <svg className="hero-mark" viewBox="0 0 280 340" fill="none" aria-hidden>
      <ellipse cx="140" cy="312" rx="78" ry="12" fill="rgba(22, 103, 25, 0.12)" />
      <circle cx="140" cy="158" r="108" fill="url(#sealGlow)" />
      <circle cx="140" cy="158" r="92" stroke="#166719" strokeWidth="2" opacity="0.35" />
      <circle cx="140" cy="158" r="78" stroke="#166719" strokeWidth="1.5" opacity="0.55" />
      <path d="M140 78 V238" stroke="#166719" strokeWidth="6" strokeLinecap="round" />
      <path
        d="M140 96 C176 96 188 124 164 142 C140 160 118 150 128 128 C136 110 164 116 168 136"
        stroke="#1f8a3a"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path d="M108 168 H172" stroke="#0c3b1c" strokeWidth="5" strokeLinecap="round" />
      <path d="M118 214 H162" stroke="#166719" strokeWidth="4" strokeLinecap="round" />
      <defs>
        <radialGradient id="sealGlow" cx="50%" cy="42%" r="60%">
          <stop offset="0%" stopColor="#e7f6ea" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}
