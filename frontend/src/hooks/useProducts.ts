import { useState, useCallback } from 'react';
import type { Product, ProductInput } from '../types/product';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/products';

export interface UseProductsReturn {
  products: Product[];
  loading: boolean;
  error: string | null;
  fetchProducts: () => Promise<void>;
  createProduct: (product: ProductInput) => Promise<{ success: boolean; data?: Product; errors?: Record<string, string> }>;
  editProduct: (id: string, product: ProductInput) => Promise<{ success: boolean; data?: Product; errors?: Record<string, string> }>;
  removeProduct: (id: string) => Promise<{ success: boolean; error?: string }>;
}

export const useProducts = (): UseProductsReturn => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(API_BASE_URL);
      const json = await response.json();
      
      if (!response.ok) {
        throw new Error(json.message || 'Failed to fetch products');
      }

      setProducts(json.data || []);
    } catch (err: any) {
      setError(err.message || 'An error occurred while fetching products');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  const createProduct = useCallback(async (product: ProductInput) => {
    setLoading(true);
    try {
      const response = await fetch(API_BASE_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(product),
      });

      const json = await response.json();

      if (!response.ok) {
        return {
          success: false,
          errors: json.errors || { general: json.message || 'Failed to create product' },
        };
      }

      const newProduct = json.data;
      setProducts((prev) => [newProduct, ...prev]);
      return { success: true, data: newProduct };
    } catch (err: any) {
      return {
        success: false,
        errors: { general: err.message || 'Network error occurred' },
      };
    } finally {
      setLoading(false);
    }
  }, []);

  const editProduct = useCallback(async (id: string, product: ProductInput) => {
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(product),
      });

      const json = await response.json();

      if (!response.ok) {
        return {
          success: false,
          errors: json.errors || { general: json.message || 'Failed to update product' },
        };
      }

      const updatedProduct = json.data;
      setProducts((prev) =>
        prev.map((p) => (p._id === id ? updatedProduct : p))
      );
      return { success: true, data: updatedProduct };
    } catch (err: any) {
      return {
        success: false,
        errors: { general: err.message || 'Network error occurred' },
      };
    } finally {
      setLoading(false);
    }
  }, []);

  const removeProduct = useCallback(async (id: string) => {
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/${id}`, {
        method: 'DELETE',
      });

      const json = await response.json();

      if (!response.ok) {
        throw new Error(json.message || 'Failed to delete product');
      }

      setProducts((prev) => prev.filter((p) => p._id !== id));
      return { success: true };
    } catch (err: any) {
      return {
        success: false,
        error: err.message || 'Network error occurred',
      };
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    products,
    loading,
    error,
    fetchProducts,
    createProduct,
    editProduct,
    removeProduct,
  };
};
