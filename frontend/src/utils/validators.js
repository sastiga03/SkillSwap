export const validateEmail = (email) => {
  if (!email || !email.trim()) {
    return 'Email address is required.';
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.trim())) {
    return 'Please enter a valid email address.';
  }
  return '';
};

export const validatePassword = (password) => {
  if (!password) {
    return 'Password is required.';
  }
  if (password.length < 6) {
    return 'Password must be at least 6 characters long.';
  }
  return '';
};

export const getPasswordStrength = (password) => {
  if (!password) return { label: '', score: 0, color: 'bg-[#EAE5EF]' };
  let score = 0;
  if (password.length >= 6) score += 1;
  if (password.length >= 10) score += 1;
  if (/[A-Z]/.test(password) && /[0-9]/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;

  if (score <= 1) {
    return { label: 'Weak', score: 1, color: 'bg-[#D85B66]', text: 'text-[#D85B66]' };
  }
  if (score <= 2) {
    return { label: 'Fair', score: 2, color: 'bg-[#D69A43]', text: 'text-[#D69A43]' };
  }
  return { label: 'Strong', score: 3, color: 'bg-[#24866A]', text: 'text-[#24866A]' };
};
