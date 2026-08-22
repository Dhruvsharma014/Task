import React, { useState } from 'react';
import { calculateDiscount } from '../../utils/formatters';

export const ProductGallery = ({ images = [], originalPrice, price, stock }) => {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const galleryImages =
    images.length > 0
      ? images
      : ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80'];

  const discount = calculateDiscount(originalPrice, price);

  return (
    <div className="space-y-2 select-none">
      <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-[#F8F9FA] shadow-xs">
        <img
          src={galleryImages[selectedIndex]}
          alt="Product detail"
          className="w-full h-full object-cover"
        />

        {discount > 0 && (
          <span className="absolute top-3 left-3 bg-[#F83758] text-white text-xs font-black px-2.5 py-1 rounded-full shadow-xs">
            -{discount}% OFF
          </span>
        )}

        {stock < 5 && stock > 0 && (
          <span className="absolute top-3 right-3 bg-amber-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-xs">
            Only {stock} left!
          </span>
        )}
      </div>

      {galleryImages.length > 1 && (
        <div className="flex items-center space-x-2 overflow-x-auto no-scrollbar py-1">
          {galleryImages.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedIndex(idx)}
              className={`w-14 h-14 rounded-xl overflow-hidden border-2 transition-all shrink-0 cursor-pointer ${
                selectedIndex === idx
                  ? 'border-[#F83758] ring-2 ring-rose-100 scale-105'
                  : 'border-slate-100 opacity-60 hover:opacity-100'
              }`}
            >
              <img src={img} alt={`Thumb ${idx}`} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductGallery;
