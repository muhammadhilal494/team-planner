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
  personal: "Track your personal priorities and upcoming deadlines in one place.",
  team: "Coordinate shared deliverables and manage team permissions across your sprint.",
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
    <header className="flex items-start justify-between gap-6">
      {/* Greeting */}
      <div>
        <h1 className="text-4xl font-semibold tracking-tight text-slate-900">
          Welcome back, {userName}
        </h1>
        <p className="mt-2 text-slate-500">{subtitles[workspace]}</p>
      </div>

      {/* Actions */}
      <div className="flex shrink-0 items-center gap-4">
        {/* Workspace toggle */}
        <div className="flex rounded-xl border border-slate-200 bg-slate-100 p-1">
          {toggleOptions.map(({ id, label, icon: Icon }) => {
            const isActive = workspace === id;
            return (
              <button
                key={id}
                onClick={() => onWorkspaceChange(id)}
                className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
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

        {/* Add task */}
        <button
          onClick={onAddTask}
          disabled={!canAddTask}
          className="flex items-center gap-2 rounded-xl bg-indigo-700 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-800"
        >
          <Plus size={18} />
          Add Task
        </button>
      </div>
    </header>
  );
}