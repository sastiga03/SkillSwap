import React from 'react';
import { Sparkles, GitCompareArrows, CalendarCheck2, ArrowUpRight } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import Card from '../common/Card';
import { HOW_IT_WORKS_STEPS } from '../../data/demoData';

const ICON_MAP = {
  Sparkles,
  GitCompareArrows,
  CalendarCheck2
};

const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="py-20 sm:py-24 bg-[#0E1117]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="HOW SKILLSWAP WORKS"
          title="Learning is better when it's shared."
          description="Turn the skills you have into opportunities to learn something new."
        />

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {HOW_IT_WORKS_STEPS.map((item) => {
            const Icon = ICON_MAP[item.icon] || Sparkles;
            return (
              <Card
                key={item.step}
                hoverable
                padding="p-7"
                className="flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase bg-[#B9A3D8]/15 text-[#E9DFF5] border border-[#B9A3D8]/35 tabular-nums">
                      STEP {item.step}
                    </span>
                    <div className="w-11 h-11 rounded-[12px] bg-[#11151D] border border-[#262C3D] text-[#B9A3D8] flex items-center justify-center group-hover:bg-[#7652A5] group-hover:border-[#B9A3D8]/40 group-hover:text-[#FFFFFF] transition-colors duration-200">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-[#FFFFFF]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-[15px] text-[#9CA3B4] leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-7 pt-4 border-t border-[#262C3D] flex items-center justify-between text-xs font-medium text-[#B9A3D8]">
                  <span>{item.highlight}</span>
                  <ArrowUpRight className="w-4 h-4 opacity-80 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
