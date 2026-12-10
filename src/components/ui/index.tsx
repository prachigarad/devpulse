import type {Priority} from '@/types';
export function Card({className='',...p}:React.HTMLAttributes<HTMLDivElement>){return <div className={`rounded-lg border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900 ${className}`} {...p}/>}
const bv={primary:'bg-indigo-600 text-white hover:bg-indigo-500',ghost:'hover:bg-zinc-100 dark:hover:bg-zinc-800',danger:'text-red-600 hover:bg-red-50 dark:hover:bg-red-950'};
export function Button({variant='primary',className='',...p}:React.ButtonHTMLAttributes<HTMLButtonElement>&{variant?:keyof typeof bv}){return <button className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-indigo-500 ${bv[variant]} ${className}`} {...p}/>}
const pc={low:'bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300',medium:'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300',high:'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300'};
export function PriorityBadge({p}:{p:Priority}){return <span className={`rounded px-1.5 py-0.5 text-xs font-medium ${pc[p]}`}>{p}</span>}
export const inputCls='w-full rounded-md border border-zinc-300 bg-transparent px-2.5 py-1.5 text-sm focus:outline-2 focus:outline-indigo-500 dark:border-zinc-700';
export function Field({label,error,children}:{label:string;error?:string;children:React.ReactNode}){return <label className="block space-y-1 text-sm"><span className="text-zinc-600 dark:text-zinc-400">{label}</span>{children}{error&&<span className="block text-xs text-red-600">{error}</span>}</label>}
export const selCls='rounded-md border border-zinc-300 bg-white px-2.5 py-1.5 text-sm focus:outline-2 focus:outline-indigo-500 dark:border-zinc-700 dark:bg-zinc-900';
