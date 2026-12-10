export type Status='planning'|'active'|'completed';
export type Priority='low'|'medium'|'high';
export type Column='backlog'|'todo'|'in_progress'|'review'|'done';
export interface Project{id:string;name:string;description:string;status:Status;priority:Priority;dueDate:string;stack:string[];progress:number;createdAt:string}
export interface Task{id:string;title:string;projectId:string;column:Column;priority:Priority;dueDate:string;createdAt:string}
export interface Goal{id:string;title:string;priority:Priority;targetTime:string;date:string;done:boolean}
