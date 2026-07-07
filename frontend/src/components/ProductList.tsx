import React, { useState, useMemo } from 'react';
import type { Product } from '../types/product';
import { ProductCard } from './ProductCard';
import { Search, FilterX, Plus } from 'lucide-react';

interface ProductListProps {
  products: Product[];
  loading: boolean;
  error: string | null;
  onEdit: (product: Product) => void;
  onDelete: (id: string) => void;
  onAddNew: () => void;
}

const CATEGORIES = [
  'All Categories',
  'Electronics',
  'Clothing & Apparel',
  'Home & Kitchen',
  'Books & Stationery',
  'Sports & Outdoors',
  'Beauty & Health',
  'Automotive',
  'Other',
];

export const ProductList: React.FC<ProductListProps> = ({
  products,
  loading,
  error,
  onEdit,
  onDelete,
  onAddNew,
}) => {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');

  // Filter products locally for instant reactive updates
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.code.toLowerCase().includes(search.toLowerCase());
      const matchesCategory =
        selectedCategory === 'All Categories' ||
        product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [products, search, selectedCategory]);

  const handleClearFilters = () => {
    setSearch('');
    setSelectedCategory('All Categories');
  };

  return (
    <div className="space-y-6 flex-1 flex flex-col">
      {/* Search and Filters Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-2xl border border-white/20 dark:border-slate-800/80 bg-white/50 dark:bg-slate-900/40 backdrop-blur-md p-5 shadow-sm">
        
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500" size={18} />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or code..."
            className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-950/50 pl-11 pr-4 py-2.5 text-sm text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-950/50 px-4 py-2.5 text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all cursor-pointer"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat} className="text-slate-800 dark:text-slate-100 dark:bg-slate-900">
                {cat}
              </option>
            ))}
          </select>

          {/* Reset Filters button */}
          {(search || selectedCategory !== 'All Categories') && (
            <button
              onClick={handleClearFilters}
              className="flex items-center space-x-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-950/50 hover:bg-slate-100 dark:hover:bg-slate-800 px-4 py-2.5 text-sm font-semibold text-slate-600 dark:text-slate-300 transition-colors"
            >
              <FilterX size={15} />
              <span>Clear</span>
            </button>
          )}

          {/* Add product action */}
          <button
            onClick={onAddNew}
            className="flex items-center space-x-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 dark:from-indigo-500 dark:to-violet-500 hover:from-indigo-700 hover:to-violet-700 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-500/10 hover:shadow-indigo-500/25 transition-all"
          >
            <Plus size={16} />
            <span>New Product</span>
          </button>
        </div>
      </div>

      {/* Error state */}
      {error && (
        <div className="rounded-2xl border border-red-200/50 bg-red-500/10 p-4 text-center text-red-600 dark:text-red-400">
          <p className="font-semibold">Oops! Something went wrong.</p>
          <p className="text-sm mt-1">{error}</p>
        </div>
      )}

      {/* Loading Skeleton */}
      {loading && products.length === 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-6">
          {[1, 2, 3].map((n) => (
            <div key={n} className="rounded-2xl border border-slate-200/50 dark:border-slate-800/50 p-6 space-y-4 animate-pulse">
              <div className="flex justify-between items-center">
                <div className="h-5 w-20 rounded bg-slate-200 dark:bg-slate-800" />
                <div className="h-5 w-16 rounded bg-slate-200 dark:bg-slate-800" />
              </div>
              <div className="h-6 w-3/4 rounded bg-slate-200 dark:bg-slate-800" />
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center">
                <div className="space-y-1">
                  <div className="h-3 w-10 rounded bg-slate-200 dark:bg-slate-800" />
                  <div className="h-6 w-24 rounded bg-slate-200 dark:bg-slate-800" />
                </div>
                <div className="flex space-x-2">
                  <div className="h-8 w-8 rounded bg-slate-200 dark:bg-slate-800" />
                  <div className="h-8 w-8 rounded bg-slate-200 dark:bg-slate-800" />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <>
          {/* Main Grid View */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product._id}
                  product={product}
                  onEdit={onEdit}
                  onDelete={onDelete}
                />
              ))}
            </div>
          ) : (
            /* Empty State */
            <div className="flex flex-col items-center justify-center text-center p-12 rounded-3xl border-2 border-dashed border-slate-200 dark:border-slate-800/80 bg-white/20 dark:bg-slate-900/10 backdrop-blur-sm flex-1 min-h-[450px]">
              <div className="rounded-full bg-slate-100 dark:bg-slate-800/50 p-4 mb-4">
                <FilterX size={36} className="text-slate-400 dark:text-slate-500" />
              </div>
              <h5 className="text-lg font-bold text-slate-700 dark:text-slate-300">
                No Products Found
              </h5>
              <p className="text-slate-400 dark:text-slate-500 max-w-sm mt-2 text-sm">
                {products.length === 0
                  ? "Your inventory is currently empty. Start by adding your first product details using the 'New Product' button."
                  : "We couldn't find any products matching your current search parameters or category filter."}
              </p>
              {products.length > 0 && (
                <button
                  onClick={handleClearFilters}
                  className="mt-5 rounded-xl border border-indigo-600/30 dark:border-indigo-500/30 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-500/5 px-4.5 py-2 text-sm font-semibold transition-colors"
                >
                  Reset Search Criteria
                </button>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
};
