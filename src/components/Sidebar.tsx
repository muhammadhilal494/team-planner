"use client";

import { Settings, User, Users } from "lucide-react";
import type { Workspace } from "@/src/lib/types";

type SidebarProps = {
  active: Workspace;
  onChange: (workspace: Workspace) => void;
  counts: Record<Workspace, number>;
  used: number;
  limit: number;
};

const workspaces = [
  { id: "personal", label: "Personal", icon: User },
  { id: "team", label: "Team", icon: Users },
] as const;

export default function Sidebar({ active, onChange, counts, used, limit }: SidebarProps) {
  const percent = Math.min((used / limit) * 100, 100);

  return (
    <aside className="flex h-full w-72 shrink-0 flex-col border-r border-slate-200 bg-white p-8">
      {/* Brand */}
<div className="flex items-center gap-3">
  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B1824] shadow-sm">
    <svg
      viewBox="0 0 40 40"
      fill="none"
      className="h-8 w-8"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="20" cy="9" r="4" fill="#F29A45" />
      <circle cx="9" cy="15" r="3.5" fill="#287D91" />
      <circle cx="31" cy="15" r="3.5" fill="#287D91" />
      <path
        d="M10 27L18 34L33 20"
        stroke="#F29A45"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </div>

  <div className="leading-tight">
    <p className="text-lg font-bold tracking-tight text-slate-900">
      Team <span className="text-[#E58C3A]">Planner</span>
    </p>
    <p className="text-xs text-slate-500">
      Plan. Collaborate. Achieve.
    </p>
  </div>
</div>

      {/* Workspaces */}
      <p className="mt-10 text-xs font-medium uppercase tracking-wider text-slate-500">
        Workspaces
      </p>
      <nav className="mt-3 space-y-1">
        {workspaces.map(({ id, label, icon: Icon }) => {
          const isActive = active === id;
          return (
            <button
              key={id}
              onClick={() => onChange(id)}
              className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-left font-medium transition-colors ${
                isActive
                  ? "bg-indigo-100 text-indigo-900"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              <span className="flex items-center gap-3">
                <Icon size={18} />
                {label}
              </span>
              <span
                className={`flex h-6 min-w-6 items-center justify-center rounded-full px-2 text-xs font-semibold ${
                  isActive ? "bg-white text-slate-900" : "bg-slate-100 text-slate-600"
                }`}
              >
                {counts[id]}
              </span>
            </button>
          );
        })}
      </nav>

      <div className="my-6 border-t border-slate-200" />

      <button className="flex items-center gap-3 rounded-xl px-4 py-3 font-medium text-slate-600 transition-colors hover:bg-slate-100">
        <Settings size={18} />
        Settings
      </button>

      {/* Plan usage (pinned to bottom) */}
      <div className="mt-auto rounded-2xl border border-slate-200 bg-slate-50 p-4">
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium text-slate-900">Free Plan</span>
          <span className="font-mono text-xs text-indigo-700">
            {used} / {limit} tasks
          </span>
        </div>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200">
          <div
            className="h-full rounded-full bg-indigo-700 transition-all"
            style={{ width: `${percent}%` }}
          />
        </div>
        <button className="mt-4 w-full rounded-xl border border-slate-300 bg-white py-2.5 text-sm font-medium text-slate-900 transition-colors hover:bg-slate-50">
          Upgrade Plan
        </button>
      </div>
    </aside>
  );
}