import React, { useState, useEffect } from 'react';
import { Calendar, Clock, CheckCircle2, Plus } from 'lucide-react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import Modal from '../../components/common/Modal';
import { useAppData } from '../../context/AppDataContext';
import { useToast } from '../../context/ToastContext';

const UserSessionsPage = () => {
  const { communityPeers, peersLoaded, loadPeers, userSessions, loadSessions, scheduleSession, completeSession } = useAppData();
  const { showToast } = useToast();

  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [partnerId, setPartnerId] = useState('');
  const [topic, setTopic] = useState('');
  const [skill, setSkill] = useState('');
  const [mode, setMode] = useState('LEARNING');
  const [date, setDate] = useState('2026-12-10');
  const [time, setTime] = useState('18:30');

  useEffect(() => {
    loadSessions();
  }, [loadSessions]);

  useEffect(() => {
    if (!partnerId && communityPeers.length > 0) {
      setPartnerId(communityPeers[0].id);
      setSkill(communityPeers[0].canTeach?.[0] || '');
    }
  }, [communityPeers, partnerId]);

  const handleOpenSchedule = async () => {
    let peersList = communityPeers;
    if (!peersLoaded) {
      peersList = (await loadPeers()) || [];
    }
    if (!peersList || peersList.length === 0) {
      showToast(
        'No other members available yet. Register a second member account to schedule a 1-on-1 session.',
        'info'
      );
      return;
    }
    setShowScheduleModal(true);
  };

  const handleScheduleSubmit = async (e) => {
    e.preventDefault();
    if (!topic.trim()) {
      showToast('Please enter a session topic.', 'warning');
      return;
    }
    const partner =
      communityPeers.find((p) => String(p.id) === String(partnerId)) ||
      communityPeers[0];
    if (!partner) return;

    const result = await scheduleSession({
      partnerId: partner.id,
      partnerName: partner.name,
      topic: topic.trim(),
      skill: skill.trim() || partner.canTeach?.[0] || 'General',
      mode,
      date,
      time
    });

    if (result?.success) {
      showToast(`Session "${topic.trim()}" scheduled with ${partner.name}.`, 'success');
      setTopic('');
      setShowScheduleModal(false);
    } else {
      showToast(result?.error || 'Could not schedule session.', 'error');
    }
  };

  const handleComplete = async (sess) => {
    const result = await completeSession(sess.id);
    if (result?.success) {
      showToast(
        sess.displayMode === 'TEACHING'
          ? 'Session completed! +1 Skill Credit earned.'
          : 'Session completed! 1 Skill Credit redeemed.',
        'success'
      );
    } else {
      showToast(result?.error || 'Could not complete session.', 'error');
    }
  };

  const scheduled = userSessions.filter((s) => s.status === 'SCHEDULED');
  const completed = userSessions.filter((s) => s.status === 'COMPLETED');

  return (
    <DashboardLayout title="Learning Sessions">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-[#9CA3B4]">
            Schedule 1-on-1 skill exchange sessions and log completed hours to update Skill Credits.
          </p>
          <Button
            variant="primary"
            size="md"
            leftIcon={Plus}
            onClick={handleOpenSchedule}
          >
            Schedule Session
          </Button>
        </div>

        <Card padding="p-6">
          <h3 className="text-lg font-bold text-[#FFFFFF] pb-4 border-b border-[#262C3D]">
            Scheduled Sessions ({scheduled.length})
          </h3>
          {scheduled.length === 0 ? (
            <p className="mt-4 text-sm text-[#9CA3B4]">
              No scheduled sessions yet.
            </p>
          ) : (
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              {scheduled.map((sess) => (
                <div
                  key={sess.id}
                  className="rounded-[16px] border border-[#262C3D] bg-[#11151D] p-5 flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant={sess.displayMode === 'TEACHING' ? 'success' : 'lavender'}>
                        {sess.displayMode === 'TEACHING' ? 'Teaching (+1 Credit)' : 'Learning (-1 Credit)'}
                      </Badge>
                      <span className="text-xs font-medium text-[#B9A3D8] inline-flex items-center gap-1 tabular-nums">
                        <Calendar className="w-3.5 h-3.5 text-[#B9A3D8]" />
                        {sess.date}
                      </span>
                    </div>
                    <h4 className="mt-3 text-base font-bold text-[#FFFFFF]">{sess.topic}</h4>
                    <p className="mt-1 text-xs text-[#9CA3B4]">
                      Partner: <strong className="text-[#FFFFFF]">{sess.displayPartnerName}</strong> • Skill:{' '}
                      {sess.skill}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-[#262C3D]">
                    <span className="text-xs font-semibold text-[#FFFFFF] inline-flex items-center gap-1 tabular-nums">
                      <Clock className="w-3.5 h-3.5 text-[#B9A3D8]" />
                      {sess.time} ({sess.durationHours} hr)
                    </span>
                    <Button
                      variant="primary"
                      size="sm"
                      leftIcon={CheckCircle2}
                      onClick={() => handleComplete(sess)}
                    >
                      Mark Complete
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>

        <Card padding="p-6">
          <h3 className="text-lg font-bold text-[#FFFFFF] pb-4 border-b border-[#262C3D]">
            Completed History ({completed.length})
          </h3>
          {completed.length === 0 ? (
            <p className="mt-4 text-sm text-[#9CA3B4]">No completed sessions yet.</p>
          ) : (
            <div className="mt-4 space-y-3">
              {completed.map((sess) => (
                <div
                  key={sess.id}
                  className="rounded-[14px] border border-[#262C3D] bg-[#11151D] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="neutral">Completed</Badge>
                      <span className="text-xs font-semibold text-[#B9A3D8]">
                        {sess.displayMode === 'TEACHING'
                          ? '+1 Skill Credit Earned'
                          : '-1 Skill Credit Redeemed'}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm font-bold text-[#FFFFFF]">{sess.topic}</p>
                    <p className="text-xs text-[#9CA3B4]">
                      With {sess.displayPartnerName} • {sess.skill}
                    </p>
                  </div>
                  <span className="text-xs font-medium text-[#B9A3D8] tabular-nums">
                    {sess.date} at {sess.time}
                  </span>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>

      <Modal
        isOpen={showScheduleModal}
        onClose={() => setShowScheduleModal(false)}
        title="Schedule 1-on-1 Session"
        subtitle="Set up a focused teaching or learning session with a community partner."
      >
        <form onSubmit={handleScheduleSubmit} className="space-y-4">
          <div>
            <label htmlFor="sess-partner" className="block text-[13px] font-semibold text-[#E5E8F0] mb-1.5">
              Partner
            </label>
            <select
              id="sess-partner"
              value={partnerId}
              onChange={(e) => setPartnerId(e.target.value)}
              className="w-full h-11 px-3.5 rounded-[12px] border border-[#2A3142] bg-[#11151D] text-sm text-[#FFFFFF] focus:outline-none focus:border-[#B9A3D8]"
            >
              {communityPeers.map((peer) => (
                <option key={peer.id} value={peer.id}>
                  {peer.name} ({peer.canTeach?.[0] || 'SkillSwap Member'})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="sess-mode" className="block text-[13px] font-semibold text-[#E5E8F0] mb-1.5">
                Session Role
              </label>
              <select
                id="sess-mode"
                value={mode}
                onChange={(e) => setMode(e.target.value)}
                className="w-full h-11 px-3.5 rounded-[12px] border border-[#2A3142] bg-[#11151D] text-sm text-[#FFFFFF] focus:outline-none focus:border-[#B9A3D8]"
              >
                <option value="LEARNING">Learning (-1 Credit)</option>
                <option value="TEACHING">Teaching (+1 Credit)</option>
              </select>
            </div>
            <Input
              id="sess-skill"
              label="Skill Focus"
              value={skill}
              onChange={(e) => setSkill(e.target.value)}
              placeholder="e.g. UI/UX Design"
              required
            />
          </div>

          <Input
            id="sess-topic"
            label="Session Topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="e.g. Component spacing & typography critique"
            required
          />

          <div className="grid grid-cols-2 gap-4">
            <Input
              id="sess-date"
              label="Date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
            <Input
              id="sess-time"
              label="Time"
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              required
            />
          </div>

          <div className="flex justify-end gap-2.5 pt-2">
            <Button variant="secondary" size="sm" onClick={() => setShowScheduleModal(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm">
              Confirm Session
            </Button>
          </div>
        </form>
      </Modal>
    </DashboardLayout>
  );
};

export default UserSessionsPage;
