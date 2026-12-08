import { apiRequest, getStoredToken, setStoredToken } from './apiClient';

const REMEMBER_EMAIL_KEY = 'skillswap_remembered_email';
const ONBOARDING_INTENT_KEY = 'skillswap_onboarding_intent';

export async function authenticateUser({ email, password, rememberMe = false }) {
  try {
    const normalizedEmail = email.trim().toLowerCase();
    const data = await apiRequest('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({
        email: normalizedEmail,
        password
      })
    });

    if (rememberMe) {
      localStorage.setItem(REMEMBER_EMAIL_KEY, normalizedEmail);
    } else {
      localStorage.removeItem(REMEMBER_EMAIL_KEY);
    }

    setStoredToken(data.token);
    return { success: true, session: data.user };
  } catch (err) {
    return {
      success: false,
      error: err.message || 'Invalid email or password.'
    };
  }
}

export async function registerUserAccount({ name, email, password, rememberMe = true }) {
  try {
    const normalizedEmail = email.trim().toLowerCase();
    const data = await apiRequest('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify({
        name: name.trim(),
        email: normalizedEmail,
        password
      })
    });

    if (rememberMe) {
      localStorage.setItem(REMEMBER_EMAIL_KEY, normalizedEmail);
    }

    setStoredToken(data.token);
    return { success: true, session: data.user };
  } catch (err) {
    return {
      success: false,
      error: err.message || 'Could not create account.'
    };
  }
}

let inFlightMePromise = null;

export async function fetchCurrentUser() {
  const token = getStoredToken();
  if (!token) return null;

  if (!inFlightMePromise) {
    inFlightMePromise = apiRequest('/api/users/me')
      .then((data) => data?.user || null)
      .catch((err) => {
        if (err.status === 401 || err.status === 403) {
          setStoredToken('');
        }
        return null;
      })
      .finally(() => {
        inFlightMePromise = null;
      });
  }

  return inFlightMePromise;
}

export async function updateStoredUserProfile(updates) {
  const data = await apiRequest('/api/users/me', {
    method: 'PUT',
    body: JSON.stringify(updates)
  });
  return data?.user || null;
}

export async function fetchCommunityPeers() {
  const data = await apiRequest('/api/users/discover');
  return data?.peers || [];
}

export function clearActiveSession() {
  setStoredToken('');
}

export function getRememberedEmail() {
  try {
    return localStorage.getItem(REMEMBER_EMAIL_KEY) || '';
  } catch {
    return '';
  }
}

export function getOnboardingIntent() {
  try {
    const raw = localStorage.getItem(ONBOARDING_INTENT_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveOnboardingIntent(intent) {
  localStorage.setItem(ONBOARDING_INTENT_KEY, JSON.stringify(intent));
}

export function clearOnboardingIntent() {
  localStorage.removeItem(ONBOARDING_INTENT_KEY);
}
