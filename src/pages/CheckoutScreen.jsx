import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  ChevronLeft,
  MapPin,
  Truck,
  CreditCard,
  Plus,
  Zap,
} from 'lucide-react';
import {
  selectCartSubtotal,
  selectCartDiscount,
  selectCartTax,
  selectCartTotal,
  setShippingMethod,
  clearCart,
} from '../store/slices/cartSlice';
import { selectCurrentAddress, selectAddress, addAddress } from '../store/slices/addressesSlice';
import { placeOrder } from '../store/slices/ordersSlice';
import { showToast } from '../store/slices/uiSlice';
import { SHIPPING_OPTIONS } from '../services/mockData';
import { formatPrice } from '../utils/formatters';
import OrderSuccessModal from '../components/checkout/OrderSuccessModal';

export const CheckoutScreen = ({ onBack }) => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const currency = useSelector((state) => state.ui.currency);
  const subtotal = useSelector(selectCartSubtotal);
  const discount = useSelector(selectCartDiscount);
  const tax = useSelector(selectCartTax);
  const total = useSelector(selectCartTotal);
  const selectedShipping = useSelector((state) => state.cart.selectedShipping);
  const addresses = useSelector((state) => state.addresses.addresses);
  const currentAddress = useSelector(selectCurrentAddress);

  const [paymentMethod, setPaymentMethod] = useState('card');
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [cardHolder, setCardHolder] = useState('Alex Johnson');
  const [showAddAddressModal, setShowAddAddressModal] = useState(false);
  const [newStreet, setNewStreet] = useState('');
  const [newCity, setNewCity] = useState('');
  const [placedOrder, setPlacedOrder] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleAddNewAddress = (e) => {
    e.preventDefault();
    if (!newStreet || !newCity) return;
    dispatch(
      addAddress({
        label: 'Other',
        name: cardHolder,
        phone: '+1 (555) 000-0000',
        street: newStreet,
        city: newCity,
        state: 'NY',
        zip: '10001',
        country: 'United States',
        isDefault: true,
      })
    );
    setShowAddAddressModal(false);
    dispatch(showToast({ message: 'Address saved & set as default! 📍', type: 'success' }));
  };

  const handlePlaceOrder = () => {
    if (cartItems.length === 0) {
      dispatch(showToast({ message: 'Cart is empty!', type: 'error' }));
      return;
    }

    setIsProcessing(true);
    setTimeout(() => {
      const paymentLabel =
        paymentMethod === 'card'
          ? `Visa (•••• ${cardNumber.slice(-4)})`
          : paymentMethod === 'apple'
          ? 'Apple Pay'
          : paymentMethod === 'paypal'
          ? 'PayPal'
          : 'Cash on Delivery';

      const orderPayload = {
        items: [...cartItems],
        subtotal,
        shippingFee: selectedShipping?.price || 0,
        discount,
        tax,
        total,
        address: currentAddress,
        paymentMethod: paymentLabel,
      };

      dispatch(placeOrder(orderPayload));
      dispatch(clearCart());
      setIsProcessing(false);
      setPlacedOrder(orderPayload);
      dispatch(showToast({ message: 'Order placed successfully! 🚀', type: 'success' }));
    }, 1000);
  };

  return (
    <div className="space-y-4 px-4 py-3 select-none animate-fade-in bg-white pb-6">
      <div className="flex items-center justify-between pb-2 border-b border-slate-100">
        <button
          onClick={onBack}
          className="p-1 rounded-full text-slate-700 hover:text-[#F83758] transition-colors cursor-pointer"
        >
          <ChevronLeft size={22} />
        </button>

        <h1 className="text-base font-black text-slate-900">
          Checkout
        </h1>

        <div className="w-6"></div>
      </div>

      <div className="space-y-4">
        <section className="p-4 bg-white rounded-2xl border border-slate-100 shadow-xs space-y-2.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-1.5 text-xs font-extrabold text-slate-900">
              <MapPin size={15} className="text-[#F83758]" />
              <span>Delivery Address</span>
            </div>
            <button
              onClick={() => setShowAddAddressModal(true)}
              className="text-[11px] font-bold text-[#F83758] flex items-center space-x-0.5 cursor-pointer"
            >
              <Plus size={12} />
              <span>Change</span>
            </button>
          </div>

          <div className="space-y-2">
            {addresses.slice(0, 2).map((addr) => {
              const isSelected = currentAddress?.id === addr.id;
              return (
                <div
                  key={addr.id}
                  onClick={() => dispatch(selectAddress(addr.id))}
                  className={`p-3 rounded-xl border transition-all cursor-pointer flex items-start space-x-2.5 ${
                    isSelected
                      ? 'border-[#F83758] bg-rose-50/30'
                      : 'border-slate-200 bg-white'
                  }`}
                >
                  <div
                    className={`w-3.5 h-3.5 rounded-full mt-0.5 border flex items-center justify-center ${
                      isSelected
                        ? 'border-[#F83758] bg-[#F83758]'
                        : 'border-slate-400'
                    }`}
                  >
                    {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-white"></div>}
                  </div>

                  <div className="flex-1 text-xs">
                    <div className="flex items-center space-x-1.5">
                      <span className="font-bold text-slate-900">
                        {addr.name}
                      </span>
                      <span className="text-[9px] bg-slate-100 px-1 py-0.5 rounded font-bold text-slate-600">
                        {addr.label}
                      </span>
                    </div>
                    <p className="text-slate-500 text-[11px] mt-0.5">
                      {addr.street}, {addr.city}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="p-4 bg-white rounded-2xl border border-slate-100 shadow-xs space-y-2.5">
          <div className="flex items-center space-x-1.5 text-xs font-extrabold text-slate-900">
            <Truck size={15} className="text-[#F83758]" />
            <span>Delivery Method</span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {SHIPPING_OPTIONS.slice(0, 2).map((option) => {
              const isSelected = selectedShipping?.id === option.id;
              return (
                <div
                  key={option.id}
                  onClick={() => dispatch(setShippingMethod(option))}
                  className={`p-2.5 rounded-xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'border-[#F83758] bg-rose-50/30'
                      : 'border-slate-200 bg-white'
                  }`}
                >
                  <div className="flex justify-between items-center text-xs font-bold text-slate-900">
                    <span>{option.name}</span>
                    <span className="text-[#F83758] text-[11px]">
                      {option.price === 0 ? 'FREE' : formatPrice(option.price, currency)}
                    </span>
                  </div>
                  <span className="text-[10px] text-slate-400 block mt-0.5">{option.days}</span>
                </div>
              );
            })}
          </div>
        </section>

        <section className="p-4 bg-white rounded-2xl border border-slate-100 shadow-xs space-y-3">
          <div className="flex items-center space-x-1.5 text-xs font-extrabold text-slate-900">
            <CreditCard size={15} className="text-[#F83758]" />
            <span>Payment</span>
          </div>

          <div className="grid grid-cols-4 gap-2">
            {[
              { id: 'card', label: 'Card', icon: '💳' },
              { id: 'apple', label: 'Apple', icon: '' },
              { id: 'paypal', label: 'PayPal', icon: '🅿️' },
              { id: 'cod', label: 'COD', icon: '💵' },
            ].map((method) => (
              <button
                key={method.id}
                type="button"
                onClick={() => setPaymentMethod(method.id)}
                className={`py-2 px-1 rounded-xl border text-[11px] font-bold flex flex-col items-center justify-center space-y-0.5 transition-all cursor-pointer ${
                  paymentMethod === method.id
                    ? 'border-[#F83758] bg-[#F83758] text-white'
                    : 'border-slate-200 bg-white text-slate-700'
                }`}
              >
                <span className="text-sm">{method.icon}</span>
                <span>{method.label}</span>
              </button>
            ))}
          </div>

          {paymentMethod === 'card' && (
            <div className="space-y-2 text-xs pt-1">
              <input
                type="text"
                value={cardNumber}
                onChange={(e) => setCardNumber(e.target.value)}
                placeholder="Card Number"
                className="w-full px-3 py-2 bg-[#F3F4F6] border border-slate-200 rounded-xl text-slate-900 outline-none font-mono text-xs focus:border-[#F83758]"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={cardExpiry}
                  onChange={(e) => setCardExpiry(e.target.value)}
                  placeholder="MM/YY"
                  className="w-full px-3 py-2 bg-[#F3F4F6] border border-slate-200 rounded-xl text-slate-900 outline-none font-mono text-xs focus:border-[#F83758]"
                />
                <input
                  type="text"
                  value={cardHolder}
                  onChange={(e) => setCardHolder(e.target.value)}
                  placeholder="Card Holder"
                  className="w-full px-3 py-2 bg-[#F3F4F6] border border-slate-200 rounded-xl text-slate-900 outline-none text-xs focus:border-[#F83758]"
                />
              </div>
            </div>
          )}
        </section>

        <div className="p-4 bg-[#FAFAFA] rounded-2xl border border-slate-100 space-y-2 text-xs">
          <div className="flex justify-between text-slate-600">
            <span>Order Subtotal</span>
            <span className="font-bold text-slate-900">
              {formatPrice(subtotal, currency)}
            </span>
          </div>

          {discount > 0 && (
            <div className="flex justify-between text-emerald-600 font-bold">
              <span>Coupon Savings</span>
              <span>-{formatPrice(discount, currency)}</span>
            </div>
          )}

          <div className="flex justify-between text-slate-600">
            <span>Shipping</span>
            <span className="font-bold text-slate-900">
              {selectedShipping?.price === 0 ? 'Free' : formatPrice(selectedShipping?.price || 0, currency)}
            </span>
          </div>

          <div className="pt-2 border-t border-slate-200 flex justify-between items-baseline">
            <span className="text-sm font-black text-slate-900">
              Total
            </span>
            <span className="text-lg font-black text-[#F83758]">
              {formatPrice(total, currency)}
            </span>
          </div>

          <button
            onClick={handlePlaceOrder}
            disabled={isProcessing}
            className="w-full mt-2 py-3.5 rounded-xl bg-[#F83758] hover:bg-[#EB3054] active:scale-98 text-white text-xs font-extrabold shadow-md shadow-rose-500/25 flex items-center justify-center space-x-1.5 transition-all cursor-pointer disabled:opacity-50"
          >
            {isProcessing ? (
              <span>Processing...</span>
            ) : (
              <>
                <Zap size={15} className="fill-white" />
                <span>Pay Now</span>
              </>
            )}
          </button>
        </div>
      </div>

      {showAddAddressModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-xs bg-white rounded-2xl p-4 shadow-2xl border border-slate-100">
            <h3 className="text-sm font-bold text-slate-900 mb-2">
              New Address
            </h3>
            <form onSubmit={handleAddNewAddress} className="space-y-2 text-xs">
              <input
                type="text"
                required
                placeholder="Street"
                value={newStreet}
                onChange={(e) => setNewStreet(e.target.value)}
                className="w-full px-3 py-2 bg-[#F3F4F6] border border-slate-200 rounded-xl outline-none focus:border-[#F83758]"
              />
              <input
                type="text"
                required
                placeholder="City"
                value={newCity}
                onChange={(e) => setNewCity(e.target.value)}
                className="w-full px-3 py-2 bg-[#F3F4F6] border border-slate-200 rounded-xl outline-none focus:border-[#F83758]"
              />
              <div className="flex space-x-2 pt-1">
                <button
                  type="button"
                  onClick={() => setShowAddAddressModal(false)}
                  className="flex-1 py-2 rounded-xl bg-slate-100 font-semibold text-slate-700 text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 rounded-xl bg-[#F83758] text-white font-bold text-xs"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {placedOrder && (
        <OrderSuccessModal
          order={placedOrder}
          onClose={() => setPlacedOrder(null)}
        />
      )}
    </div>
  );
};

export default CheckoutScreen;
