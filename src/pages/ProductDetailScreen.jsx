import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  ChevronLeft,
  Heart,
  Share2,
  ShoppingBag,
  Zap,
  Plus,
  Minus,
  CheckCircle2,
  ShieldCheck,
  Truck,
  RotateCcw,
} from 'lucide-react';
import { toggleWishlist, selectIsInWishlist } from '../store/slices/wishlistSlice';
import { addToCart } from '../store/slices/cartSlice';
import { showToast } from '../store/slices/uiSlice';
import { formatPrice } from '../utils/formatters';
import ProductGallery from '../components/product/ProductGallery';
import VariantSelector from '../components/product/VariantSelector';
import AddReviewModal from '../components/product/AddReviewModal';
import RatingStars from '../components/common/RatingStars';
import ProductCard from '../components/home/ProductCard';

export const ProductDetailScreen = ({
  product,
  onBack,
  onSelectProduct,
  onInstantCheckout,
}) => {
  const dispatch = useDispatch();
  const currency = useSelector((state) => state.ui.currency);
  const allProducts = useSelector((state) => state.products.items);
  const isInWishlist = useSelector((state) => selectIsInWishlist(state, product?.id));

  const [selectedColor, setSelectedColor] = useState(product?.colors?.[0] || 'Default');
  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] || 'Standard');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('desc');
  const [showReviewModal, setShowReviewModal] = useState(false);

  if (!product) return null;

  const relatedProducts = allProducts.filter(
    (p) => p.category === product.category && p.id !== product.id
  );

  const handleWishlistToggle = () => {
    dispatch(toggleWishlist(product.id));
    dispatch(
      showToast({
        message: isInWishlist ? 'Removed from Wishlist' : 'Saved to Wishlist! ❤️',
        type: 'info',
      })
    );
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: product.title,
        text: `Check out ${product.title} on Stylish!`,
        url: window.location.href,
      }).catch(() => {});
    } else {
      dispatch(showToast({ message: 'Product link copied to clipboard! 📋', type: 'success' }));
    }
  };

  const handleAddToCart = () => {
    dispatch(
      addToCart({
        product,
        selectedColor,
        selectedSize,
        quantity,
      })
    );
    dispatch(
      showToast({
        message: `Added (${quantity}) ${product.title.slice(0, 18)} to Cart! 🛒`,
        type: 'success',
      })
    );
  };

  const handleBuyNow = () => {
    handleAddToCart();
    if (onInstantCheckout) onInstantCheckout();
  };

  return (
    <div className="space-y-4 px-4 py-3 select-none animate-fade-in bg-white flex flex-col justify-between min-h-full">
      <div>
        <div className="flex items-center justify-between mb-3">
          <button
            onClick={onBack}
            className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-700 active:scale-95 transition-transform cursor-pointer"
          >
            <ChevronLeft size={22} />
          </button>

          <div className="flex items-center space-x-2">
            <button
              onClick={handleShare}
              className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-700 active:scale-95 transition-transform cursor-pointer"
            >
              <Share2 size={18} />
            </button>
            <button
              onClick={handleWishlistToggle}
              className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-700 active:scale-95 transition-transform cursor-pointer"
            >
              <Heart
                size={18}
                className={isInWishlist ? 'fill-[#F83758] text-[#F83758]' : ''}
              />
            </button>
          </div>
        </div>

        <ProductGallery
          images={product.images}
          originalPrice={product.originalPrice}
          price={product.price}
          stock={product.stock}
        />

        <div className="space-y-4 mt-3">
          <div>
            <span className="text-[11px] font-black uppercase tracking-wider text-[#F83758]">
              {product.brand}
            </span>
            <h1 className="text-lg font-black text-slate-900 leading-snug mt-0.5">
              {product.title}
            </h1>

            <div className="flex items-center space-x-2 mt-1.5">
              <RatingStars
                rating={product.rating}
                showValue={true}
                reviewCount={product.reviewCount}
              />
            </div>

            <div className="flex items-baseline space-x-2.5 mt-2">
              <span className="text-2xl font-black text-[#F83758]">
                {formatPrice(product.price, currency)}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="text-sm font-bold text-slate-400 line-through">
                  {formatPrice(product.originalPrice, currency)}
                </span>
              )}
            </div>
          </div>

          <VariantSelector
            colors={product.colors}
            sizes={product.sizes}
            selectedColor={selectedColor}
            onSelectColor={setSelectedColor}
            selectedSize={selectedSize}
            onSelectSize={setSelectedSize}
          />

          <div className="flex items-center justify-between py-2 border-y border-slate-100">
            <span className="text-xs font-bold text-slate-700">Quantity</span>
            <div className="flex items-center space-x-3 bg-[#F3F4F6] px-3 py-1.5 rounded-xl">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-6 h-6 rounded-lg bg-white flex items-center justify-center text-slate-700 active:scale-90 cursor-pointer shadow-xs"
              >
                <Minus size={12} strokeWidth={2.5} />
              </button>
              <span className="text-xs font-black text-slate-900 min-w-4 text-center">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="w-6 h-6 rounded-lg bg-white flex items-center justify-center text-slate-700 active:scale-90 cursor-pointer shadow-xs"
              >
                <Plus size={12} strokeWidth={2.5} />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 py-2 text-center text-[10px]">
            <div className="p-2 bg-[#FAFAFA] rounded-xl flex flex-col items-center justify-center space-y-1">
              <Truck size={16} className="text-[#F83758]" />
              <span className="font-bold text-slate-800">Free Delivery</span>
            </div>
            <div className="p-2 bg-[#FAFAFA] rounded-xl flex flex-col items-center justify-center space-y-1">
              <ShieldCheck size={16} className="text-emerald-500" />
              <span className="font-bold text-slate-800">100% Genuine</span>
            </div>
            <div className="p-2 bg-[#FAFAFA] rounded-xl flex flex-col items-center justify-center space-y-1">
              <RotateCcw size={16} className="text-amber-500" />
              <span className="font-bold text-slate-800">30 Day Return</span>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex border-b border-slate-100">
              {[
                { id: 'desc', label: 'Product Details' },
                { id: 'specs', label: 'Specs' },
                { id: 'reviews', label: `Reviews (${product.reviews?.length || 0})` },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-2 px-3 text-xs font-bold transition-all relative cursor-pointer ${
                    activeTab === tab.id
                      ? 'text-[#F83758]'
                      : 'text-slate-400 hover:text-slate-700'
                  }`}
                >
                  <span>{tab.label}</span>
                  {activeTab === tab.id && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#F83758] rounded-full"></span>
                  )}
                </button>
              ))}
            </div>

            {activeTab === 'desc' && (
              <p className="text-xs text-slate-600 leading-relaxed">
                {product.description}
              </p>
            )}

            {activeTab === 'specs' && (
              <div className="space-y-1.5 text-xs">
                {product.features?.map((feat, idx) => (
                  <div key={idx} className="flex items-start space-x-2 text-slate-700">
                    <CheckCircle2 size={14} className="text-[#F83758] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-900">
                    Customer Reviews
                  </span>
                  <button
                    onClick={() => setShowReviewModal(true)}
                    className="text-xs font-bold text-[#F83758] hover:underline cursor-pointer"
                  >
                    + Write Review
                  </button>
                </div>

                {product.reviews && product.reviews.length > 0 ? (
                  <div className="space-y-2">
                    {product.reviews.map((rev) => (
                      <div
                        key={rev.id}
                        className="p-3 rounded-2xl bg-[#FAFAFA] border border-slate-100 space-y-1 text-xs"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <img
                              src={rev.avatar}
                              alt={rev.user}
                              className="w-6 h-6 rounded-full object-cover"
                            />
                            <span className="font-bold text-slate-900">{rev.user}</span>
                          </div>
                          <RatingStars rating={rev.rating} size={12} />
                        </div>
                        <p className="text-slate-600 leading-snug">{rev.comment}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-slate-400 py-3 text-center">No reviews yet.</p>
                )}
              </div>
            )}
          </div>

          {relatedProducts.length > 0 && (
            <div className="pt-4 border-t border-slate-100">
              <h3 className="text-sm font-black text-slate-900 mb-3">
                Similar To
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {relatedProducts.slice(0, 2).map((p) => (
                  <ProductCard key={p.id} product={p} onSelect={onSelectProduct} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="sticky bottom-0 -mx-4 -mb-3 p-3 bg-white border-t border-slate-100 shadow-lg z-30 mt-4">
        <div className="w-full flex items-center space-x-2.5">
          <button
            onClick={handleAddToCart}
            className="flex-1 py-3 px-3 rounded-xl border border-[#F83758] bg-rose-50 hover:bg-rose-100 text-[#F83758] text-xs font-bold flex items-center justify-center space-x-1.5 active:scale-95 transition-all cursor-pointer"
          >
            <ShoppingBag size={15} />
            <span>Go to cart</span>
          </button>

          <button
            onClick={handleBuyNow}
            className="flex-1 py-3 px-3 rounded-xl bg-[#F83758] hover:bg-[#EB3054] text-white text-xs font-bold flex items-center justify-center space-x-1.5 active:scale-95 transition-all cursor-pointer shadow-md shadow-rose-500/25"
          >
            <Zap size={15} className="fill-white" />
            <span>Buy Now</span>
          </button>
        </div>
      </div>

      {showReviewModal && (
        <AddReviewModal
          productId={product.id}
          onClose={() => setShowReviewModal(false)}
        />
      )}
    </div>
  );
};

export default ProductDetailScreen;
