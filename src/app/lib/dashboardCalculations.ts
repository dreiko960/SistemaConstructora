import type {
  DashboardAlert,
  Milestone,
  Project,
  RecentDocument,
  Task,
} from "../data/mockData";

export interface ProjectExpectedProgress {
  expected: number;
  variance: number;
}

export function getExpectedProgress(
  project: Project,
  today: Date = new Date()
): ProjectExpectedProgress {
  const start = new Date(project.fechaInicio).getTime();
  const end = new Date(project.fechaFin).getTime();
  const now = today.getTime();
  if (Number.isNaN(start) || Number.isNaN(end) || end <= start) {
    return { expected: project.avance, variance: 0 };
  }
  const ratio = Math.min(Math.max((now - start) / (end - start), 0), 1);
  const expected = Math.round(ratio * 100);
  return { expected, variance: project.avance - expected };
}

export function isProjectAtRisk(
  project: Project,
  tasks: Task[],
  completedTaskIds: string[],
  today: Date = new Date()
): boolean {
  const { variance } = getExpectedProgress(project, today);
  if (variance <= -10) return true;
  const overdueCritical = tasks.some(
    (t) =>
      t.projectId === project.id &&
      t.prioridad === "alta" &&
      !completedTaskIds.includes(t.id) &&
      new Date(t.fechaLimite).getTime() < today.getTime()
  );
  return overdueCritical;
}

export function diffInDays(from: Date, to: Date): number {
  const ms = to.getTime() - from.getTime();
  return Math.ceil(ms / (1000 * 60 * 60 * 24));
}

export function isWithinRange(dateStr: string, days: number | null, today: Date = new Date()): boolean {
  if (days === null) return true;
  const target = new Date(dateStr);
  if (Number.isNaN(target.getTime())) return false;
  const diff = diffInDays(today, target);
  return diff >= -days && diff <= days;
}

export function isUpcoming(dateStr: string, daysAhead: number, today: Date = new Date()): boolean {
  const target = new Date(dateStr);
  if (Number.isNaN(target.getTime())) return false;
  const diff = diffInDays(today, target);
  return diff >= 0 && diff <= daysAhead;
}

export function isOverdue(dateStr: string, today: Date = new Date()): boolean {
  const target = new Date(dateStr);
  if (Number.isNaN(target.getTime())) return false;
  return target.getTime() < today.getTime();
}

export interface DashboardSummary {
  totalProjects: number;
  totalBudget: number;
  executedBudget: number;
  averageProgress: number;
  atRiskCount: number;
  upcomingMilestones: number;
  overdueTasks: number;
}

export function buildSummary(params: {
  projects: Project[];
  milestones: Milestone[];
  tasks: Task[];
  completedTaskIds: string[];
  today?: Date;
}): DashboardSummary {
  const { projects, milestones, tasks, completedTaskIds, today = new Date() } = params;

  const totalBudget = projects.reduce((sum, p) => sum + p.presupuesto, 0);
  const executedBudget = projects.reduce(
    (sum, p) => sum + p.presupuesto * (p.avance / 100),
    0
  );
  const averageProgress = projects.length
    ? Math.round(projects.reduce((s, p) => s + p.avance, 0) / projects.length)
    : 0;

  const atRiskCount = projects.filter((p) =>
    isProjectAtRisk(p, tasks, completedTaskIds, today)
  ).length;

  const upcomingMilestones = milestones.filter(
    (m) => m.estado !== "completado" && isUpcoming(m.fecha, 14, today)
  ).length;

  const overdueTasks = tasks.filter(
    (t) => !completedTaskIds.includes(t.id) && isOverdue(t.fechaLimite, today)
  ).length;

  return {
    totalProjects: projects.length,
    totalBudget,
    executedBudget,
    averageProgress,
    atRiskCount,
    upcomingMilestones,
    overdueTasks,
  };
}

export function filterByProject<T extends { projectId: string }>(
  items: T[],
  projectId: string | "all"
): T[] {
  if (projectId === "all") return items;
  return items.filter((i) => i.projectId === projectId);
}

export function filterRecentDocuments(
  docs: RecentDocument[],
  projectId: string | "all",
  days: number | null
): RecentDocument[] {
  return filterByProject(docs, projectId).filter((d) =>
    days === null ? true : isWithinRange(d.fecha, days)
  );
}

export function filterAlerts(
  alerts: DashboardAlert[],
  projectId: string | "all"
): DashboardAlert[] {
  return filterByProject(alerts, projectId);
}
