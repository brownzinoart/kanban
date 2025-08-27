'use client';

import { PRODUCTS, PRIORITY_COLORS } from '@/lib/constants/products';
import type { Project } from '@/types';
import { cn } from '@/lib/utils/cn';

interface DailyDigestProps {
  todaysTasks: Project[];
  allProjects: Project[];
}

export default function DailyDigest({ todaysTasks, allProjects }: DailyDigestProps) {
  const getProductStats = () => {
    const stats = Object.values(PRODUCTS).map(product => {
      const projects = allProjects.filter(p => p.product === product.slug);
      const completed = projects.filter(p => p.status === 'deployed').length;
      const inProgress = projects.filter(p => p.status === 'development' || p.status === 'testing').length;
      const total = projects.length;
      
      return {
        ...product,
        total,
        completed,
        inProgress,
        completionRate: total > 0 ? Math.round((completed / total) * 100) : 0
      };
    });
    
    return stats;
  };

  const productStats = getProductStats();
  const urgentTasks = allProjects.filter(task => task.priority === 'urgent');
  const taskOfTheDay = allProjects.find(task => task.isTaskOfTheDay) || todaysTasks.find(task => task.priority === 'high') || todaysTasks[0];

  return (
    <div className="space-y-8">
      {/* Hero Task of the Day */}
      {taskOfTheDay && (
        <div className="card-enhanced rounded-2xl p-8 animate-slide-up">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="font-display font-bold text-fluid-2xl text-warm-gray-900 mb-2">
                🎯 Task of the Day
              </h2>
              <p className="text-fluid-base text-warm-gray-600">
                Your primary focus for today
              </p>
            </div>
            <span 
              className={cn(
                'px-3 py-1 rounded-full text-xs font-semibold',
                PRODUCTS[taskOfTheDay.product]?.color === '#3B82F6' ? 'bg-blue-100 text-blue-700' :
                PRODUCTS[taskOfTheDay.product]?.color === '#10B981' ? 'bg-emerald-100 text-emerald-700' :
                PRODUCTS[taskOfTheDay.product]?.color === '#8B5CF6' ? 'bg-violet-100 text-violet-700' :
                'bg-orange-100 text-orange-700'
              )}
            >
              {PRODUCTS[taskOfTheDay.product]?.icon} {PRODUCTS[taskOfTheDay.product]?.name}
            </span>
          </div>
          
          <div className="bg-white/50 backdrop-blur-sm rounded-xl p-6">
            <h3 className="font-display font-semibold text-fluid-lg text-warm-gray-900 mb-2">
              {taskOfTheDay.title}
            </h3>
            <p className="text-warm-gray-600 mb-4">
              {taskOfTheDay.description}
            </p>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-full bg-warm-gray-200 rounded-full h-2 min-w-[100px]">
                  <div 
                    className="h-2 rounded-full bg-gradient-to-r from-primary-400 to-primary-600 transition-all duration-700"
                    style={{ width: `${taskOfTheDay.progress}%` }}
                  />
                </div>
                <span className="text-sm font-semibold text-warm-gray-700">
                  {taskOfTheDay.progress}%
                </span>
              </div>
              
              {taskOfTheDay.priority && (
                <span className={cn(
                  'px-2 py-1 rounded-full text-xs font-medium',
                  PRIORITY_COLORS[taskOfTheDay.priority]
                )}>
                  {taskOfTheDay.priority.toUpperCase()}
                </span>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Product Stats Grid */}
      <div>
        <h2 className="font-display font-bold text-fluid-xl text-warm-gray-900 mb-6">
          📈 Product Overview
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {productStats.map((product, index) => (
            <div 
              key={product.slug}
              className="card-enhanced rounded-xl p-5 hover:scale-105 transition-all duration-300"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-2xl">{product.icon}</span>
                <span className="text-fluid-xs font-semibold text-warm-gray-500">
                  {product.total} total
                </span>
              </div>
              
              <h3 className="font-display font-semibold text-fluid-base text-warm-gray-900 mb-2">
                {product.name}
              </h3>
              
              <div className="space-y-2">
                <div className="flex justify-between text-fluid-xs">
                  <span className="text-warm-gray-600">Completed</span>
                  <span className="font-semibold text-green-600">{product.completed}</span>
                </div>
                <div className="flex justify-between text-fluid-xs">
                  <span className="text-warm-gray-600">In Progress</span>
                  <span className="font-semibold text-blue-600">{product.inProgress}</span>
                </div>
                
                <div className="w-full bg-warm-gray-200 rounded-full h-1.5 mt-3">
                  <div 
                    className="h-1.5 rounded-full bg-gradient-to-r from-green-400 to-green-600 transition-all duration-1000"
                    style={{ width: `${product.completionRate}%` }}
                  />
                </div>
                <p className="text-fluid-xs text-warm-gray-500 text-center">
                  {product.completionRate}% Complete
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Urgent Tasks */}
      {urgentTasks.length > 0 && (
        <div>
          <h2 className="font-display font-bold text-fluid-xl text-warm-gray-900 mb-6">
            🚨 Urgent Tasks
          </h2>
          <div className="space-y-3">
            {urgentTasks.slice(0, 3).map((task, index) => (
              <div 
                key={task.id}
                className="card-enhanced rounded-xl p-4 border-l-4 border-red-400 animate-slide-up"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-lg">{PRODUCTS[task.product]?.icon}</span>
                      <h3 className="font-semibold text-warm-gray-900 text-fluid-base">
                        {task.title}
                      </h3>
                    </div>
                    <p className="text-warm-gray-600 text-fluid-sm">
                      {task.description}
                    </p>
                  </div>
                  <span className="bg-red-100 text-red-700 px-2 py-1 rounded-full text-xs font-semibold">
                    URGENT
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}