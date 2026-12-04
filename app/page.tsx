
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

type ModalState =
  | { mode: "add" }
  | { mode: "edit"; taskId: string }
  | null;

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

  const current =
    workspace === "personal" ? personalTasks : teamTasks;

  const isReady = status === "success";

  const perms =
    workspace === "personal" ? fullAccess : rolePermissions[role];

  const canAdd = perms.canEdit && isReady;

  const editingTask =
    modal?.mode === "edit"
      ? current.find((t) => t.id === modal.taskId)
      : undefined;

  const handleSubmit = (values: TaskFormValues) => {
    if (modal?.mode === "edit") {
      updateTask(modal.taskId, values);
      setModal(null);
    } else {
      const result = addTask({ ...values, workspace });

      if (result.ok) {
        setModal(null);
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 lg:flex lg:h-screen lg:overflow-hidden">

      {/* Sidebar */}
      <Sidebar
        active={workspace}
        onChange={setWorkspace}
        counts={{
          personal: personalTasks.length,
          team: teamTasks.length,
        }}
        used={current.length}
        limit={limit}
      />

      {/* Main Content */}
      <main className="min-w-0 flex-1 overflow-x-hidden overflow-y-auto">

        <div className="mx-auto w-full max-w-[1600px] space-y-5 p-4 sm:space-y-6 sm:p-6 lg:space-y-8 lg:p-8 xl:p-10">

          {/* Header */}
          <Header
            userName="Alex"
            workspace={workspace}
            onWorkspaceChange={setWorkspace}
            onAddTask={() => setModal({ mode: "add" })}
            canAddTask={canAdd}
          />

          {/* Team Permissions */}
          {workspace === "team" && (
            <div className="min-w-0">
              <RolePermissions
                role={role}
                onRoleChange={setRole}
              />
            </div>
          )}

          {/* Statistics */}
          <div className="min-w-0">
            <StatsCards
              stats={getStats(current)}
              loading={status === "loading"}
            />
          </div>

          {/* Task Table */}
          <div className="min-w-0">
            <TaskTable
              title={
                workspace === "personal"
                  ? "Personal Tasks"
                  : "Team Tasks"
              }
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
              onAdd={
                canAdd
                  ? () => setModal({ mode: "add" })
                  : undefined
              }
              onToggleDone={toggleDone}
              onEdit={(id) =>
                setModal({ mode: "edit", taskId: id })
              }
              onDelete={deleteTask}
              canEdit={perms.canEdit}
              canDelete={perms.canDelete}
            />
          </div>

          {/* Personal Tasks Preview */}
          {workspace === "team" && isReady && (
            <div className="min-w-0">
              <PersonalTasksPreview
                tasks={personalTasks}
                onOpenPersonal={() => setWorkspace("personal")}
              />
            </div>
          )}

        </div>
      </main>

      {/* Task Modal */}
      {modal && (
        <TaskModal
          key={
            modal.mode === "edit"
              ? modal.taskId
              : "new"
          }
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
