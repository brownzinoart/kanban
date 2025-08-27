'use client';

import { useDroppable } from '@dnd-kit/core';
import {
  SortableContext,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import ProjectCard from './ProjectCard';
import QuickAddProject from './QuickAddProject';
import type { Project } from '@/types';

interface KanbanColumnProps {
  id: string;
  title: string;
  color: string;
  projects: Project[];
  onProjectCreate: (project: { title: string; description?: string; status: string; progress?: number }) => Promise<void>;
  onProjectUpdate: (projectId: string, updates: Partial<Project>) => Promise<void>;
  onProjectDelete: (projectId: string) => Promise<void>;
  onViewProjectDetails?: (projectId: string) => void;
  onProjectDuplicate?: (projectId: string) => void;
}

export default function KanbanColumn({ 
  id, 
  title, 
  color, 
  projects,
  onProjectCreate,
  onProjectUpdate,
  onProjectDelete,
  onViewProjectDetails,
  onProjectDuplicate
}: KanbanColumnProps) {
  const { setNodeRef, isOver } = useDroppable({
    id: id,
  });

  return (
    <div
      ref={setNodeRef}
      className={`flex flex-col h-full min-h-[600px] column-enhanced ${color} rounded-2xl border-2 transition-all duration-300 animate-slide-up ${
        isOver ? 'border-primary-400 shadow-glow-lg scale-[1.02]' : ''
      }`}
    >
      <div className="p-5 border-b border-white/30">
        <div className="flex items-center justify-between">
          <h3 className="font-display font-bold text-fluid-lg text-warm-gray-900 tracking-tight">{title}</h3>
          <span className="bg-white/90 backdrop-blur-sm text-warm-gray-700 text-fluid-xs font-semibold px-3 py-1.5 rounded-full border border-white/40 shadow-sm">
            {projects.length}
          </span>
        </div>
      </div>
      
      <div className="flex-1 p-4 space-y-3 overflow-y-auto">
        <SortableContext
          items={projects.map(p => p.id)}
          strategy={verticalListSortingStrategy}
        >
          {projects.map((project) => (
            <ProjectCard 
              key={project.id} 
              project={project}
              onUpdate={onProjectUpdate}
              onDelete={onProjectDelete}
              onViewDetails={onViewProjectDetails}
              onDuplicate={onProjectDuplicate}
            />
          ))}
          
          <QuickAddProject
            status={id}
            onAdd={onProjectCreate}
          />
          
          {projects.length === 0 && (
            <div className="text-center py-16 text-warm-gray-400 animate-fade-in">
              <div className="w-16 h-16 bg-gradient-to-br from-warm-gray-100 to-warm-gray-200 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-inner">
                <div className="w-8 h-8 bg-gradient-to-br from-warm-gray-200 to-warm-gray-300 rounded-xl opacity-60"></div>
              </div>
              <p className="text-fluid-sm font-medium text-warm-gray-500">No projects yet</p>
              <p className="text-fluid-xs text-warm-gray-400 mt-1">Drag a project here or add a new one</p>
            </div>
          )}
        </SortableContext>
      </div>
    </div>
  );
}