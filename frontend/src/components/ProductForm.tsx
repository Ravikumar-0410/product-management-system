import React, { useState, useEffect } from 'react';
import type { Product, ProductInput } from '../types/product';
import { Loader2 } from 'lucide-react';

interface ProductFormProps {
  initialData?: Product;
  onSubmit: (data: ProductInput) => Promise<{ success: boolean; errors?: Record<string, string> }>;
  onCancel: () => void;
  isPending: boolean;
}

const CATEGORIES = [
  'Electronics',
  'Clothing & Apparel',
  'Home & Kitchen',
  'Books & Stationery',
  'Sports & Outdoors',
  'Beauty & Health',
  'Automotive',
  'Other',
];

export const ProductForm: React.FC<ProductFormProps> = ({
  initialData,
  onSubmit,
  onCancel,
  isPending,
}) => {
  const [formData, setFormData] = useState<ProductInput>({
    name: '',
    code: '',
    price: 0,
    category: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name,
        code: initialData.code,
        price: initialData.price,
        category: initialData.category,
      });
    } else {
      setFormData({
        name: '',
        code: '',
        price: 0,
        category: '',
      });
    }
    setErrors({});
    setTouched({});
  }, [initialData]);

  const validateField = (name: string, value: any): string => {
    switch (name) {
      case 'name':
        if (!value || String(value).trim() === '') {
          return 'Product name is required';
        }
        if (String(value).trim().length < 3) {
          return 'Product name must be at least 3 characters';
        }
        return '';
      case 'code':
        const codeRegex = /^[a-zA-Z0-9-]+$/;
        if (!value || String(value).trim() === '') {
          return 'Product code is required';
        }
        if (!codeRegex.test(String(value).trim())) {
          return 'Product code must be alphanumeric or hyphen only (e.g. PROD-101)';
        }
        return '';
      case 'price':
        if (value === undefined || value === null || String(value).trim() === '') {
          return 'Price is required';
        }
        const numPrice = Number(value);
        if (isNaN(numPrice)) {
          return 'Price must be a valid number';
        }
        if (numPrice < 0) {
          return 'Price must be greater than or equal to 0';
        }
        return '';
      case 'category':
        if (!value || String(value).trim() === '') {
          return 'Please select a category';
        }
        return '';
      default:
        return '';
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    let finalValue: any = value;
    
    if (name === 'price') {
      finalValue = value === '' ? '' : Number(value);
    } else if (name === 'code') {
      finalValue = value.toUpperCase(); // Force code uppercase on input
    }

    setFormData((prev) => ({ ...prev, [name]: finalValue }));

    const error = validateField(name, finalValue);
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const error = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate all fields
    const newErrors: Record<string, string> = {};
    const allTouched: Record<string, boolean> = {};

    Object.keys(formData).forEach((key) => {
      const val = formData[key as keyof ProductInput];
      const error = validateField(key, val);
      if (error) {
        newErrors[key] = error;
      }
      allTouched[key] = true;
    });

    setErrors(newErrors);
    setTouched(allTouched);

    if (Object.keys(newErrors).length > 0) {
      return; // Stop if client validation fails
    }

    const result = await onSubmit(formData);
    
    if (!result.success && result.errors) {
      // Set backend errors mapping (e.g. duplicate key code or backend validations)
      setErrors(result.errors);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5 font-sans">
      {errors.general && (
        <div className="rounded-lg border border-red-200/50 bg-red-500/10 p-3 text-sm text-red-600 dark:text-red-400">
          {errors.general}
        </div>
      )}

      {/* Product Name */}
      <div>
        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
          Product Name
        </label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          onBlur={handleBlur}
          disabled={isPending}
          placeholder="e.g. Wireless Ergonomic Mouse"
          className={`w-full rounded-xl border px-4 py-2.5 text-slate-800 dark:text-slate-100 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500/20 ${
            touched.name && errors.name
              ? 'border-red-500 focus:border-red-500'
              : 'border-slate-200 dark:border-slate-800 focus:border-indigo-500'
          }`}
        />
        {touched.name && errors.name && (
          <p className="mt-1 text-xs font-medium text-red-500 animate-slide-up">{errors.name}</p>
        )}
      </div>

      {/* Product Code */}
      <div>
        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
          Product Code (Unique)
        </label>
        <input
          type="text"
          name="code"
          value={formData.code}
          onChange={handleChange}
          onBlur={handleBlur}
          disabled={isPending}
          placeholder="e.g. PROD-101"
          className={`w-full rounded-xl border px-4 py-2.5 text-slate-800 dark:text-slate-100 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500/20 ${
            touched.code && errors.code
              ? 'border-red-500 focus:border-red-500'
              : 'border-slate-200 dark:border-slate-800 focus:border-indigo-500'
          }`}
        />
        {touched.code && errors.code && (
          <p className="mt-1 text-xs font-medium text-red-500 animate-slide-up">{errors.code}</p>
        )}
      </div>

      {/* Price & Category Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Price */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Price ($)
          </label>
          <input
            type="number"
            name="price"
            value={formData.price === 0 && !touched.price ? '' : formData.price}
            onChange={handleChange}
            onBlur={handleBlur}
            disabled={isPending}
            placeholder="0.00"
            min="0"
            step="0.01"
            className={`w-full rounded-xl border px-4 py-2.5 text-slate-800 dark:text-slate-100 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500/20 ${
              touched.price && errors.price
                ? 'border-red-500 focus:border-red-500'
                : 'border-slate-200 dark:border-slate-800 focus:border-indigo-500'
            }`}
          />
          {touched.price && errors.price && (
            <p className="mt-1 text-xs font-medium text-red-500 animate-slide-up">{errors.price}</p>
          )}
        </div>

        {/* Category */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Category
          </label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            onBlur={handleBlur}
            disabled={isPending}
            className={`w-full rounded-xl border px-4 py-2.5 text-slate-800 dark:text-slate-100 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500/20 ${
              touched.category && errors.category
                ? 'border-red-500 focus:border-red-500'
                : 'border-slate-200 dark:border-slate-800 focus:border-indigo-500'
            }`}
          >
            <option value="" disabled className="text-slate-400">
              Select Category
            </option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat} className="text-slate-800 dark:text-slate-100 dark:bg-slate-900">
                {cat}
              </option>
            ))}
          </select>
          {touched.category && errors.category && (
            <p className="mt-1 text-xs font-medium text-red-500 animate-slide-up">{errors.category}</p>
          )}
        </div>
      </div>

      {/* Buttons */}
      <div className="flex items-center justify-end space-x-3 pt-4 border-t border-slate-200/50 dark:border-slate-800/50">
        <button
          type="button"
          onClick={onCancel}
          disabled={isPending}
          className="rounded-xl px-5 py-2.5 text-sm font-semibold text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus:outline-none focus:ring-2 focus:ring-slate-500 disabled:opacity-50"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isPending}
          className="relative flex items-center justify-center rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 dark:from-indigo-500 dark:to-violet-500 hover:from-indigo-700 hover:to-violet-700 px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-500/20 hover:shadow-indigo-500/30 transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isPending ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              <span>Saving...</span>
            </>
          ) : initialData ? (
            'Update Product'
          ) : (
            'Add Product'
          )}
        </button>
      </div>
    </form>
  );
};
