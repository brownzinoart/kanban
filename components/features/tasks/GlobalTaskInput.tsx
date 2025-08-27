'use client';

import { useState } from 'react';
import { Plus, ChevronDown } from 'lucide-react';
import { PRODUCTS } from '@/lib/constants/products';
import type { ProductType } from '@/types';
import toast from 'react-hot-toast';

interface GlobalTaskInputProps {
  onCreateTask: (task: {
    title: string;
    description?: string;
    product: ProductType;
    status: string;
    priority: 'low' | 'medium' | 'high' | 'urgent';
  }) => Promise<void>;
  defaultProduct?: ProductType;
  className?: string;
}

export default function GlobalTaskInput({ 
  onCreateTask, 
  defaultProduct = 'weready',
  className = ''
}: GlobalTaskInputProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<ProductType>(defaultProduct);
  const [selectedStatus, setSelectedStatus] = useState('backlog');
  const [selectedPriority, setSelectedPriority] = useState<'low' | 'medium' | 'high' | 'urgent'>('medium');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title.trim()) {
      toast.error('Task title is required');
      return;
    }

    try {
      await onCreateTask({
        title: title.trim(),
        description: description.trim() || undefined,
        product: selectedProduct,
        status: selectedStatus,
        priority: selectedPriority
      });

      // Reset form
      setTitle('');
      setDescription('');
      setSelectedStatus('backlog');
      setSelectedPriority('medium');
      setIsExpanded(false);
      
      toast.success('Task created successfully');
    } catch {
      toast.error('Failed to create task');
    }
  };

  const handleCancel = () => {
    setTitle('');
    setDescription('');
    setSelectedStatus('backlog');
    setSelectedPriority('medium');
    setIsExpanded(false);
  };

  const productOptions = Object.values(PRODUCTS);
  const columnOptions = PRODUCTS[selectedProduct]?.columns || [];
  
  const priorityOptions = [
    { value: 'low', label: 'Low', color: 'bg-gray-100 text-gray-700' },
    { value: 'medium', label: 'Medium', color: 'bg-blue-100 text-blue-700' },
    { value: 'high', label: 'High', color: 'bg-orange-100 text-orange-700' },
    { value: 'urgent', label: 'Urgent', color: 'bg-red-100 text-red-700' }
  ];

  if (!isExpanded) {
    return (
      <div className={`mb-8 ${className}`}>
        <button
          onClick={() => setIsExpanded(true)}
          className="w-full max-w-2xl mx-auto flex items-center gap-3 p-4 bg-gradient-to-r from-white/80 to-white/60 backdrop-blur-sm border border-white/30 rounded-2xl shadow-glow hover:shadow-glow-lg hover:scale-[1.02] transition-all duration-300 group"
        >
          <Plus className="w-5 h-5 text-primary-600 group-hover:rotate-90 transition-transform duration-300" />
          <span className="text-fluid-base font-semibold text-warm-gray-700 group-hover:text-primary-700 transition-colors">
            Create new task...
          </span>
          <div className="ml-auto flex items-center gap-2 text-fluid-xs text-warm-gray-500">
            <span className="px-2 py-1 bg-white/60 rounded-full">
              {PRODUCTS[selectedProduct]?.icon} {PRODUCTS[selectedProduct]?.name}
            </span>
          </div>
        </button>
      </div>
    );
  }

  return (
    <div className={`mb-8 ${className}`}>
      <div className="max-w-2xl mx-auto">
        <form onSubmit={handleSubmit} className="card-enhanced rounded-2xl p-6 animate-slide-up">
          <div className="space-y-4">
            {/* Task Title */}
            <div>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="What needs to be done?"
                className="w-full px-4 py-3 border border-warm-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent text-fluid-base font-semibold bg-white/80 backdrop-blur-sm transition-all duration-200"
                autoFocus
              />
            </div>

            {/* Product and Status Selection */}
            <div className="grid grid-cols-2 gap-4">
              {/* Product Selector */}
              <div className="relative">
                <select
                  value={selectedProduct}
                  onChange={(e) => {
                    setSelectedProduct(e.target.value as ProductType);
                    setSelectedStatus('backlog'); // Reset status when product changes
                  }}
                  className="w-full px-4 py-3 border border-warm-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent text-fluid-sm font-medium bg-white/80 backdrop-blur-sm transition-all duration-200 appearance-none cursor-pointer"
                >
                  {productOptions.map((product) => (
                    <option key={product.slug} value={product.slug}>
                      {product.icon} {product.name}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-warm-gray-400 pointer-events-none" />
              </div>

              {/* Status Selector */}
              <div className="relative">
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="w-full px-4 py-3 border border-warm-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent text-fluid-sm font-medium bg-white/80 backdrop-blur-sm transition-all duration-200 appearance-none cursor-pointer"
                >
                  {columnOptions.map((column) => (
                    <option key={column.id} value={column.id}>
                      {column.title}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-warm-gray-400 pointer-events-none" />
              </div>
            </div>

            {/* Priority and Description Row */}
            <div className="grid grid-cols-1 gap-4">
              {/* Priority Selector */}
              <div className="relative">
                <select
                  value={selectedPriority}
                  onChange={(e) => setSelectedPriority(e.target.value as 'low' | 'medium' | 'high' | 'urgent')}
                  className="w-full px-4 py-3 border border-warm-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent text-fluid-sm font-medium bg-white/80 backdrop-blur-sm transition-all duration-200 appearance-none cursor-pointer"
                >
                  {priorityOptions.map((priority) => (
                    <option key={priority.value} value={priority.value}>
                      {priority.label} Priority
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-warm-gray-400 pointer-events-none" />
              </div>

              {/* Description */}
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Add description (optional)"
                className="w-full px-4 py-3 border border-warm-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent text-fluid-sm bg-white/80 backdrop-blur-sm transition-all duration-200 resize-none"
                rows={2}
              />
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-2">
              <button
                type="submit"
                disabled={!title.trim()}
                className="flex-1 bg-gradient-to-r from-primary-500 to-primary-600 text-white px-6 py-3 rounded-xl text-fluid-sm font-semibold hover:from-primary-600 hover:to-primary-700 hover:shadow-glow disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-[1.02]"
              >
                Create Task
              </button>
              <button
                type="button"
                onClick={handleCancel}
                className="px-6 py-3 border border-warm-gray-200 rounded-xl text-fluid-sm font-semibold text-warm-gray-600 hover:bg-white/80 hover:border-warm-gray-300 transition-all duration-200"
              >
                Cancel
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}