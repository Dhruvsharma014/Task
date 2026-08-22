import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { ShoppingBag, ArrowRight, Trash2, ArrowLeft } from 'lucide-react';
import {
  clearCart,
  selectCartSubtotal,
  selectCartDiscount,
  selectCartTax,
  selectCartTotal,
} from '../store/slices/cartSlice';
import { setActiveTab } from '../store/slices/uiSlice';
import { formatPrice } from '../utils/formatters';
import CartItem from '../components/cart/CartItem';
import CouponInput from '../components/cart/CouponInput';

export const CartScreen = ({ onProceedToCheckout }) => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const currency = useSelector((state) => state.ui.currency);
  const subtotal = useSelector(selectCartSubtotal);
  const discount = useSelector(selectCartDiscount);
  const tax = useSelector(selectCartTax);
  const total = useSelector(selectCartTotal);
  const selectedShipping = useSelector((state) => state.cart.selectedShipping);

  const handleClear = () => {
    dispatch(clearCart());
  };

  return (
    <div className="space-y-4 px-4 py-3 select-none animate-fade-in bg-white pb-6">
      <div className="flex items-center justify-between pb-2 border-b border-slate-100">
        <div>
          <h1 className="text-lg font-black text-slate-900">
            Shopping Bag
          </h1>
          <span className="text-xs text-slate-400 font-semibold">
            {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'}
          </span>
        </div>

        {cartItems.length > 0 && (
          <button
            onClick={handleClear}
            className="text-xs font-bold text-rose-500 hover:text-rose-600 flex items-center space-x-1 cursor-pointer"
          >
            <Trash2 size={13} />
            <span>Clear</span>
          </button>
        )}
      </div>

      {cartItems.length > 0 ? (
        <div className="space-y-4">
          <div className="space-y-3">
            {cartItems.map((item) => (
              <CartItem key={item.cartItemId} item={item} />
            ))}
          </div>

          <div className="p-4 bg-white rounded-2xl border border-slate-100 shadow-xs">
            <CouponInput />
          </div>

          <div className="p-4 bg-[#FAFAFA] rounded-2xl border border-slate-100 space-y-2.5 text-xs">
            <h3 className="text-xs font-black uppercase text-slate-800 tracking-wider">
              Order Payment Details
            </h3>

            <div className="flex justify-between text-slate-600">
              <span>Order Amounts</span>
              <span className="font-bold text-slate-900">
                {formatPrice(subtotal, currency)}
              </span>
            </div>

            {discount > 0 && (
              <div className="flex justify-between text-emerald-600 font-bold">
                <span>Coupon Discount</span>
                <span>-{formatPrice(discount, currency)}</span>
              </div>
            )}

            <div className="flex justify-between text-slate-600">
              <span>Delivery Fee</span>
              <span className="font-bold text-slate-900">
                {selectedShipping?.price === 0
                  ? 'Free'
                  : formatPrice(selectedShipping?.price || 0, currency)}
              </span>
            </div>

            <div className="flex justify-between text-slate-600">
              <span>Tax (8%)</span>
              <span className="font-bold text-slate-900">
                {formatPrice(tax, currency)}
              </span>
            </div>

            <div className="pt-2.5 border-t border-slate-200 flex justify-between items-baseline">
              <span className="text-sm font-black text-slate-900">
                Total Amount
              </span>
              <span className="text-lg font-black text-[#F83758]">
                {formatPrice(total, currency)}
              </span>
            </div>

            <button
              onClick={onProceedToCheckout}
              className="w-full mt-2 py-3.5 rounded-xl bg-[#F83758] hover:bg-[#EB3054] active:scale-98 text-white text-xs font-extrabold shadow-md shadow-rose-500/25 flex items-center justify-center space-x-1.5 transition-all cursor-pointer"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      ) : (
        <div className="py-16 flex flex-col items-center justify-center text-center">
          <div className="w-20 h-20 rounded-full bg-rose-50 text-[#F83758] flex items-center justify-center mb-3">
            <ShoppingBag size={36} />
          </div>
          <h2 className="text-base font-black text-slate-900">
            Your Cart is Empty
          </h2>
          <p className="text-xs text-slate-500 mt-1 max-w-xs">
            Explore our collections and add your favorite items!
          </p>
          <button
            onClick={() => dispatch(setActiveTab('explore'))}
            className="mt-4 py-2.5 px-6 rounded-xl bg-[#F83758] text-white text-xs font-bold shadow-md cursor-pointer flex items-center space-x-1.5"
          >
            <ArrowLeft size={14} />
            <span>Start Shopping</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default CartScreen;
