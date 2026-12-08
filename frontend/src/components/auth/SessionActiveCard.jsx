import React from 'react';
import { CheckCircle2, LogOut, ArrowRight, User } from 'lucide-react';
import Button from '../common/Button';
import Badge from '../common/Badge';

const SessionActiveCard = ({ session, onLogout, onEnterDashboard }) => {
  return (
    <div className="rounded-[18px] bg-[#161A24] border border-[#262C3D] p-6 sm:p-7 shadow-elevated">
      <div className="flex items-start justify-between gap-4">
        <div className="w-11 h-11 rounded-[12px] bg-[#24866A]/20 text-[#6EE7B7] flex items-center justify-center shrink-0">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <Badge variant="lavender">
          <User className="w-3.5 h-3.5" />
          <span>Active Member</span>
        </Badge>
      </div>

      <h3 className="mt-4 text-xl font-bold text-[#FFFFFF]">
        Signed in as {session?.name}
      </h3>
      <p className="mt-1 text-sm text-[#9CA3B4]">
        Your active session is saved in browser storage under{' '}
        <span className="font-semibold text-[#FFFFFF]">{session?.email}</span>.
      </p>

      <div className="mt-6 flex flex-col sm:flex-row gap-3">
        <Button
          variant="primary"
          size="md"
          fullWidth
          rightIcon={ArrowRight}
          onClick={onEnterDashboard}
        >
          {session?.profileCompleted ? 'Open Dashboard' : 'Continue Skill Setup'}
        </Button>
        <Button
          variant="secondary"
          size="md"
          fullWidth
          leftIcon={LogOut}
          onClick={onLogout}
        >
          Sign Out
        </Button>
      </div>
    </div>
  );
};

export default SessionActiveCard;
