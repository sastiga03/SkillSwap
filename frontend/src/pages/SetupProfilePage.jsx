import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Sparkles,
  Plus,
  X,
  ArrowRight,
  LogOut,
  CheckCircle2
} from 'lucide-react';
import BrandLogo from '../components/common/BrandLogo';
import Card from '../components/common/Card';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import { useAuth } from '../context/AuthContext';
import { useAppData } from '../context/AppDataContext';
import { useToast } from '../context/ToastContext';
import { POPULAR_SKILL_TAGS } from '../data/demoData';

const SetupProfilePage = () => {
  const navigate = useNavigate();
  const { session, onboardingIntent, resetIntent, logout } = useAuth();
  const { updateProfile } = useAppData();
  const { showToast } = useToast();

  const [headline, setHeadline] = useState('');
  const [bio, setBio] = useState('');
  const [location, setLocation] = useState('');
  const [languagesText, setLanguagesText] = useState('English');
  const [experience, setExperience] = useState('1–3 years');
  const [availability, setAvailability] = useState('Weekday Evenings');

  const [canTeach, setCanTeach] = useState([]);
  const [wantsToLearn, setWantsToLearn] = useState([]);
  const [teachInput, setTeachInput] = useState('');
  const [learnInput, setLearnInput] = useState('');
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (onboardingIntent) {
      if (onboardingIntent.canTeach) {
        setCanTeach((prev) =>
          prev.includes(onboardingIntent.canTeach) ? prev : [...prev, onboardingIntent.canTeach]
        );
      }
      if (onboardingIntent.wantToLearn) {
        setWantsToLearn((prev) =>
          prev.includes(onboardingIntent.wantToLearn)
            ? prev
            : [...prev, onboardingIntent.wantToLearn]
        );
      }
    }
  }, [onboardingIntent]);

  const toggleSkill = (list, setList, skill) => {
    if (list.includes(skill)) {
      setList(list.filter((s) => s !== skill));
    } else {
      setList([...list, skill]);
    }
  };

  const handleAddCustomTeach = () => {
    const val = teachInput.trim();
    if (!val) return;
    if (!canTeach.includes(val)) {
      setCanTeach([...canTeach, val]);
      setErrors((p) => ({ ...p, canTeach: '' }));
    }
    setTeachInput('');
  };

  const handleAddCustomLearn = () => {
    const val = learnInput.trim();
    if (!val) return;
    if (!wantsToLearn.includes(val)) {
      setWantsToLearn([...wantsToLearn, val]);
      setErrors((p) => ({ ...p, wantsToLearn: '' }));
    }
    setLearnInput('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = {};

    if (!headline.trim()) {
      nextErrors.headline = 'Please add a short headline describing what you do.';
    }
    if (canTeach.length === 0) {
      nextErrors.canTeach = 'Please choose at least one skill you can teach.';
    }
    if (wantsToLearn.length === 0) {
      nextErrors.wantsToLearn = 'Please choose at least one skill you want to learn.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      showToast('Please complete your headline and skill selections.', 'warning');
      return;
    }

    const languages = languagesText
      .split(',')
      .map((l) => l.trim())
      .filter(Boolean);

    try {
      const updated = await updateProfile({
        headline: headline.trim(),
        bio: bio.trim(),
        location: location.trim() || 'Remote',
        languages: languages.length > 0 ? languages : ['English'],
        experience,
        availability,
        canTeach,
        wantsToLearn,
        profileCompleted: true
      });

      if (!updated) {
        showToast('Could not save your profile. Please try again.', 'error');
        return;
      }

      if (onboardingIntent) {
        resetIntent();
      }

      showToast('Profile and skills saved! Welcome to your SkillSwap dashboard.', 'success');
      navigate('/dashboard', { replace: true });
    } catch (err) {
      showToast(err?.message || 'Failed to save profile to backend.', 'error');
    }
  };

  return (
    <div className="min-h-screen bg-[#0E1117] text-[#F1F3F7] flex flex-col">
      <header className="bg-[#090B10] border-b border-[#222836]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4">
          <BrandLogo to="/" subtitle="Account Setup" />
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline text-xs font-semibold text-[#9CA3B4]">
              Signed in as <strong className="text-[#FFFFFF]">{session?.name}</strong>
            </span>
            <Button
              variant="secondary"
              size="sm"
              leftIcon={LogOut}
              onClick={() => {
                logout();
                navigate('/login');
              }}
            >
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <Badge variant="lavender">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Required Before Entering Dashboard</span>
          </Badge>
          <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold text-[#FFFFFF]">
            Set up your skills &amp; profile
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-[#9CA3B4]">
            Choose what you can teach and what you want to learn so SkillSwap can connect you with real peers.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <Card padding="p-6 sm:p-8">
            <h2 className="text-lg font-bold text-[#FFFFFF] pb-4 border-b border-[#262C3D]">
              1. About You
            </h2>
            <div className="mt-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  id="setup-headline"
                  label="Headline"
                  value={headline}
                  onChange={(e) => {
                    setHeadline(e.target.value);
                    if (errors.headline) setErrors((p) => ({ ...p, headline: '' }));
                  }}
                  error={errors.headline}
                  placeholder="e.g. Software Developer, UI Designer"
                  required
                />
                <Input
                  id="setup-location"
                  label="City / Country"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Chennai, India"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Input
                  id="setup-languages"
                  label="Languages"
                  value={languagesText}
                  onChange={(e) => setLanguagesText(e.target.value)}
                  placeholder="English, Tamil"
                />
                <div>
                  <label htmlFor="setup-exp" className="block text-[13px] font-semibold text-[#E5E8F0] mb-1.5">
                    Experience
                  </label>
                  <select
                    id="setup-exp"
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-[12px] border border-[#2A3142] bg-[#11151D] text-sm text-[#FFFFFF] focus:outline-none focus:border-[#B9A3D8]"
                  >
                    <option value="Beginner (<1 yr)">Beginner (&lt;1 yr)</option>
                    <option value="1–3 years">1–3 years</option>
                    <option value="3–5 years">3–5 years</option>
                    <option value="5+ years">5+ years</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="setup-avail" className="block text-[13px] font-semibold text-[#E5E8F0] mb-1.5">
                    Availability
                  </label>
                  <select
                    id="setup-avail"
                    value={availability}
                    onChange={(e) => setAvailability(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-[12px] border border-[#2A3142] bg-[#11151D] text-sm text-[#FFFFFF] focus:outline-none focus:border-[#B9A3D8]"
                  >
                    <option value="Weekday Evenings">Weekday Evenings</option>
                    <option value="Weekends">Weekends</option>
                    <option value="Mornings">Mornings</option>
                    <option value="Flexible">Flexible</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="setup-bio" className="block text-[13px] font-semibold text-[#E5E8F0] mb-1.5">
                  Short Bio
                </label>
                <textarea
                  id="setup-bio"
                  rows={3}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Share what excites you about learning and teaching..."
                  className="w-full rounded-[12px] bg-[#11151D] border border-[#2A3142] p-3 text-sm text-[#FFFFFF] placeholder:text-[#6E768A] focus:outline-none focus:border-[#B9A3D8]"
                />
              </div>
            </div>
          </Card>

          <Card padding="p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#262C3D]">
              <div>
                <h2 className="text-lg font-bold text-[#FFFFFF]">
                  2. Skills You Can Teach <span className="text-[#FCA5A5]">*</span>
                </h2>
                <p className="text-xs text-[#9CA3B4] mt-0.5">
                  Select from common skills or add your own below.
                </p>
              </div>
              <Badge variant="success" className="tabular-nums">
                {canTeach.length} selected
              </Badge>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {POPULAR_SKILL_TAGS.map((skill) => {
                const selected = canTeach.includes(skill);
                return (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => {
                      toggleSkill(canTeach, setCanTeach, skill);
                      if (errors.canTeach) setErrors((p) => ({ ...p, canTeach: '' }));
                    }}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                      selected
                        ? 'bg-[#7652A5] text-[#FFFFFF] border-[#B9A3D8]'
                        : 'bg-[#11151D] text-[#D0D5E0] border-[#2A3142] hover:border-[#B9A3D8]'
                    }`}
                  >
                    {selected && <CheckCircle2 className="w-3.5 h-3.5 text-[#E9DFF5]" />}
                    <span>{skill}</span>
                  </button>
                );
              })}
            </div>

            {canTeach.filter((s) => !POPULAR_SKILL_TAGS.includes(s)).length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {canTeach
                  .filter((s) => !POPULAR_SKILL_TAGS.includes(s))
                  .map((skill) => (
                    <Badge key={skill} variant="lavender" className="py-1.5 px-3">
                      <span>{skill}</span>
                      <button
                        type="button"
                        onClick={() => setCanTeach(canTeach.filter((x) => x !== skill))}
                        aria-label={`Remove ${skill}`}
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </Badge>
                  ))}
              </div>
            )}

            <div className="mt-4 flex gap-2">
              <input
                type="text"
                value={teachInput}
                onChange={(e) => setTeachInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddCustomTeach();
                  }
                }}
                placeholder="Type another skill you can teach..."
                className="flex-1 h-10 px-3.5 rounded-[10px] bg-[#11151D] border border-[#2A3142] text-sm text-[#FFFFFF] placeholder:text-[#6E768A] focus:outline-none focus:border-[#B9A3D8]"
              />
              <Button type="button" variant="secondary" size="sm" leftIcon={Plus} onClick={handleAddCustomTeach}>
                Add
              </Button>
            </div>

            {errors.canTeach && (
              <p className="mt-2 text-xs font-semibold text-[#FCA5A5]">{errors.canTeach}</p>
            )}
          </Card>

          <Card padding="p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#262C3D]">
              <div>
                <h2 className="text-lg font-bold text-[#FFFFFF]">
                  3. Skills You Want to Learn <span className="text-[#FCA5A5]">*</span>
                </h2>
                <p className="text-xs text-[#9CA3B4] mt-0.5">
                  Pick the skills you are excited to acquire from peers.
                </p>
              </div>
              <Badge variant="lavender" className="tabular-nums">
                {wantsToLearn.length} selected
              </Badge>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {POPULAR_SKILL_TAGS.map((skill) => {
                const selected = wantsToLearn.includes(skill);
                return (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => {
                      toggleSkill(wantsToLearn, setWantsToLearn, skill);
                      if (errors.wantsToLearn) setErrors((p) => ({ ...p, wantsToLearn: '' }));
                    }}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                      selected
                        ? 'bg-[#B9A3D8] text-[#0E1117] border-[#B9A3D8]'
                        : 'bg-[#11151D] text-[#D0D5E0] border-[#2A3142] hover:border-[#B9A3D8]'
                    }`}
                  >
                    {selected && <CheckCircle2 className="w-3.5 h-3.5 text-[#0E1117]" />}
                    <span>{skill}</span>
                  </button>
                );
              })}
            </div>

            {wantsToLearn.filter((s) => !POPULAR_SKILL_TAGS.includes(s)).length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {wantsToLearn
                  .filter((s) => !POPULAR_SKILL_TAGS.includes(s))
                  .map((skill) => (
                    <Badge key={skill} variant="lavender" className="py-1.5 px-3">
                      <span>{skill}</span>
                      <button
                        type="button"
                        onClick={() => setWantsToLearn(wantsToLearn.filter((x) => x !== skill))}
                        aria-label={`Remove ${skill}`}
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </Badge>
                  ))}
              </div>
            )}

            <div className="mt-4 flex gap-2">
              <input
                type="text"
                value={learnInput}
                onChange={(e) => setLearnInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddCustomLearn();
                  }
                }}
                placeholder="Type another skill you want to learn..."
                className="flex-1 h-10 px-3.5 rounded-[10px] bg-[#11151D] border border-[#2A3142] text-sm text-[#FFFFFF] placeholder:text-[#6E768A] focus:outline-none focus:border-[#B9A3D8]"
              />
              <Button type="button" variant="secondary" size="sm" leftIcon={Plus} onClick={handleAddCustomLearn}>
                Add
              </Button>
            </div>

            {errors.wantsToLearn && (
              <p className="mt-2 text-xs font-semibold text-[#FCA5A5]">{errors.wantsToLearn}</p>
            )}
          </Card>

          <div className="flex justify-end pt-2">
            <Button type="submit" variant="primary" size="lg" rightIcon={ArrowRight}>
              Complete Setup &amp; Go to Dashboard
            </Button>
          </div>
        </form>
      </main>
    </div>
  );
};

export default SetupProfilePage;
