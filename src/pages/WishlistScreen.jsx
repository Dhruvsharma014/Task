import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Heart, Trash2, ArrowLeft } from 'lucide-react';
import { clearWishlist } from '../store/slices/wishlistSlice';
import { setActiveTab } from '../store/slices/uiSlice';
import ProductCard from '../components/home/ProductCard';

export const WishlistScreen = ({ onSelectProduct }) => {
  const dispatch = useDispatch();
  const wishlistIds = useSelector((state) => state.wishlist.items);
  const allProducts = useSelector((state) => state.products.items);

  const wishlistProducts = allProducts.filter((p) => wishlistIds.includes(p.id));

  return (
    <div className="space-y-4 px-4 py-3 select-none animate-fade-in bg-white pb-6">
      <div className="flex items-center justify-between pb-2 border-b border-slate-100">
        <div>
          <h1 className="text-lg font-black text-slate-900">
            My Wishlist
          </h1>
          <span className="text-xs text-slate-400 font-semibold">
            {wishlistProducts.length} saved {wishlistProducts.length === 1 ? 'item' : 'items'}
          </span>
        </div>

        {wishlistProducts.length > 0 && (
          <button
            onClick={() => dispatch(clearWishlist())}
            className="text-xs font-bold text-rose-500 hover:text-rose-600 flex items-center space-x-1 cursor-pointer"
          >
            <Trash2 size={13} />
            <span>Clear</span>
          </button>
        )}
      </div>

      {wishlistProducts.length > 0 ? (
        <div className="grid grid-cols-2 gap-3">
          {wishlistProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={onSelectProduct}
            />
          ))}
        </div>
      ) : (
        <div className="py-16 flex flex-col items-center justify-center text-center">
          <div className="w-20 h-20 rounded-full bg-rose-50 text-[#F83758] flex items-center justify-center mb-3">
            <Heart size={36} />
          </div>
          <h2 className="text-base font-black text-slate-900">
            Your Wishlist is Empty
          </h2>
          <p className="text-xs text-slate-500 mt-1 max-w-xs">
            Save items you love by tapping the heart icon on any product!
          </p>
          <button
            onClick={() => dispatch(setActiveTab('home'))}
            className="mt-4 py-2.5 px-6 rounded-xl bg-[#F83758] text-white text-xs font-bold shadow-md cursor-pointer flex items-center space-x-1.5"
          >
            <ArrowLeft size={14} />
            <span>Discover Products</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default WishlistScreen;
