import React from 'react';
import { ArrowLeft, ArrowLeftRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import BrandLogo from '../common/BrandLogo';
import Avatar from '../common/Avatar';

const AuthSplitLayout = ({ children, onboardingIntent }) => {
  return (
    <div className="min-h-screen bg-[#0E1117] text-[#F1F3F7] grid grid-cols-1 lg:grid-cols-12">
      <aside className="lg:col-span-5 bg-[#090B10] border-b lg:border-b-0 lg:border-r border-[#222836] p-6 sm:p-10 lg:p-12 flex flex-col justify-between relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[#7652A5]/20 blur-3xl pointer-events-none"
        />

        <div className="relative z-10">
          <div className="flex items-center justify-between gap-4">
            <BrandLogo to="/" />
            <Link
              to="/"
              className="lg:hidden inline-flex items-center gap-1.5 text-xs font-semibold text-[#B9A3D8] hover:text-[#FFFFFF]"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Home
            </Link>
          </div>

          <div className="mt-10 lg:mt-14 max-w-md">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#B9A3D8]/15 border border-[#B9A3D8]/35 text-[11px] font-bold uppercase tracking-[0.12em] text-[#B9A3D8]">
              <Sparkles className="w-3 h-3" />
              Peer-to-Peer Access
            </span>
            <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold text-[#FFFFFF] leading-[1.15]">
              Learn what you love. Teach what you know.
            </h1>
            <p className="mt-3 text-sm sm:text-[15px] text-[#9CA3B4] leading-relaxed">
              Sign in or create an account to set up your skills, connect with complementary peers, and grow together.
            </p>
          </div>

          <div className="mt-8 hidden sm:block max-w-md">
            <div className="rounded-[18px] bg-[#161A24] border border-[#262C3D] p-5 shadow-elevated">
              <div className="flex items-center justify-between text-xs text-[#9CA3B4] pb-3 border-b border-[#262C3D]">
                <span className="font-semibold text-[#FFFFFF]">Skill Swap Preview</span>
                <span className="font-bold text-[#6EE7B7] bg-[#24866A]/20 border border-[#24866A]/40 px-2.5 py-0.5 rounded-full">
                  96% Match
                </span>
              </div>
              <div className="mt-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <Avatar
                    initials="YOU"
                    size="sm"
                    toneClass="bg-[#7652A5] text-[#FFFFFF]"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#FFFFFF] truncate">
                      {onboardingIntent?.canTeach || 'Your Skill'}
                    </p>
                    <p className="text-[11px] text-[#B9A3D8]">Teaching</p>
                  </div>
                </div>

                <div className="w-8 h-8 rounded-full bg-[#11151D] border border-[#B9A3D8]/30 text-[#B9A3D8] flex items-center justify-center shrink-0">
                  <ArrowLeftRight className="w-4 h-4" />
                </div>

                <div className="flex items-center gap-2.5 min-w-0">
                  <Avatar
                    initials="PEER"
                    size="sm"
                    toneClass="bg-[#B9A3D8] text-[#0E1117]"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#FFFFFF] truncate">
                      {onboardingIntent?.wantToLearn || 'New Skill'}
                    </p>
                    <p className="text-[11px] text-[#B9A3D8]">Learning</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <p className="relative z-10 mt-8 hidden lg:block text-xs text-[#6E768A]">
          Every member on SkillSwap can both teach and learn equally.
        </p>
      </aside>

      <main className="lg:col-span-7 flex items-center justify-center p-5 sm:p-10 lg:p-14">
        <div className="w-full max-w-[460px]">{children}</div>
      </main>
    </div>
  );
};

export default AuthSplitLayout;
