import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { ArrowRight } from 'lucide-react';
import { PROMO_BANNERS } from '../../services/mockData';
import { setSelectedCategory } from '../../store/slices/productsSlice';
import { setActiveTab } from '../../store/slices/uiSlice';

export const PromoBannerSlider = () => {
  const dispatch = useDispatch();
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % PROMO_BANNERS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const handleBannerClick = (category) => {
    dispatch(setSelectedCategory(category));
    dispatch(setActiveTab('explore'));
  };

  const currentBanner = PROMO_BANNERS[currentIndex];

  return (
    <section className="space-y-2 select-none">
      <div className="relative w-full h-42 rounded-2xl overflow-hidden bg-gradient-to-r from-[#FA7189] via-[#FB7185] to-[#FA7189] text-white p-4 flex items-center justify-between shadow-xs">
        <div className="relative z-10 max-w-[170px] space-y-0.5">
          <h2 className="text-xl font-extrabold tracking-tight leading-tight">
            50-40% OFF
          </h2>
          <p className="text-[11px] text-white/95 font-medium leading-snug">
            Now in (product)
          </p>
          <p className="text-[11px] text-white/95 font-medium leading-snug">
            All colours
          </p>

          <button
            onClick={() => handleBannerClick(currentBanner.category)}
            className="mt-2.5 inline-flex items-center space-x-1.5 px-3 py-1 rounded-lg border border-white text-white text-[11px] font-bold hover:bg-white hover:text-slate-900 active:scale-95 transition-all cursor-pointer"
          >
            <span>Shop Now</span>
            <ArrowRight size={12} />
          </button>
        </div>

        <div className="relative z-10 w-36 h-full flex items-center justify-end">
          <img
            src="https://images.unsplash.com/photo-1573855619003-97b4799dcd8b?auto=format&fit=crop&w=400&q=80"
            alt="Happy shopper with bags"
            className="w-full h-full object-cover object-center rounded-xl"
          />
        </div>
      </div>

      <div className="flex items-center justify-center space-x-1 pt-0.5">
        {[0, 1, 2].map((idx) => (
          <span
            key={idx}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              idx === currentIndex % 3
                ? 'w-4 bg-[#FA7189]'
                : 'w-1.5 bg-rose-200'
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default PromoBannerSlider;
