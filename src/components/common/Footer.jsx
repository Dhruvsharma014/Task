import React from 'react';
import { useDispatch } from 'react-redux';
import { ShieldCheck, Truck, RotateCcw, Headphones, Send } from 'lucide-react';
import StylishLogo from './StylishLogo';
import { setActiveTab } from '../../store/slices/uiSlice';

export const Footer = () => {
  const dispatch = useDispatch();

  return (
    <footer className="bg-white text-slate-900 mt-16 border-t border-slate-200 select-none">
      <div className="border-b border-slate-100 py-8 px-4 sm:px-6 lg:px-8 bg-[#FAFAFA]">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-2xl bg-rose-50 text-[#F83758] flex items-center justify-center shrink-0">
              <Truck size={24} />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-900">Free & Fast Shipping</h4>
              <p className="text-[11px] text-slate-500">On all orders over $50</p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <ShieldCheck size={24} />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-900">100% Authentic</h4>
              <p className="text-[11px] text-slate-500">Direct from verified brands</p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
              <RotateCcw size={24} />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-900">30-Day Easy Returns</h4>
              <p className="text-[11px] text-slate-500">Hassle-free refunds</p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
              <Headphones size={24} />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-900">24/7 Priority Support</h4>
              <p className="text-[11px] text-slate-500">Live chat & phone support</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-5 gap-8 bg-white">
        <div className="md:col-span-2 space-y-4">
          <StylishLogo size="md" />
          <p className="text-xs text-slate-600 leading-relaxed max-w-sm">
            Stylish is your ultimate destination for curated global fashion, performance footwear, electronics, and lifestyle collections.
          </p>

          <div className="pt-2">
            <span className="block text-xs font-bold text-slate-900 mb-2">
              Subscribe to unlock 20% OFF your first order
            </span>
            <div className="flex max-w-sm">
              <input
                type="email"
                placeholder="Enter your email address"
                className="w-full px-3.5 py-2.5 bg-[#F3F4F6] border border-[#E5E7EB] rounded-l-xl text-xs text-slate-900 placeholder-slate-400 outline-none focus:border-[#F83758]"
              />
              <button className="px-4 py-2.5 bg-[#F83758] hover:bg-[#EB3054] text-white rounded-r-xl text-xs font-bold transition-colors cursor-pointer flex items-center space-x-1">
                <span>Join</span>
                <Send size={12} />
              </button>
            </div>
          </div>
        </div>

        <div>
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-800 mb-3">
            Shop Categories
          </h4>
          <ul className="space-y-2 text-xs text-slate-600 font-medium">
            <li><button onClick={() => dispatch(setActiveTab('explore'))} className="hover:text-[#F83758] transition-colors cursor-pointer">Women Fashion</button></li>
            <li><button onClick={() => dispatch(setActiveTab('explore'))} className="hover:text-[#F83758] transition-colors cursor-pointer">Men Footwear</button></li>
            <li><button onClick={() => dispatch(setActiveTab('explore'))} className="hover:text-[#F83758] transition-colors cursor-pointer">Smart Gadgets</button></li>
            <li><button onClick={() => dispatch(setActiveTab('explore'))} className="hover:text-[#F83758] transition-colors cursor-pointer">Luxury Watches</button></li>
            <li><button onClick={() => dispatch(setActiveTab('explore'))} className="hover:text-[#F83758] transition-colors cursor-pointer">Beauty & Care</button></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-800 mb-3">
            Customer Care
          </h4>
          <ul className="space-y-2 text-xs text-slate-600 font-medium">
            <li><button onClick={() => dispatch(setActiveTab('orders'))} className="hover:text-[#F83758] transition-colors cursor-pointer">Track Your Order</button></li>
            <li><button onClick={() => dispatch(setActiveTab('profile'))} className="hover:text-[#F83758] transition-colors cursor-pointer">Shipping & Returns</button></li>
            <li><button onClick={() => dispatch(setActiveTab('profile'))} className="hover:text-[#F83758] transition-colors cursor-pointer">Help Center & FAQ</button></li>
            <li><button onClick={() => dispatch(setActiveTab('profile'))} className="hover:text-[#F83758] transition-colors cursor-pointer">Terms & Conditions</button></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-800 mb-3">
            My Account
          </h4>
          <ul className="space-y-2 text-xs text-slate-600 font-medium">
            <li><button onClick={() => dispatch(setActiveTab('profile'))} className="hover:text-[#F83758] transition-colors cursor-pointer">My Profile</button></li>
            <li><button onClick={() => dispatch(setActiveTab('wishlist'))} className="hover:text-[#F83758] transition-colors cursor-pointer">My Wishlist</button></li>
            <li><button onClick={() => dispatch(setActiveTab('cart'))} className="hover:text-[#F83758] transition-colors cursor-pointer">Shopping Bag</button></li>
            <li><button onClick={() => dispatch(setActiveTab('orders'))} className="hover:text-[#F83758] transition-colors cursor-pointer">Order History</button></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-100 py-6 px-4 sm:px-6 lg:px-8 text-center text-xs text-slate-500 bg-[#FAFAFA]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>© 2026 Stylish eCommerce Inc. All rights reserved.</span>
          <div className="flex items-center space-x-4">
            <span>Privacy Policy</span>
            <span>•</span>
            <span>Terms of Service</span>
            <span>•</span>
            <span>Security</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
