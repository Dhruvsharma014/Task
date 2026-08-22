import React, { useEffect } from 'react';
import StylishLogo from '../components/common/StylishLogo';

export const SplashScreen = ({ onFinish }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish();
    }, 2000);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div
      onClick={onFinish}
      className="relative w-full h-full flex-1 min-h-[580px] flex flex-col items-center justify-center bg-white select-none cursor-pointer transition-opacity duration-500 animate-fade-in"
    >
      <div className="flex items-center justify-center animate-scale-up">
        <StylishLogo size="xl" showText={true} />
      </div>

      <div className="absolute bottom-8 flex flex-col items-center space-y-2 text-slate-400">
        <div className="w-1.5 h-1.5 rounded-full bg-[#F83758] animate-ping"></div>
        <span className="text-[11px] font-medium tracking-wide">Tap anywhere to continue</span>
      </div>
    </div>
  );
};

export default SplashScreen;
