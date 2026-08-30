import React from 'react';

interface Props {
  size?: number | string;
  className?: string;
  animated?: boolean;
  onClick?: () => void;
  glowing?: boolean;
}

export const RebirthSigil: React.FC<Props> = ({
  size = 80,
  className = '',
  animated = false,
  onClick,
  glowing = false,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    className={`rebirth-sigil ${animated ? 'animated' : ''} ${glowing ? 'glowing' : ''} ${className}`}
    onClick={onClick}
    role={onClick ? 'button' : undefined}
    style={{ cursor: onClick ? 'pointer' : 'default' }}
  >
    <circle cx="50" cy="50" r="42" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="60 20 40 15 50 25" className="sigil-ring" />
    <line x1="50" y1="12" x2="50" y2="35" stroke="currentColor" strokeWidth="1.2" />
    <line x1="50" y1="65" x2="50" y2="88" stroke="currentColor" strokeWidth="1.2" />
    <line x1="12" y1="50" x2="35" y2="50" stroke="currentColor" strokeWidth="1.2" />
    <line x1="65" y1="50" x2="88" y2="50" stroke="currentColor" strokeWidth="1.2" />
    <line x1="22" y1="22" x2="35" y2="35" stroke="currentColor" strokeWidth="0.8" opacity="0.7" />
    <line x1="78" y1="22" x2="65" y2="35" stroke="currentColor" strokeWidth="0.8" opacity="0.7" />
    <line x1="22" y1="78" x2="35" y2="65" stroke="currentColor" strokeWidth="0.8" opacity="0.7" />
    <line x1="78" y1="78" x2="65" y2="65" stroke="currentColor" strokeWidth="0.8" opacity="0.7" />
    <g className="sigil-flame">
      <path d="M50 62 C46 52 42 45 50 32 C58 45 54 52 50 62 Z" fill="url(#flameGrad)" className="flame-body" />
      <path d="M50 58 C48 52 47 48 50 40 C53 48 52 52 50 58 Z" fill="#f5e6c8" opacity="0.9" />
    </g>
    <circle cx="50" cy="50" r="4" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.8" />
    <defs>
      <linearGradient id="flameGrad" x1="0%" y1="100%" x2="0%" y2="0%">
        <stop offset="0%" stopColor="#c9a227" />
        <stop offset="50%" stopColor="#e8d48b" />
        <stop offset="100%" stopColor="#f5e6c8" />
      </linearGradient>
    </defs>
  </svg>
);
