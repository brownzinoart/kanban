import type { ProductConfig } from '@/types';

export const PRODUCTS: Record<string, ProductConfig> = {
  weready: {
    name: 'WeReady',
    slug: 'weready',
    color: '#3B82F6',
    icon: '🚀',
    columns: [
      {
        id: 'backlog',
        title: 'Backlog',
        color: 'bg-gray-50 border-gray-200',
        description: 'Ideas and feature requests'
      },
      {
        id: 'design',
        title: 'Design',
        color: 'bg-purple-50 border-purple-200',
        description: 'UI/UX design phase'
      },
      {
        id: 'development',
        title: 'Development',
        color: 'bg-blue-50 border-blue-200',
        description: 'Active development'
      },
      {
        id: 'testing',
        title: 'Testing',
        color: 'bg-yellow-50 border-yellow-200',
        description: 'QA and testing phase'
      },
      {
        id: 'deployed',
        title: 'Deployed',
        color: 'bg-green-50 border-green-200',
        description: 'Live in production'
      }
    ],
    customFields: ['sprint', 'storyPoints', 'assignee']
  },
  
  sage: {
    name: 'Sage',
    slug: 'sage',
    color: '#10B981',
    icon: '🧠',
    columns: [
      {
        id: 'backlog',
        title: 'Backlog',
        color: 'bg-gray-50 border-gray-200',
        description: 'Ideas and feature requests'
      },
      {
        id: 'design',
        title: 'Design',
        color: 'bg-purple-50 border-purple-200',
        description: 'UI/UX design phase'
      },
      {
        id: 'development',
        title: 'Development',
        color: 'bg-blue-50 border-blue-200',
        description: 'Active development'
      },
      {
        id: 'testing',
        title: 'Testing',
        color: 'bg-yellow-50 border-yellow-200',
        description: 'QA and testing phase'
      },
      {
        id: 'deployed',
        title: 'Deployed',
        color: 'bg-green-50 border-green-200',
        description: 'Live in production'
      }
    ],
    customFields: ['sprint', 'storyPoints', 'assignee']
  },
  
  hedgehox: {
    name: 'Hedgehox',
    slug: 'hedgehox',
    color: '#8B5CF6',
    icon: '🦔',
    columns: [
      {
        id: 'backlog',
        title: 'Backlog',
        color: 'bg-gray-50 border-gray-200',
        description: 'Ideas and feature requests'
      },
      {
        id: 'design',
        title: 'Design',
        color: 'bg-purple-50 border-purple-200',
        description: 'UI/UX design phase'
      },
      {
        id: 'development',
        title: 'Development',
        color: 'bg-blue-50 border-blue-200',
        description: 'Active development'
      },
      {
        id: 'testing',
        title: 'Testing',
        color: 'bg-yellow-50 border-yellow-200',
        description: 'QA and testing phase'
      },
      {
        id: 'deployed',
        title: 'Deployed',
        color: 'bg-green-50 border-green-200',
        description: 'Live in production'
      }
    ],
    customFields: ['sprint', 'storyPoints', 'assignee']
  },
  
  ideas: {
    name: 'Ideas',
    slug: 'ideas',
    color: '#F59E0B',
    icon: '💡',
    columns: [
      {
        id: 'backlog',
        title: 'Backlog',
        color: 'bg-gray-50 border-gray-200',
        description: 'Ideas and feature requests'
      },
      {
        id: 'design',
        title: 'Design',
        color: 'bg-purple-50 border-purple-200',
        description: 'UI/UX design phase'
      },
      {
        id: 'development',
        title: 'Development',
        color: 'bg-blue-50 border-blue-200',
        description: 'Active development'
      },
      {
        id: 'testing',
        title: 'Testing',
        color: 'bg-yellow-50 border-yellow-200',
        description: 'QA and testing phase'
      },
      {
        id: 'deployed',
        title: 'Deployed',
        color: 'bg-green-50 border-green-200',
        description: 'Live in production'
      }
    ],
    customFields: ['sprint', 'storyPoints', 'assignee']
  }
};

export const TABS = [
  { id: 'overview', name: 'Overview', icon: '📊', href: '/' },
  { id: 'weready', name: 'WeReady', icon: '🚀', href: '/weready' },
  { id: 'sage', name: 'Sage', icon: '🧠', href: '/sage' },
  { id: 'hedgehox', name: 'Hedgehox', icon: '🦔', href: '/hedgehox' },
  { id: 'ideas', name: 'Ideas', icon: '💡', href: '/ideas' }
];

export const PRIORITY_COLORS = {
  low: 'bg-gray-100 text-gray-700',
  medium: 'bg-blue-100 text-blue-700',
  high: 'bg-orange-100 text-orange-700',
  urgent: 'bg-red-100 text-red-700'
};