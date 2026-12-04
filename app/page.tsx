"use client";
import { useState } from "react";
import Sidebar from "@/src/components/Sidebar";
import Header from "@/src/components/Header";
import RolePermissions from "@/src/components/RolePermissions";
import StatsCards from "@/src/components/StatsCards";
import TaskTable from "@/src/components/TaskTable";
import PersonalTasksPreview from "@/src/components/PersonalTasksPreview";
import TaskModal, { type TaskFormValues } from "@/src/components/TaskModal";
import { useTasks } from "@/src/hooks/useTasks";
import { fullAccess, rolePermissions } from "@/src/lib/permissions";
import { getStats } from "@/src/lib/utils";
import type { Role, Workspace } from "@/src/lib/types";

type ModalState = { mode: "add" } | { mode: "edit"; taskId: string } | null;

export default function Home() {
  const [workspace, setWorkspace] = useState<Workspace>("personal");
  const [role, setRole] = useState<Role>("owner");
  const [modal, setModal] = useState<ModalState>(null);
  const {
    status,
    error,
    reload,
    limit,
    getByWorkspace,
    addTask,
    updateTask,
    toggleDone,
    deleteTask,
  } = useTasks();

  const personalTasks = getByWorkspace("personal");
  const teamTasks = getByWorkspace("team");
  const current = workspace === "personal" ? personalTasks : teamTasks;

  const isReady = status === "success";

  // Personal workspace is always full access; Team depends on the role
  const perms = workspace === "personal" ? fullAccess : rolePermissions[role];
  const canAdd = perms.canEdit && isReady;

  const editingTask =
    modal?.mode === "edit" ? current.find((t) => t.id === modal.taskId) : undefined;

  const handleSubmit = (values: TaskFormValues) => {
    if (modal?.mode === "edit") {
      updateTask(modal.taskId, values);
      setModal(null);
    } else {
      const result = addTask({ ...values, workspace });
      if (result.ok) setModal(null);
    }
  };

  return (
    <div className="flex h-screen bg-slate-50">
      <Sidebar
        active={workspace}
        onChange={setWorkspace}
        counts={{ personal: personalTasks.length, team: teamTasks.length }}
        used={current.length}
        limit={limit}
      />
      <main className="flex-1 space-y-8 overflow-y-auto p-10">
        <Header
          userName="Alex"
          workspace={workspace}
          onWorkspaceChange={setWorkspace}
          onAddTask={() => setModal({ mode: "add" })}
          canAddTask={canAdd}
        />

        {workspace === "team" && (
          <RolePermissions role={role} onRoleChange={setRole} />
        )}

        <StatsCards stats={getStats(current)} loading={status === "loading"} />
        <TaskTable
          title={workspace === "personal" ? "Personal Tasks" : "Team Tasks"}
          used={current.length}
          limit={limit}
          note={
            workspace === "personal"
              ? `Free plan allows up to ${limit} tasks`
              : "Shared with Engineering & Product"
          }
          tasks={current}
          status={status}
          errorMessage={error}
          onRetry={reload}
          onAdd={canAdd ? () => setModal({ mode: "add" }) : undefined}
          onToggleDone={toggleDone}
          onEdit={(id) => setModal({ mode: "edit", taskId: id })}
          onDelete={deleteTask}
          canEdit={perms.canEdit}
          canDelete={perms.canDelete}
        />

        {workspace === "team" && isReady && (
          <PersonalTasksPreview
            tasks={personalTasks}
            onOpenPersonal={() => setWorkspace("personal")}
          />
        )}
      </main>

      {modal && (
        <TaskModal
          key={modal.mode === "edit" ? modal.taskId : "new"}
          mode={modal.mode}
          workspace={workspace}
          task={editingTask}
          limitReached={current.length >= limit}
          limit={limit}
          onSubmit={handleSubmit}
          onClose={() => setModal(null)}
        />
      )}
    </div>
  );
}