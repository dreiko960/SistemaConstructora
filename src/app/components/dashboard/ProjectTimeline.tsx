import { CheckCircle2, Circle, Clock, AlertTriangle } from "lucide-react";
import type { Milestone, MilestoneStatus, Project } from "../../data/mockData";
import { diffInDays } from "../../lib/dashboardCalculations";

interface ProjectTimelineProps {
  milestones: Milestone[];
  projects: Project[];
  today?: Date;
  emptyMessage?: string;
}

const STATUS_META: Record<MilestoneStatus, { label: string; tone: string; Icon: typeof Circle }> = {
  completado: { label: "Completado", tone: "bg-emerald-50 text-emerald-700", Icon: CheckCircle2 },
  "en-progreso": { label: "En progreso", tone: "bg-blue-50 text-blue-700", Icon: Clock },
  pendiente: { label: "Pendiente", tone: "bg-gray-100 text-gray-700", Icon: Circle },
  atrasado: { label: "Atrasado", tone: "bg-red-50 text-red-700", Icon: AlertTriangle },
};

export default function ProjectTimeline({
  milestones,
  projects,
  today = new Date(),
  emptyMessage = "No hay hitos para mostrar con los filtros actuales.",
}: ProjectTimelineProps) {
  if (!milestones.length) {
    return <p className="text-sm text-gray-500 text-center py-8">{emptyMessage}</p>;
  }

  const sorted = [...milestones].sort(
    (a, b) => new Date(a.fecha).getTime() - new Date(b.fecha).getTime()
  );

  const projectName = (id: string) => projects.find((p) => p.id === id)?.nombre ?? "—";

  return (
    <ul className="relative space-y-4">
      <span className="absolute left-3 top-2 bottom-2 w-px bg-gray-200" aria-hidden="true" />
      {sorted.map((m) => {
        const meta = STATUS_META[m.estado];
        const Icon = meta.Icon;
        const days = diffInDays(today, new Date(m.fecha));
        const dayLabel =
          days === 0
            ? "Hoy"
            : days > 0
              ? `En ${days} día${days !== 1 ? "s" : ""}`
              : `Hace ${Math.abs(days)} día${Math.abs(days) !== 1 ? "s" : ""}`;

        return (
          <li key={m.id} className="relative pl-10">
            <span
              className={`absolute left-0 top-0 w-7 h-7 rounded-full flex items-center justify-center ${meta.tone}`}
            >
              <Icon className="w-4 h-4" />
            </span>
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <p className="text-sm font-medium text-gray-900">{m.nombre}</p>
                <p className="text-xs text-gray-500">{projectName(m.projectId)}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-500">{m.fecha}</p>
                <span
                  className={`inline-block mt-1 px-2 py-0.5 rounded-full text-[11px] font-medium ${meta.tone}`}
                >
                  {meta.label} · {dayLabel}
                </span>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
