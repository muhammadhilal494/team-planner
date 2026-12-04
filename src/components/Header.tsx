
"use client";

import { Plus, User, Users } from "lucide-react";
import type { Workspace } from "@/src/lib/types";

type HeaderProps = {
  userName: string;
  workspace: Workspace;
  onWorkspaceChange: (workspace: Workspace) => void;
  onAddTask: () => void;
  canAddTask?: boolean;
};

const subtitles: Record<Workspace, string> = {
  personal:
    "Track your personal priorities and upcoming deadlines in one place.",
  team:
    "Coordinate shared deliverables and manage team permissions across your sprint.",
};

const toggleOptions = [
  { id: "personal", label: "Personal", icon: User },
  { id: "team", label: "Team", icon: Users },
] as const;

export default function Header({
  userName,
  workspace,
  onWorkspaceChange,
  onAddTask,
  canAddTask,
}: HeaderProps) {
  return (
    <header className="flex min-w-0 flex-col gap-5 sm:gap-6 lg:flex-row lg:items-center lg:justify-between">

      {/* Greeting */}
      <div className="min-w-0">
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
          Welcome back, {userName}
        </h1>

        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-500 sm:text-base">
          {subtitles[workspace]}
        </p>
      </div>

      {/* Actions */}
      <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center lg:w-auto lg:shrink-0">

        {/* Workspace Toggle */}
        <div className="flex w-full rounded-xl border border-slate-200 bg-slate-100 p-1 sm:w-auto">
          {toggleOptions.map(({ id, label, icon: Icon }) => {
            const isActive = workspace === id;

            return (
              <button
                key={id}
                type="button"
                onClick={() => onWorkspaceChange(id)}
                aria-pressed={isActive}
                className={`flex flex-1 items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors sm:flex-none sm:px-4 ${
                  isActive
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-slate-500 hover:text-slate-700"
                }`}
              >
                <Icon size={16} />
                {label}
              </button>
            );
          })}
        </div>

        {/* Add Task */}
        <button
          type="button"
          onClick={onAddTask}
          disabled={!canAddTask}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-700 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-800 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
        >
          <Plus size={18} />
          Add Task
        </button>
      </div>
    </header>
  );
}
