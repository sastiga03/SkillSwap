import React from 'react';
import { Loader2 } from 'lucide-react';

const VARIANT_CLASSES = {
  primary:
    'bg-[#7652A5] text-[#FFFFFF] hover:bg-[#8964BB] focus-visible:ring-2 focus-visible:ring-[#B9A3D8]/50 shadow-glow',
  dark:
    'bg-[#11151D] text-[#FFFFFF] border border-[#2A3142] hover:bg-[#1C212E] hover:border-[#B9A3D8]/45 focus-visible:ring-2 focus-visible:ring-[#B9A3D8]/35',
  secondary:
    'bg-[#161A24] text-[#F1F3F7] border border-[#2A3142] hover:border-[#B9A3D8]/60 hover:bg-[#1E2433] focus-visible:ring-2 focus-visible:ring-[#B9A3D8]/30',
  lavender:
    'bg-[#B9A3D8]/15 text-[#E9DFF5] border border-[#B9A3D8]/35 hover:bg-[#B9A3D8]/25 focus-visible:ring-2 focus-visible:ring-[#B9A3D8]/35',
  ghost:
    'bg-transparent text-[#D0D5E0] hover:bg-[#FFFFFF]/8 focus-visible:ring-2 focus-visible:ring-[#B9A3D8]/25',
  white:
    'bg-[#FFFFFF] text-[#0E1117] hover:bg-[#E9DFF5] focus-visible:ring-2 focus-visible:ring-[#FFFFFF]/40 shadow-card'
};

const SIZE_CLASSES = {
  sm: 'h-9 px-3.5 text-sm rounded-[10px]',
  md: 'h-11 px-5 text-sm rounded-[12px]',
  lg: 'h-12 px-6 text-[15px] rounded-[12px]'
};

const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  fullWidth = false,
  type = 'button',
  className = '',
  leftIcon: LeftIcon = null,
  rightIcon: RightIcon = null,
  ...rest
}) => {
  const isDisabled = disabled || loading;

  return (
    <button
      type={type}
      disabled={isDisabled}
      className={`inline-flex items-center justify-center gap-2 font-semibold transition-all duration-200 focus:outline-none disabled:opacity-60 disabled:cursor-not-allowed ${
        VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary
      } ${SIZE_CLASSES[size] || SIZE_CLASSES.md} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...rest}
    >
      {loading ? (
        <Loader2 className="w-4 h-4 animate-spin shrink-0" />
      ) : (
        LeftIcon && <LeftIcon className="w-4 h-4 shrink-0" />
      )}
      <span>{children}</span>
      {!loading && RightIcon && <RightIcon className="w-4 h-4 shrink-0" />}
    </button>
  );
};

export default Button;
