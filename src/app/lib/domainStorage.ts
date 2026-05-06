import { usePersistedState } from "./dashboardStorage";
import {
  mockProjects,
  mockPlanos,
  mockEvidencias,
  type Project,
  type Plano,
  type Evidencia,
} from "../data/mockData";

export interface StoredPlano {
  id: string;
  projectId: string;
  nombre: string;
  tipo: string;
  version: string;
  fecha: string;
  autor: string;
  archivoNombre?: string;
}

export interface StoredEvidencia {
  id: string;
  projectId: string;
  url: string;
  descripcion: string;
  fecha: string;
}

export interface Documento {
  id: string;
  nombre: string;
  tipo: string;
  proyecto: string;
  fecha: string;
  tamaño: string;
  estado: "Aprobado" | "Pendiente" | "Revisión";
  contenido?: string;
}

export interface Usuario {
  id: string;
  nombre: string;
  email: string;
  telefono: string;
  rol: "Administrador" | "Supervisor" | "Ingeniero" | "Operario";
  proyecto: string;
  estado: "Activo" | "Inactivo";
  ultimoAcceso: string;
}

const mockDocumentos: Documento[] = [
  { id: "1", nombre: "Contrato de Obra - Los Pinos", tipo: "Contrato", proyecto: "Edificio Los Pinos", fecha: "2026-01-15", tamaño: "2.4 MB", estado: "Aprobado" },
  { id: "2", nombre: "Especificaciones Técnicas", tipo: "Técnico", proyecto: "Edificio Los Pinos", fecha: "2026-02-10", tamaño: "5.8 MB", estado: "Aprobado" },
  { id: "3", nombre: "Memoria de Cálculo Estructural", tipo: "Cálculo", proyecto: "Plaza Norte", fecha: "2026-02-20", tamaño: "12.3 MB", estado: "Revisión" },
  { id: "4", nombre: "Estudio de Impacto Ambiental", tipo: "Ambiental", proyecto: "Industrial Sur", fecha: "2026-03-05", tamaño: "8.6 MB", estado: "Pendiente" },
  { id: "5", nombre: "Presupuesto Actualizado", tipo: "Financiero", proyecto: "Plaza Norte", fecha: "2026-03-15", tamaño: "1.2 MB", estado: "Aprobado" },
  { id: "6", nombre: "Licencia de Construcción", tipo: "Legal", proyecto: "Edificio Los Pinos", fecha: "2026-01-20", tamaño: "3.5 MB", estado: "Aprobado" },
  { id: "7", nombre: "Informe de Avance Mensual", tipo: "Reporte", proyecto: "Industrial Sur", fecha: "2026-03-20", tamaño: "4.1 MB", estado: "Aprobado" },
  { id: "8", nombre: "Cronograma Actualizado", tipo: "Planificación", proyecto: "Plaza Norte", fecha: "2026-03-22", tamaño: "890 KB", estado: "Revisión" },
];

const mockUsuarios: Usuario[] = [
  { id: "1", nombre: "Juan Pérez", email: "juan.perez@gestobras.com", telefono: "+34 612 345 678", rol: "Administrador", proyecto: "Todos", estado: "Activo", ultimoAcceso: "2026-03-27 10:30" },
  { id: "2", nombre: "María González", email: "maria.gonzalez@gestobras.com", telefono: "+34 623 456 789", rol: "Supervisor", proyecto: "Edificio Los Pinos", estado: "Activo", ultimoAcceso: "2026-03-27 09:15" },
  { id: "3", nombre: "Carlos Ramírez", email: "carlos.ramirez@gestobras.com", telefono: "+34 634 567 890", rol: "Ingeniero", proyecto: "Plaza Norte", estado: "Activo", ultimoAcceso: "2026-03-26 16:45" },
  { id: "4", nombre: "Ana Torres", email: "ana.torres@gestobras.com", telefono: "+34 645 678 901", rol: "Ingeniero", proyecto: "Industrial Sur", estado: "Activo", ultimoAcceso: "2026-03-27 08:20" },
  { id: "5", nombre: "Luis Martínez", email: "luis.martinez@gestobras.com", telefono: "+34 656 789 012", rol: "Supervisor", proyecto: "Plaza Norte", estado: "Activo", ultimoAcceso: "2026-03-25 14:30" },
  { id: "6", nombre: "Sofia López", email: "sofia.lopez@gestobras.com", telefono: "+34 667 890 123", rol: "Operario", proyecto: "Edificio Los Pinos", estado: "Activo", ultimoAcceso: "2026-03-27 07:00" },
  { id: "7", nombre: "Miguel Sánchez", email: "miguel.sanchez@gestobras.com", telefono: "+34 678 901 234", rol: "Operario", proyecto: "Industrial Sur", estado: "Inactivo", ultimoAcceso: "2026-03-20 12:00" },
  { id: "8", nombre: "Laura Fernández", email: "laura.fernandez@gestobras.com", telefono: "+34 689 012 345", rol: "Ingeniero", proyecto: "Edificio Los Pinos", estado: "Activo", ultimoAcceso: "2026-03-27 11:15" },
];

export function useProjects() {
  return usePersistedState<Project[]>("gestion-projects", mockProjects);
}

export function usePlanos() {
  return usePersistedState<StoredPlano[]>("project-planos", mockPlanos as StoredPlano[]);
}

export function useEvidencias() {
  return usePersistedState<StoredEvidencia[]>("project-evidencias", mockEvidencias as StoredEvidencia[]);
}

export function useDocumentos() {
  return usePersistedState<Documento[]>("gestion-documentos", mockDocumentos);
}

export function useUsuarios() {
  return usePersistedState<Usuario[]>("gestion-usuarios", mockUsuarios);
}
