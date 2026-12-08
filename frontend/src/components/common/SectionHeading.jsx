import React from 'react';

const SectionHeading = ({
  eyebrow,
  title,
  description,
  align = 'center',
  className = ''
}) => {
  const alignment =
    align === 'left'
      ? 'text-left max-w-2xl'
      : 'text-center mx-auto max-w-2xl';

  return (
    <div className={`${alignment} ${className}`}>
      {eyebrow && (
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#B9A3D8] mb-3">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl sm:text-4xl font-bold text-[#FFFFFF] tracking-tight leading-[1.18]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base sm:text-[17px] text-[#9CA3B4] leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;
