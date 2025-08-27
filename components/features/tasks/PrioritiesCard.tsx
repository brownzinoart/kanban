'use client';

import { PRODUCTS, PRIORITY_COLORS } from '@/lib/constants/products';
import type { Project, ProductType } from '@/types';
import { cn } from '@/lib/utils/cn';

interface PrioritiesCardProps {
  projects: Project[];
  product: ProductType;
  onTaskClick?: (projectId: string) => void;
}

export default function PrioritiesCard({ 
  projects, 
  product,
  onTaskClick
}: PrioritiesCardProps) {
  const productConfig = PRODUCTS[product];
  
  // Get priority tasks - urgent first, then high, then task of the day
  const urgentTasks = projects.filter(task => task.priority === 'urgent');
  const highPriorityTasks = projects.filter(task => task.priority === 'high');
  const taskOfTheDay = projects.find(task => task.isTaskOfTheDay);
  
  // Combine and deduplicate
  const priorityTasks = [
    ...urgentTasks,
    ...highPriorityTasks.filter(task => !urgentTasks.includes(task)),
  ];
  
  // Add task of the day if it's not already included
  if (taskOfTheDay && !priorityTasks.includes(taskOfTheDay)) {
    priorityTasks.unshift(taskOfTheDay);
  }

  if (priorityTasks.length === 0) {
    return null;
  }

  return (
    <div className="mb-8">
      <div className="card-enhanced rounded-2xl p-6 animate-slide-up">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h2 className="font-display font-bold text-fluid-xl text-warm-gray-900 mb-2">
              📌 Priorities
            </h2>
            <p className="text-fluid-base text-warm-gray-600">
              High-priority tasks for {productConfig.name}
            </p>
          </div>
          <span 
            className={cn(
              'px-3 py-1 rounded-full text-xs font-semibold',
              productConfig.color === '#3B82F6' ? 'bg-blue-100 text-blue-700' :
              productConfig.color === '#10B981' ? 'bg-emerald-100 text-emerald-700' :
              productConfig.color === '#8B5CF6' ? 'bg-violet-100 text-violet-700' :
              'bg-orange-100 text-orange-700'
            )}
          >
            {productConfig.icon} {priorityTasks.length} task{priorityTasks.length !== 1 ? 's' : ''}
          </span>
        </div>
        
        <div className="space-y-3">
          {priorityTasks.slice(0, 5).map((task, index) => (
            <div 
              key={task.id}
              onClick={() => onTaskClick?.(task.id)}
              className={cn(
                "bg-white/50 backdrop-blur-sm rounded-xl p-4 border transition-all duration-300 animate-slide-up cursor-pointer hover:shadow-md hover:scale-[1.02]",
                task.isTaskOfTheDay ? "border-l-4 border-l-amber-400 bg-amber-50/30" :
                task.priority === 'urgent' ? "border-l-4 border-l-red-400 bg-red-50/30" :
                task.priority === 'high' ? "border-l-4 border-l-orange-400 bg-orange-50/30" :
                "border-warm-gray-200"
              )}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    {task.isTaskOfTheDay && (
                      <span className="w-4 h-4 text-amber-500">⭐</span>
                    )}
                    <h3 className="font-semibold text-warm-gray-900 text-fluid-base">
                      {task.title}
                    </h3>
                  </div>
                  
                  {task.description && (
                    <p className="text-warm-gray-600 text-fluid-sm mb-2 line-clamp-1">
                      {task.description}
                    </p>
                  )}
                  
                  <div className="flex items-center gap-3">
                    {/* Status */}
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${
                        task.status === 'deployed' ? 'bg-green-500' : 
                        task.status === 'testing' ? 'bg-yellow-500' : 
                        task.status === 'development' ? 'bg-blue-500' :
                        task.status === 'design' ? 'bg-purple-500' :
                        'bg-gray-400'
                      }`}></div>
                      <span className="text-xs text-warm-gray-500 capitalize font-medium">
                        {task.status.replace('_', ' ').toLowerCase()}
                      </span>
                    </div>
                    
                    {/* Priority Badge */}
                    {task.priority && (
                      <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                        task.priority === 'urgent' ? 'bg-red-100 text-red-700' :
                        task.priority === 'high' ? 'bg-orange-100 text-orange-700' :
                        task.priority === 'medium' ? 'bg-blue-100 text-blue-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {task.priority.toUpperCase()}
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="flex flex-col items-end gap-2">
                  {/* Activity indicator */}
                  {task._count.activities > 0 && (
                    <div className="flex items-center gap-1 text-xs text-warm-gray-400">
                      <div className="w-1.5 h-1.5 bg-primary-400 rounded-full animate-pulse"></div>
                      <span>{task._count.activities}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {priorityTasks.length > 5 && (
          <div className="mt-4 text-center">
            <span className="text-fluid-sm text-warm-gray-500">
              +{priorityTasks.length - 5} more priority task{priorityTasks.length - 5 !== 1 ? 's' : ''}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}