'use client';
import {Bar,BarChart,ResponsiveContainer,Tooltip,XAxis,YAxis} from 'recharts';
import {Card} from '@/components/ui';import {useCollection} from '@/hooks/useCollection';import {projectRepo,taskRepo} from '@/services/storage';import {COLUMNS} from '@/constants/seed';
export function Overview(){const p=useCollection(projectRepo),t=useCollection(taskRepo);
 if(p.loading||t.loading)return <p className="text-sm text-zinc-500">Loading your workspace…</p>;
 const done=t.items.filter(x=>x.column==='done').length;
 const stats:[string,string|number][]=[['Total projects',p.items.length],['Active projects',p.items.filter(x=>x.status==='active').length],['Completed tasks',done],['Task completion',`${t.items.length?Math.round(done/t.items.length*100):0}%`]];
 const data=COLUMNS.map(c=>({name:c.label,count:t.items.filter(x=>x.column===c.id).length}));
 const due=t.items.filter(x=>x.column!=='done').sort((a,b)=>a.dueDate.localeCompare(b.dueDate)).slice(0,5);
 return <div className="space-y-6"><h1 className="text-xl font-semibold">Overview</h1>
 <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">{stats.map(([l,v])=><Card key={l} className="p-4"><p className="text-xs text-zinc-500">{l}</p><p className="mt-1 text-2xl font-semibold tabular-nums">{v}</p></Card>)}</div>
 <div className="grid gap-3 lg:grid-cols-2"><Card className="p-4"><h2 className="mb-3 text-sm font-medium">Tasks by stage</h2><div className="h-56"><ResponsiveContainer><BarChart data={data}><XAxis dataKey="name" fontSize={11} tickLine={false}/><YAxis allowDecimals={false} fontSize={11} width={24}/><Tooltip/><Bar dataKey="count" fill="#6366f1" radius={4}/></BarChart></ResponsiveContainer></div></Card>
 <Card className="p-4"><h2 className="mb-3 text-sm font-medium">Upcoming deadlines</h2>{due.length?<ul className="divide-y divide-zinc-100 dark:divide-zinc-800">{due.map(x=><li key={x.id} className="flex justify-between gap-2 py-2 text-sm"><span>{x.title}</span><span className="tabular-nums text-zinc-500">{x.dueDate}</span></li>)}</ul>:<p className="text-sm text-zinc-500">No open tasks with deadlines.</p>}</Card></div></div>}
