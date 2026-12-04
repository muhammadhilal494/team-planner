
import {
  CircleCheck,
  CircleEllipsis,
  ClipboardList,
  Circle,
} from "lucide-react";

import type { Stats } from "@/src/lib/types";

type StatsCardsProps = {
  stats: Stats;
  loading?: boolean;
};

const cards = [
  {
    key: "total",
    label: "Total Tasks",
    icon: ClipboardList,
    iconStyle: "bg-indigo-100 text-indigo-700",
  },
  {
    key: "todo",
    label: "To Do",
    icon: Circle,
    iconStyle: "bg-blue-100 text-blue-600",
  },
  {
    key: "doing",
    label: "Doing",
    icon: CircleEllipsis,
    iconStyle: "bg-amber-100 text-amber-600",
  },
  {
    key: "done",
    label: "Done",
    icon: CircleCheck,
    iconStyle: "bg-green-100 text-green-600",
  },
] as const;

export default function StatsCards({
  stats,
  loading = false,
}: StatsCardsProps) {
  return (
    <section className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">

      {cards.map(({ key, label, icon: Icon, iconStyle }) => (
        <div
          key={key}
          className="min-w-0 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm transition-shadow hover:shadow-md sm:p-5 lg:p-6"
        >

          {/* Card Header */}
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-medium text-slate-600 sm:text-sm">
              {label}
            </p>

            <div
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg sm:h-10 sm:w-10 sm:rounded-xl ${iconStyle}`}
            >
              <Icon size={18} className="sm:hidden" />
              <Icon size={20} className="hidden sm:block" />
            </div>
          </div>

          {/* Card Value */}
          {loading ? (
            <div className="mt-4 h-9 w-12 animate-pulse rounded-lg bg-slate-200 sm:mt-5 sm:h-10" />
          ) : (
            <p className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 sm:mt-5 sm:text-4xl">
              {stats[key]}
            </p>
          )}

        </div>
      ))}

    </section>
  );
}
