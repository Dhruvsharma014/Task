import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { completeOnboarding } from '../store/slices/authSlice';

const ChooseProductsIllustration = () => (
  <svg viewBox="0 0 400 320" className="w-full h-full max-h-[260px]" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="150" y="70" width="45" height="55" rx="4" stroke="#E5E7EB" strokeWidth="3" fill="#FFFFFF" />
    <path d="M 160 85 L 185 85 L 172.5 110 Z" fill="#F83758" opacity="0.25" />
    <rect x="210" y="65" width="45" height="55" rx="4" stroke="#E5E7EB" strokeWidth="3" fill="#FFFFFF" />
    <circle cx="232" cy="90" r="10" fill="#F83758" opacity="0.25" />
    
    <rect x="60" y="105" width="80" height="4" rx="2" fill="#1F2937" />
    <rect x="65" y="90" width="30" height="15" rx="2" fill="#F83758" />
    <path d="M 105 85 C 105 78 125 78 125 85 L 128 105 L 102 105 Z" fill="#F83758" />

    <rect x="260" y="105" width="80" height="4" rx="2" fill="#1F2937" />
    <circle cx="280" cy="95" r="10" fill="#F83758" />
    <rect x="305" y="90" width="25" height="15" rx="2" fill="#F83758" />
    <path d="M 305 90 L 320 80 L 328 90" stroke="#1F2937" strokeWidth="2" />

    <path d="M 75 125 L 85 115 L 95 125" stroke="#1F2937" strokeWidth="2" />
    <path d="M 68 128 L 85 120 L 102 128 L 98 175 L 72 175 Z" fill="#F83758" />

    <path d="M 115 125 L 125 115 L 135 125" stroke="#1F2937" strokeWidth="2" />
    <path d="M 110 128 L 140 128 L 150 210 L 100 210 Z" fill="#F83758" />

    <rect x="155" y="195" width="130" height="90" rx="3" fill="#F83758" />
    <rect x="125" y="240" width="105" height="45" rx="2" fill="#1F2937" />

    <path d="M 165 170 C 165 160 190 160 190 170 L 195 200 L 160 200 Z" fill="#FA7189" />
    <path d="M 172 170 C 172 165 183 165 183 170" stroke="#FFFFFF" strokeWidth="2" fill="none" />

    <circle cx="225" cy="120" r="14" fill="#374151" />
    <circle cx="225" cy="123" r="11" fill="#FBBF24" opacity="0.4" />
    <path d="M 215 140 C 215 130 235 130 235 140 L 245 195 L 205 195 Z" fill="#1F2937" />
    <rect x="210" y="165" width="30" height="4" fill="#F83758" />

    <circle cx="305" cy="130" r="13" fill="#F83758" />
    <path d="M 292 150 C 292 140 318 140 318 150 L 328 245 L 282 245 Z" fill="#1F2937" />
    <line x1="305" y1="245" x2="305" y2="280" stroke="#1F2937" strokeWidth="3" />
    <line x1="285" y1="280" x2="325" y2="280" stroke="#1F2937" strokeWidth="3" />
  </svg>
);

const MakePaymentIllustration = () => (
  <svg viewBox="0 0 400 320" className="w-full h-full max-h-[260px]" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="130" y="70" width="145" height="225" rx="16" fill="#1F2937" stroke="#374151" strokeWidth="4" />
    <rect x="135" y="80" width="135" height="205" rx="12" fill="#F3F4F6" />
    
    <rect x="180" y="115" width="45" height="45" rx="8" fill="#F83758" />
    <path d="M 193 130 L 197 130 L 203 145 L 214 145 L 217 136 L 200 136" stroke="#FFFFFF" strokeWidth="2" fill="none" />
    <circle cx="204" cy="150" r="2" fill="#FFFFFF" />
    <circle cx="212" cy="150" r="2" fill="#FFFFFF" />

    <rect x="160" y="175" width="85" height="7" rx="3" fill="#E5E7EB" />
    <rect x="170" y="190" width="65" height="7" rx="3" fill="#E5E7EB" />

    <rect x="175" y="215" width="55" height="22" rx="11" fill="#F83758" />
    <text x="193" y="230" fill="#FFFFFF" fontSize="9" fontWeight="bold" fontFamily="sans-serif">PAY</text>

    <circle cx="95" cy="130" r="45" fill="#E5E7EB" opacity="0.4" />
    <circle cx="95" cy="115" r="14" fill="#374151" />
    <path d="M 82 115 A 13 13 0 0 1 108 115" stroke="#F83758" strokeWidth="3" fill="none" />
    <circle cx="82" cy="115" r="4" fill="#F83758" />
    <path d="M 75 140 C 75 130 115 130 115 140 L 120 200 L 70 200 Z" fill="#F83758" />
    <rect x="80" y="150" width="30" height="35" rx="3" fill="#1F2937" />

    <circle cx="310" cy="135" r="14" fill="#374151" />
    <path d="M 285 160 C 285 145 335 145 335 160 L 330 205 L 290 205 Z" fill="#F83758" />
    <path d="M 295 205 L 300 290 L 310 290 L 305 205 Z" fill="#1F2937" />
    <path d="M 315 205 L 320 290 L 330 290 L 325 205 Z" fill="#1F2937" />

    <path d="M 315 195 L 340 190 L 345 230 L 320 235 Z" fill="#F83758" />
    <path d="M 330 195 L 355 190 L 360 230 L 335 235 Z" fill="#4B5563" />
  </svg>
);

