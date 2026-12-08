import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Button from '../common/Button';

const FinalCtaSection = () => {
  const navigate = useNavigate();

  return (
    <section className="py-16 sm:py-20 bg-[#0E1117]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[24px] bg-[#7652A5] border border-[#B9A3D8]/40 px-6 py-14 sm:px-12 sm:py-16 lg:px-16 text-center shadow-glow">
          <div
            aria-hidden="true"
            className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#B9A3D8]/25 blur-3xl pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[#0E1117]/40 blur-3xl pointer-events-none"
          />

          <div className="relative z-10 max-w-2xl mx-auto">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#E9DFF5]">
              START EXCHANGING TODAY
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#FFFFFF] leading-[1.15]">
              Your next skill starts with a connection.
            </h2>
            <p className="mt-4 text-base sm:text-[17px] text-[#F4EFFA] leading-relaxed">
              Join a community where everyone has something to teach and something to learn.
            </p>
            <div className="mt-8 flex justify-center">
              <Button
                variant="white"
                size="lg"
                rightIcon={ArrowRight}
                onClick={() => navigate('/login')}
              >
                Get Started – It&apos;s Free
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCtaSection;
