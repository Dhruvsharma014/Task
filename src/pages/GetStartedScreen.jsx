import React from 'react';

export const GetStartedScreen = ({ onGetStarted }) => {
  return (
    <div className="relative w-full h-full flex-1 min-h-[580px] flex flex-col justify-end p-6 select-none overflow-hidden font-sans">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=800&q=80"
          alt="Stylish Boutique Rack"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
      </div>

      <div className="relative z-10 space-y-4 max-w-xs mx-auto text-center pb-6 animate-slide-up">
        <div className="space-y-2">
          <h1 className="text-3xl font-extrabold text-white tracking-tight leading-tight">
            You want<br />Authentic, here<br />you go!
          </h1>
          <p className="text-xs text-white/80 font-medium tracking-wide">
            Find it here, buy it now!
          </p>
        </div>

        <button
          onClick={onGetStarted}
          className="w-full py-4 px-6 rounded-xl bg-[#F83758] hover:bg-[#EB3054] active:scale-98 text-white text-base font-bold shadow-xl shadow-rose-500/30 transition-all cursor-pointer"
        >
          Get Started
        </button>
      </div>
    </div>
  );
};

export default GetStartedScreen;
