export type ProductType = 'weready' | 'sage' | 'hedgehox' | 'ideas';

export interface Project {
  id: string;
  title: string;
  description?: string | null;
  status: string; // Dynamic based on product
  progress?: number;
  product: ProductType;
  priority?: 'low' | 'medium' | 'high' | 'urgent';
  dueDate?: string;
  assignee?: string;
  tags?: string[];
  customFields?: Record<string, unknown>;
  isTaskOfTheDay?: boolean; // Flag to mark as featured task
  createdAt: string;
  updatedAt: string;
  _count: {
    activities: number;
  };
}

export interface KanbanColumn {
  id: string;
  title: string;
  color: string;
  description?: string;
}

export interface ProductConfig {
  name: string;
  slug: ProductType;
  color: string;
  icon: string;
  columns: KanbanColumn[];
  customFields?: string[];
}

export type ActivityType = 'created' | 'updated' | 'moved' | 'commented' | 'priority_changed' | 'assigned' | 'task_of_day' | 'duplicated';

export interface Activity {
  id: string;
  projectId: string;
  type: ActivityType;
  description: string;
  user?: string;
  timestamp: string;
  metadata?: Record<string, unknown>;
}