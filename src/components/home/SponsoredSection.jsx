import React from 'react';
import { useDispatch } from 'react-redux';
import { ChevronRight } from 'lucide-react';
import { setSelectedCategory } from '../../store/slices/productsSlice';
import { setActiveTab } from '../../store/slices/uiSlice';

export const SponsoredSection = () => {
  const dispatch = useDispatch();

  const handleClick = () => {
    dispatch(setSelectedCategory('footwear'));
    dispatch(setActiveTab('explore'));
  };

  return (
    <section className="space-y-2 select-none bg-white">
      <h3 className="text-sm font-extrabold text-slate-900 tracking-tight">
        Sponserd
      </h3>

      <div
        onClick={handleClick}
        className="relative w-full rounded-2xl overflow-hidden shadow-xs cursor-pointer group"
      >
        <div className="relative w-full h-48 bg-slate-900 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=800&q=80"
            alt="Sponsored Footwear"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/30"></div>

          <div className="absolute top-4 left-0 right-0 text-center text-white space-y-0.5">
            <span className="text-[10px] font-black uppercase tracking-widest text-white/90">
              — UP TO —
            </span>
            <h4 className="text-2xl font-black tracking-tight">
              50% OFF
            </h4>
          </div>
        </div>

        <div className="p-3 bg-white border border-t-0 border-slate-100 flex items-center justify-between rounded-b-2xl">
          <span className="text-xs font-bold text-slate-900">
            up to 50% Off
          </span>
          <ChevronRight size={16} className="text-slate-400 group-hover:text-[#F83758] transition-colors" />
        </div>
      </div>
    </section>
  );
};

export default SponsoredSection;
