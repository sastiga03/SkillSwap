const STORE_KEY = 'skillswap_workspace_v3';

const safeParse = (raw, fallback) => {
  try {
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

export const loadWorkspaceStore = () => {
  const existing = safeParse(localStorage.getItem(STORE_KEY), null);
  if (existing && typeof existing === 'object') {
    return {
      swaps: Array.isArray(existing.swaps) ? existing.swaps : [],
      sessions: Array.isArray(existing.sessions) ? existing.sessions : [],
      creditTransactions: Array.isArray(existing.creditTransactions) ? existing.creditTransactions : [],
      conversations: Array.isArray(existing.conversations) ? existing.conversations : [],
      notifications: Array.isArray(existing.notifications) ? existing.notifications : []
    };
  }

  const emptyStore = {
    swaps: [],
    sessions: [],
    creditTransactions: [],
    conversations: [],
    notifications: []
  };

  localStorage.setItem(STORE_KEY, JSON.stringify(emptyStore));
  return emptyStore;
};

export const saveWorkspaceStore = (store) => {
  localStorage.setItem(STORE_KEY, JSON.stringify(store));
};

export const calculateCompatibility = (userProfile, peer) => {
  if (!userProfile || !peer) return 0;

  const userTeach = new Set((userProfile.canTeach || []).map((s) => s.toLowerCase()));
  const userLearn = new Set((userProfile.wantsToLearn || []).map((s) => s.toLowerCase()));
  const peerTeach = (peer.canTeach || []).map((s) => s.toLowerCase());
  const peerLearn = (peer.wantsToLearn || []).map((s) => s.toLowerCase());

  const peerTeachesUserWants = peerTeach.some((s) => userLearn.has(s));
  const userTeachesPeerWants = peerLearn.some((s) => userTeach.has(s));

  const sharedLangs = (userProfile.languages || []).some((lang) =>
    (peer.languages || []).map((l) => l.toLowerCase()).includes(lang.toLowerCase())
  );

  let score = 55;
  if (peerTeachesUserWants) score += 20;
  if (userTeachesPeerWants) score += 18;
  if (sharedLangs) score += 5;

  return Math.min(98, score);
};
