import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Home, Heart, ShoppingCart, Search, Settings } from 'lucide-react';
import { setActiveTab } from '../../store/slices/uiSlice';
import { selectCartItemCount } from '../../store/slices/cartSlice';

export const BottomNav = () => {
  const dispatch = useDispatch();
  const activeTab = useSelector((state) => state.ui.activeTab);
  const cartCount = useSelector(selectCartItemCount);
  const wishlistCount = useSelector((state) => state.wishlist.items.length);

  return (
    <nav className="w-full bg-white border-t border-slate-100 px-3 py-1 select-none shrink-0 z-30 relative shadow-[0_-4px_20px_rgba(0,0,0,0.03)]">
      <div className="w-full flex items-center justify-between">
        <button
          onClick={() => dispatch(setActiveTab('home'))}
          className={`flex flex-col items-center justify-center py-1 px-2.5 transition-all cursor-pointer ${
            activeTab === 'home'
              ? 'text-[#F83758]'
              : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          <Home size={19} strokeWidth={activeTab === 'home' ? 2.5 : 2} />
          <span className="text-[10px] font-bold mt-0.5">Home</span>
        </button>

        <button
          onClick={() => dispatch(setActiveTab('wishlist'))}
          className={`flex flex-col items-center justify-center py-1 px-2.5 relative transition-all cursor-pointer ${
            activeTab === 'wishlist'
              ? 'text-[#F83758]'
              : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          <div className="relative">
            <Heart
              size={19}
              strokeWidth={activeTab === 'wishlist' ? 2.5 : 2}
              className={activeTab === 'wishlist' ? 'fill-[#F83758]' : ''}
            />
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-2 min-w-3.5 h-3.5 px-0.5 rounded-full bg-[#F83758] text-white text-[8px] font-extrabold flex items-center justify-center ring-1 ring-white">
                {wishlistCount}
              </span>
            )}
          </div>
          <span className="text-[10px] font-bold mt-0.5">Wishlist</span>
        </button>

        <div className="relative -top-3 flex items-center justify-center">
          <button
            onClick={() => dispatch(setActiveTab('cart'))}
            className={`w-12 h-12 rounded-full flex items-center justify-center shadow-lg active:scale-95 transition-all cursor-pointer border-2 ${
              activeTab === 'cart'
                ? 'bg-[#F83758] text-white border-[#F83758] shadow-rose-500/30'
                : 'bg-white text-slate-800 border-slate-100 shadow-slate-300'
            }`}
          >
            <div className="relative">
              <ShoppingCart size={20} strokeWidth={2.2} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 min-w-4 h-4 px-1 rounded-full bg-[#F83758] text-white text-[9px] font-extrabold flex items-center justify-center ring-2 ring-white">
                  {cartCount}
                </span>
              )}
            </div>
          </button>
        </div>

        <button
          onClick={() => dispatch(setActiveTab('explore'))}
          className={`flex flex-col items-center justify-center py-1 px-2.5 transition-all cursor-pointer ${
            activeTab === 'explore'
              ? 'text-[#F83758]'
              : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          <Search size={19} strokeWidth={activeTab === 'explore' ? 2.5 : 2} />
          <span className="text-[10px] font-bold mt-0.5">Search</span>
        </button>

        <button
          onClick={() => dispatch(setActiveTab('profile'))}
          className={`flex flex-col items-center justify-center py-1 px-2.5 transition-all cursor-pointer ${
            activeTab === 'profile'
              ? 'text-[#F83758]'
              : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          <Settings size={19} strokeWidth={activeTab === 'profile' ? 2.5 : 2} />
          <span className="text-[10px] font-bold mt-0.5">Setting</span>
        </button>
      </div>
    </nav>
  );
};

export default BottomNav;
