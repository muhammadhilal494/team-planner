export type Workspace = "personal" | "team";
export type LoadStatus = "loading" | "success" | "error";
export type TaskStatus = "todo" | "doing" | "done";
export type NewTaskInput = Pick<Task, "title" | "dueDate" | "status" | "workspace">;
export type Task = {
  id: string;
  title: string;
  dueDate: string;
  status: TaskStatus;
  workspace: Workspace;
};

export type Stats = {
  total: number;
  todo: number;
  doing: number;
  done: number;
};

export type Role = "owner" | "member" | "guest";

export type Permissions = {
  canEdit: boolean;
  canDelete: boolean;
  canManageMembers: boolean;
};