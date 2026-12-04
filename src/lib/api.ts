import { initialTasks } from "./mock-data";
import type { Task } from "./types";

const STORAGE_KEY = "team-planner:tasks";
const DELAY_MS = 1000;
const FAILURE_RATE = 0.2; // set to 1 to always fail, 0 to never fail

export async function fetchTasks(): Promise<Task[]> {
  await new Promise((resolve) => setTimeout(resolve, DELAY_MS));

  if (Math.random() < FAILURE_RATE) {
    throw new Error("Couldn't reach the server. Please try again.");
  }

  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? (JSON.parse(saved) as Task[]) : initialTasks;
  } catch {
    return initialTasks;
  }
}

export function saveTasks(tasks: Task[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    // storage full or blocked
  }
}