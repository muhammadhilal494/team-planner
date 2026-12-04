
import { Lock } from "lucide-react";

import type {
  Task,
  TaskStatus,
} from "@/src/lib/types";

type PersonalTasksPreviewProps = {
  tasks: Task[];
  onOpenPersonal: () => void;
  maxItems?: number;
};

const badgeStyles: Record<
  TaskStatus,
  { label: string; badge: string }
> = {
  todo: {
    label: "To Do",
    badge: "bg-blue-100 text-blue-700",
  },
  doing: {
    label: "Doing",
    badge: "bg-amber-100 text-amber-800",
  },
  done: {
    label: "Done",
    badge: "bg-green-100 text-green-700",
  },
};

export default function PersonalTasksPreview({
  tasks,
  onOpenPersonal,
  maxItems = 2,
}: PersonalTasksPreviewProps) {
  const preview = tasks
    .filter((t) => t.status !== "done")
    .slice(0, maxItems);

  return (
    <section className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 lg:p-8">

      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

        <div className="flex items-center gap-3">
          <Lock size={18} className="shrink-0 text-slate-600" />

          <h2 className="text-base font-semibold text-slate-900 sm:text-lg">
            Personal Tasks (Separate)
          </h2>
        </div>

        <button
          type="button"
          onClick={onOpenPersonal}
          className="self-start text-left text-sm font-semibold text-indigo-700 transition-colors hover:text-indigo-900 sm:self-auto sm:text-right"
        >
          Open Personal Workspace →
        </button>
      </div>

      {/* Empty State */}
      {preview.length === 0 ? (
        <p className="mt-5 text-sm leading-relaxed text-slate-500">
          No open personal tasks. They stay private and separate
          from the team.
        </p>
      ) : (
        /* Task Preview */
        <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">

          {preview.map((task) => {
            const status = badgeStyles[task.status];

            return (
              <div
                key={task.id}
                className="flex min-w-0 items-center justify-between gap-3 rounded-xl border border-slate-200 px-3 py-3 sm:px-4"
              >
                <span className="min-w-0 truncate text-sm font-medium text-slate-900">
                  {task.title}
                </span>

                <span
                  className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${status.badge}`}
                >
                  {status.label}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
