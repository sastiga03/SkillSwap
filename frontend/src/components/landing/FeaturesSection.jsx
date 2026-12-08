import React from 'react';
import {
  SlidersHorizontal,
  Repeat,
  Clock,
  Globe2,
  Award,
  Users
} from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import Card from '../common/Card';
import { WHY_CHOOSE_FEATURES } from '../../data/demoData';

const FEATURE_ICONS = {
  SlidersHorizontal,
  Repeat,
  Clock,
  Globe2,
  Award,
  Users
};

const FeaturesSection = () => {
  return (
    <section id="about" className="py-20 sm:py-24 bg-[#0E1117] border-t border-[#222836]">
      <div id="why-skillswap" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="WHY CHOOSE SKILLSWAP"
          title="Built for genuine mutual growth."
          description="Every detail is designed to remove barriers between people eager to share knowledge and learn continuously."
        />

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_FEATURES.map((feature) => {
            const Icon = FEATURE_ICONS[feature.icon] || Award;
            return (
              <Card key={feature.id} hoverable padding="p-6">
                <div className="w-11 h-11 rounded-[12px] bg-[#11151D] border border-[#262C3D] text-[#B9A3D8] flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="mt-5 text-lg font-bold text-[#FFFFFF]">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm text-[#9CA3B4] leading-relaxed">
                  {feature.description}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
