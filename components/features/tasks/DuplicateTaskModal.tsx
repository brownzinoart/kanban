'use client';

import { useState } from 'react';
import { X, Copy, ChevronDown } from 'lucide-react';
import { PRODUCTS } from '@/lib/constants/products';
import type { Project, ProductType } from '@/types';
import toast from 'react-hot-toast';

interface DuplicateTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  project: Project;
  onDuplicate: (targetProduct: ProductType, targetStatus: string, updates?: Partial<Project>) => Promise<void>;
}

export default function DuplicateTaskModal({
  isOpen,
  onClose,
  project,
  onDuplicate
}: DuplicateTaskModalProps) {
  const [selectedProducts, setSelectedProducts] = useState<ProductType[]>([]);
  const [selectedStatus, setSelectedStatus] = useState('backlog');
  const [keepPriority, setKeepPriority] = useState(true);
  const [isDuplicating, setIsDuplicating] = useState(false);

  const productOptions = Object.values(PRODUCTS).filter(p => p.slug !== project.product);
  const statusOptions = PRODUCTS[selectedProducts[0] || 'weready']?.columns || PRODUCTS.weready.columns;

  const handleProductToggle = (productSlug: ProductType) => {
    setSelectedProducts(prev => 
      prev.includes(productSlug)
        ? prev.filter(p => p !== productSlug)
        : [...prev, productSlug]
    );
  };

  const handleDuplicate = async () => {
    if (selectedProducts.length === 0) {
      toast.error('Please select at least one product');
      return;
    }

    setIsDuplicating(true);
    
    try {
      const updates: Partial<Project> = {};
      if (!keepPriority) {
        updates.priority = 'medium';
        updates.isTaskOfTheDay = false;
      }

      for (const targetProduct of selectedProducts) {
        await onDuplicate(targetProduct, selectedStatus, updates);
      }

      toast.success(`Task duplicated to ${selectedProducts.length} product${selectedProducts.length > 1 ? 's' : ''}`);
      onClose();
    } catch (error) {
      toast.error('Failed to duplicate task');
    } finally {
      setIsDuplicating(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-hidden animate-slide-up">
        <div className="flex items-center justify-between p-6 border-b border-warm-gray-100">
          <div className="flex items-center gap-3">
            <Copy className="w-5 h-5 text-primary-600" />
            <h2 className="text-fluid-lg font-display font-bold text-warm-gray-900">
              Duplicate Task
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-warm-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-warm-gray-500" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Original Task Info */}
          <div className="bg-warm-gray-50 rounded-xl p-4">
            <h3 className="font-semibold text-warm-gray-900 mb-1">{project.title}</h3>
            <div className="flex items-center gap-2 text-fluid-sm text-warm-gray-600">
              <span>{PRODUCTS[project.product]?.icon} {PRODUCTS[project.product]?.name}</span>
              <span>•</span>
              <span className="capitalize">{project.status}</span>
              {project.priority && (
                <>
                  <span>•</span>
                  <span className="capitalize">{project.priority} priority</span>
                </>
              )}
            </div>
          </div>

          {/* Target Products */}
          <div>
            <label className="block text-fluid-sm font-semibold text-warm-gray-900 mb-3">
              Duplicate to which products?
            </label>
            <div className="grid grid-cols-1 gap-2">
              {productOptions.map((product) => (
                <label
                  key={product.slug}
                  className="flex items-center gap-3 p-3 rounded-xl border border-warm-gray-200 hover:border-primary-200 hover:bg-primary-50/30 transition-all cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={selectedProducts.includes(product.slug)}
                    onChange={() => handleProductToggle(product.slug)}
                    className="w-4 h-4 text-primary-600 border-warm-gray-300 rounded focus:ring-primary-500 focus:ring-2"
                  />
                  <span className="text-lg">{product.icon}</span>
                  <span className="font-medium text-warm-gray-900">{product.name}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Target Status */}
          <div>
            <label className="block text-fluid-sm font-semibold text-warm-gray-900 mb-2">
              Starting status
            </label>
            <div className="relative">
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="w-full px-4 py-3 border border-warm-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent text-fluid-sm font-medium bg-white appearance-none cursor-pointer"
              >
                {statusOptions.map((status) => (
                  <option key={status.id} value={status.id}>
                    {status.title}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-warm-gray-400 pointer-events-none" />
            </div>
          </div>

          {/* Priority Options */}
          <div>
            <label className="flex items-center gap-3 p-3 rounded-xl border border-warm-gray-200 hover:bg-warm-gray-50 transition-colors cursor-pointer">
              <input
                type="checkbox"
                checked={keepPriority}
                onChange={(e) => setKeepPriority(e.target.checked)}
                className="w-4 h-4 text-primary-600 border-warm-gray-300 rounded focus:ring-primary-500 focus:ring-2"
              />
              <div>
                <span className="font-medium text-warm-gray-900">Keep current priority</span>
                <p className="text-fluid-xs text-warm-gray-600">
                  Maintain {project.priority || 'medium'} priority and task-of-day status
                </p>
              </div>
            </label>
          </div>
        </div>

        <div className="flex gap-3 p-6 border-t border-warm-gray-100">
          <button
            onClick={onClose}
            disabled={isDuplicating}
            className="flex-1 px-4 py-3 border border-warm-gray-200 rounded-xl text-fluid-sm font-semibold text-warm-gray-600 hover:bg-warm-gray-50 transition-all duration-200 disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            onClick={handleDuplicate}
            disabled={isDuplicating || selectedProducts.length === 0}
            className="flex-1 bg-gradient-to-r from-primary-500 to-primary-600 text-white px-4 py-3 rounded-xl text-fluid-sm font-semibold hover:from-primary-600 hover:to-primary-700 hover:shadow-glow disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-[1.02] flex items-center justify-center gap-2"
          >
            {isDuplicating ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                Duplicating...
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                Duplicate Task
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}