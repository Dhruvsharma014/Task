import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  User,
  ShoppingCart,
  ShoppingBag,
  FileText,
  Settings,
  LogOut,
  X,
  ChevronRight,
  ShieldCheck,
  Globe,
  Sparkles,
} from 'lucide-react';
import { setActiveTab, setCurrency, showToast } from '../../store/slices/uiSlice';
import { logout } from '../../store/slices/authSlice';
import { selectCartItemCount } from '../../store/slices/cartSlice';

export const AccountDrawer = ({ isOpen, onClose, onOpenProfile, onRestartOnboarding, onLogout }) => {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const currency = useSelector((state) => state.ui.currency);
  const cartCount = useSelector(selectCartItemCount);

  const [showTermsModal, setShowTermsModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);

  if (!isOpen) return null;

  const handleNavigate = (tab) => {
    dispatch(setActiveTab(tab));
    onClose();
  };

  const handleProfileClick = () => {
    onClose();
    if (onOpenProfile) onOpenProfile();
  };

  const handleSignOut = () => {
    onClose();
    dispatch(logout());
    dispatch(showToast({ message: 'Signed out successfully', type: 'info' }));
    if (onLogout) onLogout();
  };

  return (
    <div className="absolute inset-0 z-50 bg-black/50 backdrop-blur-xs flex justify-end animate-fade-in select-none">
      <div className="w-4/5 max-w-[290px] h-full bg-white shadow-2xl flex flex-col justify-between p-4 animate-slide-left border-l border-slate-100 overflow-y-auto no-scrollbar">
        <div className="space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center space-x-2.5">
              <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-[#F83758]">
                <img
                  src={
                    user?.avatar ||
                    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'
                  }
                  alt={user?.name || 'User'}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="min-w-0">
                <h3 className="text-xs font-black text-slate-900 truncate">
                  {user?.name || 'Aashifa'}
                </h3>
                <span className="text-[10px] text-slate-400 font-medium truncate block">
                  {user?.email || 'aashifa@gmail.com'}
                </span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-1 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <X size={18} />
            </button>
          </div>

          <div className="space-y-1 text-xs font-bold text-slate-800">
            <button
              onClick={handleProfileClick}
              className="w-full p-2.5 rounded-xl hover:bg-rose-50 flex items-center justify-between text-slate-800 hover:text-[#F83758] transition-all cursor-pointer group"
            >
              <div className="flex items-center space-x-3">
                <div className="p-1.5 rounded-lg bg-rose-50 group-hover:bg-[#F83758] text-[#F83758] group-hover:text-white transition-colors">
                  <User size={16} />
                </div>
                <span>Profile</span>
              </div>
              <ChevronRight size={14} className="text-slate-400 group-hover:text-[#F83758]" />
            </button>

            <button
              onClick={() => handleNavigate('cart')}
              className="w-full p-2.5 rounded-xl hover:bg-rose-50 flex items-center justify-between text-slate-800 hover:text-[#F83758] transition-all cursor-pointer group"
            >
              <div className="flex items-center space-x-3">
                <div className="p-1.5 rounded-lg bg-rose-50 group-hover:bg-[#F83758] text-[#F83758] group-hover:text-white transition-colors">
                  <ShoppingCart size={16} />
                </div>
                <span>Cart</span>
              </div>
              {cartCount > 0 ? (
                <span className="px-1.5 py-0.5 rounded-full bg-[#F83758] text-white text-[10px] font-extrabold">
                  {cartCount}
                </span>
              ) : (
                <ChevronRight size={14} className="text-slate-400 group-hover:text-[#F83758]" />
              )}
            </button>

            <button
              onClick={() => handleNavigate('explore')}
              className="w-full p-2.5 rounded-xl hover:bg-rose-50 flex items-center justify-between text-slate-800 hover:text-[#F83758] transition-all cursor-pointer group"
            >
              <div className="flex items-center space-x-3">
                <div className="p-1.5 rounded-lg bg-rose-50 group-hover:bg-[#F83758] text-[#F83758] group-hover:text-white transition-colors">
                  <ShoppingBag size={16} />
                </div>
                <span>Product</span>
              </div>
              <ChevronRight size={14} className="text-slate-400 group-hover:text-[#F83758]" />
            </button>

            <button
              onClick={() => setShowTermsModal(true)}
              className="w-full p-2.5 rounded-xl hover:bg-rose-50 flex items-center justify-between text-slate-800 hover:text-[#F83758] transition-all cursor-pointer group"
            >
              <div className="flex items-center space-x-3">
                <div className="p-1.5 rounded-lg bg-rose-50 group-hover:bg-[#F83758] text-[#F83758] group-hover:text-white transition-colors">
                  <FileText size={16} />
                </div>
                <span>Terms & Policy</span>
              </div>
              <ChevronRight size={14} className="text-slate-400 group-hover:text-[#F83758]" />
            </button>

            <button
              onClick={() => setShowSettingsModal(true)}
              className="w-full p-2.5 rounded-xl hover:bg-rose-50 flex items-center justify-between text-slate-800 hover:text-[#F83758] transition-all cursor-pointer group"
            >
              <div className="flex items-center space-x-3">
                <div className="p-1.5 rounded-lg bg-rose-50 group-hover:bg-[#F83758] text-[#F83758] group-hover:text-white transition-colors">
                  <Settings size={16} />
                </div>
                <span>Setting</span>
              </div>
              <ChevronRight size={14} className="text-slate-400 group-hover:text-[#F83758]" />
            </button>
          </div>
        </div>

        <div className="pt-3 border-t border-slate-100">
          <button
            onClick={handleSignOut}
            className="w-full py-2.5 px-3 rounded-xl bg-rose-50 hover:bg-rose-100 text-[#F83758] text-xs font-bold flex items-center justify-center space-x-2 border border-rose-200 transition-colors cursor-pointer"
          >
            <LogOut size={15} />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {showTermsModal && (
        <div className="absolute inset-0 z-60 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-xs bg-white rounded-2xl p-4 shadow-2xl space-y-3 max-h-[85%] overflow-y-auto">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div className="flex items-center space-x-2">
                <ShieldCheck size={18} className="text-[#F83758]" />
                <h3 className="text-xs font-black text-slate-900">
                  Terms & Policy
                </h3>
              </div>
              <button
                onClick={() => setShowTermsModal(false)}
                className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <div className="space-y-2 text-[11px] text-slate-600 leading-relaxed">
              <h5 className="font-bold text-slate-900">1. Privacy Policy</h5>
              <p>Your privacy is important to us. All personal and payment details are encrypted with 256-bit security.</p>
              <h5 className="font-bold text-slate-900 mt-2">2. Terms of Service</h5>
              <p>By using Stylish, you agree to genuine purchases and 30-day hassle-free return guarantees.</p>
            </div>

            <button
              onClick={() => setShowTermsModal(false)}
              className="w-full py-2 bg-[#F83758] text-white rounded-xl text-xs font-bold cursor-pointer"
            >
              I Understand
            </button>
          </div>
        </div>
      )}

      {showSettingsModal && (
        <div className="absolute inset-0 z-60 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-xs bg-white rounded-2xl p-4 shadow-2xl space-y-3 max-h-[85%] overflow-y-auto">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div className="flex items-center space-x-2">
                <Settings size={18} className="text-[#F83758]" />
                <h3 className="text-xs font-black text-slate-900">
                  App Settings
                </h3>
              </div>
              <button
                onClick={() => setShowSettingsModal(false)}
                className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between p-2.5 bg-slate-50 rounded-xl">
                <div className="flex items-center space-x-2">
                  <Globe size={16} className="text-[#4392F9]" />
                  <span className="font-bold text-slate-800">Currency</span>
                </div>
                <select
                  value={currency}
                  onChange={(e) => dispatch(setCurrency(e.target.value))}
                  className="bg-white border border-slate-200 text-slate-900 text-xs font-bold rounded-lg px-2 py-1 outline-none cursor-pointer"
                >
                  <option value="INR">INR (₹)</option>
                  <option value="USD">USD ($)</option>
                  <option value="EUR">EUR (€)</option>
                  <option value="GBP">GBP (£)</option>
                </select>
              </div>

              <button
                onClick={() => {
                  setShowSettingsModal(false);
                  onClose();
                  if (onRestartOnboarding) onRestartOnboarding();
                }}
                className="w-full p-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-[#F83758] font-bold flex items-center justify-between cursor-pointer"
              >
                <div className="flex items-center space-x-2">
                  <Sparkles size={16} />
                  <span>Replay Splash & Intro</span>
                </div>
                <ChevronRight size={14} />
              </button>
            </div>

            <button
              onClick={() => setShowSettingsModal(false)}
              className="w-full py-2 bg-slate-900 text-white rounded-xl text-xs font-bold cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AccountDrawer;
