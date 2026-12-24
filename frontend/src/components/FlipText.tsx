import React from 'react';

interface FlipTextProps {
  label: string;
  className?: string;
}

/**
 * Dual-face vertical 3D flip label matching editorial studio link hover states.
 */
export const FlipText: React.FC<FlipTextProps> = ({ label, className = '' }) => (
  <span className={className ? `flip-link ${className}` : 'flip-link'}>
    <span className="flip-link__face flip-link__face--default">{label}</span>
    <span className="flip-link__face flip-link__face--hover" aria-hidden="true">
      {label}
    </span>
  </span>
);
