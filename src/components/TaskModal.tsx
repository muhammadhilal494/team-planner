
"use client";

import { useEffect, useState } from "react";
import { Sparkles, X } from "lucide-react";

import type {
  Task,
  TaskStatus,
  Workspace,
} from "@/src/lib/types";

import { todayISO } from "@/src/lib/utils";

export type TaskFormValues = {
  title: string;
  dueDate: string;
  status: TaskStatus;
};

type TaskModalProps = {
  mode: "add" | "edit";
  workspace: Workspace;
  task?: Task;
  limitReached?: boolean;
  limit: number;
  onSubmit: (values: TaskFormValues) => void;
  onClose: () => void;
};

const statusOptions: {
  id: TaskStatus;
  label: string;
}[] = [
  { id: "todo", label: "To Do" },
  { id: "doing", label: "Doing" },
  { id: "done", label: "Done" },
];

const inputStyle =
  "w-full min-w-0 rounded-xl border border-slate-300 bg-white px-3 py-3 text-sm text-slate-900 outline-none transition-colors focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 sm:px-4";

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
  const [dueDate, setDueDate] = useState(
    task?.dueDate ?? todayISO()
  );
  const [status, setStatus] = useState<TaskStatus>(
    task?.status ?? "todo"
  );
  const [error, setError] = useState("");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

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

    onSubmit({
      title: title.trim(),
      dueDate,
      status,
    });
  };

  const showLimit = mode === "add" && limitReached;

  const workspaceLabel =
    workspace === "personal" ? "Personal" : "Team";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-900/40 p-3 backdrop-blur-sm sm:p-5"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="task-modal-title"
        className="my-auto max-h-[calc(100dvh-24px)] w-full max-w-md overflow-y-auto rounded-2xl bg-white p-5 shadow-xl sm:max-h-[calc(100dvh-40px)] sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <h2
            id="task-modal-title"
            className="text-lg font-semibold text-slate-900 sm:text-xl"
          >
            {showLimit
              ? "Task limit reached"
              : mode === "add"
                ? `Add ${workspaceLabel} Task`
                : "Edit Task"}
          </h2>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="shrink-0 rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-slate-100"
          >
            <X size={20} />
          </button>
        </div>

        {showLimit ? (
          <div className="mt-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700">
              <Sparkles size={24} />
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              You&apos;ve used all {limit} tasks on the Free plan
              for your {workspaceLabel.toLowerCase()} workspace.
              Delete a task or upgrade to add more.
            </p>

            <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
              >
                Close
              </button>

              <button
                type="button"
                onClick={() => console.log("upgrade clicked")}
                className="rounded-xl bg-indigo-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-800"
              >
                Upgrade Plan
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div>
              <label
                htmlFor="title"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Task title
              </label>

              <input
                id="title"
                autoFocus
                required
                maxLength={80}
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  setError("");
                }}
                placeholder="e.g. Review Q4 roadmap"
                aria-invalid={!!error && !title.trim()}
                className={inputStyle}
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="dueDate"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Due date
                </label>

                <input
                  id="dueDate"
                  type="date"
                  required
                  value={dueDate}
                  onChange={(e) => {
                    setDueDate(e.target.value);
                    setError("");
                  }}
                  className={inputStyle}
                />
              </div>

              <div>
                <label
                  htmlFor="status"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Status
                </label>

                <select
                  id="status"
                  value={status}
                  onChange={(e) =>
                    setStatus(e.target.value as TaskStatus)
                  }
                  className={inputStyle}
                >
                  {statusOptions.map((option) => (
                    <option key={option.id} value={option.id}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {error && (
              <p role="alert" className="text-sm text-red-600">
                {error}
              </p>
            )}

            <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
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
