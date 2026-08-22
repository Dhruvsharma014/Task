import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Mail, ArrowLeft } from 'lucide-react';
import { showToast } from '../store/slices/uiSlice';

export const ForgotPasswordScreen = ({ onBack, onSubmitSuccess }) => {
  const dispatch = useDispatch();
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      dispatch(
        showToast({
          message: `Password reset link sent to ${email} 📩`,
          type: 'success',
        })
      );
      if (onSubmitSuccess) onSubmitSuccess();
    }, 1000);
  };

  return (
    <div className="flex-1 w-full flex flex-col justify-between bg-white px-6 py-6 max-w-md mx-auto select-none animate-fade-in font-sans">
      <div>
        <button
          type="button"
          onClick={onBack}
          className="p-1 -ml-1 text-slate-700 hover:text-[#F83758] transition-colors mb-6 cursor-pointer"
        >
          <ArrowLeft size={22} />
        </button>

        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight leading-tight mb-3">
          Forgot<br />password?
        </h1>

        <p className="text-xs text-slate-500 mb-6 leading-relaxed">
          * We will send you a message to set or reset your new password
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
              <Mail size={18} />
            </div>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="w-full pl-12 pr-4 py-3.5 bg-[#F3F4F6] border border-[#D1D5DB] rounded-xl text-xs sm:text-sm font-medium text-slate-900 placeholder-slate-500 outline-none focus:ring-2 focus:ring-[#F83758] focus:bg-white transition-all"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 px-6 rounded-xl bg-[#F83758] hover:bg-[#EB3054] active:scale-98 text-white text-base font-bold shadow-lg shadow-rose-500/25 transition-all cursor-pointer disabled:opacity-50"
          >
            {isSubmitting ? 'Sending...' : 'Submit'}
          </button>
        </form>
      </div>

      <div className="text-center text-xs text-slate-700 font-medium pb-2">
        Remember your password?{' '}
        <button
          type="button"
          onClick={onBack}
          className="font-bold text-[#F83758] hover:underline cursor-pointer"
        >
          Login
        </button>
      </div>
    </div>
  );
};

export default ForgotPasswordScreen;
