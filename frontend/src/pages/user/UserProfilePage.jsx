import React, { useState, useEffect } from 'react';
import { Plus, X, Save, Sparkles } from 'lucide-react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '../../components/common/Card';
import Avatar from '../../components/common/Avatar';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import { useAppData } from '../../context/AppDataContext';
import { useToast } from '../../context/ToastContext';

const UserProfilePage = () => {
  const { currentUserProfile, updateProfile } = useAppData();
  const { showToast } = useToast();

  const [name, setName] = useState('');
  const [headline, setHeadline] = useState('');
  const [bio, setBio] = useState('');
  const [location, setLocation] = useState('');
  const [languagesText, setLanguagesText] = useState('');
  const [newTeachSkill, setNewTeachSkill] = useState('');
  const [newLearnSkill, setNewLearnSkill] = useState('');

  useEffect(() => {
    if (currentUserProfile) {
      setName(currentUserProfile.name || '');
      setHeadline(currentUserProfile.headline || '');
      setBio(currentUserProfile.bio || '');
      setLocation(currentUserProfile.location || '');
      setLanguagesText((currentUserProfile.languages || []).join(', '));
    }
  }, [currentUserProfile]);

  if (!currentUserProfile) return null;

  const handleSaveDetails = async (e) => {
    e.preventDefault();
    const langs = languagesText
      .split(',')
      .map((l) => l.trim())
      .filter(Boolean);

    try {
      await updateProfile({
        name: name.trim() || currentUserProfile.name,
        headline: headline.trim(),
        bio: bio.trim(),
        location: location.trim(),
        languages: langs.length > 0 ? langs : ['English']
      });
      showToast('Profile details saved.', 'success');
    } catch (err) {
      showToast(err?.message || 'Could not update profile.', 'error');
    }
  };

  const handleAddTeach = async (e) => {
    e.preventDefault();
    const skill = newTeachSkill.trim();
    if (!skill) return;
    if (currentUserProfile.canTeach.includes(skill)) {
      showToast(`${skill} is already in your teaching list.`, 'info');
      return;
    }
    try {
      await updateProfile({ canTeach: [...currentUserProfile.canTeach, skill] });
      setNewTeachSkill('');
      showToast(`Added "${skill}" to skills you can teach.`, 'success');
    } catch (err) {
      showToast(err?.message || 'Could not add skill.', 'error');
    }
  };

  const handleRemoveTeach = async (skill) => {
    try {
      await updateProfile({
        canTeach: currentUserProfile.canTeach.filter((s) => s !== skill)
      });
    } catch (err) {
      showToast(err?.message || 'Could not remove skill.', 'error');
    }
  };

  const handleAddLearn = async (e) => {
    e.preventDefault();
    const skill = newLearnSkill.trim();
    if (!skill) return;
    if (currentUserProfile.wantsToLearn.includes(skill)) {
      showToast(`${skill} is already in your learning interests.`, 'info');
      return;
    }
    try {
      await updateProfile({ wantsToLearn: [...currentUserProfile.wantsToLearn, skill] });
      setNewLearnSkill('');
      showToast(`Added "${skill}" to skills you want to learn.`, 'success');
    } catch (err) {
      showToast(err?.message || 'Could not add learning skill.', 'error');
    }
  };

  const handleRemoveLearn = async (skill) => {
    try {
      await updateProfile({
        wantsToLearn: currentUserProfile.wantsToLearn.filter((s) => s !== skill)
      });
    } catch (err) {
      showToast(err?.message || 'Could not remove skill.', 'error');
    }
  };

  return (
    <DashboardLayout title="My Profile & Skills">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7">
          <Card padding="p-6">
            <div className="flex items-center gap-4 pb-6 border-b border-[#262C3D]">
              <Avatar
                initials={currentUserProfile.initials}
                name={currentUserProfile.name}
                size="lg"
                toneClass={currentUserProfile.avatarTone}
              />
              <div>
                <h2 className="text-xl font-bold text-[#FFFFFF]">{currentUserProfile.name}</h2>
                <p className="text-xs text-[#B9A3D8]">{currentUserProfile.email}</p>
              </div>
            </div>

            <form onSubmit={handleSaveDetails} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  id="prof-name"
                  label="Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
                <Input
                  id="prof-loc"
                  label="Location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="City, Country"
                />
              </div>

              <Input
                id="prof-headline"
                label="Professional Headline"
                value={headline}
                onChange={(e) => setHeadline(e.target.value)}
                placeholder="e.g. Product Designer & Python Learner"
              />

              <Input
                id="prof-langs"
                label="Spoken Languages (comma-separated)"
                value={languagesText}
                onChange={(e) => setLanguagesText(e.target.value)}
                placeholder="English, Spanish"
              />

              <div>
                <label htmlFor="prof-bio" className="block text-[13px] font-semibold text-[#E5E8F0] mb-1.5">
                  Bio
                </label>
                <textarea
                  id="prof-bio"
                  rows={3}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className="w-full rounded-[12px] bg-[#11151D] border border-[#2A3142] p-3 text-sm text-[#FFFFFF] focus:outline-none focus:border-[#B9A3D8]"
                />
              </div>

              <div className="pt-2 flex justify-end">
                <Button type="submit" variant="primary" size="md" leftIcon={Save}>
                  Save Profile
                </Button>
              </div>
            </form>
          </Card>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <Card padding="p-6">
            <h3 className="text-base font-bold text-[#FFFFFF]">Skills I Can Teach</h3>
            <p className="text-xs text-[#9CA3B4] mt-1">
              Peers searching for these topics will be matched with you.
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {currentUserProfile.canTeach.map((skill) => (
                <div
                  key={skill}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#7652A5]/30 border border-[#B9A3D8]/35 text-xs font-semibold text-[#FFFFFF]"
                >
                  <Sparkles className="w-3 h-3 text-[#B9A3D8]" />
                  <span>{skill}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveTeach(skill)}
                    aria-label={`Remove ${skill}`}
                    className="text-[#D0D5E0] hover:text-[#FCA5A5] ml-0.5"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>

            <form onSubmit={handleAddTeach} className="mt-4 flex gap-2">
              <input
                type="text"
                value={newTeachSkill}
                onChange={(e) => setNewTeachSkill(e.target.value)}
                placeholder="Add skill to teach..."
                className="flex-1 h-10 px-3.5 rounded-[10px] bg-[#11151D] border border-[#2A3142] text-sm text-[#FFFFFF] placeholder:text-[#6E768A] focus:outline-none focus:border-[#B9A3D8]"
              />
              <Button type="submit" variant="secondary" size="sm" leftIcon={Plus}>
                Add
              </Button>
            </form>
          </Card>

          <Card padding="p-6">
            <h3 className="text-base font-bold text-[#FFFFFF]">Skills I Want to Learn</h3>
            <p className="text-xs text-[#9CA3B4] mt-1">
              Used to calculate smart partner compatibility scores.
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {currentUserProfile.wantsToLearn.map((skill) => (
                <Badge key={skill} variant="neutral" className="py-1.5 px-3">
                  <span>{skill}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveLearn(skill)}
                    aria-label={`Remove ${skill}`}
                    className="text-[#9CA3B4] hover:text-[#FCA5A5]"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </Badge>
              ))}
            </div>

            <form onSubmit={handleAddLearn} className="mt-4 flex gap-2">
              <input
                type="text"
                value={newLearnSkill}
                onChange={(e) => setNewLearnSkill(e.target.value)}
                placeholder="Add skill to learn..."
                className="flex-1 h-10 px-3.5 rounded-[10px] bg-[#11151D] border border-[#2A3142] text-sm text-[#FFFFFF] placeholder:text-[#6E768A] focus:outline-none focus:border-[#B9A3D8]"
              />
              <Button type="submit" variant="secondary" size="sm" leftIcon={Plus}>
                Add
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default UserProfilePage;
