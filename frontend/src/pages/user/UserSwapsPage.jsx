import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Repeat,
  Check,
  X,
  CalendarPlus,
  CheckCircle2,
  Circle,
  MessageSquare
} from 'lucide-react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '../../components/common/Card';
import Avatar from '../../components/common/Avatar';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import { useAuth } from '../../context/AuthContext';
import { useAppData } from '../../context/AppDataContext';
import { useToast } from '../../context/ToastContext';

const STATUS_BADGE = {
  PENDING: { label: 'Pending', variant: 'warning' },
  ACCEPTED: { label: 'Active Swap', variant: 'success' },
  REJECTED: { label: 'Declined', variant: 'neutral' },
  COMPLETED: { label: 'Completed', variant: 'plum' }
};

const UserSwapsPage = () => {
  const [filter, setFilter] = useState('ALL');
  const { session } = useAuth();
  const { userSwaps, loadSwaps, updateSwapStatus, toggleSwapMilestone } = useAppData();
  const { showToast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    loadSwaps();
  }, [loadSwaps]);

  const filteredSwaps = userSwaps.filter((swap) => {
    if (filter === 'INCOMING') return swap.toUserId === session?.id && swap.status === 'PENDING';
    if (filter === 'OUTGOING') return swap.fromUserId === session?.id && swap.status === 'PENDING';
    if (filter === 'ACTIVE') return swap.status === 'ACCEPTED' || swap.status === 'COMPLETED';
    return true;
  });

  const handleAction = async (swap, nextStatus) => {
    const res = await updateSwapStatus(swap.id, nextStatus);
    if (res?.success) {
      showToast(
        nextStatus === 'ACCEPTED'
          ? `Accepted skill swap with ${swap.partnerName}! Chat thread is ready.`
          : `Declined swap proposal.`,
        nextStatus === 'ACCEPTED' ? 'success' : 'info'
      );
    } else {
      showToast(res?.error || 'Could not update swap status.', 'error');
    }
  };

  return (
    <DashboardLayout title="Skill Swaps & Learning Programs">
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-[14px] bg-[#161A24] border border-[#262C3D]">
            {[
              { id: 'ALL', label: 'All Swaps' },
              { id: 'INCOMING', label: 'Incoming' },
              { id: 'OUTGOING', label: 'Outgoing' },
              { id: 'ACTIVE', label: 'Active Programs' }
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-3.5 py-1.5 rounded-[10px] text-xs sm:text-sm font-semibold transition-colors ${
                  filter === tab.id
                    ? 'bg-[#7652A5] text-[#FFFFFF]'
                    : 'text-[#9CA3B4] hover:text-[#FFFFFF] hover:bg-[#FFFFFF]/5'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <Button
            variant="primary"
            size="sm"
            onClick={() => navigate('/dashboard/discover')}
          >
            + Find New Partner
          </Button>
        </div>

        {filteredSwaps.length === 0 ? (
          <Card padding="p-12" className="text-center">
            <Repeat className="w-8 h-8 text-[#B9A3D8] mx-auto" />
            <h3 className="mt-3 text-base font-bold text-[#FFFFFF]">No skill swaps yet</h3>
            <p className="mt-1 text-sm text-[#9CA3B4]">
              Once you connect with a peer on Discover Skills, your proposals and 4-week learning milestones will appear here.
            </p>
          </Card>
        ) : (
          <div className="space-y-5">
            {filteredSwaps.map((swap) => {
              const badgeCfg = STATUS_BADGE[swap.status] || STATUS_BADGE.PENDING;
              const isIncomingPending =
                swap.toUserId === session?.id && swap.status === 'PENDING';
              const completedCount = (swap.milestones || []).filter((m) => m.completed).length;
              const totalCount = swap.milestones?.length || 4;
              const progressPct = Math.round((completedCount / totalCount) * 100);

              return (
                <Card key={swap.id} padding="p-6">
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                    <div className="flex items-start gap-3.5">
                      <Avatar
                        initials={swap.partnerInitials}
                        name={swap.partnerName}
                        size="lg"
                        toneClass="bg-[#7652A5] text-[#FFFFFF]"
                      />
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className="text-lg font-bold text-[#FFFFFF]">{swap.partnerName}</h3>
                          <Badge variant={badgeCfg.variant}>{badgeCfg.label}</Badge>
                        </div>
                        <p className="text-xs text-[#B9A3D8] mt-0.5">{swap.partnerRole}</p>

                        <div className="mt-3 flex flex-wrap gap-2">
                          <span className="px-3 py-1 rounded-[10px] bg-[#24866A]/20 border border-[#24866A]/40 text-xs font-semibold text-[#6EE7B7]">
                            You Teach: {swap.myTeachSkill}
                          </span>
                          <span className="px-3 py-1 rounded-[10px] bg-[#11151D] border border-[#B9A3D8]/25 text-xs font-semibold text-[#E9DFF5]">
                            You Learn: {swap.myLearnSkill}
                          </span>
                        </div>

                        {swap.note && (
                          <p className="mt-3 text-sm text-[#9CA3B4] leading-relaxed">
                            &ldquo;{swap.note}&rdquo;
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                      {isIncomingPending && (
                        <>
                          <Button
                            variant="primary"
                            size="sm"
                            leftIcon={Check}
                            onClick={() => handleAction(swap, 'ACCEPTED')}
                          >
                            Accept Swap
                          </Button>
                          <Button
                            variant="secondary"
                            size="sm"
                            leftIcon={X}
                            onClick={() => handleAction(swap, 'REJECTED')}
                          >
                            Decline
                          </Button>
                        </>
                      )}

                      {swap.status === 'ACCEPTED' && (
                        <>
                          <Button
                            variant="primary"
                            size="sm"
                            leftIcon={CalendarPlus}
                            onClick={() => navigate('/dashboard/sessions')}
                          >
                            Schedule Session
                          </Button>
                          <Button
                            variant="secondary"
                            size="sm"
                            leftIcon={MessageSquare}
                            onClick={() => navigate('/dashboard/messages')}
                          >
                            Chat
                          </Button>
                        </>
                      )}
                    </div>
                  </div>

                  {swap.status === 'ACCEPTED' && swap.milestones && (
                    <div className="mt-6 pt-5 border-t border-[#262C3D]">
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <p className="text-xs font-bold uppercase tracking-wider text-[#FFFFFF]">
                          4-Week Learning Program Progress
                        </p>
                        <span className="text-xs font-bold text-[#B9A3D8] tabular-nums">
                          {progressPct}% ({completedCount}/{totalCount})
                        </span>
                      </div>

                      <div className="w-full h-2 rounded-full bg-[#11151D] overflow-hidden mb-4">
                        <div
                          className="h-full bg-[#7652A5] transition-all duration-300"
                          style={{ width: `${progressPct}%` }}
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {swap.milestones.map((m) => (
                          <button
                            key={m.id}
                            type="button"
                            onClick={() => toggleSwapMilestone(swap.id, m.id)}
                            className={`flex items-center gap-2.5 p-3 rounded-[12px] border text-left text-xs transition-colors ${
                              m.completed
                                ? 'bg-[#24866A]/20 border-[#24866A]/45 text-[#FFFFFF]'
                                : 'bg-[#11151D] border-[#262C3D] text-[#9CA3B4] hover:border-[#B9A3D8]'
                            }`}
                          >
                            {m.completed ? (
                              <CheckCircle2 className="w-4 h-4 text-[#6EE7B7] shrink-0" />
                            ) : (
                              <Circle className="w-4 h-4 text-[#6E768A] shrink-0" />
                            )}
                            <span className={m.completed ? 'font-semibold' : ''}>{m.title}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default UserSwapsPage;
