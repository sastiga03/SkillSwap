import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';
import BrandLogo from '../common/BrandLogo';
import Button from '../common/Button';
import { useScrollSpy } from '../../hooks/useScrollSpy';

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'how-it-works', label: 'How It Works' },
  { id: 'explore-skills', label: 'Explore Skills' },
  { id: 'about', label: 'About' }
];

const SECTION_IDS = NAV_LINKS.map((item) => item.id);

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const activeSection = useScrollSpy(SECTION_IDS, 140);

  const handleSectionClick = (sectionId) => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 80);
      return;
    }

    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#090B10]/90 backdrop-blur-md border-b border-[#222836]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-[72px] flex items-center justify-between gap-4">
          <BrandLogo to="/" />

          <nav aria-label="Primary" className="hidden md:flex items-center gap-1.5 lg:gap-3">
            {NAV_LINKS.map((item) => {
              const isActive = location.pathname === '/' && activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSectionClick(item.id)}
                  className={`px-3.5 py-2 rounded-[10px] text-sm font-medium transition-all duration-150 ${
                    isActive
                      ? 'text-[#FFFFFF] bg-[#7652A5]/25 border border-[#B9A3D8]/35 font-semibold'
                      : 'text-[#9CA3B4] hover:text-[#FFFFFF] hover:bg-[#FFFFFF]/5 border border-transparent'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <Link
              to="/login"
              className="px-4 py-2 text-sm font-semibold text-[#D0D5E0] hover:text-[#B9A3D8] transition-colors rounded-[10px]"
            >
              Sign In
            </Link>
            <Button
              variant="primary"
              size="md"
              onClick={() => navigate('/login')}
              rightIcon={ArrowRight}
            >
              Get Started
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-[10px] border border-[#2A3142] bg-[#161A24] text-[#FFFFFF] hover:border-[#B9A3D8] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="md:hidden pb-5 pt-2 border-t border-[#222836]">
            <nav className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => {
                const isActive = location.pathname === '/' && activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSectionClick(item.id)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-[10px] text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-[#FFFFFF] bg-[#7652A5]/25 font-semibold'
                        : 'text-[#9CA3B4] hover:bg-[#FFFFFF]/5 hover:text-[#FFFFFF]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>
            <div className="mt-4 pt-4 border-t border-[#222836] flex flex-col gap-2.5">
              <Button
                variant="secondary"
                fullWidth
                onClick={() => {
                  setMobileOpen(false);
                  navigate('/login');
                }}
              >
                Sign In
              </Button>
              <Button
                variant="primary"
                fullWidth
                rightIcon={ArrowRight}
                onClick={() => {
                  setMobileOpen(false);
                  navigate('/login');
                }}
              >
                Get Started
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
