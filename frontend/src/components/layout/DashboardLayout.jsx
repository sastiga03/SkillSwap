import React, { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Compass,
  Repeat,
  Calendar,
  MessageSquare,
  Coins,
  User,
  Bell,
  LogOut,
  Menu,
  X,
  ExternalLink
} from 'lucide-react';
import BrandLogo from '../common/BrandLogo';
import Avatar from '../common/Avatar';
import { useAuth } from '../../context/AuthContext';
import { useAppData } from '../../context/AppDataContext';
import { useToast } from '../../context/ToastContext';

const WORKSPACE_NAV = [
  { to: '/dashboard', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/dashboard/discover', label: 'Discover Skills', icon: Compass },
  { to: '/dashboard/swaps', label: 'Skill Swaps', icon: Repeat },
  { to: '/dashboard/sessions', label: 'Sessions', icon: Calendar },
  { to: '/dashboard/messages', label: 'Messages', icon: MessageSquare },
  { to: '/dashboard/credits', label: 'Skill Credits', icon: Coins },
  { to: '/dashboard/notifications', label: 'Notifications', icon: Bell, hasBadge: true },
  { to: '/dashboard/profile', label: 'My Profile & Skills', icon: User }
];

const DashboardLayout = ({ children, title = 'Workspace' }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { session, logout } = useAuth();
  const {
    currentUserProfile,
    unreadNotificationsCount
  } = useAppData();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    showToast('Signed out cleanly.', 'info');
    navigate('/login');
  };

  const renderNavLinks = (onItemClick) => (
    <nav className="flex-1 px-3 py-5 space-y-1 overflow-y-auto">
      {WORKSPACE_NAV.map((item) => {
        const Icon = item.icon;
        const showNotifBadge = item.hasBadge && unreadNotificationsCount > 0;

        return (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={() => {
              if (onItemClick) onItemClick();
            }}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3.5 py-2.5 rounded-[12px] text-sm font-medium transition-all ${
                isActive
                  ? 'bg-[#7652A5]/25 text-[#FFFFFF] font-semibold border border-[#B9A3D8]/35'
                  : 'text-[#9CA3B4] hover:bg-[#FFFFFF]/5 hover:text-[#FFFFFF] border border-transparent'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    isActive ? 'text-[#B9A3D8]' : 'text-[#9CA3B4]'
                  }`}
                />
                <span className="flex-1 truncate">{item.label}</span>
                {showNotifBadge && (
                  <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-[#D85B66] text-[#FFFFFF] tabular-nums">
                    {unreadNotificationsCount}
                  </span>
                )}
              </>
            )}
          </NavLink>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-screen bg-[#0E1117] text-[#F1F3F7] flex">
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:sticky lg:top-0 lg:h-screen shrink-0 border-r bg-[#090B10] border-[#222836]">
        <div className="h-[72px] px-5 flex items-center border-b border-[#222836]">
          <BrandLogo to="/" subtitle="Peer Exchange" />
        </div>

        {renderNavLinks()}

        <div className="p-4 border-t border-[#222836]">
          <div className="flex items-center gap-3 mb-3 px-1">
            <Avatar
              name={session?.name}
              initials={currentUserProfile?.initials}
              size="sm"
              toneClass={currentUserProfile?.avatarTone || 'bg-[#7652A5] text-[#FFFFFF]'}
            />
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold truncate text-[#FFFFFF]">
                {session?.name}
              </p>
              <p className="text-[11px] truncate text-[#B9A3D8]">
                {currentUserProfile?.skillCredits || 0} Credits
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 h-10 rounded-[10px] text-xs font-semibold transition-colors bg-[#161A24] border border-[#262C3D] text-[#E5E8F0] hover:border-[#D85B66]/60 hover:text-[#FCA5A5]"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 h-[72px] bg-[#090B10]/90 backdrop-blur-md border-b border-[#222836] px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open workspace menu"
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-[10px] border border-[#2A3142] bg-[#161A24] text-[#FFFFFF]"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <h1 className="text-lg sm:text-xl font-bold text-[#FFFFFF] truncate">
                {title}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <Link
              to="/dashboard/credits"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#B9A3D8]/15 border border-[#B9A3D8]/35 text-xs font-bold text-[#E9DFF5] hover:bg-[#7652A5]/40 transition-colors tabular-nums"
            >
              <Coins className="w-3.5 h-3.5 text-[#B9A3D8]" />
              <span>{currentUserProfile?.skillCredits || 0} Credits</span>
            </Link>

            <Link
              to="/dashboard/notifications"
              onClick={() => markAllNotificationsRead()}
              aria-label="Notifications"
              className="relative w-10 h-10 rounded-[10px] border border-[#2A3142] bg-[#161A24] text-[#E5E8F0] hover:border-[#B9A3D8] hover:bg-[#7652A5] flex items-center justify-center transition-colors"
            >
              <Bell className="w-4 h-4" />
              {unreadNotificationsCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#D85B66] text-[#FFFFFF] text-[10px] font-bold flex items-center justify-center border-2 border-[#090B10] tabular-nums">
                  {unreadNotificationsCount}
                </span>
              )}
            </Link>

            <Link
              to="/"
              title="View Landing Page"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-[10px] border border-[#262C3D] text-xs font-semibold text-[#9CA3B4] hover:text-[#FFFFFF] hover:bg-[#FFFFFF]/5 transition-colors"
            >
              <span>Public Site</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>

      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex bg-[#06070B]/80 backdrop-blur-sm"
          onClick={() => setMobileMenuOpen(false)}
        >
          <aside
            className="w-72 max-w-[85vw] h-full flex flex-col shadow-elevated bg-[#090B10] border-r border-[#222836]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-[72px] px-5 flex items-center justify-between border-b border-[#222836]">
              <BrandLogo to="/" />
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
                className="p-1.5 rounded-lg text-[#9CA3B4] hover:bg-[#FFFFFF]/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {renderNavLinks(() => setMobileMenuOpen(false))}

            <div className="p-4 border-t border-[#222836]">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleLogout();
                }}
                className="w-full flex items-center justify-center gap-2 h-10 rounded-[10px] text-xs font-semibold bg-[#161A24] border border-[#262C3D] text-[#E5E8F0]"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
};

export default DashboardLayout;
