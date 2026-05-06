import { AlertOctagon, AlertTriangle, Info, ShieldAlert } from "lucide-react";
import type { AlertSeverity, DashboardAlert, Project } from "../../data/mockData";

interface AlertsPanelProps {
  alerts: DashboardAlert[];
  projects: Project[];
  emptyMessage?: string;
}

const SEVERITY_META: Record<AlertSeverity, { tone: string; Icon: typeof AlertTriangle; label: string }> = {
  critica: { tone: "bg-red-50 text-red-700 border-red-200", Icon: AlertOctagon, label: "Crítica" },
  alta: { tone: "bg-orange-50 text-orange-700 border-orange-200", Icon: ShieldAlert, label: "Alta" },
  media: { tone: "bg-amber-50 text-amber-700 border-amber-200", Icon: AlertTriangle, label: "Media" },
  baja: { tone: "bg-blue-50 text-blue-700 border-blue-200", Icon: Info, label: "Baja" },
};

const SEVERITY_ORDER: Record<AlertSeverity, number> = {
  critica: 0,
  alta: 1,
  media: 2,
  baja: 3,
};

export default function AlertsPanel({
  alerts,
  projects,
  emptyMessage = "Sin alertas activas. Todo bajo control.",
}: AlertsPanelProps) {
  if (!alerts.length) {
    return <p className="text-sm text-gray-500 text-center py-8">{emptyMessage}</p>;
  }

  const sorted = [...alerts].sort(
    (a, b) => SEVERITY_ORDER[a.severidad] - SEVERITY_ORDER[b.severidad]
  );
  const projectName = (id: string) => projects.find((p) => p.id === id)?.nombre ?? "—";

  return (
    <ul className="space-y-3">
      {sorted.map((a) => {
        const meta = SEVERITY_META[a.severidad];
        const Icon = meta.Icon;
        return (
          <li
            key={a.id}
            className={`border rounded-lg p-3 flex items-start gap-3 ${meta.tone}`}
          >
            <Icon className="w-5 h-5 mt-0.5 flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-semibold">{a.titulo}</p>
                <span className="text-[11px] font-medium uppercase tracking-wide">
                  {meta.label}
                </span>
              </div>
              <p className="text-xs mt-0.5 opacity-90">{a.descripcion}</p>
              <p className="text-[11px] opacity-75 mt-1">
                {projectName(a.projectId)} · {a.fecha}
              </p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
