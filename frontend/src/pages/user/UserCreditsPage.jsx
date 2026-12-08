import React, { useEffect } from 'react';
import { Coins, ArrowUpRight, ArrowDownRight, Sparkles } from 'lucide-react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import { useAppData } from '../../context/AppDataContext';

const UserCreditsPage = () => {
  const { currentUserProfile, userTransactions, loadCredits } = useAppData();

  useEffect(() => {
    loadCredits();
  }, [loadCredits]);

  const totalEarned = userTransactions
    .filter((t) => t.type === 'EARNED' || t.type === 'BONUS')
    .reduce((acc, t) => acc + t.amount, 0);

  const totalSpent = userTransactions
    .filter((t) => t.type === 'SPENT')
    .reduce((acc, t) => acc + t.amount, 0);

  return (
    <DashboardLayout title="Skill Credits">
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-[20px] bg-[#7652A5] border border-[#B9A3D8]/35 text-[#FFFFFF] p-6 shadow-glow">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#E9DFF5]">
                Available Balance
              </span>
              <Coins className="w-5 h-5 text-[#E9DFF5]" />
            </div>
            <p className="mt-4 text-4xl font-extrabold tabular-nums">
              {currentUserProfile?.skillCredits || 0}
            </p>
            <p className="mt-1.5 text-xs text-[#F4EFFA]">
              1 Skill Credit = 1 hour of peer learning
            </p>
          </div>

          <Card padding="p-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#9CA3B4]">Credits Earned</span>
              <div className="w-9 h-9 rounded-[10px] bg-[#24866A]/20 border border-[#24866A]/40 text-[#6EE7B7] flex items-center justify-center">
                <ArrowUpRight className="w-4 h-4" />
              </div>
            </div>
            <p className="mt-4 text-3xl font-extrabold text-[#FFFFFF] tabular-nums">
              +{totalEarned}
            </p>
            <p className="mt-1.5 text-xs text-[#9CA3B4]">
              From completed teaching sessions
            </p>
          </Card>

          <Card padding="p-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#9CA3B4]">Credits Redeemed</span>
              <div className="w-9 h-9 rounded-[10px] bg-[#11151D] border border-[#262C3D] text-[#B9A3D8] flex items-center justify-center">
                <ArrowDownRight className="w-4 h-4" />
              </div>
            </div>
            <p className="mt-4 text-3xl font-extrabold text-[#FFFFFF] tabular-nums">
              -{totalSpent}
            </p>
            <p className="mt-1.5 text-xs text-[#9CA3B4]">
              Used across 1-on-1 learning sessions
            </p>
          </Card>
        </div>

        <Card padding="p-6">
          <div className="flex items-center justify-between pb-4 border-b border-[#262C3D]">
            <h3 className="text-lg font-bold text-[#FFFFFF]">Credit Transaction Ledger</h3>
            <Badge variant="lavender">
              <Sparkles className="w-3 h-3" />
              Fair 1:1 Exchange
            </Badge>
          </div>

          {userTransactions.length === 0 ? (
            <p className="mt-4 text-sm text-[#9CA3B4]">
              No credit transactions yet. Complete a teaching or learning session to log credits here.
            </p>
          ) : (
            <div className="mt-4 divide-y divide-[#262C3D]">
              {userTransactions.map((tx) => {
                const isPositive = tx.type === 'EARNED' || tx.type === 'BONUS';
                return (
                  <div
                    key={tx.id}
                    className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#FFFFFF]">{tx.description}</p>
                      <p className="text-xs text-[#9CA3B4]">
                        {new Date(tx.date).toLocaleDateString()} • {tx.type}
                      </p>
                    </div>
                    <span
                      className={`text-sm font-extrabold tabular-nums ${
                        isPositive ? 'text-[#6EE7B7]' : 'text-[#B9A3D8]'
                      }`}
                    >
                      {isPositive ? `+${tx.amount}` : `-${tx.amount}`} Credit{tx.amount > 1 ? 's' : ''}
                    </span>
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

export default UserCreditsPage;
