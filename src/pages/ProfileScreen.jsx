import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { ChevronLeft, ChevronDown, Edit2 } from 'lucide-react';
import { showToast, setActiveTab } from '../store/slices/uiSlice';

export const ProfileScreen = ({ onBack }) => {
  const dispatch = useDispatch();

  const [email, setEmail] = useState('aashifa@gmail.com');
  const [password, setPassword] = useState('password123456');
  const [pincode, setPincode] = useState('450116');
  const [address, setAddress] = useState("216 St Paul's Rd,");
  const [city, setCity] = useState('London');
  const [state, setState] = useState('N1 2LL,');
  const [country, setCountry] = useState('United Kingdom');
  const [bankAccount, setBankAccount] = useState('204356XXXXXXX');
  const [accountHolder, setAccountHolder] = useState('Abhiraj Sisodiya');
  const [ifscCode, setIfscCode] = useState('SBIN00428');

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      dispatch(setActiveTab('home'));
    }
  };

  const handleSave = (e) => {
    e.preventDefault();
    dispatch(showToast({ message: 'Profile details saved successfully! ✨', type: 'success' }));
  };

  const handleChangePassword = () => {
    dispatch(showToast({ message: 'Password reset link sent to your email ✉️', type: 'info' }));
  };

  return (
    <div className="space-y-4 px-4 py-3 select-none animate-fade-in bg-white pb-8 font-sans">
      <div className="flex items-center justify-between pb-1">
        <button
          onClick={handleBack}
          className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-slate-800 active:scale-95 transition-transform cursor-pointer"
        >
          <ChevronLeft size={20} />
        </button>

        <h1 className="text-base font-extrabold text-slate-900">
          Profile
        </h1>

        <div className="w-9"></div>
      </div>

      <div className="flex justify-center my-2">
        <div className="relative">
          <div className="w-20 h-20 rounded-full overflow-hidden bg-[#E26161] flex items-center justify-center border-2 border-white shadow-sm">
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"
              alt="User Avatar"
              className="w-full h-full object-cover"
            />
          </div>
          <button
            type="button"
            className="absolute bottom-0 right-0 w-6 h-6 rounded-full bg-[#4392F9] text-white flex items-center justify-center border-2 border-white shadow-xs cursor-pointer active:scale-90"
            title="Edit photo"
          >
            <Edit2 size={11} strokeWidth={2.5} />
          </button>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-4 text-xs">
        <div className="space-y-2.5">
          <h2 className="text-sm font-black text-slate-900">
            Personal Details
          </h2>

          <div className="space-y-1">
            <label className="text-[11px] font-semibold text-slate-600">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2.5 bg-white border border-slate-300 rounded-xl text-xs font-medium text-slate-900 outline-none focus:border-[#F83758] transition-colors"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[11px] font-semibold text-slate-600">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2.5 bg-white border border-slate-300 rounded-xl text-xs font-medium text-slate-900 outline-none focus:border-[#F83758] transition-colors tracking-widest"
            />
            <div className="text-right pt-0.5">
              <button
                type="button"
                onClick={handleChangePassword}
                className="text-[11px] font-bold text-[#F83758] hover:underline cursor-pointer"
              >
                Change Password
              </button>
            </div>
          </div>
        </div>

        <div className="pt-2 border-t border-slate-100 space-y-2.5">
          <h2 className="text-sm font-black text-slate-900">
            Business Address Details
          </h2>

          <div className="space-y-1">
            <label className="text-[11px] font-semibold text-slate-600">
              Pincode
            </label>
            <input
              type="text"
              value={pincode}
              onChange={(e) => setPincode(e.target.value)}
              className="w-full px-3 py-2.5 bg-white border border-slate-300 rounded-xl text-xs font-medium text-slate-900 outline-none focus:border-[#F83758] transition-colors"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[11px] font-semibold text-slate-600">
              Address
            </label>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full px-3 py-2.5 bg-white border border-slate-300 rounded-xl text-xs font-medium text-slate-900 outline-none focus:border-[#F83758] transition-colors"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[11px] font-semibold text-slate-600">
              City
            </label>
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full px-3 py-2.5 bg-white border border-slate-300 rounded-xl text-xs font-medium text-slate-900 outline-none focus:border-[#F83758] transition-colors"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[11px] font-semibold text-slate-600">
              State
            </label>
            <div className="relative">
              <select
                value={state}
                onChange={(e) => setState(e.target.value)}
                className="w-full px-3 py-2.5 bg-white border border-slate-300 rounded-xl text-xs font-medium text-slate-900 outline-none focus:border-[#F83758] appearance-none cursor-pointer"
              >
                <option value="N1 2LL,">N1 2LL,</option>
                <option value="Maharashtra">Maharashtra</option>
                <option value="California">California</option>
                <option value="New York">New York</option>
              </select>
              <ChevronDown
                size={16}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[11px] font-semibold text-slate-600">
              Country
            </label>
            <input
              type="text"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="w-full px-3 py-2.5 bg-white border border-slate-300 rounded-xl text-xs font-medium text-slate-900 outline-none focus:border-[#F83758] transition-colors"
            />
          </div>
        </div>

        <div className="pt-2 border-t border-slate-100 space-y-2.5">
          <h2 className="text-sm font-black text-slate-900">
            Bank Account Details
          </h2>

          <div className="space-y-1">
            <label className="text-[11px] font-semibold text-slate-600">
              Bank Account Number
            </label>
            <input
              type="text"
              value={bankAccount}
              onChange={(e) => setBankAccount(e.target.value)}
              className="w-full px-3 py-2.5 bg-white border border-slate-300 rounded-xl text-xs font-medium text-slate-900 outline-none focus:border-[#F83758] transition-colors"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[11px] font-semibold text-slate-600">
              Account Holder's Name
            </label>
            <input
              type="text"
              value={accountHolder}
              onChange={(e) => setAccountHolder(e.target.value)}
              className="w-full px-3 py-2.5 bg-white border border-slate-300 rounded-xl text-xs font-medium text-slate-900 outline-none focus:border-[#F83758] transition-colors"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[11px] font-semibold text-slate-600">
              IFSC Code
            </label>
            <input
              type="text"
              value={ifscCode}
              onChange={(e) => setIfscCode(e.target.value)}
              className="w-full px-3 py-2.5 bg-white border border-slate-300 rounded-xl text-xs font-medium text-slate-900 outline-none focus:border-[#F83758] transition-colors uppercase"
            />
          </div>
        </div>

        <div className="pt-3">
          <button
            type="submit"
            className="w-full py-3.5 px-6 rounded-xl bg-[#F83758] hover:bg-[#EB3054] active:scale-98 text-white text-xs sm:text-sm font-bold shadow-md shadow-rose-500/25 transition-all cursor-pointer"
          >
            Save
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProfileScreen;
