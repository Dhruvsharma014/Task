import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  Search,
  Heart,
  ShoppingBag,
  MapPin,
  Bell,
  X,
  ChevronDown,
  Sparkles,
} from 'lucide-react';
import StylishLogo from './StylishLogo';
import { setActiveTab, setCurrency } from '../../store/slices/uiSlice';
import { setSearchQuery, setSelectedCategory } from '../../store/slices/productsSlice';
import { selectCartItemCount, selectCartTotal } from '../../store/slices/cartSlice';
import { formatPrice } from '../../utils/formatters';

export const Navbar = ({ onOpenNotifications }) => {
  const dispatch = useDispatch();
  const activeTab = useSelector((state) => state.ui.activeTab);
  const currency = useSelector((state) => state.ui.currency);
  const searchQuery = useSelector((state) => state.products.searchQuery);
  const selectedCategory = useSelector((state) => state.products.selectedCategory);
  const categories = useSelector((state) => state.products.categories);
  const cartCount = useSelector(selectCartItemCount);
  const cartTotal = useSelector(selectCartTotal);
  const wishlistCount = useSelector((state) => state.wishlist.items.length);
  const unreadNotifs = useSelector((state) => state.ui.notifications.filter((n) => !n.isRead).length);
  const user = useSelector((state) => state.auth.user);

  const [localSearch, setLocalSearch] = useState(searchQuery || '');
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [city, setCity] = useState('New York, USA');

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    dispatch(setSearchQuery(localSearch));
    dispatch(setActiveTab('explore'));
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-100 shadow-xs select-none">
      <div className="bg-[#FFF5F6] text-slate-800 text-[11px] py-1.5 px-4 border-b border-rose-100 hidden md:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <span className="flex items-center space-x-1.5 text-slate-700 font-medium">
              <Sparkles size={12} className="text-[#F83758]" />
              <span>Free Express Delivery on orders over $50 | Use code <strong className="text-[#F83758] font-black">SAVE20</strong></span>
            </span>
          </div>

          <div className="flex items-center space-x-4 text-slate-700 font-medium">
            <button
              onClick={() => setShowLocationModal(true)}
              className="flex items-center space-x-1 hover:text-[#F83758] transition-colors cursor-pointer"
            >
              <MapPin size={12} className="text-[#F83758]" />
              <span>{city}</span>
              <ChevronDown size={11} />
            </button>

            <select
              value={currency}
              onChange={(e) => dispatch(setCurrency(e.target.value))}
              className="bg-white border border-slate-200 text-slate-800 rounded px-2 py-0.5 outline-none font-bold text-[10px] cursor-pointer"
            >
              <option value="USD">USD ($)</option>
              <option value="EUR">EUR (€)</option>
              <option value="GBP">GBP (£)</option>
              <option value="INR">INR (₹)</option>
            </select>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4 bg-white">
        <div
          onClick={() => dispatch(setActiveTab('home'))}
          className="cursor-pointer"
        >
          <StylishLogo size="md" />
        </div>

        <form
          onSubmit={handleSearchSubmit}
          className="flex-1 max-w-xl relative hidden sm:flex items-center"
        >
          <div className="relative w-full">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              placeholder="Search any product, brand, shoes, cosmetics, coats..."
              className="w-full pl-11 pr-24 py-2.5 bg-[#F3F4F6] border border-[#E5E7EB] rounded-full text-xs font-medium text-slate-900 placeholder-slate-400 outline-none focus:ring-2 focus:ring-[#F83758] focus:bg-white transition-all"
            />
            {localSearch && (
              <button
                type="button"
                onClick={() => {
                  setLocalSearch('');
                  dispatch(setSearchQuery(''));
                }}
                className="absolute right-20 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1"
              >
                <X size={14} />
              </button>
            )}
            <button
              type="submit"
              className="absolute right-1.5 top-1/2 -translate-y-1/2 px-4 py-1.5 bg-[#F83758] hover:bg-[#EB3054] text-white text-xs font-bold rounded-full transition-all cursor-pointer shadow-xs"
            >
              Search
            </button>
          </div>
        </form>

        <div className="flex items-center space-x-2 sm:space-x-3">
          <button
            onClick={onOpenNotifications}
            className="relative p-2 rounded-xl text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
            title="Notifications"
          >
            <Bell size={20} />
            {unreadNotifs > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#F83758] ring-2 ring-white"></span>
            )}
          </button>

          <button
            onClick={() => dispatch(setActiveTab('wishlist'))}
            className={`relative p-2 rounded-xl transition-colors cursor-pointer flex items-center space-x-1.5 ${
              activeTab === 'wishlist'
                ? 'text-[#F83758] bg-rose-50'
                : 'text-slate-700 hover:bg-slate-50'
            }`}
            title="My Wishlist"
          >
            <Heart size={20} className={wishlistCount > 0 ? 'fill-[#F83758] text-[#F83758]' : ''} />
            {wishlistCount > 0 && (
              <span className="text-xs font-bold text-[#F83758] hidden md:inline">
                {wishlistCount}
              </span>
            )}
          </button>

          <button
            onClick={() => dispatch(setActiveTab('cart'))}
            className={`relative p-2 rounded-xl transition-colors cursor-pointer flex items-center space-x-2 ${
              activeTab === 'cart'
                ? 'text-[#F83758] bg-rose-50'
                : 'text-slate-800 hover:bg-slate-50'
            }`}
            title="Shopping Cart"
          >
            <div className="relative">
              <ShoppingBag size={21} />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-2 min-w-4 h-4 px-1 rounded-full bg-[#F83758] text-white text-[10px] font-extrabold flex items-center justify-center ring-2 ring-white">
                  {cartCount}
                </span>
              )}
            </div>
            {cartCount > 0 && (
              <span className="text-xs font-black text-slate-900 hidden lg:inline">
                {formatPrice(cartTotal, currency)}
              </span>
            )}
          </button>

          <button
            onClick={() => dispatch(setActiveTab('profile'))}
            className={`flex items-center space-x-2 p-1.5 rounded-2xl border transition-all cursor-pointer ${
              activeTab === 'profile'
                ? 'border-[#F83758] ring-2 ring-rose-500/20'
                : 'border-slate-200 hover:border-slate-300'
            }`}
          >
            <img
              src={user?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80'}
              alt={user?.name || 'User'}
              className="w-7 h-7 rounded-full object-cover"
            />
            <span className="text-xs font-bold text-slate-800 hidden md:inline">
              {user?.name?.split(' ')[0] || 'Account'}
            </span>
          </button>
        </div>
      </div>

      <div className="border-t border-slate-100 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between overflow-x-auto no-scrollbar py-2">
          <div className="flex items-center space-x-1 md:space-x-2 shrink-0">
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat.id && activeTab === 'explore';
              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    dispatch(setSelectedCategory(cat.id));
                    dispatch(setActiveTab('explore'));
                  }}
                  className={`px-3 py-1 rounded-xl text-xs font-bold transition-all cursor-pointer shrink-0 ${
                    isSelected
                      ? 'bg-[#F83758] text-white shadow-xs'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950'
                  }`}
                >
                  {cat.name}
                </button>
              );
            })}
          </div>

          <div className="hidden lg:flex items-center space-x-4 text-xs font-bold text-slate-500">
            <button
              onClick={() => dispatch(setActiveTab('orders'))}
              className="hover:text-[#F83758] transition-colors cursor-pointer"
            >
              Order Tracking
            </button>
            <button
              onClick={() => dispatch(setActiveTab('explore'))}
              className="text-[#F83758] hover:underline cursor-pointer"
            >
              Flash Deals 🔥
            </button>
          </div>
        </div>
      </div>

      {showLocationModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-xs bg-white rounded-3xl p-5 shadow-2xl border border-slate-100">
            <h3 className="text-sm font-bold text-slate-900 mb-3">
              Select Delivery Location
            </h3>
            <div className="space-y-1.5">
              {['New York, USA', 'Los Angeles, USA', 'London, UK', 'Toronto, Canada', 'Tokyo, Japan', 'Berlin, Germany'].map((c) => (
                <button
                  key={c}
                  onClick={() => {
                    setCity(c);
                    setShowLocationModal(false);
                  }}
                  className={`w-full py-2 px-3 rounded-xl text-left text-xs font-semibold flex items-center justify-between transition-colors ${
                    city === c
                      ? 'bg-rose-50 text-[#F83758]'
                      : 'hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <span>{c}</span>
                  {city === c && <MapPin size={14} className="text-[#F83758]" />}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
