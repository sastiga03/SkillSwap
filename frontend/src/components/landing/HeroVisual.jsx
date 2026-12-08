import React from 'react';
import { ArrowLeftRight, CheckCircle2, Sparkles, BellRing } from 'lucide-react';
import Avatar from '../common/Avatar';
import Badge from '../common/Badge';

const HeroVisual = () => {
  return (
    <div className="relative mx-auto w-full max-w-[540px] py-4 sm:py-6">
      {/* Lavender glow contrasting cleanly against neutral obsidian */}
      <div
        aria-hidden="true"
        className="absolute -top-6 -right-4 w-72 h-72 rounded-full bg-[#7652A5]/30 blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 -left-6 w-64 h-64 rounded-full bg-[#B9A3D8]/12 blur-2xl pointer-events-none"
      />

      <div className="relative z-10 rounded-[24px] bg-[#161A24] border border-[#B9A3D8]/25 p-4 sm:p-6 shadow-elevated">
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#262C3D]">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#B9A3D8]" />
            <span className="text-xs font-semibold text-[#FFFFFF]">
              Smart Exchange Preview
            </span>
          </div>
          <Badge variant="success" className="tabular-nums">
            <Sparkles className="w-3 h-3" />
            96% Match Score
          </Badge>
        </div>

        <div className="space-y-3 relative">
          {/* Profile Card A */}
          <div className="bg-[#11151D] border border-[#262C3D] rounded-[16px] p-4 shadow-card transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#B9A3D8]/40">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <Avatar
                  initials="RK"
                  name="Rohan Kulkarni"
                  size="md"
                  toneClass="bg-[#7652A5] text-[#FFFFFF]"
                />
                <div>
                  <p className="text-sm font-bold text-[#FFFFFF]">Rohan Kulkarni</p>
                  <p className="text-xs text-[#9CA3B4]">Backend Engineer • English</p>
                </div>
              </div>
              <span className="text-[11px] font-semibold text-[#6EE7B7] bg-[#24866A]/20 border border-[#24866A]/40 px-2.5 py-1 rounded-full">
                Verified
              </span>
            </div>

            <div className="mt-3.5 grid grid-cols-2 gap-2.5">
              <div className="rounded-[12px] bg-[#161A24] border border-[#262C3D] px-3 py-2">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-[#9CA3B4]">
                  Can Teach
                </span>
                <div className="mt-1 flex flex-wrap gap-1.5">
                  <span className="text-xs font-semibold text-[#FFFFFF] bg-[#7652A5] px-2 py-0.5 rounded-md">
                    Java
                  </span>
                  <span className="text-xs font-medium text-[#D0D5E0] bg-[#11151D] border border-[#262C3D] px-2 py-0.5 rounded-md">
                    Python
                  </span>
                </div>
              </div>
              <div className="rounded-[12px] bg-[#161A24] border border-[#262C3D] px-3 py-2">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-[#9CA3B4]">
                  Wants to Learn
                </span>
                <div className="mt-1 flex flex-wrap gap-1.5">
                  <span className="text-xs font-semibold text-[#E9DFF5] bg-[#B9A3D8]/20 border border-[#B9A3D8]/35 px-2 py-0.5 rounded-md">
                    UI/UX Design
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Exchange Connector Pill */}
          <div className="flex items-center justify-center relative py-0.5">
            <div className="w-full h-px bg-[#262C3D]" />
            <div className="absolute inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#B9A3D8] text-[#0E1117] text-xs font-bold shadow-card">
              <ArrowLeftRight className="w-3.5 h-3.5 text-[#241638]" />
              <span>Complementary Swap • 1:1 Credit</span>
            </div>
          </div>

          {/* Profile Card B */}
          <div className="bg-[#11151D] border border-[#262C3D] rounded-[16px] p-4 shadow-card transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#B9A3D8]/40">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <Avatar
                  initials="EV"
                  name="Elena Vance"
                  size="md"
                  toneClass="bg-[#B9A3D8] text-[#0E1117]"
                />
                <div>
                  <p className="text-sm font-bold text-[#FFFFFF]">Elena Vance</p>
                  <p className="text-xs text-[#9CA3B4]">Product Designer • English</p>
                </div>
              </div>
              <span className="text-[11px] font-semibold text-[#FCD34D] bg-[#D69A43]/20 border border-[#D69A43]/40 px-2.5 py-1 rounded-full tabular-nums">
                4.9 ★
              </span>
            </div>

            <div className="mt-3.5 grid grid-cols-2 gap-2.5">
              <div className="rounded-[12px] bg-[#161A24] border border-[#262C3D] px-3 py-2">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-[#9CA3B4]">
                  Can Teach
                </span>
                <div className="mt-1 flex flex-wrap gap-1.5">
                  <span className="text-xs font-semibold text-[#FFFFFF] bg-[#7652A5] px-2 py-0.5 rounded-md">
                    UI/UX Design
                  </span>
                  <span className="text-xs font-medium text-[#D0D5E0] bg-[#11151D] border border-[#262C3D] px-2 py-0.5 rounded-md">
                    Photography
                  </span>
                </div>
              </div>
              <div className="rounded-[12px] bg-[#161A24] border border-[#262C3D] px-3 py-2">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-[#9CA3B4]">
                  Wants to Learn
                </span>
                <div className="mt-1 flex flex-wrap gap-1.5">
                  <span className="text-xs font-semibold text-[#E9DFF5] bg-[#B9A3D8]/20 border border-[#B9A3D8]/35 px-2 py-0.5 rounded-md">
                    Java
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Floating notification card */}
        <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:-right-4 bg-[#1C212E] border border-[#B9A3D8]/40 rounded-[14px] px-4 py-3 shadow-elevated flex items-center gap-3 max-w-[290px]">
          <div className="w-8 h-8 rounded-[10px] bg-[#24866A]/25 text-[#6EE7B7] flex items-center justify-center shrink-0">
            <BellRing className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-bold text-[#FFFFFF] flex items-center gap-1">
              <span>Mutual Match Confirmed</span>
              <CheckCircle2 className="w-3.5 h-3.5 text-[#6EE7B7] shrink-0" />
            </p>
            <p className="text-[11px] text-[#B9A3D8] truncate">
              Session 1 scheduled • +1 Skill Credit
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroVisual;
