import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  Sparkles,
  Globe2,
  Repeat,
  MessageSquare,
  Compass
} from 'lucide-react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '../../components/common/Card';
import Avatar from '../../components/common/Avatar';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import { useAppData } from '../../context/AppDataContext';
import { useToast } from '../../context/ToastContext';

const DiscoverPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [languageFilter, setLanguageFilter] = useState('ALL');
  const [selectedPeer, setSelectedPeer] = useState(null);
  const [teachSkill, setTeachSkill] = useState('');
  const [learnSkill, setLearnSkill] = useState('');
  const [proposalNote, setProposalNote] = useState('');

  const navigate = useNavigate();
  const { showToast } = useToast();
  const {
    communityPeers,
    currentUserProfile,
    loadPeers,
    getCompatibilityForPeer,
    proposeSwap,
    startConversationWithPeer
  } = useAppData();

  useEffect(() => {
    loadPeers();
  }, [loadPeers]);

  const availableLanguages = useMemo(() => {
    const langs = new Set();
    communityPeers.forEach((p) => (p.languages || []).forEach((l) => langs.add(l)));
    return ['ALL', ...Array.from(langs)];
  }, [communityPeers]);

  const filteredPeers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return communityPeers
      .filter((peer) => {
        if (languageFilter !== 'ALL' && !(peer.languages || []).includes(languageFilter)) {
          return false;
        }
        if (!q) return true;
        const searchable = [
          peer.name,
          peer.headline,
          ...(peer.canTeach || []),
          ...(peer.wantsToLearn || [])
        ]
          .join(' ')
          .toLowerCase();
        return searchable.includes(q);
      })
      .map((peer) => ({
        ...peer,
        compatibility: getCompatibilityForPeer(peer)
      }))
      .sort((a, b) => b.compatibility - a.compatibility);
  }, [communityPeers, searchQuery, languageFilter, getCompatibilityForPeer]);

  const openProposalModal = (peer) => {
    setSelectedPeer(peer);
    setTeachSkill(currentUserProfile?.canTeach?.[0] || '');
    setLearnSkill(peer.canTeach?.[0] || '');
    setProposalNote(
      `Hi ${peer.name.split(' ')[0]}, I'd love to share ${
        currentUserProfile?.canTeach?.[0] || 'my skills'
      } in exchange for learning ${peer.canTeach?.[0] || 'your skills'}.`
    );
  };

  const handleSubmitProposal = async (e) => {
    e.preventDefault();
    if (!selectedPeer || !teachSkill || !learnSkill) return;
    const result = await proposeSwap({
      peer: selectedPeer,
      teachSkill,
      learnSkill,
      note: proposalNote
    });
    if (result?.success) {
      showToast(`Swap proposal sent to ${selectedPeer.name}!`, 'success');
      setSelectedPeer(null);
    } else {
      showToast(result?.error || 'Could not send swap proposal.', 'error');
    }
  };

  const handleOpenChat = async (peer) => {
    await startConversationWithPeer(peer);
    navigate('/dashboard/messages');
  };

  return (
    <DashboardLayout title="Discover & Skill Matching">
      <div className="space-y-6">
        <Card padding="p-5">
          <div className="flex flex-col md:flex-row items-stretch md:items-center gap-4">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#9CA3B4] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by skill or member name..."
                className="w-full h-11 pl-10 pr-4 rounded-[12px] border border-[#2A3142] bg-[#11151D] text-sm text-[#FFFFFF] placeholder:text-[#6E768A] focus:outline-none focus:border-[#B9A3D8]"
              />
            </div>

            <div className="flex items-center gap-2.5">
              <label htmlFor="lang-filter" className="text-xs font-bold uppercase tracking-wider text-[#B9A3D8] shrink-0">
                Language:
              </label>
              <select
                id="lang-filter"
                value={languageFilter}
                onChange={(e) => setLanguageFilter(e.target.value)}
                className="h-11 px-3.5 rounded-[12px] border border-[#2A3142] bg-[#11151D] text-sm font-medium text-[#FFFFFF] focus:outline-none focus:border-[#B9A3D8]"
              >
                {availableLanguages.map((lang) => (
                  <option key={lang} value={lang}>
                    {lang === 'ALL' ? 'All Languages' : lang}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </Card>

        {filteredPeers.length === 0 ? (
          <Card padding="p-12" className="text-center">
            <Compass className="w-9 h-9 text-[#B9A3D8] mx-auto" />
            <h3 className="mt-3 text-base font-bold text-[#FFFFFF]">
              {communityPeers.length === 0
                ? 'No other members on SkillSwap yet'
                : 'No matching members found'}
            </h3>
            <p className="mt-1.5 text-sm text-[#9CA3B4] max-w-md mx-auto leading-relaxed">
              {communityPeers.length === 0
                ? 'All mock profiles have been removed. Create a second account and complete its skills setup to test live peer-to-peer matching here.'
                : 'Try adjusting your search keywords or language filter.'}
            </p>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPeers.map((peer) => (
              <Card key={peer.id} hoverable padding="p-6" className="flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <Avatar
                        initials={peer.initials}
                        name={peer.name}
                        size="md"
                        toneClass={peer.avatarTone}
                      />
                      <div>
                        <h3 className="text-base font-bold text-[#FFFFFF]">{peer.name}</h3>
                        <p className="text-xs text-[#9CA3B4]">{peer.location || 'Remote'}</p>
                      </div>
                    </div>
                    <Badge variant="success" className="tabular-nums">
                      <Sparkles className="w-3 h-3" />
                      {peer.compatibility}%
                    </Badge>
                  </div>

                  {peer.headline && (
                    <p className="mt-3 text-xs font-semibold text-[#B9A3D8]">{peer.headline}</p>
                  )}
                  {peer.bio && (
                    <p className="mt-1.5 text-[13px] text-[#9CA3B4] leading-relaxed">{peer.bio}</p>
                  )}

                  <div className="mt-4 pt-4 border-t border-[#262C3D] space-y-3">
                    <div>
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-[#6E768A]">
                        Can Teach
                      </span>
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        {(peer.canTeach || []).map((skill) => (
                          <Badge key={skill} variant="lavender">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-[#6E768A]">
                        Wants to Learn
                      </span>
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        {(peer.wantsToLearn || []).map((skill) => (
                          <Badge key={skill} variant="neutral">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-[#262C3D] space-y-3">
                  <div className="flex items-center justify-between text-xs text-[#9CA3B4]">
                    <span className="inline-flex items-center gap-1">
                      <Globe2 className="w-3.5 h-3.5 text-[#B9A3D8]" />
                      {(peer.languages || ['English']).join(', ')}
                    </span>
                    <span>{peer.experience || 'Member'}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button
                      variant="primary"
                      size="sm"
                      fullWidth
                      leftIcon={Repeat}
                      onClick={() => openProposalModal(peer)}
                    >
                      Propose Swap
                    </Button>
                    <Button
                      variant="secondary"
                      size="sm"
                      aria-label={`Message ${peer.name}`}
                      onClick={() => handleOpenChat(peer)}
                    >
                      <MessageSquare className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      <Modal
        isOpen={Boolean(selectedPeer)}
        onClose={() => setSelectedPeer(null)}
        title={`Propose Skill Swap with ${selectedPeer?.name || ''}`}
        subtitle="Select what you will teach and what you want to learn in return."
      >
        {selectedPeer && (
          <form onSubmit={handleSubmitProposal} className="space-y-4">
            <div>
              <label htmlFor="prop-teach" className="block text-xs font-bold uppercase tracking-wider text-[#E5E8F0] mb-1.5">
                Skill You Will Teach
              </label>
              <select
                id="prop-teach"
                value={teachSkill}
                onChange={(e) => setTeachSkill(e.target.value)}
                className="w-full h-11 px-3.5 rounded-[12px] border border-[#2A3142] bg-[#11151D] text-sm text-[#FFFFFF] focus:outline-none focus:border-[#B9A3D8]"
              >
                {(currentUserProfile?.canTeach || []).map((skill) => (
                  <option key={skill} value={skill}>
                    {skill}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="prop-learn" className="block text-xs font-bold uppercase tracking-wider text-[#E5E8F0] mb-1.5">
                Skill You Want to Learn from {selectedPeer.name.split(' ')[0]}
              </label>
              <select
                id="prop-learn"
                value={learnSkill}
                onChange={(e) => setLearnSkill(e.target.value)}
                className="w-full h-11 px-3.5 rounded-[12px] border border-[#2A3142] bg-[#11151D] text-sm text-[#FFFFFF] focus:outline-none focus:border-[#B9A3D8]"
              >
                {(selectedPeer.canTeach || []).map((skill) => (
                  <option key={skill} value={skill}>
                    {skill}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="prop-note" className="block text-xs font-bold uppercase tracking-wider text-[#E5E8F0] mb-1.5">
                Introduction Note
              </label>
              <textarea
                id="prop-note"
                rows={3}
                value={proposalNote}
                onChange={(e) => setProposalNote(e.target.value)}
                className="w-full rounded-[12px] bg-[#11151D] border border-[#2A3142] p-3 text-sm text-[#FFFFFF] focus:outline-none focus:border-[#B9A3D8]"
              />
            </div>

            <div className="flex justify-end gap-2.5 pt-2">
              <Button variant="secondary" size="sm" onClick={() => setSelectedPeer(null)}>
                Cancel
              </Button>
              <Button type="submit" variant="primary" size="sm">
                Send Swap Proposal
              </Button>
            </div>
          </form>
        )}
      </Modal>
    </DashboardLayout>
  );
};

export default DiscoverPage;
