import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Globe, Mail, Share2, MessageSquare } from 'lucide-react';
import BrandLogo from '../common/BrandLogo';
import Modal from '../common/Modal';
import Button from '../common/Button';
import Input from '../common/Input';
import { useToast } from '../../context/ToastContext';

const INFO_CONTENT = {
  privacy: {
    title: 'Privacy Policy',
    subtitle: 'How SkillSwap handles your learning profile and session data.',
    body: [
      'SkillSwap collects only the profile details, skill tags, and language preferences you choose to share for peer matching.',
      'Your accounts, skills, swaps, messages, and sessions are stored strictly inside your browser LocalStorage and never leave your device.',
      'You can clear your local session at any time by signing out or clearing browser storage.'
    ]
  },
  terms: {
    title: 'Terms of Service',
    subtitle: 'Community standards for respectful peer-to-peer skill exchanges.',
    body: [
      'SkillSwap operates on mutual respect: every member can teach what they know and learn new skills fairly through Skill Credits.',
      'Members agree to honor scheduled sessions, communicate professionally, and uphold an inclusive global learning environment.',
      'Please keep shared learning materials respectful, constructive, and accurate.'
    ]
  }
};

const Footer = () => {
  const [activeModal, setActiveModal] = useState(null);
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const { showToast } = useToast();

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!contactEmail.trim() || !contactMessage.trim()) {
      showToast('Please enter both your email and a short message.', 'warning');
      return;
    }
    showToast('Thanks for reaching out! Your message was logged locally.', 'success');
    setContactEmail('');
    setContactMessage('');
    setActiveModal(null);
  };

  return (
    <footer className="bg-[#090B10] border-t border-[#222836]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          <div className="lg:col-span-4">
            <BrandLogo to="/" />
            <p className="mt-4 text-sm text-[#9CA3B4] leading-relaxed max-w-sm">
              A public peer-to-peer learning platform where everyone has something valuable to teach and something new to learn.
            </p>
            <div className="mt-6 flex items-center gap-2.5">
              <button
                type="button"
                aria-label="Global Community"
                onClick={() => scrollTo('community-preview')}
                className="w-9 h-9 rounded-[10px] border border-[#262C3D] bg-[#161A24] text-[#B9A3D8] hover:text-[#FFFFFF] hover:border-[#B9A3D8]/50 hover:bg-[#7652A5] flex items-center justify-center transition-colors"
              >
                <Globe className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Contact SkillSwap"
                onClick={() => setActiveModal('contact')}
                className="w-9 h-9 rounded-[10px] border border-[#262C3D] bg-[#161A24] text-[#B9A3D8] hover:text-[#FFFFFF] hover:border-[#B9A3D8]/50 hover:bg-[#7652A5] flex items-center justify-center transition-colors"
              >
                <Mail className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Community Discussions"
                onClick={() => scrollTo('matching-demo')}
                className="w-9 h-9 rounded-[10px] border border-[#262C3D] bg-[#161A24] text-[#B9A3D8] hover:text-[#FFFFFF] hover:border-[#B9A3D8]/50 hover:bg-[#7652A5] flex items-center justify-center transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Copy platform link"
                onClick={() => {
                  navigator.clipboard?.writeText(window.location.origin);
                  showToast('Platform link copied to clipboard.', 'info');
                }}
                className="w-9 h-9 rounded-[10px] border border-[#262C3D] bg-[#161A24] text-[#B9A3D8] hover:text-[#FFFFFF] hover:border-[#B9A3D8]/50 hover:bg-[#7652A5] flex items-center justify-center transition-colors"
              >
                <Share2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-[0.12em] text-[#FFFFFF] mb-4">
              Product
            </h4>
            <ul className="space-y-2.5 text-sm text-[#9CA3B4]">
              <li>
                <button type="button" onClick={() => scrollTo('how-it-works')} className="hover:text-[#B9A3D8] transition-colors">
                  How It Works
                </button>
              </li>
              <li>
                <button type="button" onClick={() => scrollTo('matching-demo')} className="hover:text-[#B9A3D8] transition-colors">
                  Skill Matching
                </button>
              </li>
              <li>
                <button type="button" onClick={() => scrollTo('why-skillswap')} className="hover:text-[#B9A3D8] transition-colors">
                  Skill Credits
                </button>
              </li>
              <li>
                <Link to="/login" className="hover:text-[#B9A3D8] transition-colors">
                  Sign In
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.12em] text-[#FFFFFF] mb-4">
              Explore Skills
            </h4>
            <ul className="space-y-2.5 text-sm text-[#9CA3B4]">
              <li>
                <button type="button" onClick={() => scrollTo('explore-skills')} className="hover:text-[#B9A3D8] transition-colors">
                  Programming &amp; Engineering
                </button>
              </li>
              <li>
                <button type="button" onClick={() => scrollTo('explore-skills')} className="hover:text-[#B9A3D8] transition-colors">
                  UI/UX &amp; Product Design
                </button>
              </li>
              <li>
                <button type="button" onClick={() => scrollTo('explore-skills')} className="hover:text-[#B9A3D8] transition-colors">
                  Photography &amp; Video
                </button>
              </li>
              <li>
                <button type="button" onClick={() => scrollTo('explore-skills')} className="hover:text-[#B9A3D8] transition-colors">
                  Languages &amp; Music
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.12em] text-[#FFFFFF] mb-4">
              Community &amp; Info
            </h4>
            <ul className="space-y-2.5 text-sm text-[#9CA3B4]">
              <li>
                <button type="button" onClick={() => scrollTo('about')} className="hover:text-[#B9A3D8] transition-colors">
                  About SkillSwap
                </button>
              </li>
              <li>
                <button type="button" onClick={() => scrollTo('community-preview')} className="hover:text-[#B9A3D8] transition-colors">
                  Featured Learners
                </button>
              </li>
              <li>
                <button type="button" onClick={() => setActiveModal('contact')} className="hover:text-[#B9A3D8] transition-colors">
                  Contact
                </button>
              </li>
              <li className="flex items-center gap-3 pt-1">
                <button type="button" onClick={() => setActiveModal('privacy')} className="hover:text-[#B9A3D8] transition-colors">
                  Privacy Policy
                </button>
                <span className="text-[#262C3D]">•</span>
                <button type="button" onClick={() => setActiveModal('terms')} className="hover:text-[#B9A3D8] transition-colors">
                  Terms of Service
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#222836] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#6E768A]">
          <p>© {new Date().getFullYear()} SkillSwap. All rights reserved.</p>
          <p>Peer-to-peer skill exchange platform</p>
        </div>
      </div>

      <Modal
        isOpen={activeModal === 'privacy' || activeModal === 'terms'}
        onClose={() => setActiveModal(null)}
        title={INFO_CONTENT[activeModal]?.title}
        subtitle={INFO_CONTENT[activeModal]?.subtitle}
      >
        <div className="space-y-3 text-sm text-[#D0D5E0] leading-relaxed">
          {INFO_CONTENT[activeModal]?.body.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>
        <div className="mt-6 flex justify-end">
          <Button variant="primary" size="sm" onClick={() => setActiveModal(null)}>
            Got it
          </Button>
        </div>
      </Modal>

      <Modal
        isOpen={activeModal === 'contact'}
        onClose={() => setActiveModal(null)}
        title="Contact SkillSwap"
        subtitle="Questions about skill matching, partnerships, or community?"
      >
        <form onSubmit={handleContactSubmit} className="space-y-4">
          <Input
            id="contact-email"
            label="Your Email"
            type="email"
            placeholder="you@example.com"
            value={contactEmail}
            onChange={(e) => setContactEmail(e.target.value)}
            required
          />
          <div>
            <label htmlFor="contact-msg" className="block text-[13px] font-semibold text-[#E5E8F0] mb-1.5">
              Message <span className="text-[#FCA5A5]">*</span>
            </label>
            <textarea
              id="contact-msg"
              rows={4}
              value={contactMessage}
              onChange={(e) => setContactMessage(e.target.value)}
              placeholder="Tell us how we can help..."
              className="w-full rounded-[12px] bg-[#11151D] border border-[#2A3142] p-3 text-sm text-[#FFFFFF] placeholder:text-[#6E768A] focus:outline-none focus:border-[#B9A3D8]"
            />
          </div>
          <div className="flex justify-end gap-2.5 pt-2">
            <Button variant="secondary" size="sm" onClick={() => setActiveModal(null)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm">
              Send Message
            </Button>
          </div>
        </form>
      </Modal>
    </footer>
  );
};

export default Footer;
