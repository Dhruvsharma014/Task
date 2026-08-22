import React from 'react';
import { useDispatch } from 'react-redux';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { setActiveTab } from '../../store/slices/uiSlice';

export const OrderSuccessModal = ({ order, onClose }) => {
  const dispatch = useDispatch();

  const handleTrack = () => {
    if (onClose) onClose();
    dispatch(setActiveTab('orders'));
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 select-none animate-fade-in">
      <div className="w-full max-w-xs bg-white rounded-3xl p-5 shadow-2xl text-center space-y-4 animate-scale-up border border-slate-100">
        <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto ring-6 ring-emerald-50">
          <CheckCircle2 size={36} strokeWidth={2.5} />
        </div>

        <div className="space-y-1">
          <h3 className="text-lg font-black text-slate-900">
            Payment Successful!
          </h3>
          <p className="text-xs text-slate-500 font-medium">
            Your order has been confirmed and is being prepared.
          </p>
        </div>

        <div className="p-3 bg-[#FAFAFA] rounded-2xl text-left space-y-1 text-xs">
          <div className="flex justify-between">
            <span className="text-slate-400">Order ID:</span>
            <span className="font-bold text-slate-900">{order?.id || 'ORD-98214'}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Payment:</span>
            <span className="font-bold text-slate-900">{order?.paymentMethod || 'Visa Card'}</span>
          </div>
        </div>

        <div className="space-y-2 pt-1">
          <button
            onClick={handleTrack}
            className="w-full py-3 rounded-xl bg-[#F83758] hover:bg-[#EB3054] text-white text-xs font-bold shadow-md shadow-rose-500/25 flex items-center justify-center space-x-1.5 cursor-pointer"
          >
            <span>Track Order Status</span>
            <ArrowRight size={14} />
          </button>

          <button
            onClick={onClose}
            className="w-full py-2.5 rounded-xl text-slate-500 hover:text-slate-900 text-xs font-semibold cursor-pointer"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccessModal;