const GetOrderIllustration = () => (
  <svg viewBox="0 0 400 320" className="w-full h-full max-h-[260px]" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M 210 80 C 210 65 265 65 265 80 L 265 110 C 265 120 250 120 240 120 L 230 135 L 230 120 L 210 120 Z" fill="#F83758" />
    <path d="M 228 95 C 228 90 245 90 245 95 L 248 110 L 225 110 Z" fill="#FFFFFF" />
    <circle cx="250" cy="100" r="6" fill="#1F2937" />
    <path d="M 247 100 L 249 102 L 254 97" stroke="#FFFFFF" strokeWidth="1.5" />

    <circle cx="95" cy="140" r="14" fill="#FA7189" />
    <path d="M 82 160 C 82 150 108 150 108 160 L 118 250 L 72 250 Z" fill="#FA7189" opacity="0.6" />
    <line x1="95" y1="250" x2="95" y2="290" stroke="#9CA3AF" strokeWidth="3" />
    <line x1="75" y1="290" x2="115" y2="290" stroke="#9CA3AF" strokeWidth="3" />

    <circle cx="185" cy="115" r="15" fill="#374151" />
    <path d="M 160 140 C 160 125 210 125 210 140 L 205 185 L 165 185 Z" fill="#F83758" />
    <path d="M 170 185 L 175 290 L 187 290 L 180 185 Z" fill="#1F2937" />
    <path d="M 190 185 L 205 290 L 217 290 L 200 185 Z" fill="#1F2937" />

    <path d="M 140 165 L 170 160 L 165 215 L 135 210 Z" fill="#9CA3AF" />
    <path d="M 148 168 L 185 163 L 180 225 L 143 220 Z" fill="#FA7189" />

    <path d="M 215 145 L 255 140 L 260 195 L 220 190 Z" fill="#FA7189" />
    <path d="M 205 155 L 245 150 L 250 205 L 210 200 Z" fill="#9CA3AF" />

    <rect x="300" y="240" width="35" height="25" rx="3" fill="#F83758" />
    <path d="M 315 240 Q 300 200 315 150" stroke="#1F2937" strokeWidth="3" fill="none" />
    <ellipse cx="305" cy="190" rx="8" ry="12" fill="#1F2937" />
    <ellipse cx="325" cy="170" rx="8" ry="12" fill="#1F2937" />
    <ellipse cx="310" cy="150" rx="8" ry="12" fill="#1F2937" />
  </svg>
);

const ONBOARDING_DATA = [
  {
    step: 1,
    title: 'Choose Products',
    desc: 'Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit.',
    Illustration: ChooseProductsIllustration,
  },
  {
    step: 2,
    title: 'Make Payment',
    desc: 'Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit.',
    Illustration: MakePaymentIllustration,
  },
  {
    step: 3,
    title: 'Get Your Order',
    desc: 'Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit.',
    Illustration: GetOrderIllustration,
  },
];

export const OnboardingScreen = ({ onComplete }) => {
  const dispatch = useDispatch();
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    if (currentIndex < ONBOARDING_DATA.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      dispatch(completeOnboarding());
      if (onComplete) onComplete();
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const handleSkip = () => {
    dispatch(completeOnboarding());
    if (onComplete) onComplete();
  };

  const current = ONBOARDING_DATA[currentIndex];
  const CurrentIllustration = current.Illustration;

  return (
    <div className="relative w-full h-full flex-1 min-h-[580px] flex flex-col justify-between bg-white px-5 py-3 select-none animate-fade-in font-sans">
      <div className="flex items-center justify-between pt-1">
        <span className="text-base font-extrabold text-slate-900">
          <span className="text-slate-900">{current.step}</span>
          <span className="text-slate-400 font-semibold">/3</span>
        </span>

        <button
          onClick={handleSkip}
          className="text-base font-bold text-slate-900 hover:text-[#F83758] transition-colors cursor-pointer"
        >
          Skip
        </button>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center py-4">
        <div className="w-full max-w-[300px] aspect-4/3 flex items-center justify-center mb-4">
          <CurrentIllustration />
        </div>

        <div className="text-center px-2 max-w-sm">
          <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
            {current.title}
          </h2>
          <p className="text-xs text-slate-500 mt-2 leading-relaxed font-medium">
            {current.desc}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between pb-2">
        <div className="min-w-[70px]">
          {currentIndex > 0 ? (
            <button
              onClick={handlePrev}
              className="text-sm font-bold text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
            >
              Prev
            </button>
          ) : (
            <div className="w-8"></div>
          )}
        </div>

        <div className="flex items-center space-x-1.5">
          {ONBOARDING_DATA.map((_, idx) => (
            <span
              key={idx}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === currentIndex
                  ? 'w-7 bg-slate-900'
                  : 'w-1.5 bg-slate-300'
              }`}
            />
          ))}
        </div>

        <div className="min-w-[70px] text-right">
          <button
            onClick={handleNext}
            className="text-sm font-bold text-[#F83758] hover:text-[#EB3054] active:scale-95 transition-all cursor-pointer"
          >
            {currentIndex === ONBOARDING_DATA.length - 1 ? 'Get Started' : 'Next'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default OnboardingScreen;
