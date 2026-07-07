import React from 'react';
import type { Product } from '../types/product';
import { Edit2, Trash2, Tag, Hash } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onEdit: (product: Product) => void;
  onDelete: (id: string) => void;
}

// Map categories to beautiful pastel gradient badges
const getCategoryColor = (category: string): string => {
  switch (category) {
    case 'Electronics':
      return 'from-blue-500/10 to-indigo-500/10 text-blue-600 dark:text-blue-400 border-blue-200/30 dark:border-blue-500/20';
    case 'Clothing & Apparel':
      return 'from-pink-500/10 to-rose-500/10 text-pink-600 dark:text-pink-400 border-pink-200/30 dark:border-pink-500/20';
    case 'Home & Kitchen':
      return 'from-amber-500/10 to-orange-500/10 text-amber-600 dark:text-amber-400 border-amber-200/30 dark:border-amber-500/20';
    case 'Books & Stationery':
      return 'from-emerald-500/10 to-teal-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-200/30 dark:border-emerald-500/20';
    case 'Sports & Outdoors':
      return 'from-cyan-500/10 to-sky-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-200/30 dark:border-cyan-500/20';
    case 'Beauty & Health':
      return 'from-purple-500/10 to-fuchsia-500/10 text-purple-600 dark:text-purple-400 border-purple-200/30 dark:border-purple-500/20';
    case 'Automotive':
      return 'from-slate-500/10 to-zinc-500/10 text-slate-600 dark:text-slate-400 border-slate-200/30 dark:border-zinc-500/20';
    default:
      return 'from-violet-500/10 to-indigo-500/10 text-violet-600 dark:text-violet-400 border-violet-200/30 dark:border-violet-500/20';
  }
};

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onEdit,
  onDelete,
}) => {
  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(product.price);

  const badgeStyles = getCategoryColor(product.category);

  return (
    <div className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/20 dark:border-slate-800 bg-white/70 dark:bg-slate-900/75 backdrop-blur-md p-6 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-500/5 dark:hover:shadow-indigo-500/10">
      {/* Decorative accent gradient top bar */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 opacity-80" />

      <div>
        {/* Category & Code badges */}
        <div className="flex items-center justify-between mb-4">
          <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold bg-gradient-to-r ${badgeStyles}`}>
            <Tag size={12} className="mr-1 opacity-70" />
            {product.category}
          </span>
          <span className="inline-flex items-center text-xs font-mono font-medium text-slate-400 dark:text-slate-500 bg-slate-100/50 dark:bg-slate-800/40 rounded px-1.5 py-0.5 border border-slate-200/30 dark:border-slate-700/30">
            <Hash size={11} className="mr-1 opacity-50" />
            {product.code}
          </span>
        </div>

        {/* Title */}
        <h4 className="text-lg font-bold text-slate-800 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors duration-200 line-clamp-2">
          {product.name}
        </h4>
      </div>

      <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800/50 flex items-center justify-between">
        {/* Price */}
        <div>
          <span className="block text-xs font-medium text-slate-400 dark:text-slate-500 uppercase tracking-wider">
            Price
          </span>
          <span className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
            {formattedPrice}
          </span>
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-2">
          <button
            onClick={() => onEdit(product)}
            className="flex items-center justify-center p-2 rounded-xl text-indigo-600 hover:text-indigo-700 hover:bg-indigo-500/10 dark:text-indigo-400 dark:hover:text-indigo-300 dark:hover:bg-indigo-400/15 border border-transparent hover:border-indigo-200/30 dark:hover:border-indigo-500/20 transition-all duration-200"
            title="Edit Product"
          >
            <Edit2 size={16} />
          </button>
          <button
            onClick={() => onDelete(product._id)}
            className="flex items-center justify-center p-2 rounded-xl text-rose-600 hover:text-rose-700 hover:bg-rose-500/10 dark:text-rose-400 dark:hover:text-rose-300 dark:hover:bg-rose-400/15 border border-transparent hover:border-rose-200/30 dark:hover:border-rose-500/20 transition-all duration-200"
            title="Delete Product"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};
