import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { hideToast } from '../../store/slices/uiSlice';

export const Toast = () => {
  const dispatch = useDispatch();
  const toast = useSelector((state) => state.ui?.toast);

  useEffect(() => {
    if (toast?.isVisible) {
      const timer = setTimeout(() => {
        dispatch(hideToast());
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [toast, dispatch]);

  if (!toast || !toast.isVisible) return null;

  const { message, type = 'info' } = toast;

  const bgStyles = {
    success: 'bg-slate-900 text-white border-slate-800',
    error: 'bg-rose-600 text-white border-rose-700',
    info: 'bg-slate-900 text-white border-slate-800',
  };

  const icons = {
    success: <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />,
    error: <AlertCircle size={16} className="text-rose-200 shrink-0" />,
    info: <Info size={16} className="text-[#F83758] shrink-0" />,
  };

  return (
    <div className="absolute top-10 left-1/2 -translate-x-1/2 z-50 w-full max-w-[92%] px-2 animate-slide-down">
      <div
        className={`flex items-center justify-between p-3 rounded-2xl shadow-xl border text-xs font-medium backdrop-blur-md ${
          bgStyles[type] || bgStyles.info
        }`}
      >
        <div className="flex items-center space-x-2.5 min-w-0 pr-2">
          {icons[type] || icons.info}
          <span className="truncate">{message}</span>
        </div>

        <button
          onClick={() => dispatch(hideToast())}
          className="p-1 rounded-full text-white/70 hover:text-white hover:bg-white/10 active:scale-95 transition-all cursor-pointer shrink-0"
        >
          <X size={14} />
        </button>
      </div>
    </div>
  );
};

export default Toast;
