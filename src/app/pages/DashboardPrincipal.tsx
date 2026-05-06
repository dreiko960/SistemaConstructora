import { useMemo } from "react";
import {
  AlertTriangle,
  BarChart3,
  CalendarClock,
  FileText,
  LayoutDashboard,
  ListChecks,
} from "lucide-react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import DashboardFilters from "../components/dashboard/DashboardFilters";
import KpiCards from "../components/dashboard/KpiCards";
import WidgetCard from "../components/dashboard/WidgetCard";
import ProjectTimeline from "../components/dashboard/ProjectTimeline";
import CriticalTasks from "../components/dashboard/CriticalTasks";
import RecentDocuments from "../components/dashboard/RecentDocuments";
import ProgressCharts from "../components/dashboard/ProgressCharts";
import AlertsPanel from "../components/dashboard/AlertsPanel";
import {
  mockActividades,
  mockAlerts,
  mockMilestones,
  mockProjects,
  mockRecentDocuments,
  mockTasks,
} from "../data/mockData";
import {
  buildSummary,
  filterAlerts,
  filterByProject,
  filterRecentDocuments,
  isUpcoming,
} from "../lib/dashboardCalculations";
import {
  rangeToDays,
  useCompletedTasks,
  useDashboardFilters,
  useDashboardWidgets,
} from "../lib/dashboardStorage";

export default function DashboardPrincipal() {
  const [filters, setFilters] = useDashboardFilters();
  const [widgets, setWidgets] = useDashboardWidgets();
  const { completed, toggleTask, isCompleted } = useCompletedTasks();

  const today = useMemo(() => new Date(), []);
  const days = rangeToDays(filters.range);

  const filteredProjects = useMemo(
    () =>
      filters.projectId === "all"
        ? mockProjects
        : mockProjects.filter((p) => p.id === filters.projectId),
    [filters.projectId]
  );

  const filteredMilestones = useMemo(() => {
    const byProject = filterByProject(mockMilestones, filters.projectId);
    if (days === null) return byProject;
    return byProject.filter(
      (m) => m.estado !== "completado" && isUpcoming(m.fecha, days, today)
    );
  }, [filters.projectId, days, today]);

  const filteredTasks = useMemo(
    () => filterByProject(mockTasks, filters.projectId),
    [filters.projectId]
  );

  const filteredDocuments = useMemo(
    () => filterRecentDocuments(mockRecentDocuments, filters.projectId, null),
    [filters.projectId]
  );

  const filteredAlerts = useMemo(
    () => filterAlerts(mockAlerts, filters.projectId),
    [filters.projectId]
  );

  const filteredActividades = useMemo(() => mockActividades, []);

  const summary = useMemo(
    () =>
      buildSummary({
        projects: filteredProjects,
        milestones: filterByProject(mockMilestones, filters.projectId),
        tasks: filterByProject(mockTasks, filters.projectId),
        completedTaskIds: completed,
        today,
      }),
    [filteredProjects, filters.projectId, completed, today]
  );

  const toggleWidget = (key: keyof typeof widgets) =>
    setWidgets({ ...widgets, [key]: { collapsed: !widgets[key].collapsed } });

  return (
    <div className="min-h-screen bg-[#f8f9fc]">
      <Sidebar />
      <Header
        title="Dashboard principal"
        subtitle="Vista consolidada de proyectos, hitos, tareas y desempeño"
      />

      <div className="ml-64 pt-16 p-6 space-y-5">
        <DashboardFilters
          filters={filters}
          onChange={setFilters}
          projects={mockProjects}
        />

        <WidgetCard
          title="Indicadores clave"
          subtitle="Resumen ejecutivo del portafolio"
          icon={<LayoutDashboard className="w-4 h-4" />}
          collapsed={widgets.kpis.collapsed}
          onToggle={() => toggleWidget("kpis")}
        >
          <KpiCards summary={summary} />
        </WidgetCard>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
          <WidgetCard
            className="xl:col-span-2"
            title="Hitos próximos"
            subtitle="Línea de tiempo de entregables clave"
            icon={<CalendarClock className="w-4 h-4" />}
            collapsed={widgets.timeline.collapsed}
            onToggle={() => toggleWidget("timeline")}
          >
            <ProjectTimeline
              milestones={filteredMilestones}
              projects={mockProjects}
              today={today}
            />
          </WidgetCard>

          <WidgetCard
            title="Alertas y riesgos"
            subtitle="Eventos que requieren atención"
            icon={<AlertTriangle className="w-4 h-4" />}
            collapsed={widgets.alerts.collapsed}
            onToggle={() => toggleWidget("alerts")}
          >
            <AlertsPanel alerts={filteredAlerts} projects={mockProjects} />
          </WidgetCard>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
          <WidgetCard
            title="Tareas críticas"
            subtitle="Top tareas por prioridad y vencimiento"
            icon={<ListChecks className="w-4 h-4" />}
            collapsed={widgets.tasks.collapsed}
            onToggle={() => toggleWidget("tasks")}
          >
            <CriticalTasks
              tasks={filteredTasks}
              projects={mockProjects}
              isCompleted={isCompleted}
              onToggle={toggleTask}
              today={today}
            />
          </WidgetCard>

          <WidgetCard
            title="Documentos recientes"
            subtitle="Últimas actualizaciones documentales"
            icon={<FileText className="w-4 h-4" />}
            collapsed={widgets.documents.collapsed}
            onToggle={() => toggleWidget("documents")}
          >
            <RecentDocuments documents={filteredDocuments} projects={mockProjects} />
          </WidgetCard>
        </div>

        <WidgetCard
          title="Desempeño y avances"
          subtitle="Comparativa visual de avance y actividades"
          icon={<BarChart3 className="w-4 h-4" />}
          collapsed={widgets.charts.collapsed}
          onToggle={() => toggleWidget("charts")}
        >
          <ProgressCharts projects={filteredProjects} actividades={filteredActividades} />
        </WidgetCard>
      </div>
    </div>
  );
}
