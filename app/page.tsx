'use client';

import { useKanbanData } from '@/lib/hooks/useKanbanData';
import TabNavigation from '@/components/features/tabs/TabNavigation';
import DailyDigest from '@/components/features/overview/DailyDigest';
import GlobalTaskInput from '@/components/features/tasks/GlobalTaskInput';

export default function OverviewPage() {
  const { 
    allProjects, 
    getTodaysTasks, 
    getProjectCountsByProduct,
    createGlobalTask 
  } = useKanbanData();
  
  const todaysTasks = getTodaysTasks();
  const projectCounts = getProjectCountsByProduct();

  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-12 text-center animate-fade-in">
          <h1 className="text-fluid-4xl font-display font-bold gradient-text mb-4 text-shadow-medium">
            Task Management Hub
          </h1>
          <p className="text-fluid-lg text-warm-gray-600 font-medium leading-relaxed max-w-2xl mx-auto">
            Your central command center for all products and workflows.
            <span className="block mt-1 text-fluid-base text-warm-gray-500 font-normal">
              Today&apos;s priorities and insights at a glance
            </span>
          </p>
        </div>

        <GlobalTaskInput 
          onCreateTask={createGlobalTask}
          className="animate-fade-in"
        />

        <TabNavigation projectCounts={projectCounts} />

        <DailyDigest 
          todaysTasks={todaysTasks}
          allProjects={allProjects}
        />
      </div>
    </div>
  );
}