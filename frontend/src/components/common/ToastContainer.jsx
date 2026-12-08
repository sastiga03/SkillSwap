import React from 'react';
import { CheckCircle2, AlertTriangle, AlertCircle, Info, X } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

const STYLE_BY_TYPE = {
  success: {
    container: 'bg-[#161A24] border-[#24866A]/60 text-[#FFFFFF]',
    iconWrap: 'bg-[#24866A]/20 text-[#6EE7B7]',
    Icon: CheckCircle2
  },
  warning: {
    container: 'bg-[#161A24] border-[#D69A43]/60 text-[#FFFFFF]',
    iconWrap: 'bg-[#D69A43]/20 text-[#FCD34D]',
    Icon: AlertTriangle
  },
  error: {
    container: 'bg-[#161A24] border-[#D85B66]/60 text-[#FFFFFF]',
    iconWrap: 'bg-[#D85B66]/20 text-[#FCA5A5]',
    Icon: AlertCircle
  },
  info: {
    container: 'bg-[#161A24] border-[#B9A3D8]/40 text-[#FFFFFF]',
    iconWrap: 'bg-[#7652A5]/35 text-[#E9DFF5]',
    Icon: Info
  }
};

const ToastContainer = () => {
  const { toasts, removeToast } = useToast();

  if (!toasts.length) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-5 right-5 z-[60] flex flex-col gap-2.5 max-w-sm w-[calc(100vw-2.5rem)]"
    >
      {toasts.map((toast) => {
        const config = STYLE_BY_TYPE[toast.type] || STYLE_BY_TYPE.info;
        const { Icon } = config;
        return (
          <div
            key={toast.id}
            className={`flex items-start gap-3 p-3.5 rounded-[14px] border shadow-elevated ${config.container}`}
          >
            <div className={`p-1.5 rounded-[10px] shrink-0 ${config.iconWrap}`}>
              <Icon className="w-4 h-4" />
            </div>
            <p className="flex-1 text-sm font-medium leading-snug pt-0.5 text-[#F1F3F7]">
              {toast.message}
            </p>
            <button
              type="button"
              onClick={() => removeToast(toast.id)}
              aria-label="Dismiss notification"
              className="p-1 rounded-lg text-[#9CA3B4] hover:text-[#FFFFFF] hover:bg-[#FFFFFF]/10 transition-colors shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default ToastContainer;
