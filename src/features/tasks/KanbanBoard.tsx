'use client';
import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import {
  Button,
  Card,
  Field,
  PriorityBadge,
  inputCls,
  selCls,
} from '@/components/ui';
import { useCollection } from '@/hooks/useCollection';
import { projectRepo, taskRepo } from '@/services/storage';
import { taskSchema, issuesToMap } from '@/schemas';
import { COLUMNS } from '@/constants/seed';
import type { Column, Task } from '@/types';
export function KanbanBoard() {
  const t = useCollection(taskRepo),
    p = useCollection(projectRepo);
  const [q, setQ] = useState('');
  const [proj, setProj] = useState('all');
  const [editing, setEditing] = useState<Task | 'new' | null>(null);
  const [err, setErr] = useState<Record<string, string>>({});
  const [over, setOver] = useState<Column | null>(null);
  const cur = editing && editing !== 'new' ? editing : null;
  const pname = (id: string) =>
    p.items.find((x) => x.id === id)?.name ?? 'No project';
  const move = (id: string, column: Column) => {
    const x = t.items.find((i) => i.id === id);
    if (x && x.column !== column) t.upsert({ ...x, column });
  };
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const r = taskSchema.safeParse(
      Object.fromEntries(new FormData(e.currentTarget))
    );
    if (!r.success) return setErr(issuesToMap(r.error));
    t.upsert({
      id: cur?.id ?? crypto.randomUUID(),
      createdAt: cur?.createdAt ?? new Date().toISOString(),
      ...r.data,
    });
    setEditing(null);
    setErr({});
  }
  const shown = t.items.filter(
    (x) =>
      (proj === 'all' || x.projectId === proj) &&
      x.title.toLowerCase().includes(q.toLowerCase())
  );
  const done = t.items.filter((x) => x.column === 'done').length;
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold">Tasks & Kanban</h1>
          <p className="text-sm text-zinc-500">
            {done} of {t.items.length} tasks done
          </p>
        </div>
        <Button
          onClick={() => {
            setEditing('new');
            setErr({});
          }}
        >
          <Plus className="size-4" />
          New task
        </Button>
      </div>
      {editing && (
        <Card className="p-4">
          <form
            key={cur?.id ?? 'new'}
            onSubmit={submit}
            noValidate
            className="grid gap-3 sm:grid-cols-2"
          >
            <Field label="Title" error={err.title}>
              <input
                name="title"
                defaultValue={cur?.title}
                className={inputCls}
                autoFocus
              />
            </Field>
            <Field label="Project" error={err.projectId}>
              <select
                name="projectId"
                defaultValue={cur?.projectId ?? ''}
                className={inputCls}
              >
                <option value="">Choose…</option>
                {p.items.map((x) => (
                  <option key={x.id} value={x.id}>
                    {x.name}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Priority">
              <select
                name="priority"
                defaultValue={cur?.priority ?? 'medium'}
                className={inputCls}
              >
                <option>low</option>
                <option>medium</option>
                <option>high</option>
              </select>
            </Field>
            <Field label="Due date" error={err.dueDate}>
              <input
                type="date"
                name="dueDate"
                defaultValue={cur?.dueDate}
                className={inputCls}
              />
            </Field>
            <input type="hidden" name="column" value={cur?.column ?? 'todo'} />
            <div className="flex gap-2 sm:col-span-2">
              <Button type="submit">
                {cur ? 'Save changes' : 'Create task'}
              </Button>
              <Button
                type="button"
                variant="ghost"
                onClick={() => setEditing(null)}
              >
                Cancel
              </Button>
              {cur && (
                <Button
                  type="button"
                  variant="danger"
                  className="ml-auto"
                  onClick={() => {
                    t.remove(cur.id);
                    setEditing(null);
                  }}
                >
                  <Trash2 className="size-4" />
                  Delete task
                </Button>
              )}
            </div>
          </form>
        </Card>
      )}
      <div className="flex flex-wrap gap-2">
        <input
          aria-label="Search tasks"
          placeholder="Search tasks"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          className={`${inputCls} max-w-xs`}
        />
        <select
          aria-label="Filter by project"
          value={proj}
          onChange={(e) => setProj(e.target.value)}
          className={selCls}
        >
          <option value="all">All projects</option>
          {p.items.map((x) => (
            <option key={x.id} value={x.id}>
              {x.name}
            </option>
          ))}
        </select>
      </div>
      {t.loading ? (
        <p className="text-sm text-zinc-500">Loading board…</p>
      ) : (
        <div className="flex gap-3 overflow-x-auto pb-2">
          {COLUMNS.map((c) => {
            const col = shown.filter((x) => x.column === c.id);
            return (
              <section
                key={c.id}
                aria-label={c.label}
                onDragOver={(e) => {
                  e.preventDefault();
                  setOver(c.id);
                }}
                onDragLeave={() => setOver(null)}
                onDrop={(e) => {
                  move(e.dataTransfer.getData('text/plain'), c.id);
                  setOver(null);
                }}
                className={`w-64 shrink-0 space-y-2 rounded-lg p-2 transition-colors ${over === c.id ? 'bg-indigo-50 dark:bg-indigo-950/40' : 'bg-zinc-100/70 dark:bg-zinc-900/60'}`}
              >
                <h2 className="flex justify-between px-1 text-sm font-medium">
                  {c.label}
                  <span className="text-zinc-500 tabular-nums">
                    {col.length}
                  </span>
                </h2>
                {col.length ? (
                  col.map((x) => (
                    <Card
                      key={x.id}
                      draggable
                      onDragStart={(e) =>
                        e.dataTransfer.setData('text/plain', x.id)
                      }
                      className="cursor-grab space-y-2 p-3 active:cursor-grabbing"
                    >
                      <button
                        onClick={() => {
                          setEditing(x);
                          setErr({});
                        }}
                        className={`text-left text-sm font-medium hover:underline focus-visible:outline-2 focus-visible:outline-indigo-500 ${x.column === 'done' ? 'text-zinc-400 line-through' : ''}`}
                      >
                        {x.title}
                      </button>
                      <p className="text-xs text-zinc-500">
                        {pname(x.projectId)} · due {x.dueDate}
                      </p>
                      <div className="flex items-center justify-between">
                        <PriorityBadge p={x.priority} />
                        <select
                          aria-label={`Move ${x.title}`}
                          value={x.column}
                          onChange={(e) => move(x.id, e.target.value as Column)}
                          className="rounded border border-zinc-200 bg-transparent text-xs dark:border-zinc-700"
                        >
                          {COLUMNS.map((o) => (
                            <option key={o.id} value={o.id}>
                              {o.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    </Card>
                  ))
                ) : (
                  <p className="px-1 py-4 text-center text-xs text-zinc-500">
                    Drop a task here
                  </p>
                )}
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
