import React from 'react';

const BADGE_STYLES = {
  lavender: 'bg-[#B9A3D8]/15 text-[#E9DFF5] border border-[#B9A3D8]/35',
  plum: 'bg-[#7652A5] text-[#FFFFFF] border border-[#B9A3D8]/30',
  neutral: 'bg-[#11151D] text-[#A9B1C2] border border-[#262C3D]',
  success: 'bg-[#24866A]/20 text-[#6EE7B7] border border-[#24866A]/45',
  warning: 'bg-[#D69A43]/20 text-[#FCD34D] border border-[#D69A43]/45'
};

const Badge = ({ children, variant = 'lavender', className = '' }) => {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold leading-none ${
        BADGE_STYLES[variant] || BADGE_STYLES.lavender
      } ${className}`}
    >
      {children}
    </span>
  );
};

export default Badge;
