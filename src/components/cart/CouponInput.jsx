import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Tag, Check, X } from 'lucide-react';
import { applyCoupon, removeCoupon } from '../../store/slices/cartSlice';
import { showToast } from '../../store/slices/uiSlice';

export const CouponInput = () => {
  const dispatch = useDispatch();
  const appliedCoupon = useSelector((state) => state.cart.appliedCoupon);
  const [couponCode, setCouponCode] = useState('');

  const handleApply = (e) => {
    e.preventDefault();
    if (!couponCode.trim()) return;

    const code = couponCode.trim().toUpperCase();
    const discounts = {
      SAVE20: { code: 'SAVE20', discountPercent: 20 },
      STYLISH50: { code: 'STYLISH50', discountPercent: 50 },
      FREESHIP: { code: 'FREESHIP', discountPercent: 10 },
    };

    if (discounts[code]) {
      dispatch(applyCoupon(discounts[code]));
      dispatch(
        showToast({
          message: `Coupon ${code} applied! Saved ${discounts[code].discountPercent}% 🎉`,
          type: 'success',
        })
      );
      setCouponCode('');
    } else {
      dispatch(
        showToast({
          message: 'Invalid coupon. Try using "SAVE20" 🏷️',
          type: 'error',
        })
      );
    }
  };

  const handleRemove = () => {
    dispatch(removeCoupon());
    dispatch(showToast({ message: 'Coupon removed', type: 'info' }));
  };

  if (appliedCoupon) {
    return (
      <div className="flex items-center justify-between p-2.5 bg-emerald-50 border border-emerald-200 rounded-xl text-xs select-none">
        <div className="flex items-center space-x-2 text-emerald-800">
          <Check size={14} className="text-emerald-600 font-bold" />
          <span className="font-extrabold">{appliedCoupon.code}</span>
          <span className="text-[11px] text-emerald-600 font-medium">
            ({appliedCoupon.discountPercent}% OFF)
          </span>
        </div>
        <button
          onClick={handleRemove}
          className="text-emerald-700 hover:text-emerald-900 p-0.5 cursor-pointer"
        >
          <X size={14} />
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleApply} className="flex space-x-2 select-none">
      <div className="relative flex-1">
        <Tag
          size={14}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
        />
        <input
          type="text"
          value={couponCode}
          onChange={(e) => setCouponCode(e.target.value)}
          placeholder="Apply Coupon (e.g. SAVE20)"
          className="w-full pl-8 pr-3 py-2 bg-[#F3F4F6] border border-slate-200 rounded-xl text-xs font-semibold uppercase text-slate-900 placeholder-slate-400 outline-none focus:border-[#F83758]"
        />
      </div>

      <button
        type="submit"
        className="px-3.5 py-2 bg-[#F83758] hover:bg-[#EB3054] text-white text-xs font-bold rounded-xl active:scale-95 transition-all cursor-pointer shadow-xs"
      >
        Apply
      </button>
    </form>
  );
};

export default CouponInput;
