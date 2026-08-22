import React from 'react';
import { useDispatch } from 'react-redux';
import { Check, Truck, Package, Clock, ShieldCheck, MapPin, FastForward } from 'lucide-react';
import { advanceTrackingStep } from '../../store/slices/ordersSlice';

const TRACKING_STEPS = [
  { step: 0, title: 'Order Placed', desc: 'Received order request', icon: Clock },
  { step: 1, title: 'Payment Confirmed', desc: 'Payment verified and processing', icon: ShieldCheck },
  { step: 2, title: 'Shipped & In Transit', desc: 'Courier picked up package', icon: Package },
  { step: 3, title: 'Out for Delivery', desc: 'Driver is on the way', icon: Truck },
  { step: 4, title: 'Delivered', desc: 'Package delivered to recipient', icon: MapPin },
];

export const OrderTracker = ({ order }) => {
  const dispatch = useDispatch();
  const currentStep = order?.trackingStep ?? 1;
  const isCancelled = order?.status === 'Cancelled';

  const handleSimulateProgress = () => {
    if (order?.id) {
      dispatch(advanceTrackingStep(order.id));
    }
  };

  return (
    <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-xs select-none">
      <div className="flex items-center justify-between mb-3">
        <div>
          <span className="text-[9px] font-bold uppercase tracking-wider text-[#F83758]">
            Live Courier Tracking
          </span>
          <h4 className="text-xs font-bold text-slate-900">
            {order.id}
          </h4>
        </div>

        <div className="text-right">
          <span className="text-[10px] font-semibold text-slate-500 block">
            {order.carrier}
          </span>
        </div>
      </div>

      {isCancelled ? (
        <div className="p-2.5 bg-rose-50 border border-rose-200 rounded-xl text-center">
          <span className="text-xs font-bold text-rose-600">
            This order has been cancelled.
          </span>
        </div>
      ) : (
        <div className="relative pl-5 space-y-4 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
          {TRACKING_STEPS.map((item) => {
            const isCompleted = currentStep >= item.step;
            const isCurrent = currentStep === item.step;

            return (
              <div key={item.step} className="relative flex items-start space-x-2.5">
                <div
                  className={`absolute -left-5 w-4 h-4 rounded-full flex items-center justify-center transition-all ${
                    isCompleted
                      ? 'bg-[#F83758] text-white ring-2 ring-rose-50'
                      : 'bg-slate-200 text-slate-400'
                  } ${isCurrent ? 'animate-pulse' : ''}`}
                >
                  {isCompleted ? <Check size={9} strokeWidth={3} /> : <div className="w-1 h-1 rounded-full bg-slate-400"></div>}
                </div>

                <div className="flex-1 -mt-0.5">
                  <div className="flex items-center space-x-1">
                    <h5
                      className={`text-xs font-bold ${
                        isCompleted
                          ? 'text-slate-900'
                          : 'text-slate-400'
                      }`}
                    >
                      {item.title}
                    </h5>
                    {isCurrent && (
                      <span className="px-1 py-0.2 bg-rose-100 text-[#F83758] text-[8px] font-extrabold rounded">
                        Active
                      </span>
                    )}
                  </div>
                  <p
                    className={`text-[10px] ${
                      isCompleted
                        ? 'text-slate-500'
                        : 'text-slate-400'
                    }`}
                  >
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {!isCancelled && currentStep < 4 && (
        <button
          onClick={handleSimulateProgress}
          className="mt-4 w-full py-1.5 px-3 rounded-xl bg-slate-100 hover:bg-rose-50 text-[#F83758] text-[10px] font-bold flex items-center justify-center space-x-1 cursor-pointer border border-dashed border-rose-200"
        >
          <FastForward size={12} />
          <span>Advance Delivery Milestone (Demo)</span>
        </button>
      )}
    </div>
  );
};

export default OrderTracker;
