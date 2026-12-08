import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Coins,
  Repeat,
  Calendar,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Clock,
  BookOpen,
  Compass
} from 'lucide-react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '../../components/common/Card';
import Avatar from '../../components/common/Avatar';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import { useAppData } from '../../context/AppDataContext';

const UserOverviewPage = () => {
  const navigate = useNavigate();
  const {
    overviewData,
    communityPeers,
    peersLoaded,
    currentUserProfile,
    loadOverview,
    getCompatibilityForPeer
  } = useAppData();

  useEffect(() => {
    loadOverview();
  }, [loadOverview]);

  const activeSwapsCount = overviewData?.activeSwapsCount || 0;
  const pendingSwapsCount = overviewData?.pendingSwapsCount || 0;
  const scheduledSessionsCount = overviewData?.scheduledSessionsCount || 0;
  const upcomingSessions = overviewData?.upcomingSessions || [];
  const recentNotifications = overviewData?.recentNotifications || [];

  const topMatches = peersLoaded
    ? communityPeers
        .map((peer) => ({ ...peer, matchScore: getCompatibilityForPeer(peer) }))
        .sort((a, b) => b.matchScore - a.matchScore)
        .slice(0, 3)
    : [];

  return (
    <DashboardLayout title="Dashboard Overview">
      <div className="space-y-6">
        <div className="rounded-[20px] bg-[#7652A5] border border-[#B9A3D8]/35 text-[#FFFFFF] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-glow">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#E9DFF5]">
              PERSONAL LEARNING WORKSPACE
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#FFFFFF]">
              Welcome, {currentUserProfile?.name || 'Member'}.
            </h2>
            <p className="mt-2 text-sm text-[#F4EFFA] max-w-xl leading-relaxed">
              Teaching:{' '}
              <span className="font-semibold text-[#FFFFFF]">
                {(currentUserProfile?.canTeach || []).join(', ') || 'None added'}
              </span>{' '}
              • Learning:{' '}
              <span className="font-semibold text-[#FFFFFF]">
                {(currentUserProfile?.wantsToLearn || []).join(', ') || 'None added'}
              </span>
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Button
              variant="white"
              size="md"
              rightIcon={ArrowRight}
              onClick={() => navigate('/dashboard/discover')}
            >
              Discover Peers
            </Button>
            <Button
              variant="dark"
              size="md"
              onClick={() => navigate('/dashboard/profile')}
            >
              Edit My Skills
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <Card padding="p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#9CA3B4]">Skill Credits</span>
              <div className="w-9 h-9 rounded-[10px] bg-[#11151D] border border-[#262C3D] text-[#B9A3D8] flex items-center justify-center">
                <Coins className="w-4 h-4" />
              </div>
            </div>
            <p className="mt-3 text-3xl font-extrabold text-[#FFFFFF] tabular-nums">
              {currentUserProfile?.skillCredits || 0}
            </p>
            <p className="mt-1 text-xs text-[#9CA3B4]">
              Earn +1 credit per taught hour
            </p>
          </Card>

          <Card padding="p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#9CA3B4]">Active Swaps</span>
              <div className="w-9 h-9 rounded-[10px] bg-[#24866A]/20 border border-[#24866A]/35 text-[#6EE7B7] flex items-center justify-center">
                <Repeat className="w-4 h-4" />
              </div>
            </div>
            <p className="mt-3 text-3xl font-extrabold text-[#FFFFFF] tabular-nums">
              {activeSwapsCount}
            </p>
            <p className="mt-1 text-xs text-[#9CA3B4]">
              {pendingSwapsCount} pending proposal{pendingSwapsCount === 1 ? '' : 's'}
            </p>
          </Card>

          <Card padding="p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#9CA3B4]">Upcoming Sessions</span>
              <div className="w-9 h-9 rounded-[10px] bg-[#11151D] border border-[#262C3D] text-[#B9A3D8] flex items-center justify-center">
                <Calendar className="w-4 h-4" />
              </div>
            </div>
            <p className="mt-3 text-3xl font-extrabold text-[#FFFFFF] tabular-nums">
              {scheduledSessionsCount}
            </p>
            <p className="mt-1 text-xs text-[#9CA3B4]">
              1-on-1 peer sessions
            </p>
          </Card>

          <Card padding="p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#9CA3B4]">Listed Skills</span>
              <div className="w-9 h-9 rounded-[10px] bg-[#D69A43]/20 border border-[#D69A43]/35 text-[#FCD34D] flex items-center justify-center">
                <BookOpen className="w-4 h-4" />
              </div>
            </div>
            <p className="mt-3 text-3xl font-extrabold text-[#FFFFFF] tabular-nums">
              {(currentUserProfile?.canTeach?.length || 0) +
                (currentUserProfile?.wantsToLearn?.length || 0)}
            </p>
            <p className="mt-1 text-xs text-[#9CA3B4]">
              {currentUserProfile?.canTeach?.length || 0} teaching •{' '}
              {currentUserProfile?.wantsToLearn?.length || 0} learning
            </p>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7">
            <Card padding="p-6">
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#262C3D]">
                <div>
                  <h3 className="text-lg font-bold text-[#FFFFFF]">
                    Skill Matches
                  </h3>
                  <p className="text-xs text-[#9CA3B4]">
                    Real community members who have completed their profile
                  </p>
                </div>
                <Link
                  to="/dashboard/discover"
                  className="text-xs font-bold text-[#B9A3D8] hover:text-[#FFFFFF] inline-flex items-center gap-1"
                >
                  <span>Discover</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {!peersLoaded ? (
                <div className="py-10 text-center">
                  <Compass className="w-8 h-8 text-[#B9A3D8] mx-auto" />
                  <p className="mt-3 text-sm font-bold text-[#FFFFFF]">
                    Explore Skill Matches on Demand
                  </p>
                  <p className="mt-1 text-xs text-[#9CA3B4] max-w-sm mx-auto leading-relaxed">
                    Open Discover Skills to search real registered community members and compare your teaching & learning compatibility.
                  </p>
                  <div className="mt-4">
                    <Button
                      variant="secondary"
                      size="sm"
                      rightIcon={ArrowRight}
                      onClick={() => navigate('/dashboard/discover')}
                    >
                      Open Discover Skills
                    </Button>
                  </div>
                </div>
              ) : topMatches.length === 0 ? (
                <div className="py-10 text-center">
                  <Compass className="w-8 h-8 text-[#B9A3D8] mx-auto" />
                  <p className="mt-3 text-sm font-bold text-[#FFFFFF]">
                    No other members registered yet
                  </p>
                  <p className="mt-1 text-xs text-[#9CA3B4] max-w-sm mx-auto leading-relaxed">
                    Your workspace starts completely clean with zero mock data. When another user creates an account and selects their skills, compatible matches will appear here automatically.
                  </p>
                </div>
              ) : (
                <div className="mt-4 space-y-3">
                  {topMatches.map((peer) => (
                    <div
                      key={peer.id}
                      className="rounded-[14px] border border-[#262C3D] bg-[#11151D] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-[#B9A3D8]/45 transition-colors"
                    >
                      <div className="flex items-start gap-3">
                        <Avatar
                          initials={peer.initials}
                          name={peer.name}
                          size="md"
                          toneClass={peer.avatarTone}
                        />
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h4 className="text-sm font-bold text-[#FFFFFF]">{peer.name}</h4>
                            <Badge variant="success" className="tabular-nums">
                              <Sparkles className="w-3 h-3" />
                              {peer.matchScore}% Match
                            </Badge>
                          </div>
                          <p className="text-xs text-[#B9A3D8] mt-0.5">{peer.headline}</p>
                          <div className="mt-2 flex flex-wrap gap-1.5 text-[11px]">
                            <span className="px-2 py-0.5 rounded-md bg-[#7652A5] text-[#FFFFFF] font-semibold">
                              Teaches: {peer.canTeach?.[0]}
                            </span>
                            <span className="px-2 py-0.5 rounded-md bg-[#161A24] border border-[#262C3D] text-[#D0D5E0] font-medium">
                              Wants: {peer.wantsToLearn?.[0]}
                            </span>
                          </div>
                        </div>
                      </div>
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => navigate('/dashboard/discover')}
                        className="shrink-0"
                      >
                        Propose Swap
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <Card padding="p-6">
              <div className="flex items-center justify-between pb-4 border-b border-[#262C3D]">
                <h3 className="text-lg font-bold text-[#FFFFFF]">Upcoming Sessions</h3>
                <Link
                  to="/dashboard/sessions"
                  className="text-xs font-bold text-[#B9A3D8] hover:text-[#FFFFFF]"
                >
                  View all →
                </Link>
              </div>

              {upcomingSessions.length === 0 ? (
                <p className="mt-4 text-sm text-[#9CA3B4]">
                  No upcoming sessions scheduled yet.
                </p>
              ) : (
                <div className="mt-4 space-y-3">
                  {upcomingSessions.slice(0, 3).map((sess) => (
                    <div
                      key={sess.id}
                      className="rounded-[12px] border border-[#262C3D] bg-[#11151D] p-3.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <Badge variant={sess.displayMode === 'TEACHING' ? 'success' : 'lavender'}>
                          {sess.displayMode === 'TEACHING' ? 'Teaching (+1 Credit)' : 'Learning (-1 Credit)'}
                        </Badge>
                        <span className="text-xs font-medium text-[#B9A3D8] inline-flex items-center gap-1 tabular-nums">
                          <Clock className="w-3 h-3" />
                          {sess.date} • {sess.time}
                        </span>
                      </div>
                      <p className="mt-2 text-sm font-bold text-[#FFFFFF]">{sess.topic}</p>
                      <p className="text-xs text-[#9CA3B4] mt-0.5">
                        With {sess.displayPartnerName} ({sess.skill})
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </Card>

            <Card padding="p-6">
              <div className="flex items-center justify-between pb-4 border-b border-[#262C3D]">
                <h3 className="text-lg font-bold text-[#FFFFFF]">Recent Notifications</h3>
                <Link
                  to="/dashboard/notifications"
                  className="text-xs font-bold text-[#B9A3D8] hover:text-[#FFFFFF]"
                >
                  All updates
                </Link>
              </div>

              {recentNotifications.length === 0 ? (
                <p className="mt-4 text-sm text-[#9CA3B4]">
                  No notifications yet.
                </p>
              ) : (
                <div className="mt-4 space-y-2.5">
                  {recentNotifications.slice(0, 3).map((notif) => (
                    <div
                      key={notif.id}
                      className="flex items-start gap-2.5 text-xs p-2.5 rounded-[10px] bg-[#11151D] border border-[#262C3D]"
                    >
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          notif.read ? 'text-[#6E768A]' : 'text-[#B9A3D8]'
                        }`}
                      />
                      <div className="min-w-0">
                        <p className="font-bold text-[#FFFFFF]">{notif.title}</p>
                        <p className="text-[#9CA3B4] mt-0.5 line-clamp-2">{notif.message}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default UserOverviewPage;
