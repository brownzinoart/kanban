'use client';

import { useState } from 'react';
import { useKanbanDataSync } from '@/lib/hooks/useKanbanDataSync';
import { PRODUCTS } from '@/lib/constants/products';
import TabNavigation from '@/components/features/tabs/TabNavigation';
import KanbanBoard from '@/components/features/kanban/KanbanBoard';
import GlobalTaskInput from '@/components/features/tasks/GlobalTaskInput';
import PrioritiesCard from '@/components/features/tasks/PrioritiesCard';
import DuplicateTaskModal from '@/components/features/tasks/DuplicateTaskModal';
import TaskDetailsModal from '@/components/features/tasks/TaskDetailsModal';
import type { Project, ProductType } from '@/types';

export default function IdeasPage() {
  const { 
    getProjectsByProduct, 
    createProject, 
    updateProject, 
    deleteProject, 
    getProjectCountsByProduct,
    createGlobalTask,
    getProjectPriorities,
    duplicateTask,
    allProjects,
    getActivitiesForProject
  } = useKanbanDataSync();
  
  const [duplicateModalOpen, setDuplicateModalOpen] = useState(false);
  const [selectedProjectForDuplication, setSelectedProjectForDuplication] = useState<Project | null>(null);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [selectedProjectForEdit, setSelectedProjectForEdit] = useState<Project | null>(null);
  
  const projects = getProjectsByProduct('ideas');
  const projectCounts = getProjectCountsByProduct();
  const productConfig = PRODUCTS.ideas;
  const priorityTasks = getProjectPriorities('ideas');

  const handleProjectUpdate = async (projectId: string, updates: Partial<Project>) => {
    await updateProject(projectId, updates);
  };

  const handleProjectCreate = async (projectData: { title: string; description?: string; status: string; progress?: number }) => {
    await createProject({
      ...projectData,
      product: 'ideas',
      priority: 'medium',
      tags: [],
      customFields: { votes: 0, feasibility: 'Unknown', impact: 'Unknown' }
    });
  };

  const handleProjectDelete = async (projectId: string) => {
    await deleteProject(projectId);
  };

  const handleViewProjectDetails = (projectId: string) => {
    const project = allProjects.find(p => p.id === projectId);
    if (project) {
      setSelectedProjectForEdit(project);
      setEditModalOpen(true);
    }
  };

  const handleProjectDuplicate = (projectId: string) => {
    const project = allProjects.find(p => p.id === projectId);
    if (project) {
      setSelectedProjectForDuplication(project);
      setDuplicateModalOpen(true);
    }
  };

  const handleDuplicateConfirm = async (targetProduct: ProductType, targetStatus: string, updates?: Partial<Project>) => {
    if (selectedProjectForDuplication) {
      await duplicateTask(selectedProjectForDuplication.id, targetProduct, targetStatus, updates);
    }
  };

  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-12 text-center animate-fade-in">
          <h1 className="text-fluid-4xl font-display font-bold mb-4 text-shadow-medium">
            <span style={{ color: productConfig.color }}>
              {productConfig.icon} {productConfig.name}
            </span>
          </h1>
          <p className="text-fluid-lg text-warm-gray-600 font-medium leading-relaxed max-w-2xl mx-auto">
            Innovation pipeline and idea management.
            <span className="block mt-1 text-fluid-base text-warm-gray-500 font-normal">
              From spark to reality, nurture every brilliant concept
            </span>
          </p>
        </div>

        <GlobalTaskInput 
          onCreateTask={createGlobalTask}
          defaultProduct="ideas"
          className="animate-fade-in"
        />

        <TabNavigation projectCounts={projectCounts} />

        <PrioritiesCard 
          projects={priorityTasks}
          product="ideas"
          onTaskClick={handleViewProjectDetails}
        />

        <KanbanBoard
          projects={projects}
          onProjectUpdate={handleProjectUpdate}
          onProjectCreate={handleProjectCreate}
          onProjectDelete={handleProjectDelete}
          onViewProjectDetails={handleViewProjectDetails}
          onProjectDuplicate={handleProjectDuplicate}
          columns={productConfig.columns}
        />

        {selectedProjectForDuplication && (
          <DuplicateTaskModal
            isOpen={duplicateModalOpen}
            onClose={() => {
              setDuplicateModalOpen(false);
              setSelectedProjectForDuplication(null);
            }}
            project={selectedProjectForDuplication}
            onDuplicate={handleDuplicateConfirm}
          />
        )}

        {selectedProjectForEdit && (
          <TaskDetailsModal
            isOpen={editModalOpen}
            onClose={() => {
              setEditModalOpen(false);
              setSelectedProjectForEdit(null);
            }}
            project={selectedProjectForEdit}
            onUpdate={(updates) => updateProject(selectedProjectForEdit.id, updates)}
            onDelete={() => {
              deleteProject(selectedProjectForEdit.id);
              setEditModalOpen(false);
              setSelectedProjectForEdit(null);
            }}
            activities={getActivitiesForProject(selectedProjectForEdit.id)}
          />
        )}
      </div>
    </div>
  );
}