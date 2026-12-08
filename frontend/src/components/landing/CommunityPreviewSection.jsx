import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Star, Briefcase, Globe2, ArrowRight, UserCheck } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import Card from '../common/Card';
import Avatar from '../common/Avatar';
import Badge from '../common/Badge';
import Button from '../common/Button';
import Modal from '../common/Modal';
import { COMMUNITY_MEMBERS } from '../../data/demoData';
import { useAuth } from '../../context/AuthContext';

const AVATAR_TONES = [
  'bg-[#7652A5] text-[#FFFFFF]',
  'bg-[#B9A3D8] text-[#0E1117]',
  'bg-[#11151D] text-[#B9A3D8] border border-[#B9A3D8]/35',
  'bg-[#24866A]/25 text-[#6EE7B7]'
];

const CommunityPreviewSection = () => {
  const [selectedMember, setSelectedMember] = useState(null);
  const navigate = useNavigate();
  const { captureIntent } = useAuth();

  const handleConnectMember = (member) => {
    captureIntent({
      wantToLearn: member.teachingSkills[0],
      canTeach: member.learningInterests[0],
      partnerName: member.name
    });
    setSelectedMember(null);
    navigate('/login');
  };

  return (
    <section id="community-preview" className="py-20 sm:py-24 bg-[#0E1117] border-t border-[#222836]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="COMMUNITY PREVIEW"
          title="Meet people who love learning."
          description="Illustrative sample profiles showing how practitioners present what they teach and want to learn."
        />

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {COMMUNITY_MEMBERS.map((member, idx) => {
            const tone = AVATAR_TONES[idx % AVATAR_TONES.length];
            return (
              <Card key={member.id} hoverable padding="p-5" className="flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <Avatar
                      initials={member.initials}
                      name={member.name}
                      size="lg"
                      toneClass={tone}
                    />
                    <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#D69A43]/20 border border-[#D69A43]/40 text-xs font-bold text-[#FCD34D] tabular-nums">
                      <Star className="w-3.5 h-3.5 fill-[#FCD34D] text-[#FCD34D]" />
                      <span>{member.rating.toFixed(1)}</span>
                    </div>
                  </div>

                  <div className="mt-4">
                    <h3 className="text-base font-bold text-[#FFFFFF]">{member.name}</h3>
                    <p className="text-xs font-medium text-[#B9A3D8] mt-0.5">{member.headline}</p>
                    <p className="mt-2.5 text-[13px] text-[#9CA3B4] leading-relaxed">
                      {member.bio}
                    </p>
                  </div>

                  <div className="mt-4 space-y-2.5 pt-4 border-t border-[#262C3D]">
                    <div>
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-[#6E768A]">
                        Teaching
                      </span>
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        {member.teachingSkills.slice(0, 2).map((skill) => (
                          <Badge key={skill} variant="lavender">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-[#6E768A]">
                        Learning
                      </span>
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        {member.learningInterests.slice(0, 2).map((skill) => (
                          <Badge key={skill} variant="neutral">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-[#262C3D] flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9CA3B4]">
                    <Briefcase className="w-3.5 h-3.5 text-[#B9A3D8]" />
                    {member.experience}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedMember({ ...member, tone })}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#B9A3D8] hover:text-[#FFFFFF] transition-colors"
                  >
                    <span>View profile</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      <Modal
        isOpen={Boolean(selectedMember)}
        onClose={() => setSelectedMember(null)}
        title={selectedMember?.name || ''}
        subtitle={selectedMember?.headline || ''}
      >
        {selectedMember && (
          <div className="space-y-5">
            <div className="flex items-center gap-4">
              <Avatar
                initials={selectedMember.initials}
                name={selectedMember.name}
                size="lg"
                toneClass={selectedMember.tone}
              />
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#D0D5E0]">
                  <span className="inline-flex items-center gap-1 font-semibold text-[#FCD34D] tabular-nums">
                    <Star className="w-3.5 h-3.5 fill-[#FCD34D] text-[#FCD34D]" />
                    {selectedMember.rating.toFixed(1)} ({selectedMember.reviewsCount} reviews)
                  </span>
                  <span>•</span>
                  <span>{selectedMember.experience}</span>
                </div>
                <p className="text-xs text-[#B9A3D8] flex items-center gap-1.5">
                  <Globe2 className="w-3.5 h-3.5 text-[#B9A3D8]" />
                  <span>
                    {selectedMember.location} • Speaks {selectedMember.languages.join(', ')}
                  </span>
                </p>
              </div>
            </div>

            <p className="text-sm text-[#F1F3F7] leading-relaxed bg-[#11151D] border border-[#262C3D] rounded-[12px] p-3.5">
              {selectedMember.bio}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#B9A3D8] mb-2">
                  Can Teach
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {selectedMember.teachingSkills.map((skill) => (
                    <Badge key={skill} variant="lavender">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#B9A3D8] mb-2">
                  Wants to Learn
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {selectedMember.learningInterests.map((skill) => (
                    <Badge key={skill} variant="neutral">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-[#262C3D] flex flex-col sm:flex-row justify-end gap-2.5">
              <Button variant="secondary" size="sm" onClick={() => setSelectedMember(null)}>
                Close
              </Button>
              <Button
                variant="primary"
                size="sm"
                leftIcon={UserCheck}
                onClick={() => handleConnectMember(selectedMember)}
              >
                Sign in to Connect
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
};

export default CommunityPreviewSection;
