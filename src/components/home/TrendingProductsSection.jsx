import React from 'react';
import { useDispatch } from 'react-redux';
import { Calendar, ArrowRight, ChevronRight, Star } from 'lucide-react';
import { TRENDING_PRODUCTS } from '../../services/mockData';
import { setActiveTab } from '../../store/slices/uiSlice';

export const TrendingProductsSection = ({ onSelectProduct }) => {
  const dispatch = useDispatch();

  return (
    <section className="space-y-2.5 select-none bg-white">
      <div className="bg-[#FD6E8A] rounded-xl p-3 text-white flex items-center justify-between shadow-xs">
        <div>
          <h3 className="text-sm font-extrabold tracking-tight">
            Trending Products
          </h3>
          <div className="flex items-center space-x-1 text-[11px] text-white/90 mt-0.5">
            <Calendar size={12} />
            <span>Last Date 29/02/22</span>
          </div>
        </div>

        <button
          onClick={() => dispatch(setActiveTab('explore'))}
          className="px-2.5 py-1 rounded-lg border border-white text-[11px] font-bold hover:bg-white hover:text-[#FD6E8A] active:scale-95 transition-all cursor-pointer flex items-center space-x-1"
        >
          <span>View all</span>
          <ArrowRight size={11} />
        </button>
      </div>

      <div className="relative">
        <div className="flex space-x-2.5 overflow-x-auto no-scrollbar py-1">
          {TRENDING_PRODUCTS.map((product) => (
            <div
              key={product.id}
              onClick={() => onSelectProduct && onSelectProduct(product)}
              className="w-38 shrink-0 bg-white rounded-2xl p-2 border border-slate-100 shadow-xs hover:border-rose-100 transition-all cursor-pointer flex flex-col justify-between"
            >
              <div className="w-full aspect-square rounded-xl overflow-hidden bg-[#F8F9FA] mb-1.5">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-0.5">
                <h4 className="text-xs font-bold text-slate-900 line-clamp-1">
                  {product.title}
                </h4>
                <p className="text-[10px] text-slate-400 line-clamp-1">
                  {product.description}
                </p>

                <div className="flex items-baseline space-x-1 pt-0.5">
                  <span className="text-xs font-black text-slate-900">
                    ₹{product.price}
                  </span>
                  <span className="text-[10px] text-slate-400 line-through">
                    ₹{product.originalPrice}
                  </span>
                  <span className="text-[10px] text-rose-500 font-bold">
                    {product.discountPercent}% off
                  </span>
                </div>

                <div className="flex items-center space-x-1 pt-0.5">
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={10} className="fill-amber-400" />
                    ))}
                  </div>
                  <span className="text-[9px] text-slate-400 font-medium">
                    {product.reviewCount}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={() => dispatch(setActiveTab('explore'))}
          className="absolute -right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-slate-800/60 hover:bg-slate-800 text-white flex items-center justify-center shadow-lg backdrop-blur-xs transition-all cursor-pointer"
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </section>
  );
};

export default TrendingProductsSection;
