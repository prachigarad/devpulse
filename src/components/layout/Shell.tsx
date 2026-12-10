'use client';
import Link from 'next/link';import {usePathname} from 'next/navigation';import {useEffect,useState} from 'react';
import {Activity,FolderKanban,KanbanSquare,LayoutDashboard,Moon,Sun,Target} from 'lucide-react';
const nav=[{href:'/',label:'Overview',icon:LayoutDashboard},{href:'/projects',label:'My projects',icon:FolderKanban},{href:'/tasks',label:'Tasks & Kanban',icon:KanbanSquare},{href:'/goals',label:'Daily goals',icon:Target}];
export function Shell({children}:{children:React.ReactNode}){
 const path=usePathname();const [dark,setDark]=useState(false);
 useEffect(()=>setDark(document.documentElement.classList.contains('dark')),[]);
 const toggle=()=>{const d=!dark;setDark(d);document.documentElement.classList.toggle('dark',d);try{localStorage.setItem('devpulse:theme',d?'dark':'light')}catch{}};
 return <div className="min-h-screen md:flex">
  <aside className="flex items-center gap-1 border-b border-zinc-200 p-3 md:w-56 md:flex-col md:items-stretch md:border-b-0 md:border-r dark:border-zinc-800">
   <div className="mr-auto flex items-center gap-2 px-2 py-1 font-semibold md:mr-0 md:mb-4"><Activity className="size-4 text-indigo-500"/>DevPulse</div>
   {nav.map(n=>{const a=path===n.href;return <Link key={n.href} href={n.href} aria-current={a?'page':undefined} className={`flex items-center gap-2 rounded-md px-2 py-1.5 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-indigo-500 ${a?'bg-zinc-100 font-medium dark:bg-zinc-800':'text-zinc-500 hover:bg-zinc-50 dark:hover:bg-zinc-900'}`}><n.icon className="size-4"/><span className="hidden sm:inline">{n.label}</span></Link>})}
   <button onClick={toggle} aria-label="Toggle theme" className="rounded-md p-2 text-zinc-500 hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-indigo-500 md:mt-auto md:self-start dark:hover:bg-zinc-800">{dark?<Sun className="size-4"/>:<Moon className="size-4"/>}</button>
  </aside>
  <main className="w-full max-w-6xl flex-1 p-4 md:p-8">{children}</main></div>}
