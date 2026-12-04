"use client";

import { useEffect, useState } from "react";
import { Sparkles, X } from "lucide-react";
import type { Task, TaskStatus, Workspace } from "@/src/lib/types";
import { todayISO } from "@/src/lib/utils";

export type TaskFormValues = {
  title: string;
  dueDate: string;
  status: TaskStatus;
};

type TaskModalProps = {
  mode: "add" | "edit";
  workspace: Workspace;
  task?: Task; // required in edit mode
  limitReached?: boolean; // only used in add mode
  limit: number;
  onSubmit: (values: TaskFormValues) => void;
  onClose: () => void;
};

const statusOptions: { id: TaskStatus; label: string }[] = [
  { id: "todo", label: "To Do" },
  { id: "doing", label: "Doing" },
  { id: "done", label: "Done" },
];

const inputStyle =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition-colors focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100";

export default function TaskModal({
  mode,
  workspace,
  task,
  limitReached = false,
  limit,
  onSubmit,
  onClose,
}: TaskModalProps) {
  const [title, setTitle] = useState(task?.title ?? "");
  const [dueDate, setDueDate] = useState(task?.dueDate ?? todayISO());
  const [status, setStatus] = useState<TaskStatus>(task?.status ?? "todo");
  const [error, setError] = useState("");

  // Close on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError("Please enter a task title.");
      return;
    }
    if (!dueDate) {
      setError("Please pick a due date.");
      return;
    }
    onSubmit({ title: title.trim(), dueDate, status });
  };

  const showLimit = mode === "add" && limitReached;
  const workspaceLabel = workspace === "personal" ? "Personal" : "Team";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between">
          <h2 className="text-xl font-semibold text-slate-900">
            {showLimit
              ? "Task limit reached"
              : mode === "add"
              ? `Add ${workspaceLabel} Task`
              : "Edit Task"}
          </h2>
          <button
            onClick={onClose}
            aria-label="Close"
            className="rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-slate-100"
          >
            <X size={20} />
          </button>
        </div>

        {showLimit ? (
          /* Limit reached view */
          <div className="mt-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700">
              <Sparkles size={24} />
            </div>
            <p className="mt-4 text-slate-600">
              You&apos;ve used all {limit} tasks on the Free plan for your{" "}
              {workspaceLabel.toLowerCase()} workspace. Delete a task or upgrade to
              add more.
            </p>
            <div className="mt-8 flex justify-end gap-3">
              <button
                onClick={onClose}
                className="rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
              >
                Close
              </button>
              <button
                onClick={() => console.log("upgrade clicked")}
                className="rounded-xl bg-indigo-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-800"
              >
                Upgrade Plan
              </button>
            </div>
          </div>
        ) : (
          /* Form view */
          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div>
              <label htmlFor="title" className="mb-2 block text-sm font-medium text-slate-700">
                Task title
              </label>
              <input
                id="title"
                autoFocus
                maxLength={80}
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  setError("");
                }}
                placeholder="e.g. Review Q4 roadmap"
                className={inputStyle}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="dueDate" className="mb-2 block text-sm font-medium text-slate-700">
                  Due date
                </label>
                <input
                  id="dueDate"
                  type="date"
                  value={dueDate}
                  onChange={(e) => {
                    setDueDate(e.target.value);
                    setError("");
                  }}
                  className={inputStyle}
                />
              </div>
              <div>
                <label htmlFor="status" className="mb-2 block text-sm font-medium text-slate-700">
                  Status
                </label>
                <select
                  id="status"
                  value={status}
                  onChange={(e) => setStatus(e.target.value as TaskStatus)}
                  className={inputStyle}
                >
                  {statusOptions.map((o) => (
                    <option key={o.id} value={o.id}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {error && <p className="text-sm text-red-600">{error}</p>}

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-indigo-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-800"
              >
                {mode === "add" ? "Add Task" : "Save Changes"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}