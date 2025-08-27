'use client';

import { useState, useEffect } from 'react';
import { X, Calendar, User, Tag, AlertCircle, Star, Trash2 } from 'lucide-react';
import { PRODUCTS } from '@/lib/constants/products';
import type { Project, ProductType, Activity } from '@/types';
import toast from 'react-hot-toast';

interface TaskDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  project: Project;
  onUpdate: (updates: Partial<Project>) => Promise<void>;
  onDelete: () => void;
  activities: Activity[];
}

export default function TaskDetailsModal({
  isOpen,
  onClose,
  project,
  onUpdate,
  onDelete,
  activities
}: TaskDetailsModalProps) {
  const [title, setTitle] = useState(project.title);
  const [description, setDescription] = useState(project.description || '');
  const [assignee, setAssignee] = useState(project.assignee || '');
  const [dueDate, setDueDate] = useState(project.dueDate || '');
  const [priority, setPriority] = useState(project.priority || 'medium');
  const [status, setStatus] = useState(project.status);
  const [tags, setTags] = useState(project.tags?.join(', ') || '');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const productConfig = PRODUCTS[project.product];
  const statusOptions = productConfig?.columns || [];
  const priorityOptions = [
    { value: 'low', label: 'Low', color: 'text-gray-600' },
    { value: 'medium', label: 'Medium', color: 'text-blue-600' },
    { value: 'high', label: 'High', color: 'text-orange-600' },
    { value: 'urgent', label: 'Urgent', color: 'text-red-600' }
  ];

  // Reset form when project changes
  useEffect(() => {
    setTitle(project.title);
    setDescription(project.description || '');
    setAssignee(project.assignee || '');
    setDueDate(project.dueDate || '');
    setPriority(project.priority || 'medium');
    setStatus(project.status);
    setTags(project.tags?.join(', ') || '');
  }, [project]);

  const handleSave = async () => {
    if (!title.trim()) {
      toast.error('Title is required');
      return;
    }

    setIsSaving(true);
    
    try {
      const updates: Partial<Project> = {
        title: title.trim(),
        description: description.trim() || undefined,
        assignee: assignee.trim() || undefined,
        dueDate: dueDate || undefined,
        priority: priority as Project['priority'],
        status: status,
        tags: tags.trim() ? tags.split(',').map(tag => tag.trim()).filter(Boolean) : []
      };

      await onUpdate(updates);
      toast.success('Task updated successfully');
    } catch (error) {
      toast.error('Failed to update task');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async () => {
    try {
      await onDelete();
      toast.success('Task deleted');
      onClose();
    } catch (error) {
      toast.error('Failed to delete task');
    }
  };

  const toggleTaskOfDay = async () => {
    try {
      await onUpdate({ isTaskOfTheDay: !project.isTaskOfTheDay });
      toast.success(project.isTaskOfTheDay ? 'Removed from Task of Day' : 'Set as Task of Day');
    } catch (error) {
      toast.error('Failed to update task');
    }
  };

  const formatRelativeTime = (timestamp: string) => {
    const now = new Date();
    const activityTime = new Date(timestamp);
    const diffInMinutes = Math.floor((now.getTime() - activityTime.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours}h ago`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `${diffInDays}d ago`;
    
    return activityTime.toLocaleDateString();
  };

  const getActivityIcon = (type: Activity['type']) => {
    switch (type) {
      case 'created': return '🆕';
      case 'updated': return '✏️';
      case 'moved': return '➡️';
      case 'commented': return '💬';
      case 'priority_changed': return '⚡';
      case 'assigned': return '👤';
      case 'task_of_day': return '⭐';
      case 'duplicated': return '📋';
      default: return '📝';
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden animate-slide-up">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-warm-gray-100">
          <div className="flex items-center gap-3">
            <span className="text-2xl">{productConfig.icon}</span>
            <div>
              <h2 className="text-fluid-lg font-display font-bold text-warm-gray-900">
                Edit Task
              </h2>
              <p className="text-fluid-sm text-warm-gray-600">
                {productConfig.name} • {status.replace('_', ' ')}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={toggleTaskOfDay}
              className={`p-2 rounded-lg transition-colors ${
                project.isTaskOfTheDay 
                  ? 'bg-amber-100 text-amber-600 hover:bg-amber-200' 
                  : 'hover:bg-warm-gray-100 text-warm-gray-500'
              }`}
              title={project.isTaskOfTheDay ? 'Remove from Task of Day' : 'Set as Task of Day'}
            >
              <Star className={`w-4 h-4 ${project.isTaskOfTheDay ? 'fill-current' : ''}`} />
            </button>
            <button
              onClick={onClose}
              className="p-2 hover:bg-warm-gray-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-warm-gray-500" />
            </button>
          </div>
        </div>

        <div className="flex h-[600px]">
          {/* Main Content */}
          <div className="flex-1 p-6 overflow-y-auto">
            <div className="space-y-6">
              {/* Title */}
              <div>
                <label className="block text-fluid-sm font-semibold text-warm-gray-900 mb-2">
                  Title
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-4 py-3 border border-warm-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent text-fluid-base font-semibold"
                  placeholder="Task title..."
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-fluid-sm font-semibold text-warm-gray-900 mb-2">
                  Description
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                  className="w-full px-4 py-3 border border-warm-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent text-fluid-sm resize-none"
                  placeholder="Add a description..."
                />
              </div>

              {/* Status and Priority */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-fluid-sm font-semibold text-warm-gray-900 mb-2">
                    Status
                  </label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="w-full px-4 py-3 border border-warm-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent text-fluid-sm appearance-none cursor-pointer"
                  >
                    {statusOptions.map((option) => (
                      <option key={option.id} value={option.id}>
                        {option.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-fluid-sm font-semibold text-warm-gray-900 mb-2">
                    Priority
                  </label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value as 'low' | 'medium' | 'high' | 'urgent')}
                    className="w-full px-4 py-3 border border-warm-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent text-fluid-sm appearance-none cursor-pointer"
                  >
                    {priorityOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Assignee and Due Date */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-fluid-sm font-semibold text-warm-gray-900 mb-2">
                    <User className="w-4 h-4 inline mr-1" />
                    Assignee
                  </label>
                  <input
                    type="text"
                    value={assignee}
                    onChange={(e) => setAssignee(e.target.value)}
                    className="w-full px-4 py-3 border border-warm-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent text-fluid-sm"
                    placeholder="Assign to..."
                  />
                </div>

                <div>
                  <label className="block text-fluid-sm font-semibold text-warm-gray-900 mb-2">
                    <Calendar className="w-4 h-4 inline mr-1" />
                    Due Date
                  </label>
                  <input
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    className="w-full px-4 py-3 border border-warm-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent text-fluid-sm"
                  />
                </div>
              </div>

              {/* Tags */}
              <div>
                <label className="block text-fluid-sm font-semibold text-warm-gray-900 mb-2">
                  <Tag className="w-4 h-4 inline mr-1" />
                  Tags
                </label>
                <input
                  type="text"
                  value={tags}
                  onChange={(e) => setTags(e.target.value)}
                  className="w-full px-4 py-3 border border-warm-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent text-fluid-sm"
                  placeholder="tag1, tag2, tag3"
                />
                <p className="text-fluid-xs text-warm-gray-500 mt-1">Separate tags with commas</p>
              </div>
            </div>
          </div>

          {/* Activity Sidebar */}
          <div className="w-80 border-l border-warm-gray-100 bg-warm-gray-50">
            <div className="p-4 border-b border-warm-gray-100">
              <h3 className="font-semibold text-warm-gray-900">Activity</h3>
              <p className="text-fluid-xs text-warm-gray-600">{activities.length} total activities</p>
            </div>
            
            <div className="p-4 overflow-y-auto max-h-[500px]">
              {activities.length === 0 ? (
                <p className="text-fluid-sm text-warm-gray-500 text-center py-8">
                  No activities yet
                </p>
              ) : (
                <div className="space-y-3">
                  {activities.map((activity) => (
                    <div key={activity.id} className="flex gap-3">
                      <div className="text-lg flex-shrink-0 mt-0.5">
                        {getActivityIcon(activity.type)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-fluid-sm text-warm-gray-900 leading-relaxed">
                          {activity.description}
                        </p>
                        <p className="text-fluid-xs text-warm-gray-500 mt-1">
                          {formatRelativeTime(activity.timestamp)}
                          {activity.user && ` by ${activity.user}`}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t border-warm-gray-100 bg-warm-gray-50">
          <button
            onClick={() => setShowDeleteConfirm(true)}
            className="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors text-fluid-sm font-medium"
          >
            <Trash2 className="w-4 h-4" />
            Delete Task
          </button>

          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="px-6 py-3 border border-warm-gray-200 rounded-xl text-fluid-sm font-semibold text-warm-gray-600 hover:bg-white transition-all duration-200"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={isSaving || !title.trim()}
              className="px-6 py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-xl text-fluid-sm font-semibold hover:from-primary-600 hover:to-primary-700 hover:shadow-glow disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center gap-2"
            >
              {isSaving && (
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              )}
              Save Changes
            </button>
          </div>
        </div>

        {/* Delete Confirmation Modal */}
        {showDeleteConfirm && (
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center rounded-2xl">
            <div className="bg-white rounded-xl shadow-xl p-6 max-w-sm w-full mx-4">
              <div className="flex items-center gap-3 mb-4">
                <AlertCircle className="w-6 h-6 text-red-500" />
                <h3 className="font-semibold text-warm-gray-900">Delete Task</h3>
              </div>
              <p className="text-fluid-sm text-warm-gray-600 mb-6">
                Are you sure you want to delete "{project.title}"? This action cannot be undone.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowDeleteConfirm(false)}
                  className="flex-1 px-4 py-2 border border-warm-gray-200 rounded-lg text-fluid-sm font-medium text-warm-gray-600 hover:bg-warm-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleDelete}
                  className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg text-fluid-sm font-medium hover:bg-red-700 transition-colors"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}