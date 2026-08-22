import React from 'react';
import { useDispatch } from 'react-redux';
import { ArrowRight } from 'lucide-react';
import { setSelectedCategory } from '../../store/slices/productsSlice';
import { setActiveTab } from '../../store/slices/uiSlice';

export const FlatAndHeelsBanner = () => {
  const dispatch = useDispatch();

  const handleClick = () => {
    dispatch(setSelectedCategory('footwear'));
    dispatch(setActiveTab('explore'));
  };

  return (
    <div className="relative w-full rounded-2xl overflow-hidden bg-[#FAFAFA] border border-slate-100 shadow-xs flex items-center p-3 select-none">
      <div className="relative w-28 h-24 rounded-xl overflow-hidden shrink-0 bg-amber-50 p-1 flex items-center justify-center">
        <div className="absolute inset-0 border border-amber-200 border-dashed rounded-xl opacity-60"></div>
        <img
          src="https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=300&q=80"
          alt="Flat and Heels"
          className="w-full h-full object-contain relative z-10"
        />
      </div>

      <div className="flex-1 min-w-0 pl-3 space-y-1">
        <h4 className="text-sm font-extrabold text-slate-900 leading-tight">
          Flat and Heels
        </h4>
        <p className="text-[10px] text-slate-500 font-medium leading-snug">
          Stand a chance to get rewarded
        </p>

        <button
          onClick={handleClick}
          className="mt-1 inline-flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-[#F83758] hover:bg-[#EB3054] text-white text-[11px] font-bold shadow-xs active:scale-95 transition-all cursor-pointer"
        >
          <span>Visit now</span>
          <ArrowRight size={11} />
        </button>
      </div>
    </div>
  );
};

export default FlatAndHeelsBanner;
