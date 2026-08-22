import React from 'react';
import StatusBar from './StatusBar';
import BottomNav from './BottomNav';

export const MobileFrame = ({ children, showBottomNav = true }) => {
  return (
    <div className="min-h-screen bg-[#F3F4F6] sm:py-6 flex justify-center items-center font-sans">
      <div className="w-full max-w-md min-h-screen sm:min-h-[844px] sm:max-h-[920px] bg-white sm:rounded-[44px] sm:shadow-2xl sm:border-4 sm:border-slate-800/80 overflow-hidden flex flex-col relative">
        <StatusBar />
        <main className="flex-1 overflow-y-auto no-scrollbar bg-white">
          {children}
        </main>
        {showBottomNav && <BottomNav />}
      </div>
    </div>
  );
};

export default MobileFrame;
