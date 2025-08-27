'use client';

import { useEffect, useState } from 'react';
import { PRODUCTS } from '@/lib/constants/products';
import type { Project, ProductType, Activity, ActivityType } from '@/types';
import toast from 'react-hot-toast';

// Sample data for each product
const generateSampleData = (product: ProductType): Project[] => {
  const baseDate = new Date().toISOString();
  
  switch (product) {
    case 'weready':
      return [
        {
          id: `wr-1`,
          title: 'User Authentication System',
          description: 'Implement secure login and registration flow',
          status: 'development',
          progress: 60,
          product: 'weready',
          priority: 'high',
          assignee: 'Alex Chen',
          tags: ['auth', 'security'],
          customFields: { sprint: 'Sprint 3', storyPoints: 8 },
          isTaskOfTheDay: false,
          createdAt: baseDate,
          updatedAt: baseDate,
          _count: { activities: 12 }
        },
        {
          id: `wr-2`,
          title: 'Dashboard Redesign',
          description: 'Modern UI overhaul for main dashboard',
          status: 'design',
          progress: 25,
          product: 'weready',
          priority: 'medium',
          assignee: 'Sarah Johnson',
          tags: ['ui', 'design'],
          customFields: { sprint: 'Sprint 4', storyPoints: 5 },
          isTaskOfTheDay: false,
          createdAt: baseDate,
          updatedAt: baseDate,
          _count: { activities: 8 }
        }
      ];
    
    case 'sage':
      return [
        {
          id: `sg-1`,
          title: 'AI Content Generation',
          description: 'Research and implement AI-powered content creation',
          status: 'development',
          progress: 35,
          product: 'sage',
          priority: 'urgent',
          assignee: 'Dr. Emma Wilson',
          tags: ['ai', 'nlp'],
          customFields: { sprint: 'Sprint 2', storyPoints: 13 },
          isTaskOfTheDay: false,
          createdAt: baseDate,
          updatedAt: baseDate,
          _count: { activities: 15 }
        }
      ];
    
    case 'hedgehox':
      return [
        {
          id: `hh-1`,
          title: 'Client Portal Enhancement',
          description: 'Improve client dashboard with new features',
          status: 'development',
          progress: 70,
          product: 'hedgehox',
          priority: 'high',
          assignee: 'Mike Torres',
          tags: ['client', 'portal'],
          customFields: { sprint: 'Sprint 1', storyPoints: 8 },
          isTaskOfTheDay: false,
          createdAt: baseDate,
          updatedAt: baseDate,
          _count: { activities: 20 }
        }
      ];
    
    case 'ideas':
      return [
        {
          id: `id-1`,
          title: 'Voice Interface Integration',
          description: 'Add voice commands to streamline workflow',
          status: 'backlog',
          progress: 10,
          product: 'ideas',
          priority: 'low',
          tags: ['voice', 'ai', 'ux'],
          customFields: { sprint: 'Sprint 5', storyPoints: 3 },
          isTaskOfTheDay: false,
          createdAt: baseDate,
          updatedAt: baseDate,
          _count: { activities: 3 }
        },
        {
          id: `id-2`,
          title: 'Mobile App Companion',
          description: 'Native mobile app for on-the-go access',
          status: 'design',
          progress: 45,
          product: 'ideas',
          priority: 'medium',
          tags: ['mobile', 'app'],
          customFields: { sprint: 'Sprint 4', storyPoints: 13 },
          isTaskOfTheDay: false,
          createdAt: baseDate,
          updatedAt: baseDate,
          _count: { activities: 7 }
        }
      ];
    
    default:
      return [];
  }
};

