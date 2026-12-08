import React from 'react';

const Input = ({
  id,
  label,
  type = 'text',
  value,
  onChange,
  placeholder,
  error,
  hint,
  icon: Icon = null,
  rightElement = null,
  required = false,
  autoComplete,
  className = '',
  ...rest
}) => {
  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label
          htmlFor={id}
          className="block text-[13px] font-semibold text-[#E5E8F0] mb-1.5"
        >
          {label}
          {required && <span className="text-[#FCA5A5] ml-0.5">*</span>}
        </label>
      )}
      <div className="relative">
        {Icon && (
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-[#9CA3B4]">
            <Icon className="w-4 h-4" />
          </div>
        )}
        <input
          id={id}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete={autoComplete}
          aria-invalid={Boolean(error)}
          className={`w-full h-11 rounded-[12px] bg-[#11151D] text-[14px] text-[#FFFFFF] placeholder:text-[#6E768A] border transition-colors duration-150 focus:outline-none ${
            Icon ? 'pl-10' : 'pl-3.5'
          } ${rightElement ? 'pr-11' : 'pr-3.5'} ${
            error
              ? 'border-[#D85B66] focus:border-[#D85B66] focus:ring-2 focus:ring-[#D85B66]/25'
              : 'border-[#2A3142] hover:border-[#404A63] focus:border-[#B9A3D8] focus:ring-2 focus:ring-[#7652A5]/35'
          }`}
          {...rest}
        />
        {rightElement && (
          <div className="absolute inset-y-0 right-0 flex items-center pr-2.5">
            {rightElement}
          </div>
        )}
      </div>
      {error ? (
        <p className="mt-1.5 text-xs font-medium text-[#FCA5A5]">{error}</p>
      ) : (
        hint && <p className="mt-1.5 text-xs text-[#9CA3B4]">{hint}</p>
      )}
    </div>
  );
};

export default Input;
