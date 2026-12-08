import React from 'react';

const Card = ({
  children,
  className = '',
  hoverable = false,
  padding = 'p-6',
  onClick,
  ...rest
}) => {
  return (
    <div
      onClick={onClick}
      className={`bg-[#161A24] border border-[#262C3D] rounded-[16px] shadow-card transition-all duration-200 ${
        hoverable
          ? 'hover:-translate-y-0.5 hover:shadow-card-hover hover:border-[#B9A3D8]/45 hover:bg-[#1B202D]'
          : ''
      } ${onClick ? 'cursor-pointer' : ''} ${padding} ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
};

export default Card;
