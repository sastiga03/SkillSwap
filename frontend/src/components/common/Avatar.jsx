import React from 'react';

const Avatar = ({
  initials,
  name = '',
  size = 'md',
  toneClass = 'bg-[#7652A5] text-[#FFFFFF]',
  className = ''
}) => {
  const computedInitials =
    initials ||
    name
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join('') ||
    'SS';

  const sizeMap = {
    sm: 'w-9 h-9 text-xs',
    md: 'w-11 h-11 text-sm',
    lg: 'w-14 h-14 text-base'
  };

  return (
    <div
      aria-label={name || computedInitials}
      className={`inline-flex items-center justify-center rounded-full font-bold tracking-tight shrink-0 select-none ring-2 ring-[#B9A3D8]/25 ${
        sizeMap[size] || sizeMap.md
      } ${toneClass} ${className}`}
    >
      {computedInitials}
    </div>
  );
};

export default Avatar;
