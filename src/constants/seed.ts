import type { Project, Task, Column } from '@/types';
export const COLUMNS: { id: Column; label: string }[] = [
  { id: 'backlog', label: 'Backlog' },
  { id: 'todo', label: 'To do' },
  { id: 'in_progress', label: 'In progress' },
  { id: 'review', label: 'In review' },
  { id: 'done', label: 'Done' },
];
const c = '2026-11-01T00:00:00Z';
export const seedProjects: Project[] = [
  {
    id: 'p1',
    name: 'Portfolio site',
    description: 'Next.js portfolio with case studies',
    status: 'active',
    priority: 'high',
    dueDate: '2026-12-20',
    stack: ['Next.js', 'Tailwind'],
    progress: 65,
    createdAt: c,
  },
  {
    id: 'p2',
    name: 'Expense API',
    description: 'ASP.NET Core Web API with SQL Server',
    status: 'planning',
    priority: 'medium',
    dueDate: '2027-01-31',
    stack: ['C#', 'ASP.NET Core', 'SQL Server'],
    progress: 10,
    createdAt: c,
  },
  {
    id: 'p3',
    name: 'CLI time tracker',
    description: 'Node CLI that logs focus sessions',
    status: 'completed',
    priority: 'low',
    dueDate: '2026-10-15',
    stack: ['TypeScript', 'Node'],
    progress: 100,
    createdAt: c,
  },
];
export const seedTasks: Task[] = [
  {
    id: 't1',
    title: 'Write case study copy',
    projectId: 'p1',
    column: 'in_progress',
    priority: 'high',
    dueDate: '2026-12-14',
    createdAt: c,
  },
  {
    id: 't2',
    title: 'Add dark mode',
    projectId: 'p1',
    column: 'review',
    priority: 'medium',
    dueDate: '2026-12-12',
    createdAt: c,
  },
  {
    id: 't3',
    title: 'Design DB schema',
    projectId: 'p2',
    column: 'todo',
    priority: 'high',
    dueDate: '2026-12-18',
    createdAt: c,
  },
  {
    id: 't4',
    title: 'Set up auth with JWT',
    projectId: 'p2',
    column: 'backlog',
    priority: 'medium',
    dueDate: '2027-01-10',
    createdAt: c,
  },
  {
    id: 't5',
    title: 'Publish to npm',
    projectId: 'p3',
    column: 'done',
    priority: 'low',
    dueDate: '2026-10-14',
    createdAt: c,
  },
];
import { daysAgo } from '@/lib/date';
import type { Goal } from '@/types';
const g = (
  id: string,
  title: string,
  n: number,
  done: boolean,
  priority: Goal['priority'] = 'medium',
  targetTime = '10:00'
): Goal => ({ id, title, date: daysAgo(n), done, priority, targetTime });
export const seedGoals: Goal[] = [
  g('g1', 'Review open PRs', 0, true, 'high', '09:30'),
  g('g2', 'Finish case study draft', 0, false, 'high', '14:00'),
  g('g3', '30 min TypeScript generics', 0, false, 'low', '18:00'),
  g('g4', 'Ship dark mode', 1, true),
  g('g5', 'Read Next.js caching docs', 1, true, 'low'),
  g('g6', 'Design DB schema', 2, true, 'high'),
  g('g7', 'Refactor storage layer', 3, true),
];
