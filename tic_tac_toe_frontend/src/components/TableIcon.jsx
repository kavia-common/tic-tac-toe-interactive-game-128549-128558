import React from 'react';

/**
 * PUBLIC_INTERFACE
 * TableIcon
 * A minimalist desk/table SVG icon that inherits currentColor (works on light/dark themes).
 * Props:
 * - size: number|string -> width/height of icon (default: 28)
 * - strokeWidth: number -> stroke thickness (default: 1.5)
 * - className: string -> extra CSS classes for styling
 * - title: string -> accessible title
 */
export default function TableIcon({ size = 28, strokeWidth = 1.5, className = '', title = 'Desk with drawer and two-door cabinet' }) {
  return (
    <svg
      role="img"
      aria-label={title}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="square"
      strokeLinejoin="miter"
      className={className}
    >
      <title>{title}</title>
      {/* Desktop surface */}
      <rect x="2" y="4" width="20" height="2" rx="0.5" />
      {/* Left storage carcass */}
      <rect x="3" y="6.5" width="8" height="9.5" rx="0.8" />
      {/* Drawer */}
      <rect x="4.2" y="7.6" width="5.6" height="2.2" rx="0.6" />
      {/* Drawer slot/handle */}
      <line x1="5.2" y1="8.7" x2="8.8" y2="8.7" strokeLinecap="round" />
      {/* Doors */}
      <rect x="4.2" y="10.4" width="5.6" height="4.8" rx="0.6" />
      {/* Center divider */}
      <line x1="7" y1="10.4" x2="7" y2="15.2" />
      {/* Door handles */}
      <line x1="6.3" y1="12.6" x2="6.3" y2="13.4" strokeLinecap="round" />
      <line x1="7.7" y1="12.6" x2="7.7" y2="13.4" strokeLinecap="round" />
      {/* Storage base/foot */}
      <rect x="4" y="16.4" width="6" height="0.8" rx="0.2" />
      {/* Right slanted leg */}
      <line x1="18" y1="6.5" x2="16.6" y2="17.2" />
      {/* Floor baseline (light hint) */}
      <line x1="2.5" y1="18" x2="21.5" y2="18" strokeLinecap="butt" opacity="0.5" />
    </svg>
  );
}
