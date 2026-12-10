import {z} from 'zod';
const pr=z.enum(['low','medium','high']);
export const projectSchema=z.object({name:z.string().trim().min(2,'Name needs at least 2 characters'),description:z.string().max(300),status:z.enum(['planning','active','completed']),priority:pr,dueDate:z.string().min(1,'Pick a due date'),stack:z.string(),progress:z.coerce.number().int().min(0,'0–100').max(100,'0–100')});
export const taskSchema=z.object({title:z.string().trim().min(2,'Title needs at least 2 characters'),projectId:z.string().min(1,'Pick a project'),priority:pr,dueDate:z.string().min(1,'Pick a due date'),column:z.enum(['backlog','todo','in_progress','review','done'])});
export const issuesToMap=(e:z.ZodError)=>Object.fromEntries(e.issues.map(i=>[String(i.path[0]),i.message]));
export const goalSchema=z.object({title:z.string().trim().min(2,'Goal needs at least 2 characters'),priority:pr,targetTime:z.string()});
