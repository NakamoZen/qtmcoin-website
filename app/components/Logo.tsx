"use client";

export default function Logo({ size = 200 }: { size?: number }) {
  const scale = size / 400;
  return (
    <svg
      width={size}
      height={size * 0.55}
      viewBox="0 0 400 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="logo-glow"
    >
      {/* Orbital rings behind text */}
      <ellipse
        cx="200"
        cy="110"
        rx="190"
        ry="50"
        transform="rotate(-8 200 110)"
        stroke="url(#ring1)"
        strokeWidth="0.8"
        opacity="0.4"
      />
      <ellipse
        cx="200"
        cy="110"
        rx="170"
        ry="65"
        transform="rotate(12 200 110)"
        stroke="url(#ring2)"
        strokeWidth="0.6"
        opacity="0.25"
      />
      <ellipse
        cx="200"
        cy="110"
        rx="195"
        ry="40"
        transform="rotate(-20 200 110)"
        stroke="url(#ring3)"
        strokeWidth="0.5"
        opacity="0.15"
      />

      {/* QTM text */}
      <text
        x="200"
        y="128"
        textAnchor="middle"
        fontFamily="'SF Mono', 'Fira Code', 'Courier New', monospace"
        fontSize="72"
        fontWeight="200"
        fill="url(#textGrad)"
        letterSpacing="24"
      >
        QTM
      </text>

      {/* coin subtitle */}
      <text
        x="200"
        y="158"
        textAnchor="middle"
        fontFamily="'SF Mono', 'Fira Code', 'Courier New', monospace"
        fontSize="16"
        fontWeight="300"
        fill="url(#subGrad)"
        letterSpacing="14"
      >
        coin
      </text>

      {/* Rotating orbital dot — follows ring 1 path */}
      <g transform="rotate(-8 200 110)">
        {/* Glow */}
        <circle r="10" fill="#00e5a0" opacity="0.12">
          <animateMotion dur="4s" repeatCount="indefinite" path="M390,110 A190,50 0 1,1 10,110 A190,50 0 1,1 390,110" />
          <animate attributeName="opacity" values="0.06;0.18;0.06" dur="2s" repeatCount="indefinite" />
        </circle>
        {/* Dot */}
        <circle r="4.5" fill="#00e5a0" opacity="0.9">
          <animateMotion dur="4s" repeatCount="indefinite" path="M390,110 A190,50 0 1,1 10,110 A190,50 0 1,1 390,110" />
          <animate attributeName="opacity" values="0.7;1;0.7" dur="2s" repeatCount="indefinite" />
        </circle>
      </g>

      {/* Orbital particles */}
      <circle cx="15" cy="95" r="2.5" fill="#00e5a0" opacity="0.9">
        <animate attributeName="opacity" values="0.3;1;0.3" dur="2.5s" repeatCount="indefinite" />
      </circle>
      <circle cx="385" cy="105" r="2" fill="#00c8ff" opacity="0.7">
        <animate attributeName="opacity" values="0.2;0.9;0.2" dur="3s" repeatCount="indefinite" />
      </circle>
      <circle cx="90" cy="45" r="1.5" fill="#00e5a0" opacity="0.5">
        <animate attributeName="opacity" values="0.1;0.8;0.1" dur="3.5s" repeatCount="indefinite" />
      </circle>
      <circle cx="320" cy="170" r="2" fill="#00c8ff" opacity="0.6">
        <animate attributeName="opacity" values="0.2;0.7;0.2" dur="2.8s" repeatCount="indefinite" />
      </circle>
      <circle cx="200" cy="30" r="1.8" fill="#00e5a0" opacity="0.4">
        <animate attributeName="opacity" values="0.1;0.6;0.1" dur="4s" repeatCount="indefinite" />
      </circle>
      <circle cx="55" cy="155" r="1.2" fill="#00c8ff" opacity="0.3">
        <animate attributeName="opacity" values="0.1;0.5;0.1" dur="3.2s" repeatCount="indefinite" />
      </circle>

      {/* Gradients */}
      <defs>
        <linearGradient id="ring1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00e5a0" stopOpacity="0.8" />
          <stop offset="50%" stopColor="#00c8ff" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#00e5a0" stopOpacity="0.1" />
        </linearGradient>
        <linearGradient id="ring2" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#00c8ff" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#00e5a0" stopOpacity="0.5" />
        </linearGradient>
        <linearGradient id="ring3" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#00e5a0" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#00c8ff" stopOpacity="0.1" />
        </linearGradient>
        <linearGradient id="textGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#c0fff0" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#00e5a0" stopOpacity="0.7" />
        </linearGradient>
        <linearGradient id="subGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#00e5a0" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#00c8ff" stopOpacity="0.4" />
        </linearGradient>
      </defs>
    </svg>
  );
}
