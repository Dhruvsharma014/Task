import React, { useState, useMemo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  ArrowUpDown,
  Filter,
  X,
  Search,
} from 'lucide-react';
import {
  setSelectedCategory,
  setSelectedBrand,
  setSortBy,
  resetFilters,
} from '../store/slices/productsSlice';
import ProductCard from '../components/home/ProductCard';
import { BRANDS } from '../services/mockData';

export const ExploreScreen = ({ onSelectProduct }) => {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.products.items);
  const categories = useSelector((state) => state.products.categories);
  const searchQuery = useSelector((state) => state.products.searchQuery);
  const selectedCategory = useSelector((state) => state.products.selectedCategory);
  const selectedBrand = useSelector((state) => state.products.selectedBrand);
  const sortBy = useSelector((state) => state.products.sortBy);

  const [showFilterModal, setShowFilterModal] = useState(false);
  const [localMaxPrice, setLocalMaxPrice] = useState(50000);
  const [localMinRating, setLocalMinRating] = useState(0);

  const filteredProducts = useMemo(() => {
    return products
      .filter((product) => {
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchesTitle = product.title.toLowerCase().includes(q);
          const matchesBrand = (product.brand || '').toLowerCase().includes(q);
          const matchesCategory = (product.category || '').toLowerCase().includes(q);
          const matchesDesc = (product.description || '').toLowerCase().includes(q);
          if (!matchesTitle && !matchesBrand && !matchesCategory && !matchesDesc) return false;
        }

        if (selectedCategory && selectedCategory !== 'all' && product.category !== selectedCategory) {
          return false;
        }

        if (selectedBrand && selectedBrand !== 'All' && product.brand !== selectedBrand) {
          return false;
        }

        if (product.price > localMaxPrice) {
          return false;
        }

        if (product.rating < localMinRating) {
          return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-low') return a.price - b.price;
        if (sortBy === 'price-high') return b.price - a.price;
        if (sortBy === 'rating') return b.rating - a.rating;
        if (sortBy === 'newest') return b.id - a.id;
        return (b.reviewCount || 0) - (a.reviewCount || 0);
      });
  }, [products, searchQuery, selectedCategory, selectedBrand, localMaxPrice, localMinRating, sortBy]);

  const activeCategoryObj = categories.find((c) => c.id === selectedCategory);

  const toggleSort = () => {
    dispatch(setSortBy(sortBy === 'price-low' ? 'price-high' : 'price-low'));
  };

  return (
    <div className="space-y-3 px-3.5 py-3 select-none animate-fade-in bg-white pb-6">
      <div className="flex items-center space-x-1.5 overflow-x-auto no-scrollbar pb-0.5">
        <button
          onClick={() => dispatch(setSelectedCategory('all'))}
          className={`shrink-0 text-[11px] font-bold px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
            selectedCategory === 'all'
              ? 'bg-[#F83758] text-white shadow-xs'
              : 'bg-[#F3F4F6] text-slate-700 hover:bg-slate-200'
          }`}
        >
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => dispatch(setSelectedCategory(cat.id))}
            className={`shrink-0 text-[11px] font-bold px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
              selectedCategory === cat.id
                ? 'bg-[#F83758] text-white shadow-xs'
                : 'bg-[#F3F4F6] text-slate-700 hover:bg-slate-200'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      <div className="flex items-center justify-between pt-0.5">
        <div className="flex items-baseline space-x-1.5">
          <h2 className="text-sm font-extrabold text-slate-900 tracking-tight">
            {selectedCategory === 'all' ? '52,082+ Iteams' : `${activeCategoryObj?.name || 'Category'} (${filteredProducts.length})`}
          </h2>
        </div>

        <div className="flex items-center space-x-1.5">
          <button
            onClick={toggleSort}
            className="flex items-center space-x-1 px-2.5 py-1 bg-[#FAFAFA] hover:bg-slate-100 border border-slate-200 rounded-lg text-[11px] font-bold text-slate-700 active:scale-95 cursor-pointer shadow-2xs"
          >
            <span>Sort</span>
            <ArrowUpDown size={11} className="text-slate-500" />
          </button>

          <button
            onClick={() => setShowFilterModal(true)}
            className="flex items-center space-x-1 px-2.5 py-1 bg-[#FAFAFA] hover:bg-slate-100 border border-slate-200 rounded-lg text-[11px] font-bold text-slate-700 active:scale-95 cursor-pointer shadow-2xs"
          >
            <span>Filter</span>
            <Filter size={11} className="text-slate-500" />
          </button>
        </div>
      </div>

      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-2 gap-2.5">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={onSelectProduct}
            />
          ))}
        </div>
      ) : (
        <div className="py-12 text-center bg-[#FAFAFA] rounded-2xl border border-dashed border-slate-200">
          <Search size={28} className="mx-auto text-slate-400 mb-2" />
          <h3 className="text-sm font-bold text-slate-900">
            No products in this category yet
          </h3>
          <button
            onClick={() => {
              dispatch(resetFilters());
              setLocalMaxPrice(50000);
              setLocalMinRating(0);
            }}
            className="mt-3 px-3.5 py-1.5 bg-[#F83758] text-white text-xs font-bold rounded-xl cursor-pointer"
          >
            Show All Products
          </button>
        </div>
      )}

      {showFilterModal && (
        <div className="absolute inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end justify-center p-0 animate-fade-in">
          <div className="w-full bg-white rounded-t-3xl p-4 shadow-2xl space-y-3.5 max-h-[85%] overflow-y-auto animate-slide-up border-t border-slate-100">
            <div className="flex items-center justify-between pb-1 border-b border-slate-100">
              <h3 className="text-sm font-extrabold text-slate-900">
                Filter Products
              </h3>
              <button onClick={() => setShowFilterModal(false)} className="p-1 text-slate-400 cursor-pointer">
                <X size={18} />
              </button>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-bold text-slate-700">Max Price</span>
                <span className="text-xs font-extrabold text-[#F83758]">₹{localMaxPrice.toLocaleString()}</span>
              </div>
              <input
                type="range"
                min="300"
                max="50000"
                step="500"
                value={localMaxPrice}
                onChange={(e) => setLocalMaxPrice(Number(e.target.value))}
                className="w-full accent-[#F83758]"
              />
            </div>

            <div>
              <span className="block text-xs font-bold text-slate-700 mb-1.5">Category</span>
              <div className="flex flex-wrap gap-1.5">
                <button
                  onClick={() => dispatch(setSelectedCategory('all'))}
                  className={`px-2.5 py-1 rounded-xl text-[11px] font-bold ${
                    selectedCategory === 'all' ? 'bg-[#F83758] text-white' : 'bg-[#F3F4F6] text-slate-700'
                  }`}
                >
                  All
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => dispatch(setSelectedCategory(cat.id))}
                    className={`px-2.5 py-1 rounded-xl text-[11px] font-bold ${
                      selectedCategory === cat.id ? 'bg-[#F83758] text-white' : 'bg-[#F3F4F6] text-slate-700'
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="block text-xs font-bold text-slate-700 mb-1.5">Brand</span>
              <div className="flex flex-wrap gap-1.5">
                {BRANDS.map((b) => (
                  <button
                    key={b}
                    onClick={() => dispatch(setSelectedBrand(b))}
                    className={`px-2.5 py-1 rounded-xl text-[11px] font-bold ${
                      selectedBrand === b ? 'bg-[#F83758] text-white' : 'bg-[#F3F4F6] text-slate-700'
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex space-x-2 pt-2 border-t border-slate-100">
              <button
                onClick={() => {
                  dispatch(resetFilters());
                  setLocalMaxPrice(50000);
                  setShowFilterModal(false);
                }}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 text-xs font-bold cursor-pointer"
              >
                Reset
              </button>
              <button
                onClick={() => setShowFilterModal(false)}
                className="flex-1 py-2.5 rounded-xl bg-[#F83758] text-white text-xs font-bold shadow-md cursor-pointer"
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExploreScreen;
