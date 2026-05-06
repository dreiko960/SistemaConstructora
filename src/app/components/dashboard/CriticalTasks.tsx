import { Check, Flag, User2 } from "lucide-react";
import type { Project, Task, TaskPriority } from "../../data/mockData";
import { diffInDays } from "../../lib/dashboardCalculations";

interface CriticalTasksProps {
  tasks: Task[];
  projects: Project[];
  isCompleted: (taskId: string) => boolean;
  onToggle: (taskId: string) => void;
  today?: Date;
  emptyMessage?: string;
}

const PRIORITY_TONE: Record<TaskPriority, string> = {
  alta: "bg-red-50 text-red-700 border-red-200",
  media: "bg-amber-50 text-amber-700 border-amber-200",
  baja: "bg-emerald-50 text-emerald-700 border-emerald-200",
};

const PRIORITY_LABEL: Record<TaskPriority, string> = {
  alta: "Alta",
  media: "Media",
  baja: "Baja",
};

const PRIORITY_ORDER: Record<TaskPriority, number> = {
  alta: 0,
  media: 1,
  baja: 2,
};

export default function CriticalTasks({
  tasks,
  projects,
  isCompleted,
  onToggle,
  today = new Date(),
  emptyMessage = "No hay tareas críticas con los filtros actuales.",
}: CriticalTasksProps) {
  if (!tasks.length) {
    return <p className="text-sm text-gray-500 text-center py-8">{emptyMessage}</p>;
  }

  const sorted = [...tasks].sort((a, b) => {
    const completedDiff = Number(isCompleted(a.id)) - Number(isCompleted(b.id));
    if (completedDiff !== 0) return completedDiff;
    const prio = PRIORITY_ORDER[a.prioridad] - PRIORITY_ORDER[b.prioridad];
    if (prio !== 0) return prio;
    return new Date(a.fechaLimite).getTime() - new Date(b.fechaLimite).getTime();
  });

  const projectName = (id: string) => projects.find((p) => p.id === id)?.nombre ?? "—";

  return (
    <ul className="divide-y divide-gray-100">
      {sorted.slice(0, 8).map((t) => {
        const completed = isCompleted(t.id);
        const days = diffInDays(today, new Date(t.fechaLimite));
        const overdue = !completed && days < 0;
        const dueLabel = completed
          ? "Completada"
          : days === 0
            ? "Vence hoy"
            : days > 0
              ? `En ${days}d`
              : `Vencida hace ${Math.abs(days)}d`;

        return (
          <li key={t.id} className="py-3 flex items-start gap-3">
            <button
              type="button"
              onClick={() => onToggle(t.id)}
              aria-label={completed ? "Marcar como pendiente" : "Marcar como completada"}
              className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center transition-colors ${
                completed
                  ? "bg-emerald-600 border-emerald-600 text-white"
                  : "border-gray-300 text-transparent hover:border-blue-900"
              }`}
            >
              <Check className="w-3.5 h-3.5" />
            </button>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <p
                  className={`text-sm font-medium truncate ${
                    completed ? "text-gray-400 line-through" : "text-gray-900"
                  }`}
                >
                  {t.titulo}
                </p>
                <span
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium border ${PRIORITY_TONE[t.prioridad]}`}
                >
                  <Flag className="w-3 h-3" />
                  {PRIORITY_LABEL[t.prioridad]}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1 text-xs text-gray-500">
                <span className="truncate">{projectName(t.projectId)}</span>
                <span className="flex items-center gap-1">
                  <User2 className="w-3.5 h-3.5" />
                  {t.responsable}
                </span>
                <span
                  className={
                    overdue
                      ? "text-red-600 font-medium"
                      : completed
                        ? "text-emerald-600 font-medium"
                        : "text-gray-500"
                  }
                >
                  {dueLabel}
                </span>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
