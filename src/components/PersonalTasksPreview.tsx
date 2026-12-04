import { Lock } from "lucide-react";
import type { Task, TaskStatus } from "@/src/lib/types";

type PersonalTasksPreviewProps = {
  tasks: Task[];
  onOpenPersonal: () => void;
  maxItems?: number;
};

const badgeStyles: Record<TaskStatus, { label: string; badge: string }> = {
  todo: { label: "To Do", badge: "bg-blue-100 text-blue-700" },
  doing: { label: "Doing", badge: "bg-amber-100 text-amber-800" },
  done: { label: "Done", badge: "bg-green-100 text-green-700" },
};

export default function PersonalTasksPreview({
  tasks,
  onOpenPersonal,
  maxItems = 2,
}: PersonalTasksPreviewProps) {
  // Only show unfinished tasks in the preview
  const preview = tasks.filter((t) => t.status !== "done").slice(0, maxItems);

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Lock size={18} className="text-slate-600" />
          <h2 className="text-lg font-semibold text-slate-900">
            Personal Tasks (Separate)
          </h2>
        </div>
        <button
          onClick={onOpenPersonal}
          className="text-sm font-semibold text-indigo-700 transition-colors hover:text-indigo-900"
        >
          Open Personal Workspace
        </button>
      </div>

      {preview.length === 0 ? (
        <p className="mt-5 text-sm text-slate-500">
          No open personal tasks. They stay private and separate from the team.
        </p>
      ) : (
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {preview.map((task) => {
            const status = badgeStyles[task.status];
            return (
              <div
                key={task.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 px-4 py-3"
              >
                <span className="truncate text-slate-900">{task.title}</span>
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