import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  Menu,
  Search,
  Mic,
} from 'lucide-react';
import StylishLogo from './StylishLogo';
import { setActiveTab } from '../../store/slices/uiSlice';
import { setSearchQuery } from '../../store/slices/productsSlice';

export const Header = ({ onOpenMenu }) => {
  const dispatch = useDispatch();
  const searchQuery = useSelector((state) => state.products.searchQuery);
  const user = useSelector((state) => state.auth.user);

  return (
    <div className="bg-white px-4 pt-2.5 pb-2.5 space-y-2.5 select-none border-b border-slate-100 shrink-0">
      <div className="flex items-center justify-between">
        <button
          onClick={onOpenMenu}
          className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-slate-700 active:scale-95 transition-transform cursor-pointer"
          aria-label="Menu"
        >
          <Menu size={18} />
        </button>

        <div
          onClick={() => dispatch(setActiveTab('home'))}
          className="cursor-pointer flex items-center justify-center"
        >
          <StylishLogo size="sm" />
        </div>

        <button
          onClick={onOpenMenu}
          className="w-9 h-9 rounded-full overflow-hidden border-2 border-[#F83758] cursor-pointer shrink-0 active:scale-95 transition-transform"
          aria-label="Profile Menu"
        >
          <img
            src={
              user?.avatar ||
              'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'
            }
            alt={user?.name || 'User'}
            className="w-full h-full object-cover"
          />
        </button>
      </div>

      <div className="relative">
        <Search
          size={16}
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
        />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => {
            dispatch(setSearchQuery(e.target.value));
            dispatch(setActiveTab('explore'));
          }}
          placeholder="Search any Product..."
          className="w-full pl-9 pr-9 py-2 bg-[#F3F4F6] border border-slate-200 rounded-xl text-xs font-medium text-slate-900 placeholder-slate-400 outline-none focus:border-[#F83758]"
        />
        <Mic
          size={16}
          className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 cursor-pointer hover:text-[#F83758]"
        />
      </div>
    </div>
  );
};

export default Header;
