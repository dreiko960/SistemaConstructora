export interface Project {
  id: string;
  nombre: string;
  cliente: string;
  ubicacion: string;
  fechaInicio: string;
  fechaFin: string;
  presupuesto: number;
  avance: number;
  imagenUrl?: string;
}

export interface Plano {
  id: string;
  projectId: string;
  nombre: string;
  tipo: string;
  version: string;
  fecha: string;
  autor: string;
}

export interface Actividad {
  id: string;
  nombre: string;
  planificado: number;
  real: number;
}

export interface Evidencia {
  id: string;
  projectId: string;
  url: string;
  descripcion: string;
  fecha: string;
}

export const mockProjects: Project[] = [
  {
    id: "1",
    nombre: "Edificio Residencial Los Pinos",
    cliente: "Constructora ABC",
    ubicacion: "Av. Principal 123, Ciudad",
    fechaInicio: "2026-01-15",
    fechaFin: "2026-12-30",
    presupuesto: 2500000,
    avance: 45,
  },
  {
    id: "2",
    nombre: "Centro Comercial Plaza Norte",
    cliente: "Inversiones XYZ",
    ubicacion: "Calle Commerce 456, Ciudad",
    fechaInicio: "2026-02-01",
    fechaFin: "2027-01-15",
    presupuesto: 5000000,
    avance: 30,
  },
  {
    id: "3",
    nombre: "Complejo Industrial Sur",
    cliente: "Grupo Industrial DEF",
    ubicacion: "Zona Industrial, Parcela 789",
    fechaInicio: "2025-11-01",
    fechaFin: "2026-08-30",
    presupuesto: 3200000,
    avance: 65,
  },
];

export const mockPlanos: Plano[] = [
  {
    id: "p1",
    projectId: "1",
    nombre: "Plano Arquitectónico Principal",
    tipo: "Arquitectura",
    version: "v2.1",
    fecha: "2026-03-15",
    autor: "Arq. María González",
  },
  {
    id: "p2",
    projectId: "1",
    nombre: "Estructura de Cimentación",
    tipo: "Estructura",
    version: "v1.5",
    fecha: "2026-03-10",
    autor: "Ing. Carlos Ramírez",
  },
  {
    id: "p3",
    projectId: "1",
    nombre: "Instalaciones Eléctricas",
    tipo: "Instalaciones",
    version: "v1.0",
    fecha: "2026-03-05",
    autor: "Ing. Ana Torres",
  },
];

export const mockActividades: Actividad[] = [
  { id: "a1", nombre: "Excavación y Cimentación", planificado: 100, real: 100 },
  { id: "a2", nombre: "Estructura Nivel 1", planificado: 100, real: 95 },
  { id: "a3", nombre: "Estructura Nivel 2", planificado: 80, real: 70 },
  { id: "a4", nombre: "Mampostería", planificado: 60, real: 45 },
  { id: "a5", nombre: "Instalaciones", planificado: 40, real: 30 },
  { id: "a6", nombre: "Acabados", planificado: 20, real: 5 },
];

export const mockEvidencias: Evidencia[] = [];

export type MilestoneStatus = "completado" | "en-progreso" | "pendiente" | "atrasado";

export interface Milestone {
  id: string;
  projectId: string;
  nombre: string;
  fecha: string;
  estado: MilestoneStatus;
}

export type TaskPriority = "alta" | "media" | "baja";
export type TaskStatus = "pendiente" | "en-progreso" | "completada";

export interface Task {
  id: string;
  projectId: string;
  titulo: string;
  responsable: string;
  fechaLimite: string;
  prioridad: TaskPriority;
  estado: TaskStatus;
}

export type AlertSeverity = "critica" | "alta" | "media" | "baja";

export interface DashboardAlert {
  id: string;
  projectId: string;
  titulo: string;
  descripcion: string;
  severidad: AlertSeverity;
  fecha: string;
}

export type DocumentStatus = "Aprobado" | "Pendiente" | "Revisión";

export interface RecentDocument {
  id: string;
  nombre: string;
  tipo: string;
  projectId: string;
  fecha: string;
  estado: DocumentStatus;
}

