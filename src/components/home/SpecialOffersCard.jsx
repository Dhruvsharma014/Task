import React from 'react';
import { useDispatch } from 'react-redux';
import { setActiveTab } from '../../store/slices/uiSlice';

export const SpecialOffersCard = () => {
  const dispatch = useDispatch();

  return (
    <div
      onClick={() => dispatch(setActiveTab('explore'))}
      className="bg-white rounded-2xl p-3 border border-slate-100 shadow-xs flex items-center space-x-3 cursor-pointer hover:border-rose-100 transition-all select-none"
    >
      <div className="w-14 h-14 rounded-xl bg-gradient-to-tr from-amber-400 to-rose-500 p-0.5 flex items-center justify-center shrink-0 shadow-xs">
        <div className="w-full h-full bg-white rounded-[10px] flex flex-col items-center justify-center">
          <span className="text-xl leading-none">🛍️</span>
          <span className="text-[8px] font-black text-rose-500 uppercase tracking-tighter">
            OFFER
          </span>
        </div>
      </div>

      <div className="flex-1 min-w-0">
        <h4 className="text-xs font-extrabold text-slate-900 flex items-center space-x-1">
          <span>Special Offers</span>
          <span>😱</span>
        </h4>
        <p className="text-[10px] text-slate-500 font-medium leading-snug mt-0.5">
          We make sure you get the offer you need at best prices
        </p>
      </div>
    </div>
  );
};

export default SpecialOffersCard;
