import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
  useRef
} from 'react';
import { useAuth } from './AuthContext';
import { apiRequest } from '../services/apiClient';
import { fetchCommunityPeers } from '../services/authService';
import { calculateCompatibility } from '../services/appDataService';

const AppDataContext = createContext(null);

const INITIAL_OVERVIEW = {
  activeSwapsCount: 0,
  pendingSwapsCount: 0,
  scheduledSessionsCount: 0,
  unreadNotificationsCount: 0,
  upcomingSessions: [],
  recentNotifications: []
};

export const AppDataProvider = ({ children }) => {
  const { session, syncUserProfile, refreshSession } = useAuth();

  const [overviewData, setOverviewData] = useState(INITIAL_OVERVIEW);
  const [communityPeers, setCommunityPeers] = useState([]);
  const [peersLoaded, setPeersLoaded] = useState(false);
  const [userSwaps, setUserSwaps] = useState([]);
  const [userSessions, setUserSessions] = useState([]);
  const [userTransactions, setUserTransactions] = useState([]);
  const [userConversations, setUserConversations] = useState([]);
  const [userNotifications, setUserNotifications] = useState([]);
  const [unreadCountOverride, setUnreadCountOverride] = useState(null);
  const [loadingSection, setLoadingSection] = useState(null);

  const inFlightRef = useRef({});
  const lastFetchedRef = useRef({});

  const resetWorkspaceState = useCallback(() => {
    setOverviewData(INITIAL_OVERVIEW);
    setCommunityPeers([]);
    setPeersLoaded(false);
    setUserSwaps([]);
    setUserSessions([]);
    setUserTransactions([]);
    setUserConversations([]);
    setUserNotifications([]);
    setUnreadCountOverride(null);
    inFlightRef.current = {};
    lastFetchedRef.current = {};
  }, []);

  useEffect(() => {
    if (!session?.id) {
      resetWorkspaceState();
    }
  }, [session?.id, resetWorkspaceState]);

  const runDeduped = useCallback(
    async (key, fetcher, { force = false, ttlMs = 1500 } = {}) => {
      if (!session?.id) return null;

      const lastTime = lastFetchedRef.current[key] || 0;
      if (!force && Date.now() - lastTime < ttlMs && inFlightRef.current[key] === undefined) {
        return null;
      }

      if (inFlightRef.current[key]) {
        return inFlightRef.current[key];
      }

      setLoadingSection(key);
      const promise = (async () => {
        try {
          const result = await fetcher();
          lastFetchedRef.current[key] = Date.now();
          return result;
        } finally {
          delete inFlightRef.current[key];
          setLoadingSection((prev) => (prev === key ? null : prev));
        }
      })();

      inFlightRef.current[key] = promise;
      return promise;
    },
    [session?.id]
  );

  const loadOverview = useCallback(
    (options) =>
      runDeduped(
        'overview',
        async () => {
          const data = await apiRequest('/api/overview');
          setOverviewData({
            activeSwapsCount: data?.activeSwapsCount || 0,
            pendingSwapsCount: data?.pendingSwapsCount || 0,
            scheduledSessionsCount: data?.scheduledSessionsCount || 0,
            unreadNotificationsCount: data?.unreadNotificationsCount || 0,
            upcomingSessions: data?.upcomingSessions || [],
            recentNotifications: data?.recentNotifications || []
          });
          setUnreadCountOverride(data?.unreadNotificationsCount ?? 0);
          return data;
        },
        options
      ),
    [runDeduped]
  );

  const loadPeers = useCallback(
    (options) =>
      runDeduped(
        'discover',
        async () => {
          const peers = await fetchCommunityPeers();
          setCommunityPeers(peers || []);
          setPeersLoaded(true);
          return peers;
        },
        options
      ),
    [runDeduped]
  );

  const loadSwaps = useCallback(
    (options) =>
      runDeduped(
        'swaps',
        async () => {
          const data = await apiRequest('/api/swaps');
          const swaps = data?.swaps || [];
          setUserSwaps(swaps);
          return swaps;
        },
        options
      ),
    [runDeduped]
  );

  const loadSessions = useCallback(
    (options) =>
      runDeduped(
        'sessions',
        async () => {
          const data = await apiRequest('/api/sessions');
          const sessions = data?.sessions || [];
          setUserSessions(sessions);
          return sessions;
        },
        options
      ),
    [runDeduped]
  );

  const loadCredits = useCallback(
    (options) =>
      runDeduped(
        'credits',
        async () => {
          const data = await apiRequest('/api/credits');
          setUserTransactions(data?.transactions || []);
          if (typeof data?.skillCredits === 'number' && session && data.skillCredits !== session.skillCredits) {
            await refreshSession();
          }
          return data;
        },
        options
      ),
    [runDeduped, session, refreshSession]
  );

  const loadConversations = useCallback(
    (options) =>
      runDeduped(
        'messages',
        async () => {
          const data = await apiRequest('/api/messages/conversations');
          const conversations = data?.conversations || [];
          setUserConversations(conversations);
          return conversations;
        },
        options
      ),
    [runDeduped]
  );

  const loadNotifications = useCallback(
    (options) =>
      runDeduped(
        'notifications',
        async () => {
          const data = await apiRequest('/api/notifications');
          const notifications = data?.notifications || [];
          setUserNotifications(notifications);
          const unread = notifications.filter((n) => !n.read).length;
          setUnreadCountOverride(unread);
          return notifications;
        },
        options
      ),
    [runDeduped]
  );

  const currentUserProfile = session;

  const unreadNotificationsCount = useMemo(() => {
    if (unreadCountOverride !== null) return unreadCountOverride;
    return userNotifications.filter((n) => !n.read).length;
  }, [unreadCountOverride, userNotifications]);

  const updateProfile = useCallback(
    async (updates) => {
      if (!session) return null;
      return syncUserProfile(updates);
    },
    [session, syncUserProfile]
  );

  const proposeSwap = useCallback(
    async ({ peer, teachSkill, learnSkill, note }) => {
      if (!session || !peer) return { success: false };
      try {
        const data = await apiRequest('/api/swaps', {
          method: 'POST',
          body: JSON.stringify({
            partnerId: peer.id,
            teachSkill,
            learnSkill,
            language: peer.languages?.[0] || session.languages?.[0] || 'English',
            note: note?.trim() || `Proposed ${teachSkill} <-> ${learnSkill} exchange.`
          })
        });
        if (data?.swap) {
          setUserSwaps((prev) => [data.swap, ...prev]);
        }
        return { success: true, swap: data?.swap };
      } catch (err) {
        return { success: false, error: err.message };
      }
    },
    [session]
  );

  const updateSwapStatus = useCallback(
    async (swapId, nextStatus) => {
      if (!session) return { success: false };
      try {
        const data = await apiRequest(`/api/swaps/${swapId}/status`, {
          method: 'PATCH',
          body: JSON.stringify({ status: nextStatus })
        });
        if (data?.swap) {
          setUserSwaps((prev) =>
            prev.map((s) => (s.id === swapId ? data.swap : s))
          );
        }
        return { success: true, swap: data?.swap };
      } catch (err) {
        return { success: false, error: err.message };
      }
    },
    [session]
  );

  const toggleSwapMilestone = useCallback(
    async (swapId, milestoneId) => {
      if (!session) return { success: false };
      try {
        const data = await apiRequest(
          `/api/swaps/${swapId}/milestones/${milestoneId}`,
          { method: 'PATCH' }
        );
        if (data?.swap) {
          setUserSwaps((prev) =>
            prev.map((s) => (s.id === swapId ? data.swap : s))
          );
        }
        return { success: true, swap: data?.swap };
      } catch (err) {
        return { success: false, error: err.message };
      }
    },
    [session]
  );

  const scheduleSession = useCallback(
    async ({ partnerId, swapId, topic, skill, mode, date, time, notes }) => {
      if (!session) return { success: false };
      try {
        const data = await apiRequest('/api/sessions', {
          method: 'POST',
          body: JSON.stringify({
            partnerId,
            swapId: swapId || null,
            topic,
            skill: skill || 'General Skill Exchange',
            mode,
            date,
            time,
            durationHours: 1,
            notes: notes || ''
          })
        });
        if (data?.session) {
          setUserSessions((prev) => [...prev, data.session]);
        }
        return { success: true, session: data?.session };
      } catch (err) {
        return { success: false, error: err.message };
      }
    },
    [session]
  );

  const completeSession = useCallback(
    async (sessionId) => {
      if (!session) return { success: false };
      try {
        const data = await apiRequest(`/api/sessions/${sessionId}/complete`, {
          method: 'POST'
        });
        if (data?.session) {
          setUserSessions((prev) =>
            prev.map((s) => (s.id === sessionId ? data.session : s))
          );
        }
        await refreshSession();
        return { success: true, delta: 1 };
      } catch (err) {
        return { success: false, error: err.message };
      }
    },
    [session, refreshSession]
  );

  const sendMessage = useCallback(
    async (conversationId, text) => {
      if (!session || !text?.trim()) return { success: false };
      try {
        const data = await apiRequest(
          `/api/messages/conversations/${conversationId}/send`,
          {
            method: 'POST',
            body: JSON.stringify({ text: text.trim() })
          }
        );
        if (data?.conversation) {
          setUserConversations((prev) => [
            data.conversation,
            ...prev.filter((c) => c.id !== conversationId)
          ]);
        }
        return { success: true, conversation: data?.conversation };
      } catch (err) {
        return { success: false, error: err.message };
      }
    },
    [session]
  );

  const startConversationWithPeer = useCallback(
    async (peer) => {
      if (!session || !peer) return null;
      try {
        const data = await apiRequest('/api/messages/conversations/start', {
          method: 'POST',
          body: JSON.stringify({ partnerId: peer.id })
        });
        if (data?.conversation) {
          setUserConversations((prev) => {
            const exists = prev.some((c) => c.id === data.conversation.id);
            if (exists) {
              return prev.map((c) =>
                c.id === data.conversation.id ? data.conversation : c
              );
            }
            return [data.conversation, ...prev];
          });
          return data.conversation;
        }
        return null;
      } catch {
        return null;
      }
    },
    [session]
  );

  const markAllNotificationsRead = useCallback(async () => {
    if (!session) return;
    setUserNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    setOverviewData((prev) => ({
      ...prev,
      unreadNotificationsCount: 0,
      recentNotifications: prev.recentNotifications.map((n) => ({ ...n, read: true }))
    }));
    setUnreadCountOverride(0);
    try {
      await apiRequest('/api/notifications/read-all', { method: 'PATCH' });
    } catch {
      // keep optimistic state
    }
  }, [session]);

  const getCompatibilityForPeer = useCallback(
    (peer) => {
      if (typeof peer?.compatibility === 'number') {
        return peer.compatibility;
      }
      return calculateCompatibility(currentUserProfile, peer);
    },
    [currentUserProfile]
  );

  return (
    <AppDataContext.Provider
      value={{
        overviewData,
        communityPeers,
        peersLoaded,
        currentUserProfile,
        userSwaps,
        userSessions,
        userTransactions,
        userConversations,
        userNotifications,
        unreadNotificationsCount,
        loadingSection,
        loadOverview,
        loadPeers,
        loadSwaps,
        loadSessions,
        loadCredits,
        loadConversations,
        loadNotifications,
        getCompatibilityForPeer,
        updateProfile,
        proposeSwap,
        updateSwapStatus,
        toggleSwapMilestone,
        scheduleSession,
        completeSession,
        sendMessage,
        startConversationWithPeer,
        markAllNotificationsRead
      }}
    >
      {children}
    </AppDataContext.Provider>
  );
};

export const useAppData = () => {
  const context = useContext(AppDataContext);
  if (!context) {
    throw new Error('useAppData must be used within an AppDataProvider');
  }
  return context;
};