export const mockMilestones: Milestone[] = [
  { id: "m1", projectId: "1", nombre: "Entrega cimentación", fecha: "2026-05-12", estado: "en-progreso" },
  { id: "m2", projectId: "1", nombre: "Cierre estructura nivel 2", fecha: "2026-05-20", estado: "pendiente" },
  { id: "m3", projectId: "1", nombre: "Aprobación plano eléctrico", fecha: "2026-05-08", estado: "atrasado" },
  { id: "m4", projectId: "2", nombre: "Inicio mampostería", fecha: "2026-05-15", estado: "pendiente" },
  { id: "m5", projectId: "2", nombre: "Revisión presupuesto Q2", fecha: "2026-05-30", estado: "pendiente" },
  { id: "m6", projectId: "3", nombre: "Entrega acabados zona A", fecha: "2026-05-10", estado: "en-progreso" },
  { id: "m7", projectId: "3", nombre: "Cierre instalaciones", fecha: "2026-06-05", estado: "pendiente" },
  { id: "m8", projectId: "1", nombre: "Aprobación municipal", fecha: "2026-04-25", estado: "completado" },
];

export const mockTasks: Task[] = [
  {
    id: "t1",
    projectId: "1",
    titulo: "Coordinar entrega de acero estructural",
    responsable: "Ing. Carlos Ramírez",
    fechaLimite: "2026-05-08",
    prioridad: "alta",
    estado: "pendiente",
  },
  {
    id: "t2",
    projectId: "1",
    titulo: "Revisar cambios en plano eléctrico v1.0",
    responsable: "Arq. María González",
    fechaLimite: "2026-05-09",
    prioridad: "alta",
    estado: "en-progreso",
  },
  {
    id: "t3",
    projectId: "2",
    titulo: "Validar presupuesto actualizado con cliente",
    responsable: "PM Laura Sánchez",
    fechaLimite: "2026-05-11",
    prioridad: "alta",
    estado: "pendiente",
  },
  {
    id: "t4",
    projectId: "3",
    titulo: "Inspección de calidad acabados zona A",
    responsable: "Ing. Pedro Morales",
    fechaLimite: "2026-05-14",
    prioridad: "media",
    estado: "pendiente",
  },
  {
    id: "t5",
    projectId: "2",
    titulo: "Permiso ambiental complementario",
    responsable: "Lic. Ana Torres",
    fechaLimite: "2026-05-22",
    prioridad: "media",
    estado: "pendiente",
  },
  {
    id: "t6",
    projectId: "1",
    titulo: "Subir evidencias semanales",
    responsable: "Sup. Jorge Díaz",
    fechaLimite: "2026-05-07",
    prioridad: "baja",
    estado: "pendiente",
  },
  {
    id: "t7",
    projectId: "3",
    titulo: "Cierre de pendientes con subcontratista",
    responsable: "PM Laura Sánchez",
    fechaLimite: "2026-05-18",
    prioridad: "media",
    estado: "en-progreso",
  },
];

export const mockAlerts: DashboardAlert[] = [
  {
    id: "al1",
    projectId: "1",
    titulo: "Hito atrasado",
    descripcion: "Aprobación plano eléctrico vencida hace 2 días.",
    severidad: "alta",
    fecha: "2026-05-04",
  },
  {
    id: "al2",
    projectId: "2",
    titulo: "Avance bajo lo esperado",
    descripcion: "El proyecto está 8% por debajo del avance esperado.",
    severidad: "media",
    fecha: "2026-05-05",
  },
  {
    id: "al3",
    projectId: "3",
    titulo: "Documento pendiente de aprobación",
    descripcion: "Estudio de impacto ambiental sin aprobar.",
    severidad: "media",
    fecha: "2026-05-03",
  },
  {
    id: "al4",
    projectId: "1",
    titulo: "Riesgo presupuestario",
    descripcion: "Variación estimada del 5% sobre presupuesto.",
    severidad: "critica",
    fecha: "2026-05-06",
  },
];

export const mockRecentDocuments: RecentDocument[] = [
  { id: "d1", nombre: "Cronograma Actualizado", tipo: "Planificación", projectId: "2", fecha: "2026-03-22", estado: "Revisión" },
  { id: "d2", nombre: "Informe de Avance Mensual", tipo: "Reporte", projectId: "3", fecha: "2026-03-20", estado: "Aprobado" },
  { id: "d3", nombre: "Presupuesto Actualizado", tipo: "Financiero", projectId: "2", fecha: "2026-03-15", estado: "Aprobado" },
  { id: "d4", nombre: "Estudio de Impacto Ambiental", tipo: "Ambiental", projectId: "3", fecha: "2026-03-05", estado: "Pendiente" },
  { id: "d5", nombre: "Memoria de Cálculo Estructural", tipo: "Cálculo", projectId: "2", fecha: "2026-02-20", estado: "Revisión" },
  { id: "d6", nombre: "Especificaciones Técnicas", tipo: "Técnico", projectId: "1", fecha: "2026-02-10", estado: "Aprobado" },
];
