import React from 'react';
import CategoryList from '../components/home/CategoryList';
import PromoBannerSlider from '../components/home/PromoBannerSlider';
import FlashSaleSection from '../components/home/FlashSaleSection';
import SpecialOffersCard from '../components/home/SpecialOffersCard';
import FlatAndHeelsBanner from '../components/home/FlatAndHeelsBanner';
import TrendingProductsSection from '../components/home/TrendingProductsSection';
import NewArrivalsBanner from '../components/home/NewArrivalsBanner';
import SponsoredSection from '../components/home/SponsoredSection';

export const HomeScreen = ({ onSelectProduct }) => {
  return (
    <div className="space-y-4 px-4 py-3 select-none animate-fade-in bg-white pb-6">
      <CategoryList />

      <PromoBannerSlider />

      <FlashSaleSection onSelectProduct={onSelectProduct} />

      <SpecialOffersCard />

      <FlatAndHeelsBanner />

      <TrendingProductsSection onSelectProduct={onSelectProduct} />

      <NewArrivalsBanner />

      <SponsoredSection />
    </div>
  );
};

export default HomeScreen;