export function useKanbanDataSync() {
  const [allProjects, setAllProjects] = useState<Project[]>([]);
  const [allActivities, setAllActivities] = useState<Activity[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSyncing, setIsSyncing] = useState(false);

  // Load data from database on mount
  useEffect(() => {
    const loadData = async () => {
      try {
        const [projectsResponse, activitiesResponse] = await Promise.all([
          fetch('/api/projects'),
          fetch('/api/activities')
        ]);

        if (projectsResponse.ok && activitiesResponse.ok) {
          const projects = await projectsResponse.json();
          const activities = await activitiesResponse.json();
          
          setAllProjects(projects);
          setAllActivities(activities);
          
          // If no projects exist, initialize with sample data
          if (projects.length === 0) {
            const sampleData = [
              ...generateSampleData('weready'),
              ...generateSampleData('sage'),
              ...generateSampleData('hedgehox'),
              ...generateSampleData('ideas')
            ];
            setAllProjects(sampleData);
            await syncToDatabase(sampleData, activities);
          }
        }
      } catch (error) {
        console.error('Error loading data:', error);
        toast.error('Failed to load data');
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, []);

  // Sync data to database
  const syncToDatabase = async (projects: Project[], activities: Activity[]) => {
    setIsSyncing(true);
    try {
      await Promise.all([
        fetch('/api/projects', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(projects)
        }),
        fetch('/api/activities', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(activities)
        })
      ]);
    } catch (error) {
      console.error('Error syncing to database:', error);
      toast.error('Failed to sync data');
    } finally {
      setIsSyncing(false);
    }
  };

  const getProjectsByProduct = (product: ProductType) => {
    return allProjects.filter(project => project.product === product);
  };

  // Activity tracking functions
  const addActivity = (projectId: string, type: ActivityType, description: string, metadata?: Record<string, unknown>) => {
    const newActivity: Activity = {
      id: `activity-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      projectId,
      type,
      description,
      timestamp: new Date().toISOString(),
      metadata
    };

    const updatedActivities = [newActivity, ...allActivities];
    setAllActivities(updatedActivities);
    
    // Update the project's activity count
    const updatedProjects = allProjects.map(project => 
      project.id === projectId 
        ? { ...project, _count: { activities: (project._count.activities || 0) + 1 } }
        : project
    );
    setAllProjects(updatedProjects);
    
    // Sync to database
    syncToDatabase(updatedProjects, updatedActivities);
  };

  const getActivitiesForProject = (projectId: string): Activity[] => {
    return allActivities
      .filter(activity => activity.projectId === projectId)
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  };

  const createProject = async (projectData: Omit<Project, 'id' | 'createdAt' | 'updatedAt' | '_count'>) => {
    const newProject: Project = {
      ...projectData,
      id: `${projectData.product}-${Date.now()}`,
      isTaskOfTheDay: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      _count: { activities: 0 }
    };

    const updatedProjects = [...allProjects, newProject];
    setAllProjects(updatedProjects);
    
    // Add creation activity
    addActivity(newProject.id, 'created', 
      `Task "${newProject.title}" created`, 
      { status: newProject.status, priority: newProject.priority }
    );

    return newProject;
  };

  const updateProject = async (projectId: string, updates: Partial<Project>) => {
    const oldProject = allProjects.find(p => p.id === projectId);
    if (!oldProject) return;

    // Track what changed for activity logging
    if (updates.status && updates.status !== oldProject.status) {
      addActivity(projectId, 'moved', 
        `Task moved from ${oldProject.status.replace('_', ' ')} to ${updates.status.replace('_', ' ')}`,
        { fromStatus: oldProject.status, toStatus: updates.status }
      );
    }
    
    if (updates.priority && updates.priority !== oldProject.priority) {
      addActivity(projectId, 'priority_changed', 
        `Priority changed from ${oldProject.priority || 'none'} to ${updates.priority}`,
        { fromPriority: oldProject.priority, toPriority: updates.priority }
      );
    }
    
    if (updates.assignee !== undefined && updates.assignee !== oldProject.assignee) {
      if (updates.assignee) {
        addActivity(projectId, 'assigned', `Task assigned to ${updates.assignee}`, { assignee: updates.assignee });
      } else {
        addActivity(projectId, 'assigned', 'Task unassigned', { assignee: null });
      }
    }
    
    if (updates.isTaskOfTheDay === true) {
      addActivity(projectId, 'task_of_day', 'Set as Task of the Day');
    } else if (updates.isTaskOfTheDay === false && oldProject.isTaskOfTheDay) {
      addActivity(projectId, 'task_of_day', 'Removed from Task of the Day');
    }
    
    if (updates.title && updates.title !== oldProject.title) {
      addActivity(projectId, 'updated', `Title changed from "${oldProject.title}" to "${updates.title}"`);
    }
    
    if (updates.description !== undefined && updates.description !== oldProject.description) {
      addActivity(projectId, 'updated', 
        updates.description ? 'Description updated' : 'Description removed'
      );
    }

    let updatedProjects: Project[];
    
    // If setting a new task of the day, clear any existing ones
    if (updates.isTaskOfTheDay === true) {
      updatedProjects = allProjects.map(project => ({
        ...project,
        isTaskOfTheDay: project.id === projectId ? true : false,
        ...(project.id === projectId ? { ...updates, updatedAt: new Date().toISOString() } : {})
      }));
    } else {
      // Regular update
      updatedProjects = allProjects.map(project =>
        project.id === projectId
          ? { ...project, ...updates, updatedAt: new Date().toISOString() }
          : project
      );
    }
    
    setAllProjects(updatedProjects);
    syncToDatabase(updatedProjects, allActivities);
  };

  const deleteProject = async (projectId: string) => {
    const updatedProjects = allProjects.filter(project => project.id !== projectId);
    setAllProjects(updatedProjects);
    syncToDatabase(updatedProjects, allActivities);
  };

  const getTodaysTasks = () => {
    const today = new Date().toDateString();
    return allProjects.filter(project => {
      if (project.dueDate) {
        return new Date(project.dueDate).toDateString() === today;
      }
      return project.priority === 'urgent' || project.status === 'development';
    });
  };

  const getProjectCountsByProduct = () => {
    const counts: Record<string, number> = { overview: 0 };
    
    allProjects.forEach(project => {
      counts[project.product] = (counts[project.product] || 0) + 1;
    });
    
    counts.overview = getTodaysTasks().length;
    
    return counts;
  };

  const getProjectPriorities = (product: ProductType) => {
    const projectsForProduct = allProjects.filter(project => project.product === product);
    return projectsForProduct.filter(project => 
      project.priority === 'urgent' || 
      project.priority === 'high' || 
      project.isTaskOfTheDay
    );
  };

  const setPriority = async (projectId: string, priority: Project['priority']) => {
    await updateProject(projectId, { priority });
  };

  const createGlobalTask = async (taskData: {
    title: string;
    description?: string;
    product: ProductType;
    status: string;
    priority: 'low' | 'medium' | 'high' | 'urgent';
  }) => {
    await createProject({
      title: taskData.title,
      description: taskData.description,
      status: taskData.status,
      progress: 0,
      product: taskData.product,
      priority: taskData.priority,
      tags: [],
      customFields: {}
    });
  };

  const duplicateTask = async (
    sourceProjectId: string, 
    targetProduct: ProductType, 
    targetStatus: string,
    updates?: Partial<Project>
  ) => {
    const sourceProject = allProjects.find(p => p.id === sourceProjectId);
    if (!sourceProject) {
      throw new Error('Source project not found');
    }

    const duplicatedProject: Omit<Project, 'id' | 'createdAt' | 'updatedAt'> = {
      title: `${sourceProject.title} (Copy)`,
      description: sourceProject.description,
      status: targetStatus,
      progress: 0, // Reset progress for duplicated tasks
      product: targetProduct,
      priority: sourceProject.priority,
      dueDate: sourceProject.dueDate,
      assignee: sourceProject.assignee,
      tags: [...(sourceProject.tags || [])],
      customFields: { ...sourceProject.customFields },
      isTaskOfTheDay: false, // Don't duplicate task of day status by default
      _count: { activities: 0 }
    };

    // Apply any updates
    if (updates) {
      Object.assign(duplicatedProject, updates);
    }

    const newProject = await createProject(duplicatedProject);
    
    // Add activity to original project
    addActivity(sourceProjectId, 'duplicated', 
      `Task duplicated to ${PRODUCTS[targetProduct]?.name || targetProduct}`, 
      { targetProduct, targetStatus }
    );

    return newProject;
  };

  return {
    allProjects,
    allActivities,
    isLoading,
    isSyncing,
    getProjectsByProduct,
    createProject,
    updateProject,
    deleteProject,
    getTodaysTasks,
    getProjectCountsByProduct,
    getProjectPriorities,
    setPriority,
    createGlobalTask,
    duplicateTask,
    addActivity,
    getActivitiesForProject
  };
}