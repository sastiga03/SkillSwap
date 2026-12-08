import React from 'react';
import { SOCIAL_PROOF_STATS } from '../../data/demoData';

const SocialProofSection = () => {
  return (
    <section className="bg-[#090B10] border-y border-[#222836]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-[#222836]">
          {SOCIAL_PROOF_STATS.map((stat) => (
            <div key={stat.id} className="lg:px-8 first:lg:pl-0 last:lg:pr-0 text-left sm:text-center lg:text-left">
              <p className="text-3xl sm:text-4xl font-extrabold text-[#FFFFFF] tracking-tight tabular-nums">
                {stat.value}
              </p>
              <p className="mt-1.5 text-sm font-semibold text-[#B9A3D8]">
                {stat.label}
              </p>
              <p className="mt-0.5 text-xs text-[#6E768A]">
                {stat.detail}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-[11px] text-[#6E768A] text-left sm:text-center lg:text-right">
          Note: Figures above are illustrative sample statistics for this frontend showcase.
        </p>
      </div>
    </section>
  );
};

export default SocialProofSection;
