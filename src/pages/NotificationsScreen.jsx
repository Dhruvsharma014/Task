import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  ChevronLeft,
  Sparkles,
  Package,
  User,
  CheckCheck,
} from 'lucide-react';
import { markAllNotificationsRead, markNotificationRead } from '../store/slices/uiSlice';

export const NotificationsScreen = ({ onBack }) => {
  const dispatch = useDispatch();
  const notifications = useSelector((state) => state.ui.notifications);
  const [filter, setFilter] = useState('all');

  const filteredNotifs = notifications.filter((n) => {
    if (filter === 'orders') return n.type === 'order';
    if (filter === 'promo') return n.type === 'promo';
    return true;
  });

  const getIcon = (type) => {
    if (type === 'promo') return <Sparkles size={16} className="text-amber-500" />;
    if (type === 'order') return <Package size={16} className="text-[#F83758]" />;
    return <User size={16} className="text-emerald-500" />;
  };

  return (
    <div className="space-y-4 px-4 py-3 select-none bg-white animate-fade-in pb-6">
      <div className="flex items-center justify-between pb-2 border-b border-slate-100">
        <div className="flex items-center space-x-2">
          {onBack && (
            <button
              onClick={onBack}
              className="p-1 rounded-full text-slate-700 hover:text-[#F83758] cursor-pointer"
            >
              <ChevronLeft size={22} />
            </button>
          )}
          <h1 className="text-base font-extrabold text-slate-900">
            Notifications
          </h1>
        </div>

        <button
          onClick={() => dispatch(markAllNotificationsRead())}
          className="text-xs font-bold text-[#F83758] flex items-center space-x-1 hover:underline cursor-pointer"
        >
          <CheckCheck size={14} />
          <span>Mark read</span>
        </button>
      </div>

      <div className="flex space-x-1.5 overflow-x-auto no-scrollbar">
        {[
          { id: 'all', label: 'All' },
          { id: 'orders', label: 'Orders' },
          { id: 'promo', label: 'Promos' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setFilter(tab.id)}
            className={`px-3 py-1 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              filter === tab.id
                ? 'bg-[#F83758] text-white shadow-xs'
                : 'bg-[#F3F4F6] text-slate-600'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="space-y-2">
        {filteredNotifs.map((n) => (
          <div
            key={n.id}
            onClick={() => dispatch(markNotificationRead(n.id))}
            className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-start space-x-3 ${
              !n.isRead
                ? 'bg-rose-50/40 border-rose-200/80'
                : 'bg-white border-slate-100'
            }`}
          >
            <div className="w-8 h-8 rounded-xl bg-slate-100 flex items-center justify-center shrink-0">
              {getIcon(n.type)}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-slate-900 truncate">
                  {n.title}
                </h4>
                <span className="text-[10px] text-slate-400 font-medium shrink-0 ml-2">
                  {n.time}
                </span>
              </div>
              <p className="text-[11px] text-slate-600 mt-0.5 leading-snug">
                {n.message}
              </p>
            </div>

            {!n.isRead && (
              <span className="w-2 h-2 rounded-full bg-[#F83758] shrink-0 mt-1.5"></span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default NotificationsScreen;
