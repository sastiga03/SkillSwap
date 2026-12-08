import React from 'react';
import { Link } from 'react-router-dom';

const BrandLogo = ({ to = '/', subtitle = '' }) => {
  const content = (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div className="w-9 h-9 rounded-[10px] flex items-center justify-center shrink-0 bg-[#7652A5] border border-[#B9A3D8]/35 shadow-glow">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M7 8H17M17 8L13.5 4.5M17 8L13.5 11.5"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M17 16H7M7 16L10.5 12.5M7 16L10.5 19.5"
            stroke="#B9A3D8"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span className="text-[19px] font-extrabold tracking-tight text-[#FFFFFF]">
          Skill<span className="text-[#B9A3D8]">Swap</span>
        </span>
        {subtitle && (
          <span className="text-[10px] font-semibold uppercase tracking-[0.12em] mt-1 text-[#B9A3D8]/85">
            {subtitle}
          </span>
        )}
      </div>
    </div>
  );

  if (!to) return content;

  return (
    <Link to={to} className="inline-flex items-center focus:outline-none">
      {content}
    </Link>
  );
};

export default BrandLogo;
