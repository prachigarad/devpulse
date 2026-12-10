import type {Project,Task,Goal} from '@/types';
import {seedProjects,seedTasks,seedGoals} from '@/constants/seed';
// Async repository contract: swap localRepo for a fetch-based ASP.NET Core implementation later.
export interface Repo<T extends {id:string}>{list():Promise<T[]>;save(items:T[]):Promise<void>}
function localRepo<T extends {id:string}>(key:string,seed:T[]):Repo<T>{return{
 async list(){try{const raw=localStorage.getItem(key);if(raw)return JSON.parse(raw) as T[]}catch{}localStorage.setItem(key,JSON.stringify(seed));return seed},
 async save(items){localStorage.setItem(key,JSON.stringify(items))}}}
export const projectRepo=localRepo<Project>('devpulse:projects',seedProjects);
export const taskRepo=localRepo<Task>('devpulse:tasks',seedTasks);
export const goalRepo=localRepo<Goal>('devpulse:goals',seedGoals);
