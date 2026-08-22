import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Heart, Plus, Check } from 'lucide-react';
import { toggleWishlist, selectIsInWishlist } from '../../store/slices/wishlistSlice';
import { toggleCartProduct } from '../../store/slices/cartSlice';
import { showToast } from '../../store/slices/uiSlice';
import { formatPrice, calculateDiscount } from '../../utils/formatters';
import RatingStars from '../common/RatingStars';

export const ProductCard = ({ product, onSelect }) => {
  const dispatch = useDispatch();
  const currency = useSelector((state) => state.ui.currency);
  const isInWishlist = useSelector((state) => selectIsInWishlist(state, product.id));
  const cartItems = useSelector((state) => state.cart.items);
  const isAlreadyInCart = cartItems.some((item) => item.productId === product.id);

  const discount = calculateDiscount(product.originalPrice, product.price);

  const handleWishlistClick = (e) => {
    e.stopPropagation();
    dispatch(toggleWishlist(product.id));
    dispatch(
      showToast({
        message: isInWishlist
          ? `Removed ${product.title.slice(0, 16)}... from Wishlist`
          : `Saved ${product.title.slice(0, 16)}... to Wishlist ❤️`,
        type: 'info',
      })
    );
  };

  const handleQuickAdd = (e) => {
    e.stopPropagation();
    dispatch(
      toggleCartProduct({
        product,
        selectedColor: product.colors?.[0]?.name || 'Default',
        selectedSize: product.sizes?.[0] || 'Standard',
      })
    );
    dispatch(
      showToast({
        message: isAlreadyInCart
          ? `Removed ${product.title.slice(0, 18)}... from Bag`
          : `Added ${product.title.slice(0, 18)}... to Bag! 🛍️`,
        type: isAlreadyInCart ? 'info' : 'success',
      })
    );
  };

  return (
    <article
      onClick={() => onSelect && onSelect(product)}
      className="group bg-white rounded-2xl p-2.5 border border-slate-100 shadow-xs hover:border-rose-100 transition-all flex flex-col justify-between cursor-pointer relative"
    >
      <div className="relative w-full aspect-square rounded-xl overflow-hidden bg-[#F8F9FA] mb-2">
        <img
          src={product.images?.[0] || product.image}
          alt={product.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />

        {discount > 0 && (
          <span className="absolute top-2 left-2 bg-[#F83758] text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full shadow-xs">
            -{discount}%
          </span>
        )}

        <button
          onClick={handleWishlistClick}
          className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-slate-400 hover:text-[#F83758] shadow-xs active:scale-90 transition-all cursor-pointer"
          aria-label="Wishlist"
        >
          <Heart
            size={14}
            className={`transition-colors ${
              isInWishlist ? 'fill-[#F83758] text-[#F83758]' : 'text-slate-400'
            }`}
          />
        </button>
      </div>

      <div className="flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between text-[11px] text-slate-400 font-semibold mb-0.5">
            <span>{product.brand}</span>
            <div className="flex items-center space-x-0.5">
              <RatingStars rating={product.rating} maxStars={1} size={10} />
              <span className="font-bold text-slate-700 text-[11px]">
                {product.rating}
              </span>
            </div>
          </div>

          <h3 className="text-xs font-bold text-slate-900 line-clamp-2 leading-snug mb-1 group-hover:text-[#F83758] transition-colors">
            {product.title}
          </h3>
        </div>

        <div className="flex items-center justify-between mt-1 pt-1.5 border-t border-slate-50">
          <div className="flex flex-col">
            <span className="text-xs font-black text-slate-900">
              {formatPrice(product.price, currency)}
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-[10px] text-slate-400 line-through -mt-0.5">
                {formatPrice(product.originalPrice, currency)}
              </span>
            )}
          </div>

          <button
            onClick={handleQuickAdd}
            className={`w-7 h-7 rounded-xl flex items-center justify-center transition-all cursor-pointer ${
              isAlreadyInCart
                ? 'bg-emerald-500 text-white shadow-xs'
                : 'bg-[#F83758] hover:bg-[#EB3054] text-white active:scale-90 shadow-sm'
            }`}
            aria-label={isAlreadyInCart ? 'Remove from cart' : 'Add to cart'}
            title={isAlreadyInCart ? 'Click to remove from bag' : 'Click to add to bag'}
          >
            {isAlreadyInCart ? <Check size={14} strokeWidth={2.5} /> : <Plus size={14} strokeWidth={2.5} />}
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
