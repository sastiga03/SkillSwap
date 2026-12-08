import React, { useState, useEffect } from 'react';
import { Send, MessageSquare, CalendarPlus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '../../components/common/Card';
import Avatar from '../../components/common/Avatar';
import Button from '../../components/common/Button';
import { useAuth } from '../../context/AuthContext';
import { useAppData } from '../../context/AppDataContext';

const UserMessagesPage = () => {
  const navigate = useNavigate();
  const { session } = useAuth();
  const { userConversations, loadConversations, sendMessage } = useAppData();

  const [selectedConvId, setSelectedConvId] = useState(userConversations[0]?.id || '');
  const [draftMessage, setDraftMessage] = useState('');

  useEffect(() => {
    loadConversations();
  }, [loadConversations]);

  useEffect(() => {
    if (!selectedConvId && userConversations.length > 0) {
      setSelectedConvId(userConversations[0].id);
    }
  }, [userConversations, selectedConvId]);

  const activeConversation =
    userConversations.find((c) => c.id === selectedConvId) || userConversations[0] || null;

  const handleSend = async (e) => {
    e.preventDefault();
    if (!activeConversation || !draftMessage.trim()) return;
    const msgText = draftMessage;
    setDraftMessage('');
    await sendMessage(activeConversation.id, msgText);
  };

  return (
    <DashboardLayout title="Messages">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-[540px]">
        <Card padding="p-4" className="lg:col-span-4 flex flex-col">
          <h3 className="text-sm font-bold uppercase tracking-wider text-[#B9A3D8] px-2 pb-3 border-b border-[#262C3D]">
            Conversations ({userConversations.length})
          </h3>
          {userConversations.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-6">
              <MessageSquare className="w-7 h-7 text-[#B9A3D8]" />
              <p className="mt-2 text-sm font-semibold text-[#FFFFFF]">No threads yet</p>
              <p className="mt-1 text-xs text-[#9CA3B4]">
                Propose or accept a swap on Discover to start chatting.
              </p>
            </div>
          ) : (
            <div className="mt-3 space-y-1.5">
              {userConversations.map((conv) => {
                const lastMsg = conv.messages?.[conv.messages.length - 1];
                const isSelected = activeConversation?.id === conv.id;
                return (
                  <button
                    key={conv.id}
                    type="button"
                    onClick={() => setSelectedConvId(conv.id)}
                    className={`w-full text-left p-3 rounded-[14px] border transition-colors flex items-center gap-3 ${
                      isSelected
                        ? 'bg-[#7652A5]/25 border-[#B9A3D8]/35'
                        : 'bg-transparent border-transparent hover:bg-[#FFFFFF]/5'
                    }`}
                  >
                    <Avatar
                      initials={conv.partnerInitials}
                      name={conv.partnerName}
                      size="md"
                      toneClass="bg-[#7652A5] text-[#FFFFFF]"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold text-[#FFFFFF] truncate">
                        {conv.partnerName}
                      </p>
                      <p className="text-xs text-[#9CA3B4] truncate">
                        {lastMsg ? lastMsg.text : conv.partnerRole}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </Card>

        <Card padding="p-0" className="lg:col-span-8 flex flex-col overflow-hidden">
          {activeConversation ? (
            <>
              <div className="px-6 py-4 border-b border-[#262C3D] flex items-center justify-between gap-4 bg-[#161A24]">
                <div className="flex items-center gap-3 min-w-0">
                  <Avatar
                    initials={activeConversation.partnerInitials}
                    name={activeConversation.partnerName}
                    size="md"
                    toneClass="bg-[#B9A3D8] text-[#0E1117]"
                  />
                  <div className="min-w-0">
                    <h3 className="text-base font-bold text-[#FFFFFF] truncate">
                      {activeConversation.partnerName}
                    </h3>
                    <p className="text-xs text-[#B9A3D8] truncate">
                      {activeConversation.partnerRole}
                    </p>
                  </div>
                </div>

                <Button
                  variant="secondary"
                  size="sm"
                  leftIcon={CalendarPlus}
                  onClick={() => navigate('/dashboard/sessions')}
                >
                  Schedule
                </Button>
              </div>

              <div className="flex-1 p-5 sm:p-6 space-y-3 overflow-y-auto bg-[#11151D] max-h-[420px]">
                {activeConversation.messages.length === 0 ? (
                  <p className="text-center text-sm text-[#9CA3B4] py-12">
                    Start your conversation with {activeConversation.partnerName}.
                  </p>
                ) : (
                  activeConversation.messages.map((msg) => {
                    const isMine = msg.senderId === session?.id;
                    return (
                      <div
                        key={msg.id}
                        className={`flex ${isMine ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-[80%] sm:max-w-[70%] rounded-[16px] px-4 py-3 text-sm leading-relaxed ${
                            isMine
                              ? 'bg-[#7652A5] text-[#FFFFFF]'
                              : 'bg-[#161A24] border border-[#262C3D] text-[#F1F3F7]'
                          }`}
                        >
                          <p>{msg.text}</p>
                          <span
                            className={`block mt-1.5 text-[10px] ${
                              isMine ? 'text-[#E9DFF5]' : 'text-[#9CA3B4]'
                            }`}
                          >
                            {new Date(msg.createdAt).toLocaleTimeString([], {
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </span>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              <form
                onSubmit={handleSend}
                className="p-4 border-t border-[#262C3D] bg-[#161A24] flex items-center gap-3"
              >
                <input
                  type="text"
                  value={draftMessage}
                  onChange={(e) => setDraftMessage(e.target.value)}
                  placeholder={`Message ${activeConversation.partnerName}...`}
                  className="flex-1 h-11 px-4 rounded-[12px] border border-[#2A3142] bg-[#11151D] text-sm text-[#FFFFFF] placeholder:text-[#6E768A] focus:outline-none focus:border-[#B9A3D8]"
                />
                <Button type="submit" variant="primary" size="md" rightIcon={Send}>
                  Send
                </Button>
              </form>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center p-10 text-sm text-[#9CA3B4]">
              Select a conversation to view messages.
            </div>
          )}
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default UserMessagesPage;
