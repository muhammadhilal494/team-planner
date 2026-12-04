import { CalendarDays, CircleCheck, Pencil, Trash2 } from "lucide-react";
import type { LoadStatus, Task, TaskStatus } from "@/src/lib/types";
import { formatDate } from "@/src/lib/utils";
import { TableEmpty, TableError, TableSkeleton } from "./TableStates";

type TaskTableProps = {
  title: string;
  used: number;
  limit: number;
  note: string; // right side of the card header
  tasks: Task[];
  status: LoadStatus;
  errorMessage: string;
  onRetry: () => void;
  onAdd?: () => void; // shown in the empty state when provided
  onToggleDone: (id: string) => void;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  canEdit?: boolean;
  canDelete?: boolean;
};

const statusStyles: Record<TaskStatus, { label: string; badge: string; dot: string }> = {
  todo: { label: "To Do", badge: "bg-blue-100 text-blue-700", dot: "bg-blue-600" },
  doing: { label: "Doing", badge: "bg-amber-100 text-amber-800", dot: "bg-amber-600" },
  done: { label: "Done", badge: "bg-green-100 text-green-700", dot: "bg-green-600" },
};

const cols = "grid grid-cols-[1fr_200px_140px_150px] items-center gap-4 px-8";

export default function TaskTable({
  title,
  used,
  limit,
  note,
  tasks,
  status,
  errorMessage,
  onRetry,
  onAdd,
  onToggleDone,
  onEdit,
  onDelete,
  canEdit = true,
  canDelete = true,
}: TaskTableProps) {
  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      {/* Card header */}
      <div className="flex items-center justify-between px-8 py-5">
        <div className="flex items-center gap-3">
          <h2 className="text-xl font-semibold text-slate-900">{title}</h2>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
            {used} of {limit} used
          </span>
        </div>
        <p className="text-sm text-slate-500">{note}</p>
      </div>

      {/* Column headers */}
      <div
        className={`${cols} border-y border-slate-200 bg-slate-50 py-4 text-sm font-medium text-slate-600`}
      >
        <span>Task Title</span>
        <span>Due Date</span>
        <span>Status</span>
        <span className="text-right">Actions</span>
      </div>

      {/* Rows */}
      {status === "loading" ? (
        <TableSkeleton />
      ) : status === "error" ? (
        <TableError message={errorMessage} onRetry={onRetry} />
      ) : tasks.length === 0 ? (
        <TableEmpty onAdd={onAdd} />
      ) : (
        tasks.map((task) => {
          const statusStyle = statusStyles[task.status];
          const isDone = task.status === "done";

          return (
            <div
              key={task.id}
              className={`${cols} border-b border-slate-100 py-5 last:border-b-0`}
            >
              <span
                className={`font-medium ${
                  isDone ? "text-slate-500 line-through" : "text-slate-900"
                }`}
              >
                {task.title}
              </span>

              <span className="flex items-center gap-2 font-mono text-sm text-slate-600">
                <CalendarDays size={16} className="text-slate-500" />
                {formatDate(task.dueDate)}
              </span>

              <span>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${statusStyle.badge}`}
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${statusStyle.dot}`} />
                  {statusStyle.label}
                </span>
              </span>

              <div className="flex items-center justify-end gap-2">
                <button
                  onClick={() => onToggleDone(task.id)}
                  disabled={!canEdit}
                  aria-label="Toggle complete"
                  className={`rounded-lg p-2 transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
                    isDone
                      ? "bg-green-100 text-green-700"
                      : "text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  <CircleCheck size={20} />
                </button>
                <button
                  onClick={() => onEdit(task.id)}
                  disabled={!canEdit}
                  aria-label="Edit task"
                  className="rounded-lg p-2 text-slate-600 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Pencil size={18} />
                </button>
                <button
                  onClick={() => onDelete(task.id)}
                  disabled={!canDelete}
                  aria-label="Delete task"
                  className="rounded-lg p-2 text-slate-600 transition-colors hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          );
        })
      )}
    </section>
  );
}