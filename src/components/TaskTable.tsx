
import {
  CalendarDays,
  CircleCheck,
  Pencil,
  Trash2,
} from "lucide-react";

import type {
  LoadStatus,
  Task,
  TaskStatus,
} from "@/src/lib/types";

import { formatDate } from "@/src/lib/utils";

import {
  TableEmpty,
  TableError,
  TableSkeleton,
} from "./TableStates";

type TaskTableProps = {
  title: string;
  used: number;
  limit: number;
  note: string;
  tasks: Task[];
  status: LoadStatus;
  errorMessage: string;
  onRetry: () => void;
  onAdd?: () => void;
  onToggleDone: (id: string) => void;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  canEdit?: boolean;
  canDelete?: boolean;
};

const statusStyles: Record<
  TaskStatus,
  { label: string; badge: string; dot: string }
> = {
  todo: {
    label: "To Do",
    badge: "bg-blue-100 text-blue-700",
    dot: "bg-blue-600",
  },
  doing: {
    label: "Doing",
    badge: "bg-amber-100 text-amber-800",
    dot: "bg-amber-600",
  },
  done: {
    label: "Done",
    badge: "bg-green-100 text-green-700",
    dot: "bg-green-600",
  },
};

const cols =
  "grid grid-cols-[minmax(0,1fr)_160px_120px_130px] items-center gap-4 px-6 xl:px-8";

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
    <section className="w-full min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

      {/* Card Header */}
      <div className="flex flex-col gap-2 border-b border-slate-200 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8 lg:py-5">

        <div className="flex flex-wrap items-center gap-3">
          <h2 className="text-lg font-semibold text-slate-900 sm:text-xl">
            {title}
          </h2>

          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
            {used} of {limit} used
          </span>
        </div>

        <p className="text-xs leading-relaxed text-slate-500 sm:text-right sm:text-sm">
          {note}
        </p>
      </div>

      {/* Loading State */}
      {status === "loading" ? (
        <TableSkeleton />

      /* Error State */
      ) : status === "error" ? (
        <TableError
          message={errorMessage}
          onRetry={onRetry}
        />

      /* Empty State */
      ) : tasks.length === 0 ? (
        <TableEmpty onAdd={onAdd} />

      /* Task List */
      ) : (
        <>
          {/* Desktop Table Header */}
          <div
            className={`hidden border-b border-slate-200 bg-slate-50 py-4 text-sm font-medium text-slate-600 md:grid ${cols}`}
          >
            <span>Task Title</span>
            <span>Due Date</span>
            <span>Status</span>
            <span className="text-right">Actions</span>
          </div>

          {tasks.map((task) => {
            const statusStyle = statusStyles[task.status];
            const isDone = task.status === "done";

            return (
              <div
                key={task.id}
                className="border-b border-slate-100 last:border-b-0"
              >

                {/* Desktop Row */}
                <div className={`${cols} hidden py-5 md:grid`}>

                  <span
                    className={`min-w-0 break-words font-medium ${
                      isDone
                        ? "text-slate-500 line-through"
                        : "text-slate-900"
                    }`}
                  >
                    {task.title}
                  </span>

                  <span className="flex items-center gap-2 text-sm text-slate-600">
                    <CalendarDays
                      size={16}
                      className="shrink-0 text-slate-500"
                    />
                    {formatDate(task.dueDate)}
                  </span>

                  <span>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${statusStyle.badge}`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${statusStyle.dot}`}
                      />
                      {statusStyle.label}
                    </span>
                  </span>

                  {/* Desktop Actions */}
                  <div className="flex items-center justify-end gap-2">

                    {canEdit && (
                      <>
                        <button
                          type="button"
                          onClick={() => onToggleDone(task.id)}
                          aria-label="Toggle complete"
                          title="Toggle complete"
                          className={`rounded-lg p-2 transition-colors ${
                            isDone
                              ? "bg-green-100 text-green-700"
                              : "text-slate-600 hover:bg-slate-100"
                          }`}
                        >
                          <CircleCheck size={20} />
                        </button>

                        <button
                          type="button"
                          onClick={() => onEdit(task.id)}
                          aria-label="Edit task"
                          title="Edit task"
                          className="rounded-lg p-2 text-slate-600 transition-colors hover:bg-slate-100"
                        >
                          <Pencil size={18} />
                        </button>
                      </>
                    )}

                    {canDelete && (
                      <button
                        type="button"
                        onClick={() => onDelete(task.id)}
                        aria-label="Delete task"
                        title="Delete task"
                        className="rounded-lg p-2 text-slate-600 transition-colors hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 size={18} />
                      </button>
                    )}
                  </div>
                </div>

                {/* Mobile Task Card */}
                <div className="flex flex-col gap-4 p-4 md:hidden">

                  <div className="flex items-start justify-between gap-3">

                    <div className="flex min-w-0 items-start gap-2">
                      {canEdit && (
                        <button
                          type="button"
                          onClick={() => onToggleDone(task.id)}
                          aria-label="Toggle complete"
                          className={`mt-0.5 shrink-0 rounded-full ${
                            isDone
                              ? "text-green-600"
                              : "text-slate-400"
                          }`}
                        >
                          <CircleCheck size={21} />
                        </button>
                      )}

                      <span
                        className={`break-words text-sm font-semibold leading-relaxed ${
                          isDone
                            ? "text-slate-500 line-through"
                            : "text-slate-900"
                        }`}
                      >
                        {task.title}
                      </span>
                    </div>

                    <span
                      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyle.badge}`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${statusStyle.dot}`}
                      />
                      {statusStyle.label}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3">

                    <span className="flex items-center gap-2 text-xs text-slate-500">
                      <CalendarDays size={15} />
                      {formatDate(task.dueDate)}
                    </span>

                    {/* Mobile Actions */}
                    <div className="flex items-center gap-2">

                      {canEdit && (
                        <button
                          type="button"
                          onClick={() => onEdit(task.id)}
                          aria-label="Edit task"
                          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100"
                        >
                          <Pencil size={17} />
                        </button>
                      )}

                      {canDelete && (
                        <button
                          type="button"
                          onClick={() => onDelete(task.id)}
                          aria-label="Delete task"
                          className="rounded-lg p-2 text-slate-600 hover:bg-red-50 hover:text-red-600"
                        >
                          <Trash2 size={17} />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </>
      )}
    </section>
  );
}
