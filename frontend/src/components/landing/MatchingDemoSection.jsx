import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeftRight,
  CheckCircle2,
  Globe2,
  Sparkles,
  SlidersHorizontal,
  ArrowRight
} from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import Card from '../common/Card';
import Avatar from '../common/Avatar';
import Badge from '../common/Badge';
import Button from '../common/Button';
import {
  MATCH_PRESETS,
  SIMULATOR_SKILLS,
  SIMULATOR_DIRECTORY
} from '../../data/demoData';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

const MatchingDemoSection = () => {
  const [mode, setMode] = useState('preset');
  const [activePresetId, setActivePresetId] = useState(MATCH_PRESETS[0].id);
  const [teachSkill, setTeachSkill] = useState('Java');
  const [learnSkill, setLearnSkill] = useState('UI/UX Design');

  const navigate = useNavigate();
  const { captureIntent } = useAuth();
  const { showToast } = useToast();

  const currentPreset =
    MATCH_PRESETS.find((item) => item.id === activePresetId) || MATCH_PRESETS[0];

  const simulatedMatch = useMemo(() => {
    const exactMatch = SIMULATOR_DIRECTORY.find(
      (person) => person.teaches === learnSkill && person.learns === teachSkill
    );
    if (exactMatch) {
      return {
        partner: exactMatch,
        compatibility: exactMatch.compatibility
      };
    }

    const teachMatch = SIMULATOR_DIRECTORY.find((person) => person.teaches === learnSkill);
    const fallback = teachMatch || SIMULATOR_DIRECTORY[0];
    return {
      partner: fallback,
      compatibility: teachSkill === learnSkill ? 74 : 88
    };
  }, [teachSkill, learnSkill]);

  const handleConnectPreset = () => {
    captureIntent({
      canTeach: currentPreset.personA.canTeach,
      wantToLearn: currentPreset.personA.wantsToLearn,
      partnerName: currentPreset.personB.name
    });
    showToast(
      `Saved match preference (${currentPreset.personA.canTeach} ↔ ${currentPreset.personA.wantsToLearn}). Sign in to connect.`,
      'info'
    );
    navigate('/login');
  };

  const handleConnectSimulated = () => {
    captureIntent({
      canTeach: teachSkill,
      wantToLearn: learnSkill,
      partnerName: simulatedMatch.partner.name
    });
    showToast(
      `Saved your skill exchange (${teachSkill} ↔ ${learnSkill}). Sign in to continue.`,
      'info'
    );
    navigate('/login');
  };

  return (
    <section id="matching-demo" className="py-20 sm:py-24 bg-[#0A0D13] border-t border-[#222836]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="HOW MATCHING WORKS"
          title="Complementary skills, matched intelligently."
          description="See how SkillSwap pairs people whose strengths and learning goals complete each other."
        />

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
          <div className="inline-flex flex-wrap items-center justify-center gap-1.5 p-1.5 rounded-[14px] bg-[#161A24] border border-[#262C3D]">
            {MATCH_PRESETS.map((preset) => {
              const isSelected = mode === 'preset' && activePresetId === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => {
                    setMode('preset');
                    setActivePresetId(preset.id);
                  }}
                  className={`px-3.5 py-2 rounded-[10px] text-xs sm:text-sm font-semibold transition-all ${
                    isSelected
                      ? 'bg-[#7652A5] text-[#FFFFFF] shadow-glow'
                      : 'text-[#9CA3B4] hover:text-[#FFFFFF]'
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => setMode('simulator')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[10px] text-xs sm:text-sm font-semibold transition-all ${
                mode === 'simulator'
                  ? 'bg-[#B9A3D8] text-[#0E1117] shadow-card'
                  : 'text-[#B9A3D8] hover:bg-[#FFFFFF]/8'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Try Your Skills</span>
            </button>
          </div>
        </div>

        {mode === 'preset' ? (
          <div className="mt-8 rounded-[22px] bg-[#11151D] border border-[#262C3D] p-5 sm:p-8 lg:p-10 shadow-elevated">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-4">
                <Card padding="p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#9CA3B4]">
                      Member A
                    </span>
                    <Badge variant="neutral">{currentPreset.personA.experience}</Badge>
                  </div>
                  <div className="mt-4 flex items-center gap-3.5">
                    <Avatar
                      initials={currentPreset.personA.initials}
                      name={currentPreset.personA.name}
                      size="lg"
                      toneClass="bg-[#7652A5] text-[#FFFFFF]"
                    />
                    <div>
                      <h3 className="text-base font-bold text-[#FFFFFF]">
                        {currentPreset.personA.name}
                      </h3>
                      <p className="text-xs text-[#B9A3D8]">{currentPreset.personA.role}</p>
                    </div>
                  </div>
                  <div className="mt-5 space-y-2.5">
                    <div className="flex items-center justify-between rounded-[12px] bg-[#24866A]/15 border border-[#24866A]/35 px-3.5 py-2.5">
                      <span className="text-xs font-medium text-[#6EE7B7]">Can Teach</span>
                      <span className="text-xs font-bold text-[#FFFFFF]">
                        {currentPreset.personA.canTeach}
                      </span>
                    </div>
                    <div className="flex items-center justify-between rounded-[12px] bg-[#11151D] border border-[#B9A3D8]/25 px-3.5 py-2.5">
                      <span className="text-xs font-medium text-[#B9A3D8]">Wants to Learn</span>
                      <span className="text-xs font-bold text-[#FFFFFF]">
                        {currentPreset.personA.wantsToLearn}
                      </span>
                    </div>
                  </div>
                </Card>
              </div>

              <div className="lg:col-span-4">
                <div className="bg-[#1C212E] border border-[#B9A3D8]/35 rounded-[18px] p-6 shadow-glow text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#7652A5] text-[#FFFFFF]">
                    <ArrowLeftRight className="w-5 h-5" />
                  </div>

                  <p className="mt-3 text-xs font-bold uppercase tracking-[0.12em] text-[#B9A3D8]">
                    Compatibility Score
                  </p>
                  <p className="mt-1 text-4xl font-extrabold text-[#FFFFFF] tabular-nums">
                    {currentPreset.compatibility}%
                  </p>

                  <div className="mt-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#11151D] border border-[#262C3D] text-xs font-medium text-[#E5E8F0]">
                    <Globe2 className="w-3.5 h-3.5 text-[#B9A3D8]" />
                    <span>Common Language: {currentPreset.commonLanguage}</span>
                  </div>

                  <ul className="mt-5 space-y-2 text-left border-t border-[#262C3D] pt-4">
                    {currentPreset.mutualReasons.map((reason, index) => (
                      <li key={index} className="flex items-start gap-2 text-xs text-[#D0D5E0]">
                        <CheckCircle2 className="w-4 h-4 text-[#6EE7B7] shrink-0 mt-0.5" />
                        <span>{reason}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6">
                    <Button
                      variant="primary"
                      size="md"
                      fullWidth
                      rightIcon={ArrowRight}
                      onClick={handleConnectPreset}
                    >
                      Connect Partners
                    </Button>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-4">
                <Card padding="p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#9CA3B4]">
                      Member B
                    </span>
                    <Badge variant="neutral">{currentPreset.personB.experience}</Badge>
                  </div>
                  <div className="mt-4 flex items-center gap-3.5">
                    <Avatar
                      initials={currentPreset.personB.initials}
                      name={currentPreset.personB.name}
                      size="lg"
                      toneClass="bg-[#B9A3D8] text-[#0E1117]"
                    />
                    <div>
                      <h3 className="text-base font-bold text-[#FFFFFF]">
                        {currentPreset.personB.name}
                      </h3>
                      <p className="text-xs text-[#B9A3D8]">{currentPreset.personB.role}</p>
                    </div>
                  </div>
                  <div className="mt-5 space-y-2.5">
                    <div className="flex items-center justify-between rounded-[12px] bg-[#24866A]/15 border border-[#24866A]/35 px-3.5 py-2.5">
                      <span className="text-xs font-medium text-[#6EE7B7]">Can Teach</span>
                      <span className="text-xs font-bold text-[#FFFFFF]">
                        {currentPreset.personB.canTeach}
                      </span>
                    </div>
                    <div className="flex items-center justify-between rounded-[12px] bg-[#11151D] border border-[#B9A3D8]/25 px-3.5 py-2.5">
                      <span className="text-xs font-medium text-[#B9A3D8]">Wants to Learn</span>
                      <span className="text-xs font-bold text-[#FFFFFF]">
                        {currentPreset.personB.wantsToLearn}
                      </span>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-8 rounded-[22px] bg-[#11151D] border border-[#262C3D] p-5 sm:p-8 lg:p-10 shadow-elevated">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-5">
                <div>
                  <Badge variant="lavender">
                    <Sparkles className="w-3 h-3" />
                    Interactive Match Preview
                  </Badge>
                  <h3 className="mt-3 text-2xl font-bold text-[#FFFFFF]">
                    Test your own skill exchange
                  </h3>
                  <p className="mt-1.5 text-sm text-[#9CA3B4]">
                    Pick what you can teach and what you want to learn to preview a complementary match.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="sim-teach"
                      className="block text-xs font-bold uppercase tracking-wider text-[#B9A3D8] mb-1.5"
                    >
                      I Can Teach
                    </label>
                    <select
                      id="sim-teach"
                      value={teachSkill}
                      onChange={(e) => setTeachSkill(e.target.value)}
                      className="w-full h-11 px-3.5 rounded-[12px] bg-[#161A24] border border-[#2A3142] text-sm font-medium text-[#FFFFFF] focus:outline-none focus:border-[#B9A3D8]"
                    >
                      {SIMULATOR_SKILLS.map((skill) => (
                        <option key={skill} value={skill}>
                          {skill}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="sim-learn"
                      className="block text-xs font-bold uppercase tracking-wider text-[#B9A3D8] mb-1.5"
                    >
                      I Want to Learn
                    </label>
                    <select
                      id="sim-learn"
                      value={learnSkill}
                      onChange={(e) => setLearnSkill(e.target.value)}
                      className="w-full h-11 px-3.5 rounded-[12px] bg-[#161A24] border border-[#2A3142] text-sm font-medium text-[#FFFFFF] focus:outline-none focus:border-[#B9A3D8]"
                    >
                      {SIMULATOR_SKILLS.map((skill) => (
                        <option key={skill} value={skill}>
                          {skill}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6">
                <Card padding="p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#262C3D]">
                    <div className="flex items-center gap-3">
                      <Avatar
                        initials={simulatedMatch.partner.initials}
                        name={simulatedMatch.partner.name}
                        size="md"
                        toneClass="bg-[#7652A5] text-[#FFFFFF]"
                      />
                      <div>
                        <p className="text-base font-bold text-[#FFFFFF]">
                          {simulatedMatch.partner.name}
                        </p>
                        <p className="text-xs text-[#B9A3D8]">
                          {simulatedMatch.partner.role}
                        </p>
                      </div>
                    </div>
                    <Badge variant="success" className="tabular-nums">
                      {simulatedMatch.compatibility}% Match
                    </Badge>
                  </div>

                  <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="rounded-[12px] bg-[#24866A]/15 border border-[#24866A]/35 p-3">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#6EE7B7]">
                        Partner Teaches
                      </span>
                      <p className="mt-1 text-sm font-bold text-[#FFFFFF]">
                        {simulatedMatch.partner.teaches}
                      </p>
                    </div>
                    <div className="rounded-[12px] bg-[#11151D] border border-[#B9A3D8]/25 p-3">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#B9A3D8]">
                        Partner Wants
                      </span>
                      <p className="mt-1 text-sm font-bold text-[#FFFFFF]">
                        {simulatedMatch.partner.learns}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#262C3D]">
                    <span className="inline-flex items-center gap-1.5 text-xs text-[#9CA3B4]">
                      <Globe2 className="w-3.5 h-3.5 text-[#B9A3D8]" />
                      Languages: {simulatedMatch.partner.language}
                    </span>
                    <Button
                      variant="primary"
                      size="sm"
                      rightIcon={ArrowRight}
                      onClick={handleConnectSimulated}
                    >
                      Connect
                    </Button>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default MatchingDemoSection;
