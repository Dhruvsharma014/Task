import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { ArrowUpDown, Filter } from 'lucide-react';
import { setSelectedCategory, setSortBy } from '../../store/slices/productsSlice';
import { setActiveTab } from '../../store/slices/uiSlice';

export const CategoryList = () => {
  const dispatch = useDispatch();
  const categories = useSelector((state) => state.products.categories);
  const selectedCategory = useSelector((state) => state.products.selectedCategory);

  const handleCategoryClick = (catId) => {
    dispatch(setSelectedCategory(catId));
    dispatch(setActiveTab('explore'));
  };

  const toggleSort = () => {
    dispatch(setSortBy('price-low'));
    dispatch(setActiveTab('explore'));
  };

  return (
    <section className="space-y-2 select-none bg-white">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-extrabold text-slate-900 tracking-tight">
          All Featured
        </h2>

        <div className="flex items-center space-x-1.5">
          <button
            onClick={toggleSort}
            className="flex items-center space-x-1 px-2.5 py-1 bg-[#FAFAFA] hover:bg-slate-100 border border-slate-200 rounded-lg text-[11px] font-bold text-slate-700 active:scale-95 cursor-pointer shadow-2xs"
          >
            <span>Sort</span>
            <ArrowUpDown size={11} className="text-slate-500" />
          </button>

          <button
            onClick={() => {
              dispatch(setActiveTab('explore'));
            }}
            className="flex items-center space-x-1 px-2.5 py-1 bg-[#FAFAFA] hover:bg-slate-100 border border-slate-200 rounded-lg text-[11px] font-bold text-slate-700 active:scale-95 cursor-pointer shadow-2xs"
          >
            <span>Filter</span>
            <Filter size={11} className="text-slate-500" />
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between overflow-x-auto no-scrollbar py-1">
        {categories.map((cat) => {
          const isSelected = selectedCategory === cat.id;

          return (
            <button
              key={cat.id}
              onClick={() => handleCategoryClick(cat.id)}
              className="flex flex-col items-center shrink-0 cursor-pointer group px-1"
            >
              <div
                className={`w-13 h-13 rounded-full overflow-hidden border-2 transition-all ${
                  isSelected
                    ? 'border-[#F83758] ring-2 ring-rose-200 scale-105'
                    : 'border-slate-200 group-hover:border-rose-200'
                }`}
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <span
                className={`text-[10px] font-medium mt-1 text-center ${
                  isSelected ? 'text-[#F83758] font-bold' : 'text-slate-700'
                }`}
              >
                {cat.name}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
};

export default CategoryList;
