import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import Header from './components/common/Header';
import BottomNav from './components/common/BottomNav';
import StatusBar from './components/common/StatusBar';
import Toast from './components/common/Toast';
import AccountDrawer from './components/common/AccountDrawer';
import SplashScreen from './pages/SplashScreen';
import OnboardingScreen from './pages/OnboardingScreen';
import AuthScreen from './pages/AuthScreen';
import GetStartedScreen from './pages/GetStartedScreen';
import HomeScreen from './pages/HomeScreen';
import ExploreScreen from './pages/ExploreScreen';
import ProductDetailScreen from './pages/ProductDetailScreen';
import CartScreen from './pages/CartScreen';
import CheckoutScreen from './pages/CheckoutScreen';
import WishlistScreen from './pages/WishlistScreen';
import OrdersScreen from './pages/OrdersScreen';
import NotificationsScreen from './pages/NotificationsScreen';
import ProfileScreen from './pages/ProfileScreen';
import { setActiveTab } from './store/slices/uiSlice';
import { resetOnboarding } from './store/slices/authSlice';

export function App() {
  const dispatch = useDispatch();
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const activeTab = useSelector((state) => state.ui.activeTab);

  const [currentScreen, setCurrentScreen] = useState('splash');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isAccountDrawerOpen, setIsAccountDrawerOpen] = useState(false);

  const handleSplashFinish = () => {
    setCurrentScreen('onboarding');
  };

  const handleOnboardingComplete = () => {
    setCurrentScreen('auth');
  };

  const handleAuthSuccess = () => {
    setCurrentScreen('getstarted');
  };

  const handleGetStartedFinish = () => {
    setCurrentScreen('main');
  };

  const handleSelectProduct = (product) => {
    setSelectedProduct(product);
    setCurrentScreen('pdp');
  };

  const handleBackFromPDP = () => {
    setSelectedProduct(null);
    setCurrentScreen('main');
  };

  const handleProceedToCheckout = () => {
    setCurrentScreen('checkout');
  };

  const handleBackFromCheckout = () => {
    setCurrentScreen('main');
    dispatch(setActiveTab('cart'));
  };

  const handleOpenNotifications = () => {
    setCurrentScreen('notifications');
  };

  const handleBackFromNotifications = () => {
    setCurrentScreen('main');
  };

  const handleOpenProfileScreen = () => {
    setCurrentScreen('profile');
  };

  const handleBackFromProfile = () => {
    setCurrentScreen('main');
  };

  const handleRestartOnboarding = () => {
    dispatch(resetOnboarding());
    setCurrentScreen('onboarding');
  };

  const renderCurrentContent = () => {
    if (currentScreen === 'splash') {
      return <SplashScreen onFinish={handleSplashFinish} />;
    }

    if (currentScreen === 'onboarding') {
      return <OnboardingScreen onComplete={handleOnboardingComplete} />;
    }

    if (currentScreen === 'auth' || (!isAuthenticated && currentScreen !== 'getstarted')) {
      return <AuthScreen onSuccess={handleAuthSuccess} />;
    }

    if (currentScreen === 'getstarted') {
      return <GetStartedScreen onGetStarted={handleGetStartedFinish} />;
    }

    if (currentScreen === 'profile') {
      return <ProfileScreen onBack={handleBackFromProfile} />;
    }

    if (currentScreen === 'pdp' && selectedProduct) {
      return (
        <ProductDetailScreen
          product={selectedProduct}
          onBack={handleBackFromPDP}
          onSelectProduct={handleSelectProduct}
          onInstantCheckout={handleProceedToCheckout}
        />
      );
    }

    if (currentScreen === 'checkout') {
      return <CheckoutScreen onBack={handleBackFromCheckout} />;
    }

    if (currentScreen === 'notifications') {
      return <NotificationsScreen onBack={handleBackFromNotifications} />;
    }

    switch (activeTab) {
      case 'home':
        return (
          <HomeScreen
            onSelectProduct={handleSelectProduct}
            onOpenNotifications={handleOpenNotifications}
          />
        );
      case 'explore':
        return <ExploreScreen onSelectProduct={handleSelectProduct} />;
      case 'cart':
        return <CartScreen onProceedToCheckout={handleProceedToCheckout} />;
      case 'wishlist':
        return <WishlistScreen onSelectProduct={handleSelectProduct} />;
      case 'orders':
        return <OrdersScreen />;
      case 'profile':
        return <ProfileScreen onBack={handleBackFromProfile} />;
      default:
        return (
          <HomeScreen
            onSelectProduct={handleSelectProduct}
            onOpenNotifications={handleOpenNotifications}
          />
        );
    }
  };

  return (
    <div className="h-screen max-h-screen w-screen bg-[#E5E7EB] p-2 sm:p-4 flex justify-center items-center font-sans select-none overflow-hidden">
      <div className="w-full sm:w-[350px] h-full sm:h-[680px] max-h-[92vh] bg-white sm:rounded-[36px] sm:shadow-[0_15px_45px_rgba(0,0,0,0.2)] sm:border-[4px] sm:border-slate-900 overflow-hidden flex flex-col relative">
        <StatusBar />
        <Toast />

        <AccountDrawer
          isOpen={isAccountDrawerOpen}
          onClose={() => setIsAccountDrawerOpen(false)}
          onOpenProfile={handleOpenProfileScreen}
          onRestartOnboarding={handleRestartOnboarding}
          onLogout={() => setCurrentScreen('auth')}
        />

        {currentScreen === 'main' && (
          <Header
            onOpenNotifications={handleOpenNotifications}
            onOpenMenu={() => setIsAccountDrawerOpen(true)}
          />
        )}

        <main className="flex-1 overflow-y-auto no-scrollbar bg-white flex flex-col relative">
          {renderCurrentContent()}
        </main>

        {currentScreen === 'main' && <BottomNav />}
      </div>
    </div>
  );
}

export default App;
