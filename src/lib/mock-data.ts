import type { Task } from "./types";

export const initialTasks: Task[] = [
  { id: "p1", title: "Review Q4 product roadmap draft", dueDate: "2026-12-08", status: "todo", workspace: "personal" },
  { id: "p2", title: "Prepare sprint retrospective notes", dueDate: "2026-12-10", status: "doing", workspace: "personal" },
  { id: "p3", title: "Update personal OKR progress tracker", dueDate: "2026-12-12", status: "todo", workspace: "personal" },
  { id: "p4", title: "Submit annual security training", dueDate: "2026-12-03", status: "done", workspace: "personal" },
  { id: "t1", title: "Finalize Q4 API schema & OpenAPI spec", dueDate: "2026-12-09", status: "doing", workspace: "team" },
  { id: "t2", title: "Audit SSO login & session refresh flow", dueDate: "2026-12-11", status: "todo", workspace: "team" },
  { id: "t3", title: "Design team onboarding checklist", dueDate: "2026-12-14", status: "doing", workspace: "team" },
  { id: "t4", title: "Publish release notes for v2.4", dueDate: "2026-12-04", status: "done", workspace: "team" },
];