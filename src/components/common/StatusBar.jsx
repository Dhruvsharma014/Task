import React, { useState, useEffect } from 'react';
import { Wifi, BatteryMedium, Signal } from 'lucide-react';

export const StatusBar = () => {
  const [time, setTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const hours = now.getHours();
      const minutes = now.getMinutes();
      setTime(`${hours % 12 || 12}:${minutes < 10 ? '0' : ''}${minutes}`);
    };

    updateTime();
    const interval = setInterval(updateTime, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-8 px-6 pt-1 flex items-center justify-between text-xs font-semibold text-slate-800 bg-white select-none shrink-0 z-30">
      <span className="font-bold text-[13px] tracking-tight">{time || '9:41'}</span>

      <div className="flex items-center space-x-1.5 text-slate-800">
        <Signal size={14} strokeWidth={2.5} />
        <Wifi size={14} strokeWidth={2.5} />
        <BatteryMedium size={17} strokeWidth={2.5} />
      </div>
    </div>
  );
};

export default StatusBar;
