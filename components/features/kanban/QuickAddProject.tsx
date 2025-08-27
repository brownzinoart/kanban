'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';

interface QuickAddProjectProps {
  status: string;
  onAdd: (project: { title: string; description?: string; status: string }) => void;
}

export default function QuickAddProject({ status, onAdd }: QuickAddProjectProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      onAdd({
        title: title.trim(),
        description: description.trim() || undefined,
        status,
      });
      setTitle('');
      setDescription('');
      setIsAdding(false);
    }
  };

  const handleCancel = () => {
    setTitle('');
    setDescription('');
    setIsAdding(false);
  };

  if (!isAdding) {
    return (
      <button
        onClick={() => setIsAdding(true)}
        className="w-full p-4 border-2 border-dashed border-warm-gray-300 rounded-xl text-warm-gray-500 hover:border-warm-gray-400 hover:text-warm-gray-600 hover:bg-white/50 transition-all duration-300 flex items-center justify-center gap-2.5 group"
      >
        <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
        <span className="text-fluid-sm font-semibold">Add Project</span>
      </button>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card-enhanced rounded-xl p-5 animate-slide-up">
      <div className="space-y-3">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Project title"
          className="w-full px-4 py-3 border border-warm-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent text-fluid-sm font-medium bg-white/80 backdrop-blur-sm transition-all duration-200"
          autoFocus
        />
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description (optional)"
          className="w-full px-4 py-3 border border-warm-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent text-fluid-sm bg-white/80 backdrop-blur-sm transition-all duration-200 resize-none"
          rows={3}
        />
        <div className="flex gap-2">
          <button
            type="submit"
            disabled={!title.trim()}
            className="flex-1 bg-gradient-to-r from-primary-500 to-primary-600 text-white px-4 py-2.5 rounded-lg text-fluid-sm font-semibold hover:from-primary-600 hover:to-primary-700 hover:shadow-glow disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-[1.02]"
          >
            Add Project
          </button>
          <button
            type="button"
            onClick={handleCancel}
            className="px-4 py-2.5 border border-warm-gray-200 rounded-lg text-fluid-sm font-semibold text-warm-gray-600 hover:bg-white/80 hover:border-warm-gray-300 transition-all duration-200"
          >
            Cancel
          </button>
        </div>
      </div>
    </form>
  );
}