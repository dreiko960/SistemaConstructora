import { AlertTriangle, CalendarClock, DollarSign, FolderKanban, ListChecks, TrendingUp } from "lucide-react";
import type { DashboardSummary } from "../../lib/dashboardCalculations";

interface KpiCardsProps {
  summary: DashboardSummary;
}

function formatCurrency(amount: number) {
  return new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function KpiCards({ summary }: KpiCardsProps) {
  const cards = [
    {
      icon: FolderKanban,
      label: "Proyectos activos",
      value: summary.totalProjects.toString(),
      tone: "bg-blue-50 text-blue-900",
    },
    {
      icon: TrendingUp,
      label: "Avance promedio",
      value: `${summary.averageProgress}%`,
      tone: "bg-emerald-50 text-emerald-700",
    },
    {
      icon: DollarSign,
      label: "Presupuesto total",
      value: formatCurrency(summary.totalBudget),
      tone: "bg-indigo-50 text-indigo-700",
      hint: `Ejecutado est. ${formatCurrency(summary.executedBudget)}`,
    },
    {
      icon: AlertTriangle,
      label: "Proyectos en riesgo",
      value: summary.atRiskCount.toString(),
      tone:
        summary.atRiskCount > 0
          ? "bg-red-50 text-red-700"
          : "bg-gray-50 text-gray-700",
    },
    {
      icon: CalendarClock,
      label: "Hitos próximos (14 días)",
      value: summary.upcomingMilestones.toString(),
      tone: "bg-amber-50 text-amber-700",
    },
    {
      icon: ListChecks,
      label: "Tareas vencidas",
      value: summary.overdueTasks.toString(),
      tone:
        summary.overdueTasks > 0
          ? "bg-rose-50 text-rose-700"
          : "bg-gray-50 text-gray-700",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
      {cards.map((c) => {
        const Icon = c.icon;
        return (
          <div
            key={c.label}
            className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${c.tone}`}>
                <Icon className="w-5 h-5" />
              </div>
              <p className="text-xs uppercase tracking-wide text-gray-500">{c.label}</p>
            </div>
            <p className="text-2xl font-bold text-gray-900">{c.value}</p>
            {c.hint && <p className="text-xs text-gray-500 mt-1">{c.hint}</p>}
          </div>
        );
      })}
    </div>
  );
}
