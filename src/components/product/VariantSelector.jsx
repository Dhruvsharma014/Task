import React from 'react';

export const VariantSelector = ({
  colors = [],
  sizes = [],
  selectedColor,
  onSelectColor,
  selectedSize,
  onSelectSize,
}) => {
  return (
    <div className="space-y-3 select-none">
      {colors && colors.length > 0 && (
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-slate-700">Select Color:</span>
            <span className="text-[11px] font-extrabold text-[#F83758]">
              {selectedColor}
            </span>
          </div>

          <div className="flex items-center space-x-2">
            {colors.map((colorObj, idx) => {
              const colorName = typeof colorObj === 'string' ? colorObj : colorObj.name;
              const hexCode = typeof colorObj === 'string' ? '#333333' : colorObj.hex;
              const isSelected = selectedColor === colorName;

              return (
                <button
                  key={idx}
                  onClick={() => onSelectColor(colorName)}
                  className={`w-7 h-7 rounded-full transition-all flex items-center justify-center cursor-pointer ${
                    isSelected
                      ? 'ring-2 ring-offset-2 ring-[#F83758] scale-110'
                      : 'hover:scale-105 opacity-80'
                  }`}
                  style={{ backgroundColor: hexCode }}
                  title={colorName}
                />
              );
            })}
          </div>
        </div>
      )}

      {sizes && sizes.length > 0 && (
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-slate-700">Select Size:</span>
            <span className="text-[11px] font-extrabold text-[#F83758]">
              {selectedSize}
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {sizes.map((size, idx) => {
              const isSelected = selectedSize === size;

              return (
                <button
                  key={idx}
                  onClick={() => onSelectSize(size)}
                  className={`px-3 py-1 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#F83758] text-white shadow-xs'
                      : 'bg-[#F3F4F6] text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {size}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default VariantSelector;
