import { useEffect, useState } from 'react';
import { useProducts } from './hooks/useProducts';
import type { Product, ProductInput } from './types/product';
import { Modal } from './components/Modal';
import { ProductForm } from './components/ProductForm';
import { ProductList } from './components/ProductList';
import { Package, Moon, Sun, ShieldAlert, CheckCircle2, AlertCircle } from 'lucide-react';

interface Notification {
  type: 'success' | 'error';
  message: string;
}

export default function App() {
  const {
    products,
    loading,
    error,
    fetchProducts,
    createProduct,
    editProduct,
    removeProduct,
  } = useProducts();

  // Theme Management
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('theme');
    return saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches);
  });

  // Modal & Form State
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | undefined>(undefined);
  const [formPending, setFormPending] = useState(false);

  // Delete Confirmation State
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [deletePending, setDeletePending] = useState(false);

  // Notification State
  const [notification, setNotification] = useState<Notification | null>(null);

  useEffect(() => {
    // Initial fetch
    fetchProducts();
  }, [fetchProducts]);

  // Apply Theme
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  // Show auto-dismissing toast notifications
  const showNotification = (type: 'success' | 'error', message: string) => {
    setNotification({ type, message });
    setTimeout(() => {
      setNotification(null);
    }, 4000);
  };

  // CRUD Trigger Handlers
  const handleAddNewClick = () => {
    setEditingProduct(undefined);
    setIsFormOpen(true);
  };

  const handleEditClick = (product: Product) => {
    setEditingProduct(product);
    setIsFormOpen(true);
  };

  const handleDeleteClick = (id: string) => {
    setDeletingId(id);
  };

  const handleFormSubmit = async (data: ProductInput) => {
    setFormPending(true);
    let result;
    if (editingProduct) {
      result = await editProduct(editingProduct._id, data);
    } else {
      result = await createProduct(data);
    }
    setFormPending(false);

    if (result.success) {
      setIsFormOpen(false);
      setEditingProduct(undefined);
      showNotification(
        'success',
        editingProduct
          ? `Product "${data.name}" updated successfully.`
          : `Product "${data.name}" created successfully.`
      );
      return { success: true };
    } else {
      return { success: false, errors: result.errors };
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingId) return;
    setDeletePending(true);
    
    const productToDelete = products.find(p => p._id === deletingId);
    const productName = productToDelete ? productToDelete.name : 'Product';

    const result = await removeProduct(deletingId);
    setDeletePending(false);
    setDeletingId(null);

    if (result.success) {
      showNotification('success', `Product "${productName}" removed successfully.`);
    } else {
      showNotification('error', result.error || 'Failed to delete the product.');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 transition-colors duration-300 relative overflow-hidden font-sans">
      {/* Visual Ambient Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-glow-indigo pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-glow-pink pointer-events-none" />

      {/* Navigation Header */}
      <header className="sticky top-0 z-30 w-full border-b border-slate-200/50 dark:border-slate-800/40 bg-white/70 dark:bg-slate-950/70 backdrop-blur-md transition-colors">
        <div className="w-full px-6 sm:px-8 lg:px-12">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-2.5">
              <div className="flex items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-500 to-violet-600 p-2 shadow-lg shadow-indigo-500/30">
                <Package className="text-white" size={20} />
              </div>
              <span className="text-lg font-black tracking-tight bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300 bg-clip-text text-transparent">
                Product Management
              </span>
              <span className="hidden sm:inline-flex items-center rounded-md bg-indigo-500/10 px-2 py-0.5 text-xs font-medium text-indigo-600 dark:text-indigo-400 ring-1 ring-inset ring-indigo-500/20">
                v1.0.0
              </span>
            </div>

            {/* Right Header Actions */}
            <div className="flex items-center space-x-4">
              {/* Theme Toggle Button */}
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="rounded-xl border border-slate-200/60 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 p-2.5 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-800 dark:hover:text-white transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500"
                aria-label="Toggle theme mode"
              >
                {darkMode ? <Sun size={18} /> : <Moon size={18} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Toast Notification Container */}
      <div className="fixed bottom-5 right-5 z-50 max-w-sm w-full space-y-3 pointer-events-none">
        {notification && (
          <div className="flex items-center gap-3 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md p-4 shadow-xl pointer-events-auto transition-all duration-300 animate-slide-up">
            {notification.type === 'success' ? (
              <CheckCircle2 className="text-emerald-500 flex-shrink-0" size={20} />
            ) : (
              <AlertCircle className="text-rose-500 flex-shrink-0" size={20} />
            )}
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              {notification.message}
            </p>
          </div>
        )}
      </div>

      {/* Main Dashboard Layout */}
      <main className="w-full px-6 sm:px-8 lg:px-12 py-8 relative z-10 flex-1 flex flex-col">
        
        {/* Dashboard Title & Stats Intro */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Product Catalog
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1.5">
              Manage your local inventory assets, tracks codes, categories, and unit price in real-time.
            </p>
          </div>

          {/* Quick Counter widget */}
          <div className="flex items-center gap-4 bg-white/40 dark:bg-slate-900/30 border border-slate-200/50 dark:border-slate-800/40 rounded-2xl p-4 self-start sm:self-center">
            <div>
              <span className="block text-2xl font-black text-indigo-600 dark:text-indigo-400 leading-none">
                {products.length}
              </span>
              <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mt-1 block">
                Total Products
              </span>
            </div>
            <div className="h-8 w-[1px] bg-slate-200 dark:bg-slate-800" />
            <div>
              <span className="block text-2xl font-black text-slate-700 dark:text-slate-300 leading-none">
                {new Set(products.map((p) => p.category)).size}
              </span>
              <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mt-1 block">
                Categories
              </span>
            </div>
          </div>
        </div>

        {/* Product Catalog Listing */}
        <ProductList
          products={products}
          loading={loading}
          error={error}
          onEdit={handleEditClick}
          onDelete={handleDeleteClick}
          onAddNew={handleAddNewClick}
        />
      </main>

      {/* Product Form Modal (Handles Create and Update) */}
      <Modal
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        title={editingProduct ? 'Edit Product Details' : 'Register New Product'}
      >
        <ProductForm
          initialData={editingProduct}
          onSubmit={handleFormSubmit}
          onCancel={() => setIsFormOpen(false)}
          isPending={formPending}
        />
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={deletingId !== null}
        onClose={() => setDeletingId(null)}
        title="Confirm Removal"
      >
        <div className="space-y-5">
          <div className="flex items-start gap-4">
            <div className="rounded-full bg-rose-500/10 p-2.5 text-rose-500">
              <ShieldAlert size={24} />
            </div>
            <div>
              <h4 className="text-base font-bold text-slate-900 dark:text-white">
                Delete Product
              </h4>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                Are you sure you want to permanently remove this product from the database? This action is irreversible.
              </p>
            </div>
          </div>

          <div className="flex justify-end space-x-3 pt-4 border-t border-slate-200/50 dark:border-slate-800/50">
            <button
              onClick={() => setDeletingId(null)}
              disabled={deletePending}
              className="rounded-xl px-5 py-2.5 text-sm font-semibold text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              onClick={handleConfirmDelete}
              disabled={deletePending}
              className="rounded-xl bg-rose-600 hover:bg-rose-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors disabled:opacity-50 shadow-md shadow-rose-500/10"
            >
              {deletePending ? 'Deleting...' : 'Delete Product'}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
