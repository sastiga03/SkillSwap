import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Compass, CheckCircle2 } from 'lucide-react';
import Button from '../common/Button';
import HeroVisual from './HeroVisual';

const HeroSection = () => {
  const navigate = useNavigate();

  const handleExploreSkills = () => {
    const el = document.getElementById('explore-skills');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#0E1117] pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      <div
        aria-hidden="true"
        className="absolute -top-32 left-1/4 w-[460px] h-[460px] rounded-full bg-[#7652A5]/15 blur-3xl pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          <div className="lg:col-span-6 text-left">
            <p className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#B9A3D8]/12 border border-[#B9A3D8]/35 text-[11px] font-bold uppercase tracking-[0.14em] text-[#B9A3D8]">
              THE FUTURE OF PEER-TO-PEER LEARNING
            </p>

            <h1 className="mt-6 text-4xl sm:text-5xl lg:text-[54px] font-extrabold text-[#FFFFFF] tracking-tight leading-[1.09]">
              Share What You <span className="text-[#B9A3D8]">Know.</span>
              <br />
              Learn What You <span className="text-[#B9A3D8]">Love.</span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-[#9CA3B4] leading-relaxed max-w-xl">
              Discover people who have the skills you want, share what you know, and grow together through meaningful skill exchanges.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <Button
                variant="primary"
                size="lg"
                rightIcon={ArrowRight}
                onClick={() => navigate('/login')}
              >
                Get Started
              </Button>
              <Button
                variant="secondary"
                size="lg"
                leftIcon={Compass}
                onClick={handleExploreSkills}
              >
                Explore Skills
              </Button>
            </div>

            <div className="mt-8 pt-6 border-t border-[#222836] flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#9CA3B4]">
              <span className="inline-flex items-center gap-2 font-semibold text-[#FFFFFF]">
                <CheckCircle2 className="w-4 h-4 text-[#6EE7B7]" />
                Learn together. Grow together.
              </span>
              <span className="text-[#2E364A]">•</span>
              <span>Open public community</span>
              <span className="text-[#2E364A]">•</span>
              <span>Teach &amp; learn equally</span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <HeroVisual />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
