import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  Package,
  Clock,
  CheckCircle2,
  XCircle,
  ChevronRight,
  Truck,
  X,
} from 'lucide-react';
import { cancelOrder } from '../store/slices/ordersSlice';
import { showToast, setActiveTab } from '../store/slices/uiSlice';
import { formatPrice, formatDate } from '../utils/formatters';
import OrderTracker from '../components/orders/OrderTracker';

export const OrdersScreen = () => {
  const dispatch = useDispatch();
  const orders = useSelector((state) => state.orders.orders);
  const currency = useSelector((state) => state.ui.currency);
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedOrderForTracking, setSelectedOrderForTracking] = useState(null);

  const filteredOrders = orders.filter((order) => {
    if (activeFilter === 'in-progress') return order.status === 'In Progress';
    if (activeFilter === 'delivered') return order.status === 'Delivered';
    if (activeFilter === 'cancelled') return order.status === 'Cancelled';
    return true;
  });

  const handleCancel = (orderId) => {
    dispatch(cancelOrder(orderId));
    dispatch(showToast({ message: `Order ${orderId} cancelled`, type: 'info' }));
  };

  const getStatusBadge = (status) => {
    if (status === 'Delivered') {
      return (
        <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-emerald-100 text-emerald-600">
          <CheckCircle2 size={12} />
          <span>Delivered</span>
        </span>
      );
    }
    if (status === 'In Progress') {
      return (
        <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-rose-50 text-[#F83758]">
          <Clock size={12} className="animate-spin" />
          <span>In Progress</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-slate-100 text-slate-500">
        <XCircle size={12} />
        <span>Cancelled</span>
      </span>
    );
  };

  return (
    <div className="space-y-4 px-4 py-3 select-none animate-fade-in bg-white pb-6">
      <div className="flex items-center justify-between pb-2 border-b border-slate-100">
        <h1 className="text-lg font-black text-slate-900">
          My Orders
        </h1>

        <div className="flex bg-[#F3F4F6] p-1 rounded-xl">
          {[
            { id: 'all', label: 'All' },
            { id: 'in-progress', label: 'Active' },
            { id: 'delivered', label: 'Delivered' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                activeFilter === tab.id
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-500'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {filteredOrders.length > 0 ? (
        <div className="space-y-3">
          {filteredOrders.map((order) => (
            <div
              key={order.id}
              className="bg-white rounded-2xl p-4 border border-slate-100 shadow-xs space-y-3"
            >
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-black text-slate-900 block">
                    {order.id}
                  </span>
                  <span className="text-[10px] text-slate-400 font-medium">
                    {formatDate(order.date)}
                  </span>
                </div>
                {getStatusBadge(order.status)}
              </div>

              <div className="flex items-center space-x-2 py-1 overflow-x-auto no-scrollbar">
                {order.items?.map((item, idx) => (
                  <div
                    key={idx}
                    className="w-14 h-14 rounded-xl overflow-hidden bg-[#F3F4F6] shrink-0 relative"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
                <div className="text-xs text-slate-700 font-medium pl-1 min-w-0">
                  <p className="font-bold truncate">{order.items?.[0]?.title}</p>
                  {order.items?.length > 1 && (
                    <span className="text-[10px] text-slate-400 block">
                      +{order.items.length - 1} other item(s)
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between pt-1 border-t border-slate-50">
                <div>
                  <span className="text-sm font-black text-[#F83758]">
                    {formatPrice(order.total, currency)}
                  </span>
                </div>

                <div className="flex items-center space-x-2">
                  {order.status === 'In Progress' && (
                    <button
                      onClick={() => handleCancel(order.id)}
                      className="px-3 py-1.5 rounded-lg border border-slate-200 text-slate-600 text-[11px] font-bold hover:bg-rose-50 hover:text-rose-600 transition-colors cursor-pointer"
                    >
                      Cancel
                    </button>
                  )}

                  <button
                    onClick={() => setSelectedOrderForTracking(order)}
                    className="px-3 py-1.5 rounded-xl bg-[#F83758] text-white text-[11px] font-bold flex items-center space-x-1 cursor-pointer"
                  >
                    <Truck size={12} />
                    <span>Track</span>
                    <ChevronRight size={12} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="py-16 flex flex-col items-center justify-center text-center">
          <div className="w-16 h-16 rounded-full bg-[#F3F4F6] text-slate-400 flex items-center justify-center mb-3">
            <Package size={30} />
          </div>
          <h3 className="text-sm font-bold text-slate-900">
            No orders found
          </h3>
          <button
            onClick={() => dispatch(setActiveTab('home'))}
            className="mt-4 py-2 px-5 rounded-xl bg-[#F83758] text-white text-xs font-bold shadow-md cursor-pointer"
          >
            Start Shopping
          </button>
        </div>
      )}

      {selectedOrderForTracking && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in">
          <div className="w-full max-w-sm bg-white rounded-3xl p-5 shadow-2xl border border-slate-100 space-y-3 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <h3 className="text-sm font-extrabold text-slate-900">
                Track Shipment
              </h3>
              <button
                onClick={() => setSelectedOrderForTracking(null)}
                className="p-1 rounded-full text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <OrderTracker order={selectedOrderForTracking} />

            <div className="p-3 bg-[#FAFAFA] rounded-xl text-xs space-y-0.5">
              <span className="font-bold text-slate-900 block">
                Destination Address
              </span>
              <p className="text-slate-500 text-[11px]">
                {selectedOrderForTracking.address}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrdersScreen;
