import type { Permissions, Role } from "./types";

export const rolePermissions: Record<Role, Permissions> = {
  owner: { canEdit: true, canDelete: true, canManageMembers: true },
  member: { canEdit: true, canDelete: false, canManageMembers: false },
  guest: { canEdit: false, canDelete: false, canManageMembers: false },
};

export const roleDescriptions: Record<Role, string> = {
  owner: "Full access: Create, edit, complete, and delete team tasks, plus manage workspace members.",
  member: "Can create, edit, and complete team tasks, but cannot delete tasks or manage members.",
  guest: "View-only access. Guests can see team tasks but cannot make any changes.",
};

export const fullAccess: Permissions = rolePermissions.owner;