import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

const ScrollToTopButton = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll to top"
      className="fixed bottom-6 left-6 z-40 w-10 h-10 rounded-full bg-[#161A24] border border-[#2A3142] text-[#B9A3D8] shadow-elevated hover:border-[#B9A3D8] hover:bg-[#7652A5] hover:text-[#FFFFFF] transition-all duration-200 flex items-center justify-center"
    >
      <ArrowUp className="w-4 h-4" />
    </button>
  );
};

export default ScrollToTopButton;
