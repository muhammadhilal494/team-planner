
import { Check, ShieldCheck, X } from "lucide-react";

import type { Role } from "@/src/lib/types";

import {
  rolePermissions,
  roleDescriptions,
} from "@/src/lib/permissions";

type RolePermissionsProps = {
  role: Role;
  onRoleChange: (role: Role) => void;
};

const roles: { id: Role; label: string }[] = [
  { id: "owner", label: "Owner" },
  { id: "member", label: "Member" },
  { id: "guest", label: "Guest" },
];

export default function RolePermissions({
  role,
  onRoleChange,
}: RolePermissionsProps) {
  const perms = rolePermissions[role];

  const chips = [
    { label: "Create & Edit", granted: perms.canEdit },
    { label: "Delete Tasks", granted: perms.canDelete },
    { label: "Manage Members", granted: perms.canManageMembers },
  ];

  return (
    <section className="flex min-w-0 flex-col gap-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 lg:flex-row lg:items-center lg:justify-between lg:gap-8 lg:p-8">

      {/* Left: Title, Description and Permissions */}
      <div className="min-w-0 flex-1">

        <div className="flex items-center gap-3">
          <ShieldCheck
            size={22}
            className="shrink-0 text-indigo-700"
          />

          <h2 className="text-lg font-semibold text-slate-900 sm:text-xl">
            Role &amp; Permissions
          </h2>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
          {roleDescriptions[role]}
        </p>

        {/* Permission Badges */}
        <div className="mt-4 flex flex-wrap gap-2">
          {chips.map(({ label, granted }) => (
            <span
              key={label}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium sm:text-sm ${
                granted
                  ? "bg-green-100 text-green-800"
                  : "bg-slate-100 text-slate-400 line-through"
              }`}
            >
              {granted ? (
                <Check size={14} />
              ) : (
                <X size={14} />
              )}

              {label}
            </span>
          ))}
        </div>
      </div>

      {/* Right: Role Switcher */}
      <div className="w-full shrink-0 lg:w-auto">

        <p className="mb-2 text-sm font-medium text-slate-600">
          Active Role
        </p>

        <div className="flex w-full rounded-xl border border-slate-200 bg-slate-100 p-1 sm:w-fit">
          {roles.map(({ id, label }) => {
            const isActive = role === id;

            return (
              <button
                key={id}
                type="button"
                onClick={() => onRoleChange(id)}
                aria-pressed={isActive}
                className={`flex-1 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors sm:flex-none sm:px-5 ${
                  isActive
                    ? "bg-indigo-700 text-white shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

    </section>
  );
}
