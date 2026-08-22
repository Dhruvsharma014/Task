import React from 'react';
import { useDispatch } from 'react-redux';
import { ArrowRight } from 'lucide-react';
import { setSelectedCategory } from '../../store/slices/productsSlice';
import { setActiveTab } from '../../store/slices/uiSlice';

export const NewArrivalsBanner = () => {
  const dispatch = useDispatch();

  const handleViewAll = () => {
    dispatch(setSelectedCategory('fashion'));
    dispatch(setActiveTab('explore'));
  };

  return (
    <section className="space-y-2 select-none bg-white">
      <div className="relative w-full h-36 rounded-2xl overflow-hidden bg-gradient-to-r from-amber-100 via-orange-100 to-rose-100 border border-amber-200/60 p-4 flex flex-col justify-between shadow-xs">
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <span className="text-[11px] font-black italic text-rose-500 uppercase tracking-widest block font-serif">
              Hot SUMMER
            </span>
            <span className="text-2xl font-black text-teal-700 tracking-tight block">
              Sale
            </span>
          </div>

          <div className="w-24 h-24 flex items-center justify-center">
            <img
              src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=300&q=80"
              alt="Summer Collection Model"
              className="w-full h-full object-cover rounded-xl shadow-xs"
            />
          </div>
        </div>

        <span className="text-[9px] font-extrabold uppercase tracking-widest text-slate-500">
          SPECIAL OFFERS
        </span>
      </div>

      <div className="flex items-center justify-between pt-1">
        <div>
          <h4 className="text-sm font-extrabold text-slate-900 leading-tight">
            New Arrivals
          </h4>
          <p className="text-[11px] text-slate-500 font-medium">
            Summer' 25 Collections
          </p>
        </div>

        <button
          onClick={handleViewAll}
          className="px-3 py-1.5 rounded-lg bg-[#F83758] hover:bg-[#EB3054] text-white text-[11px] font-bold shadow-xs active:scale-95 transition-all cursor-pointer flex items-center space-x-1"
        >
          <span>View all</span>
          <ArrowRight size={11} />
        </button>
      </div>
    </section>
  );
};

export default NewArrivalsBanner;
