'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { TABS } from '@/lib/constants/products';
import { cn } from '@/lib/utils/cn';

interface TabNavigationProps {
  projectCounts?: Record<string, number>;
}

export default function TabNavigation({ projectCounts = {} }: TabNavigationProps) {
  const pathname = usePathname();

  const getActiveTab = () => {
    if (pathname === '/') return 'overview';
    return pathname.slice(1); // Remove leading slash
  };

  const activeTab = getActiveTab();

  return (
    <nav className="mb-8">
      <div className="border-b border-white/20 bg-white/10 backdrop-blur-md rounded-2xl p-1 shadow-inner overflow-hidden">
        <div className="flex space-x-1 overflow-x-auto scrollbar-hide pb-1"
             style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            const count = projectCounts[tab.id] || 0;
            
            return (
              <Link
                key={tab.id}
                href={tab.href}
                className={cn(
                  'relative flex items-center gap-2 sm:gap-3 px-3 sm:px-6 py-3 rounded-xl text-fluid-sm font-semibold transition-all duration-300 whitespace-nowrap flex-shrink-0',
                  'hover:bg-white/20 hover:scale-[1.02] hover:shadow-sm',
                  isActive
                    ? 'bg-white text-warm-gray-900 shadow-soft'
                    : 'text-warm-gray-600 hover:text-warm-gray-800'
                )}
              >
                <span className="text-lg">{tab.icon}</span>
                <span className="font-display">{tab.name}</span>
                
                {count > 0 && (
                  <span 
                    className={cn(
                      'inline-flex items-center justify-center min-w-[1.5rem] h-6 px-2 text-xs font-bold rounded-full',
                      isActive
                        ? 'bg-primary-100 text-primary-700'
                        : 'bg-white/80 text-warm-gray-700'
                    )}
                  >
                    {count}
                  </span>
                )}
                
                {isActive && (
                  <div className="absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-primary-400 to-primary-600 rounded-full" />
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}