import { Check, ShieldCheck, X } from "lucide-react";
import type { Role } from "@/src/lib/types";
import { rolePermissions, roleDescriptions } from "@/src/lib/permissions";

type RolePermissionsProps = {
  role: Role;
  onRoleChange: (role: Role) => void;
};

const roles: { id: Role; label: string }[] = [
  { id: "owner", label: "Owner" },
  { id: "member", label: "Member" },
  { id: "guest", label: "Guest" },
];

export default function RolePermissions({ role, onRoleChange }: RolePermissionsProps) {
  const perms = rolePermissions[role];

  const chips = [
    { label: "Create & Edit", granted: perms.canEdit },
    { label: "Delete Tasks", granted: perms.canDelete },
    { label: "Manage Members", granted: perms.canManageMembers },
  ];

  return (
    <section className="flex flex-col justify-between gap-6 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm lg:flex-row">
      {/* Left: title, description, chips */}
      <div>
        <div className="flex items-center gap-3">
          <ShieldCheck size={22} className="text-indigo-700" />
          <h2 className="text-xl font-semibold text-slate-900">Role &amp; Permissions</h2>
        </div>
        <p className="mt-3 text-slate-600">{roleDescriptions[role]}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {chips.map(({ label, granted }) => (
            <span
              key={label}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium ${
                granted
                  ? "bg-green-100 text-green-800"
                  : "bg-slate-100 text-slate-400 line-through"
              }`}
            >
              {granted ? <Check size={14} /> : <X size={14} />}
              {label}
            </span>
          ))}
        </div>
      </div>

      {/* Right: role switcher */}
      <div className="shrink-0">
        <p className="mb-2 text-sm font-medium text-slate-600">Active Role</p>
        <div className="flex rounded-xl border border-slate-200 bg-slate-100 p-1">
          {roles.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => onRoleChange(id)}
              className={`rounded-lg px-5 py-2 text-sm font-medium transition-colors ${
                role === id
                  ? "bg-indigo-700 text-white shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}