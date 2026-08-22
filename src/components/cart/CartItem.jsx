import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Plus, Minus, Trash2 } from 'lucide-react';
import { updateQuantity, removeFromCart } from '../../store/slices/cartSlice';
import { formatPrice } from '../../utils/formatters';

export const CartItem = ({ item }) => {
  const dispatch = useDispatch();
  const currency = useSelector((state) => state.ui.currency);

  const handleIncrement = () => {
    dispatch(
      updateQuantity({
        cartItemId: item.cartItemId,
        quantity: item.quantity + 1,
      })
    );
  };

  const handleDecrement = () => {
    if (item.quantity > 1) {
      dispatch(
        updateQuantity({
          cartItemId: item.cartItemId,
          quantity: item.quantity - 1,
        })
      );
    } else {
      dispatch(removeFromCart(item.cartItemId));
    }
  };

  const handleRemove = () => {
    dispatch(removeFromCart(item.cartItemId));
  };

  return (
    <div className="flex items-center space-x-3 p-3 bg-white rounded-2xl border border-slate-100 shadow-xs select-none">
      <div className="w-18 h-18 rounded-xl overflow-hidden bg-[#F8F9FA] shrink-0">
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
        <div>
          <div className="flex items-start justify-between">
            <h4 className="text-xs font-bold text-slate-900 truncate pr-2">
              {item.title}
            </h4>
            <button
              onClick={handleRemove}
              className="text-slate-400 hover:text-rose-500 transition-colors p-1 cursor-pointer"
            >
              <Trash2 size={13} />
            </button>
          </div>

          <div className="flex items-center space-x-2 text-[10px] text-slate-500 mt-0.5 font-medium">
            <span>Size: {item.selectedSize}</span>
            <span>•</span>
            <span>Color: {item.selectedColor}</span>
          </div>
        </div>

        <div className="flex items-center justify-between mt-2">
          <span className="text-xs font-black text-[#F83758]">
            {formatPrice(item.price * item.quantity, currency)}
          </span>

          <div className="flex items-center space-x-2 bg-[#F3F4F6] px-2 py-1 rounded-lg">
            <button
              onClick={handleDecrement}
              className="w-5 h-5 rounded-md bg-white flex items-center justify-center text-slate-700 active:scale-90 shadow-xs cursor-pointer"
            >
              <Minus size={10} strokeWidth={2.5} />
            </button>
            <span className="text-xs font-bold text-slate-900 min-w-3 text-center">
              {item.quantity}
            </span>
            <button
              onClick={handleIncrement}
              className="w-5 h-5 rounded-md bg-white flex items-center justify-center text-slate-700 active:scale-90 shadow-xs cursor-pointer"
            >
              <Plus size={10} strokeWidth={2.5} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
