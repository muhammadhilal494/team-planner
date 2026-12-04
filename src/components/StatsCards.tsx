import { CircleCheck, CircleEllipsis, ClipboardList, Circle } from "lucide-react";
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

export default function StatsCards({ stats, loading = false }: StatsCardsProps) {
  return (
    <section className="grid grid-cols-2 gap-5 lg:grid-cols-4">
      {cards.map(({ key, label, icon: Icon, iconStyle }) => (
        <div
          key={key}
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-600">{label}</p>
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-xl ${iconStyle}`}
            >
              <Icon size={20} />
            </div>
          </div>
{loading ? (
  <div className="mt-5 h-10 w-12 animate-pulse rounded bg-slate-200" />
) : (
  <p className="mt-5 text-4xl font-semibold text-slate-900">{stats[key]}</p>
)}        </div>
      ))}
    </section>
  );
}