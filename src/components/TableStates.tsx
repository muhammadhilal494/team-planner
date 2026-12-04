import { AlertTriangle, Inbox, Plus, RefreshCw } from "lucide-react";

export function TableSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading tasks">
      {Array.from({ length: 4 }).map((_, i) => (
        <div
          key={i}
          className="grid animate-pulse grid-cols-[1fr_200px_140px_150px] items-center gap-4 border-b border-slate-100 px-8 py-5 last:border-b-0"
        >
          <div className="h-4 w-3/4 rounded bg-slate-200" />
          <div className="h-4 w-28 rounded bg-slate-200" />
          <div className="h-6 w-20 rounded-full bg-slate-200" />
          <div className="ml-auto h-6 w-24 rounded bg-slate-200" />
        </div>
      ))}
    </div>
  );
}

export function TableError({
  message,
  onRetry,
}: {
  message: string;
  onRetry: () => void;
}) {
  return (
    <div role="alert" className="flex flex-col items-center px-8 py-14 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-100 text-red-600">
        <AlertTriangle size={24} />
      </div>
      <h3 className="mt-4 text-lg font-semibold text-slate-900">Failed to load tasks</h3>
      <p className="mt-1 text-sm text-slate-500">{message}</p>
      <button
        onClick={onRetry}
        className="mt-5 flex items-center gap-2 rounded-xl bg-indigo-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-800"
      >
        <RefreshCw size={16} />
        Retry
      </button>
    </div>
  );
}

export function TableEmpty({ onAdd }: { onAdd?: () => void }) {
  return (
    <div className="flex flex-col items-center px-8 py-14 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-500">
        <Inbox size={24} />
      </div>
      <h3 className="mt-4 text-lg font-semibold text-slate-900">No tasks yet</h3>
      <p className="mt-1 text-sm text-slate-500">
        Tasks you add will show up here.
      </p>
      {onAdd && (
        <button
          onClick={onAdd}
          className="mt-5 flex items-center gap-2 rounded-xl bg-indigo-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-800"
        >
          <Plus size={16} />
          Add your first task
        </button>
      )}
    </div>
  );
}