import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, Repeat, MessageSquare, Coins, Calendar, CheckCheck } from 'lucide-react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import { useAppData } from '../../context/AppDataContext';

const ICON_BY_TYPE = {
  SWAP_REQUEST: Repeat,
  SWAP_UPDATE: Repeat,
  SWAP_SENT: Repeat,
  SWAP_ACCEPTED: Repeat,
  MESSAGE: MessageSquare,
  NEW_MESSAGE: MessageSquare,
  CREDITS: Coins,
  SKILL_CREDIT: Coins,
  SESSION_SCHEDULED: Calendar,
  SESSION_COMPLETED: Calendar
};

const UserNotificationsPage = () => {
  const navigate = useNavigate();
  const {
    userNotifications,
    loadNotifications,
    markAllNotificationsRead
  } = useAppData();

  useEffect(() => {
    let active = true;
    loadNotifications()?.then((items) => {
      if (active && Array.isArray(items) && items.some((n) => !n.read)) {
        markAllNotificationsRead();
      }
    });
    return () => {
      active = false;
    };
  }, [loadNotifications, markAllNotificationsRead]);

  return (
    <DashboardLayout title="Notifications">
      <div className="space-y-6">
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm text-[#9CA3B4]">
            Updates on skill swaps, messages, sessions, and Skill Credits.
          </p>
          {userNotifications.length > 0 && (
            <Button
              variant="secondary"
              size="sm"
              leftIcon={CheckCheck}
              onClick={markAllNotificationsRead}
            >
              Mark All Read
            </Button>
          )}
        </div>

        <Card padding="p-6">
          {userNotifications.length === 0 ? (
            <div className="text-center py-12">
              <Bell className="w-8 h-8 text-[#B9A3D8] mx-auto" />
              <p className="mt-3 text-base font-bold text-[#FFFFFF]">All caught up</p>
              <p className="mt-1 text-sm text-[#9CA3B4]">
                You will see alerts here whenever peers interact with you.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {userNotifications.map((notif) => {
                const Icon = ICON_BY_TYPE[notif.type] || Bell;
                return (
                  <div
                    key={notif.id}
                    onClick={() => {
                      if (notif.link) navigate(notif.link);
                    }}
                    className={`rounded-[14px] border p-4 flex items-start gap-4 transition-colors ${
                      notif.link ? 'cursor-pointer hover:border-[#B9A3D8]' : ''
                    } ${
                      notif.read
                        ? 'bg-[#11151D] border-[#262C3D]'
                        : 'bg-[#7652A5]/25 border-[#B9A3D8]/45'
                    }`}
                  >
                    <div className="w-10 h-10 rounded-[11px] bg-[#161A24] border border-[#262C3D] text-[#B9A3D8] flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-[#FFFFFF]">{notif.title}</p>
                      <p className="text-xs sm:text-sm text-[#9CA3B4] mt-0.5">{notif.message}</p>
                      <p className="text-[11px] text-[#6E768A] mt-1.5">
                        {new Date(notif.createdAt).toLocaleString([], {
                          dateStyle: 'medium',
                          timeStyle: 'short'
                        })}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default UserNotificationsPage;
