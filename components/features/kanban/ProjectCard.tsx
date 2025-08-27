'use client';

import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Star, AlertCircle } from 'lucide-react';
import InlineEdit from '@/components/ui/InlineEdit';
import ProjectActions from './ProjectActions';
import toast from 'react-hot-toast';
import type { Project } from '@/types';

interface ProjectCardProps {
  project: Project;
  isDragging?: boolean;
  onUpdate?: (projectId: string, updates: Partial<Project>) => void;
  onDelete?: (projectId: string) => void;
  onViewDetails?: (projectId: string) => void;
  onDuplicate?: (projectId: string) => void;
}

const getPriorityCardStyle = (priority?: string, isTaskOfTheDay?: boolean) => {
  if (isTaskOfTheDay) {
    return {
      background: 'bg-gradient-to-br from-amber-50 to-amber-100/50',
      border: 'border-amber-200',
      shadow: 'shadow-amber-100/50'
    };
  }
  
  switch (priority) {
    case 'urgent':
      return {
        background: 'bg-gradient-to-br from-red-50 to-red-100/50',
        border: 'border-red-200',
        shadow: 'shadow-red-100/50'
      };
    case 'high':
      return {
        background: 'bg-gradient-to-br from-orange-50 to-orange-100/50',
        border: 'border-orange-200',
        shadow: 'shadow-orange-100/50'
      };
    case 'medium':
      return {
        background: 'bg-gradient-to-br from-blue-50 to-blue-100/50',
        border: 'border-blue-200',
        shadow: 'shadow-blue-100/50'
      };
    case 'low':
      return {
        background: 'bg-gradient-to-br from-gray-50 to-gray-100/50',
        border: 'border-gray-200',
        shadow: 'shadow-gray-100/50'
      };
    default:
      return {
        background: 'bg-gradient-to-br from-white to-warm-gray-50/50',
        border: 'border-warm-gray-200',
        shadow: 'shadow-warm-gray-100/50'
      };
  }
};

export default function ProjectCard({ 
  project, 
  isDragging = false,
  onUpdate,
  onDelete,
  onViewDetails,
  onDuplicate,
}: ProjectCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging: isSortableDragging,
  } = useSortable({ id: project.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const cardStyle = getPriorityCardStyle(project.priority, project.isTaskOfTheDay);

  const handleTitleUpdate = async (newTitle: string) => {
    if (onUpdate) {
      try {
        await onUpdate(project.id, { title: newTitle });
        toast.success('Title updated');
      } catch {
        toast.error('Failed to update title');
      }
    }
  };

  const handleDuplicate = () => {
    onDuplicate?.(project.id);
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`group rounded-xl transition-all duration-300 animate-slide-up ${cardStyle.background} border-2 ${cardStyle.border} ${cardStyle.shadow} hover:shadow-lg hover:scale-[1.02] ${
        isDragging || isSortableDragging ? 'opacity-60 cursor-grabbing scale-105' : ''
      }`}
    >
      <div 
        {...attributes}
        {...listeners}
        className="cursor-grab active:cursor-grabbing"
      >
        <div className="p-4">
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                {project.isTaskOfTheDay && (
                  <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
                )}
                {project.priority === 'urgent' && (
                  <AlertCircle className="w-4 h-4 text-red-600" />
                )}
                {project.priority && project.priority !== 'urgent' && (
                  <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                    project.priority === 'high' ? 'bg-orange-200 text-orange-800' :
                    project.priority === 'medium' ? 'bg-blue-200 text-blue-800' :
                    'bg-gray-200 text-gray-800'
                  }`}>
                    {project.priority.toUpperCase()}
                  </div>
                )}
              </div>
              <InlineEdit
                value={project.title}
                onSave={handleTitleUpdate}
                className="font-display font-semibold text-fluid-base text-warm-gray-900 leading-tight"
              />
            </div>
            <ProjectActions
              onEdit={() => onViewDetails?.(project.id)}
              onDelete={() => onDelete?.(project.id)}
              onViewActivities={() => onViewDetails?.(project.id)}
              onDuplicate={handleDuplicate}
              onSetTaskOfDay={() => onUpdate?.(project.id, { isTaskOfTheDay: !project.isTaskOfTheDay })}
              onSetUrgent={() => onUpdate?.(project.id, { priority: project.priority === 'urgent' ? 'high' : 'urgent' })}
              isTaskOfTheDay={project.isTaskOfTheDay}
              isUrgent={project.priority === 'urgent'}
            />
          </div>
          
          {project.description && (
            <p className="text-fluid-sm text-warm-gray-700 mb-4 line-clamp-2 leading-relaxed">
              {project.description}
            </p>
          )}
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${
                project.status === 'deployed' ? 'bg-green-500' : 
                project.status === 'testing' ? 'bg-yellow-500' : 
                project.status === 'development' ? 'bg-blue-500' :
                project.status === 'design' ? 'bg-purple-500' :
                'bg-gray-400'
              }`}></div>
              <span className="text-fluid-sm text-warm-gray-700 capitalize font-medium">
                {project.status.toLowerCase().replace('_', ' ')}
              </span>
            </div>
            {project._count.activities > 0 && (
              <div className="flex items-center gap-1.5 text-fluid-sm text-warm-gray-600">
                <div className="w-1.5 h-1.5 bg-primary-500 rounded-full animate-pulse"></div>
                <span className="font-medium">{project._count.activities}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}