import { useCallback, useEffect, useRef, useState } from "react";
import { fetchTasks, saveTasks } from "@/src/lib/api";
import { FREE_PLAN_LIMIT } from "@/src/lib/constants";
import type { LoadStatus, NewTaskInput, Task, Workspace } from "@/src/lib/types";

export type AddResult = { ok: true } | { ok: false; reason: "limit" };

// crypto.randomUUID() only works on secure origins (https / localhost),
// so this is safer when you open the app via the Network URL.
const makeId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [status, setStatus] = useState<LoadStatus>("loading");
  const [error, setError] = useState("");
  const requestId = useRef(0);

  const load = useCallback(async () => {
    const id = ++requestId.current; // ignore results from outdated requests
    setStatus("loading");
    setError("");
    try {
      const data = await fetchTasks();
      if (id !== requestId.current) return;
      setTasks(data);
      setStatus("success");
    } catch (e) {
      if (id !== requestId.current) return;
      setError(e instanceof Error ? e.message : "Something went wrong.");
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  // Save only after a successful load, so a failed load never wipes saved data
  useEffect(() => {
    if (status === "success") saveTasks(tasks);
  }, [tasks, status]);

  const getByWorkspace = (workspace: Workspace) =>
    tasks.filter((t) => t.workspace === workspace);

  const addTask = (input: NewTaskInput): AddResult => {
    if (getByWorkspace(input.workspace).length >= FREE_PLAN_LIMIT) {
      return { ok: false, reason: "limit" };
    }
    setTasks((prev) => [...prev, { ...input, id: makeId() }]);
    return { ok: true };
  };

  const updateTask = (id: string, changes: Partial<Omit<Task, "id">>) =>
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...changes } : t)));

  const toggleDone = (id: string) =>
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, status: t.status === "done" ? "todo" : "done" } : t
      )
    );

  const deleteTask = (id: string) =>
    setTasks((prev) => prev.filter((t) => t.id !== id));

  return {
    tasks,
    status,
    error,
    reload: load,
    limit: FREE_PLAN_LIMIT,
    getByWorkspace,
    addTask,
    updateTask,
    toggleDone,
    deleteTask,
  };
}