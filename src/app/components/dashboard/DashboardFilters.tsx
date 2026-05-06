import { Filter, RotateCcw } from "lucide-react";
import type { Project } from "../../data/mockData";
import type { DashboardFilters as Filters, DashboardTimeRange } from "../../lib/dashboardStorage";
import { DEFAULT_FILTERS } from "../../lib/dashboardStorage";

interface DashboardFiltersProps {
  filters: Filters;
  onChange: (next: Filters) => void;
  projects: Project[];
}

const RANGE_OPTIONS: { value: DashboardTimeRange; label: string }[] = [
  { value: "7d", label: "Próx. 7 días" },
  { value: "14d", label: "Próx. 14 días" },
  { value: "30d", label: "Próx. 30 días" },
  { value: "all", label: "Todo el periodo" },
];

export default function DashboardFilters({ filters, onChange, projects }: DashboardFiltersProps) {
  const reset = () => onChange(DEFAULT_FILTERS);

  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4 flex flex-wrap items-center gap-3">
      <div className="flex items-center gap-2 text-gray-700">
        <Filter className="w-4 h-4 text-blue-900" />
        <span className="text-sm font-medium">Filtros</span>
      </div>

      <div className="flex flex-col">
        <label className="text-xs text-gray-500 mb-1">Proyecto</label>
        <select
          value={filters.projectId}
          onChange={(e) => onChange({ ...filters, projectId: e.target.value as Filters["projectId"] })}
          className="text-sm border border-gray-300 rounded-md px-3 py-1.5 focus:ring-2 focus:ring-blue-900 focus:border-transparent outline-none min-w-[220px]"
        >
          <option value="all">Todos los proyectos</option>
          {projects.map((p) => (
            <option key={p.id} value={p.id}>
              {p.nombre}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col">
        <label className="text-xs text-gray-500 mb-1">Rango temporal</label>
        <div className="flex gap-1 bg-gray-100 p-1 rounded-md">
          {RANGE_OPTIONS.map((opt) => {
            const active = filters.range === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => onChange({ ...filters, range: opt.value })}
                className={`px-3 py-1 text-xs rounded-md transition-colors ${
                  active
                    ? "bg-blue-900 text-white shadow-sm"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      <button
        type="button"
        onClick={reset}
        className="ml-auto flex items-center gap-2 text-sm text-gray-600 hover:text-blue-900 transition-colors"
      >
        <RotateCcw className="w-4 h-4" />
        Restablecer
      </button>
    </div>
  );
}
