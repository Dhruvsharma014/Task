import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { User, Lock, Eye, EyeOff, Sparkles } from 'lucide-react';
import { login, signup, demoLogin, clearAuthError } from '../store/slices/authSlice';
import { showToast } from '../store/slices/uiSlice';
import ForgotPasswordScreen from './ForgotPasswordScreen';

export const AuthScreen = ({ onSuccess }) => {
  const dispatch = useDispatch();
  const { isLoading, error } = useSelector((state) => state.auth);

  const [authView, setAuthView] = useState('signin');
  const [usernameOrEmail, setUsernameOrEmail] = useState('alex.johnson@example.com');
  const [password, setPassword] = useState('password123');
  const [confirmPassword, setConfirmPassword] = useState('password123');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(clearAuthError());

    if (authView === 'signin') {
      dispatch(login({ email: usernameOrEmail, password }));
      dispatch(showToast({ message: 'Welcome back to Stylish! 👋', type: 'success' }));
      if (onSuccess) onSuccess();
    } else if (authView === 'signup') {
      if (password !== confirmPassword) {
        dispatch(showToast({ message: 'Passwords do not match!', type: 'error' }));
        return;
      }
      dispatch(signup({ name: usernameOrEmail.split('@')[0], email: usernameOrEmail, password }));
      dispatch(showToast({ message: 'Account created! Welcome to Stylish 🎉', type: 'success' }));
      if (onSuccess) onSuccess();
    }
  };

  const handleDemoAccess = () => {
    dispatch(demoLogin());
    dispatch(showToast({ message: 'Logged in as Demo User (Alex Johnson)! ✨', type: 'success' }));
    if (onSuccess) onSuccess();
  };

  if (authView === 'forgot') {
    return (
      <ForgotPasswordScreen
        onBack={() => setAuthView('signin')}
        onSubmitSuccess={() => setAuthView('signin')}
      />
    );
  }

  return (
    <div className="relative w-full h-full flex-1 min-h-[580px] flex flex-col justify-between bg-white px-5 py-3 select-none animate-fade-in font-sans">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight mb-4">
          {authView === 'signin' ? (
            <>
              Welcome<br />Back!
            </>
          ) : (
            <>
              Create an<br />account
            </>
          )}
        </h1>

        <button
          type="button"
          onClick={handleDemoAccess}
          className="w-full mb-4 py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-rose-50 text-slate-700 hover:text-[#F83758] border border-dashed border-slate-300 text-xs font-bold flex items-center justify-center space-x-1.5 transition-all cursor-pointer"
        >
          <Sparkles size={14} className="text-amber-500" />
          <span>Quick 1-Click Demo Login</span>
        </button>

        {error && (
          <div className="mb-3 p-2.5 bg-rose-50 border border-rose-200 text-rose-600 text-xs rounded-xl font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
              <User size={16} />
            </div>
            <input
              type="text"
              required
              value={usernameOrEmail}
              onChange={(e) => setUsernameOrEmail(e.target.value)}
              placeholder="Username or Email"
              className="w-full pl-11 pr-4 py-3 bg-[#F3F4F6] border border-[#D1D5DB] rounded-xl text-xs font-medium text-slate-900 placeholder-slate-500 outline-none focus:ring-2 focus:ring-[#F83758] focus:bg-white transition-all"
            />
          </div>

          <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
              <Lock size={16} />
            </div>
            <input
              type={showPassword ? 'text' : 'password'}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full pl-11 pr-10 py-3 bg-[#F3F4F6] border border-[#D1D5DB] rounded-xl text-xs font-medium text-slate-900 placeholder-slate-500 outline-none focus:ring-2 focus:ring-[#F83758] focus:bg-white transition-all"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>

          {authView === 'signup' && (
            <div className="relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
                <Lock size={16} />
              </div>
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="ConfirmPassword"
                className="w-full pl-11 pr-10 py-3 bg-[#F3F4F6] border border-[#D1D5DB] rounded-xl text-xs font-medium text-slate-900 placeholder-slate-500 outline-none focus:ring-2 focus:ring-[#F83758] focus:bg-white transition-all"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          )}

          {authView === 'signin' && (
            <div className="text-right pt-0.5">
              <button
                type="button"
                onClick={() => setAuthView('forgot')}
                className="text-xs font-semibold text-[#F83758] hover:underline cursor-pointer"
              >
                Forgot Password?
              </button>
            </div>
          )}

          {authView === 'signup' && (
            <p className="text-[10px] text-slate-500 leading-relaxed pt-0.5">
              By clicking the <span className="text-[#F83758] font-bold">Register</span> button, you agree to the public offer
            </p>
          )}

          <div className="pt-1">
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 px-6 rounded-xl bg-[#F83758] hover:bg-[#EB3054] active:scale-98 text-white text-xs sm:text-sm font-bold shadow-md shadow-rose-500/25 transition-all cursor-pointer disabled:opacity-50"
            >
              {isLoading
                ? 'Please wait...'
                : authView === 'signin'
                ? 'Login'
                : 'Create Account'}
            </button>
          </div>
        </form>

        <div className="my-4 text-center">
          <span className="text-[11px] text-slate-500 font-medium">
            - OR Continue with -
          </span>
        </div>

        <div className="flex items-center justify-center space-x-3">
          <button
            type="button"
            onClick={handleDemoAccess}
            className="w-11 h-11 rounded-full border border-[#F83758] bg-rose-50/50 hover:bg-rose-100 flex items-center justify-center transition-all cursor-pointer active:scale-95"
            title="Google"
          >
            <svg width="18" height="18" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
          </button>

          <button
            type="button"
            onClick={handleDemoAccess}
            className="w-11 h-11 rounded-full border border-[#F83758] bg-rose-50/50 hover:bg-rose-100 flex items-center justify-center transition-all cursor-pointer active:scale-95"
            title="Apple"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-slate-900">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.85c.66-.82 1.11-1.95.99-3.09-1 .04-2.16.68-2.84 1.48-.6.69-1.12 1.83-.98 2.95 1.11.08 2.2-.55 2.83-1.34z"/>
            </svg>
          </button>

          <button
            type="button"
            onClick={handleDemoAccess}
            className="w-11 h-11 rounded-full border border-[#F83758] bg-rose-50/50 hover:bg-rose-100 flex items-center justify-center transition-all cursor-pointer active:scale-95"
            title="Facebook"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="#1877F2">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
            </svg>
          </button>
        </div>
      </div>

      <div className="mt-4 text-center text-xs text-slate-700 font-medium pb-1">
        {authView === 'signin' ? (
          <span>
            Create An Account{' '}
            <button
              type="button"
              onClick={() => setAuthView('signup')}
              className="font-bold text-[#F83758] hover:underline cursor-pointer"
            >
              Sign Up
            </button>
          </span>
        ) : (
          <span>
            I Already Have an Account{' '}
            <button
              type="button"
              onClick={() => setAuthView('signin')}
              className="font-bold text-[#F83758] hover:underline cursor-pointer"
            >
              Login
            </button>
          </span>
        )}
      </div>
    </div>
  );
};

export default AuthScreen;
