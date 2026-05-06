import React, { useMemo, useState } from "react";
import { useParams, useNavigate } from "react-router";
import {
  ArrowLeft,
  Upload,
  FileText,
  TrendingUp,
  Camera,
  MapPin,
  Calendar,
  DollarSign,
  Trash2,
  Save,
  Download,
  Share2,
  Printer,
  Edit,
  Eye,
  X,
  ImagePlus,
} from "lucide-react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import { mockActividades, type Project } from "../data/mockData";
import { useProjects, usePlanos, useEvidencias, type StoredPlano, type StoredEvidencia } from "../lib/domainStorage";
import { usePersistedState } from "../lib/dashboardStorage";
import { toast } from "sonner";

interface StoredActividad {
  id: string;
  nombre: string;
  planificado: number;
  real: number;
}

export default function ProjectView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("resumen");
  const [projectsStore, setProjectsStore] = useProjects<Project[]>("gestion-projects", []);
  const [planosStore, setPlanosStore] = usePlanos();
  const [actividadesStore, setActividadesStore] = usePersistedState<StoredActividad[]>(
    "project-actividades",
    mockActividades
  );
  const [evidenciasStore, setEvidenciasStore] = useEvidencias();
  const [nuevoPlano, setNuevoPlano] = useState({
    nombre: "",
    tipo: "Arquitectura",
    version: "v1.0",
    autor: "",
    archivoNombre: "",
  });
  const [nuevaEvidencia, setNuevaEvidencia] = useState({
    descripcion: "",
    fecha: new Date().toISOString().slice(0, 10),
    url: "",
  });
  const [editingPlanoId, setEditingPlanoId] = useState<string | null>(null);

  const project = projectsStore.find((p) => p.id === id);
  const planos = useMemo(() => planosStore.filter((p) => p.projectId === id), [planosStore, id]);
  const actividades = actividadesStore;
  const evidencias = useMemo(
    () => evidenciasStore.filter((e) => e.projectId === id),
    [evidenciasStore, id]
  );

  const [persistedProjects, setPersistedProjects] = useProjects();

  if (!project) {
    return (
      <div className="min-h-screen bg-[#f8f9fc]">
        <Sidebar />
        <Header title="Proyecto no encontrado" />
        <div className="ml-64 pt-16 p-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
            <h2 className="text-lg font-semibold text-slate-900 mb-2">Proyecto no encontrado</h2>
            <p className="text-sm text-slate-500 mb-4">El proyecto que buscas no existe o fue eliminado.</p>
            <button
              onClick={() => navigate("/dashboard")}
              className="px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 transition-colors"
            >
              Volver a proyectos
            </button>
          </div>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: "resumen", label: "Resumen", icon: FileText },
    { id: "planos", label: "Planos", icon: FileText },
    { id: "avance", label: "Avance", icon: TrendingUp },
    { id: "evidencias", label: "Evidencias", icon: Camera },
  ];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("es-ES", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(amount);
  };

  const handleArchivoPlano = (file: File | undefined) => {
    if (!file) return;
    setNuevoPlano((prev) => ({ ...prev, archivoNombre: file.name }));
  };

  const agregarPlano = () => {
    if (!id) return;
    if (!nuevoPlano.nombre.trim() || !nuevoPlano.autor.trim()) {
      toast.error("Completa nombre y autor del plano");
      return;
    }
    const now = new Date().toISOString().slice(0, 10);
    const newItem: StoredPlano = {
      id: `p${Date.now()}`,
      projectId: id,
      nombre: nuevoPlano.nombre.trim(),
      tipo: nuevoPlano.tipo,
      version: nuevoPlano.version.trim() || "v1.0",
      fecha: now,
      autor: nuevoPlano.autor.trim(),
      archivoNombre: nuevoPlano.archivoNombre,
    };
    setPlanosStore((prev) => [newItem, ...prev]);
    setNuevoPlano({ nombre: "", tipo: "Arquitectura", version: "v1.0", autor: "", archivoNombre: "" });
    toast.success(`Plano "${newItem.nombre}" agregado`);
  };

  const eliminarPlano = (planoId: string) => {
    setPlanosStore((prev) => prev.filter((p) => p.id !== planoId));
    toast.success("Plano eliminado");
  };

  const actualizarActividadReal = (actividadId: string, nextValue: number) => {
    const value = Math.min(100, Math.max(0, Number.isNaN(nextValue) ? 0 : nextValue));
    setActividadesStore((prev) => prev.map((a) => (a.id === actividadId ? { ...a, real: value } : a)));
  };

  const handleArchivoEvidencia = (file: File | undefined) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === "string" ? reader.result : "";
      setNuevaEvidencia((prev) => ({ ...prev, url: result }));
    };
    reader.readAsDataURL(file);
  };

  const agregarEvidencia = () => {
    if (!id) return;
    if (!nuevaEvidencia.descripcion.trim() || !nuevaEvidencia.url) {
      toast.error("Agrega una descripción y una imagen");
      return;
    }
    const newItem: StoredEvidencia = {
      id: `e${Date.now()}`,
      projectId: id,
      descripcion: nuevaEvidencia.descripcion.trim(),
      fecha: nuevaEvidencia.fecha,
      url: nuevaEvidencia.url,
    };
    setEvidenciasStore((prev) => [newItem, ...prev]);
    setNuevaEvidencia({ descripcion: "", fecha: new Date().toISOString().slice(0, 10), url: "" });
    toast.success("Evidencia agregada correctamente");
  };

  const eliminarEvidencia = (evidenciaId: string) => {
    setEvidenciasStore((prev) => prev.filter((e) => e.id !== evidenciaId));
    toast.success("Evidencia eliminada");
  };

  const actualizarImagenProyecto = (file: File | undefined) => {
    if (!file || !id) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === "string" ? reader.result : "";
      setPersistedProjects((prev) =>
        prev.map((p) => (p.id === id ? { ...p, imagenUrl: result } : p))
      );
      toast.success("Imagen del proyecto actualizada");
    };
    reader.readAsDataURL(file);
  };

  const compartirProyecto = () => {
    const url = window.location.href;
    navigator.clipboard?.writeText(url);
    toast.success("Enlace del proyecto copiado al portapapeles");
  };

  const imprimirProyecto = () => {
    window.print();
  };

  const descargarResumen = () => {
    const content = `Proyecto: ${project.nombre}\nCliente: ${project.cliente}\nUbicación: ${project.ubicacion}\nPresupuesto: ${formatCurrency(project.presupuesto)}\nAvance: ${project.avance}%\nFecha inicio: ${project.fechaInicio}\nFecha fin: ${project.fechaFin}`;
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${project.nombre}-resumen.txt`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Resumen descargado");
  };

  return (
    <div className="min-h-screen bg-[#f8f9fc]">
      <Sidebar />
      <Header title={project.nombre} subtitle={project.cliente} />

      <div className="ml-64 pt-16 p-6">
        <div className="flex items-center justify-between mb-5">
          <button
            onClick={() => navigate("/dashboard")}
            className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-900 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Volver a proyectos
          </button>
          <div className="flex items-center gap-2">
            <button
              onClick={compartirProyecto}
              className="flex items-center gap-1.5 px-3 py-1.5 text-sm bg-white border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 transition-colors"
            >
              <Share2 className="w-4 h-4" />
              Compartir
            </button>
            <button
              onClick={imprimirProyecto}
              className="flex items-center gap-1.5 px-3 py-1.5 text-sm bg-white border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 transition-colors"
            >
              <Printer className="w-4 h-4" />
              Imprimir
            </button>
            <button
              onClick={descargarResumen}
              className="flex items-center gap-1.5 px-3 py-1.5 text-sm bg-white border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 transition-colors"
            >
              <Download className="w-4 h-4" />
              Descargar
            </button>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm shadow-slate-200/50 border border-slate-200">
          <div className="border-b border-slate-100">
            <nav className="flex gap-1 px-5">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-4 py-3.5 text-sm font-medium border-b-2 transition-all ${
                      activeTab === tab.id
                        ? "border-blue-600 text-blue-600"
                        : "border-transparent text-slate-500 hover:text-slate-700"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {tab.label}
                    {tab.id === "planos" && planos.length > 0 && (
                      <span className="ml-1 px-1.5 py-0.5 text-[10px] bg-slate-100 text-slate-600 rounded-full font-semibold">{planos.length}</span>
                    )}
                    {tab.id === "evidencias" && evidencias.length > 0 && (
                      <span className="ml-1 px-1.5 py-0.5 text-[10px] bg-slate-100 text-slate-600 rounded-full font-semibold">{evidencias.length}</span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="p-6">
            {activeTab === "resumen" && (
              <div className="space-y-6">
                <div className="bg-white border border-slate-200 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-semibold text-slate-900">Imagen del proyecto</h3>
                    <label className="text-xs bg-blue-600 text-white px-3 py-1.5 rounded-lg cursor-pointer hover:bg-blue-700 transition-colors font-medium">
                      Cambiar imagen
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => actualizarImagenProyecto(e.target.files?.[0])}
                        className="hidden"
                      />
                    </label>
                  </div>
                  {project.imagenUrl ? (
                    <img src={project.imagenUrl} alt={project.nombre} className="w-full h-52 object-cover rounded-lg border border-slate-200" />
                  ) : (
                    <div className="w-full h-52 rounded-xl bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
                      <div className="text-center">
                        <ImagePlus className="w-10 h-10 text-blue-300 mx-auto mb-2" />
                        <p className="text-sm text-slate-500">Sin imagen de portada</p>
                      </div>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-blue-50/70 border border-blue-100 p-4 rounded-xl">
                    <div className="flex items-center gap-2 mb-2">
                      <MapPin className="w-4 h-4 text-blue-600" />
                      <h3 className="text-xs font-medium text-slate-500">Ubicación</h3>
                    </div>
                    <p className="text-sm font-semibold text-slate-900">{project.ubicacion}</p>
                  </div>
                  <div className="bg-emerald-50/70 border border-emerald-100 p-4 rounded-xl">
                    <div className="flex items-center gap-2 mb-2">
                      <Calendar className="w-4 h-4 text-emerald-600" />
                      <h3 className="text-xs font-medium text-slate-500">Fecha Inicio</h3>
                    </div>
                    <p className="text-sm font-semibold text-slate-900">{project.fechaInicio}</p>
                  </div>
                  <div className="bg-amber-50/70 border border-amber-100 p-4 rounded-xl">
                    <div className="flex items-center gap-2 mb-2">
                      <Calendar className="w-4 h-4 text-amber-600" />
                      <h3 className="text-xs font-medium text-slate-500">Fecha Fin</h3>
                    </div>
                    <p className="text-sm font-semibold text-slate-900">{project.fechaFin}</p>
                  </div>
                  <div className="bg-purple-50/70 border border-purple-100 p-4 rounded-xl">
                    <div className="flex items-center gap-2 mb-2">
                      <DollarSign className="w-4 h-4 text-purple-600" />
                      <h3 className="text-xs font-medium text-slate-500">Presupuesto</h3>
                    </div>
                    <p className="text-sm font-semibold text-slate-900">{formatCurrency(project.presupuesto)}</p>
                  </div>
                </div>

                <div className="bg-slate-50 border border-slate-200 p-5 rounded-xl">
                  <h3 className="text-sm font-semibold text-slate-900 mb-3">Progreso General</h3>
                  <div className="flex items-center gap-4 mb-2">
                    <div className="flex-1 bg-slate-200 rounded-full h-3">
                      <div
                        className={`h-3 rounded-full transition-all ${project.avance >= 70 ? "bg-emerald-500" : project.avance >= 40 ? "bg-blue-500" : "bg-amber-500"}`}
                        style={{ width: `${project.avance}%` }}
                      />
                    </div>
                    <span className="text-xl font-bold text-slate-900">{project.avance}%</span>
                  </div>
                  <p className="text-xs text-slate-500">Avance de obra completado</p>
                </div>
              </div>
            )}

            {activeTab === "planos" && (
              <div>
                <div className="flex justify-between items-center mb-5">
                  <h3 className="text-sm font-semibold text-slate-900">
                    Planos del Proyecto <span className="text-slate-400 font-normal">({planos.length})</span>
                  </h3>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-6 gap-3 mb-5 p-4 bg-slate-50 rounded-xl border border-slate-200">
                  <input
                    type="text"
                    placeholder="Nombre del plano"
                    value={nuevoPlano.nombre}
                    onChange={(e) => setNuevoPlano((prev) => ({ ...prev, nombre: e.target.value }))}
                    className="lg:col-span-2 px-3 py-2 text-sm border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white"
                  />
                  <input
                    type="text"
                    placeholder="Autor"
                    value={nuevoPlano.autor}
                    onChange={(e) => setNuevoPlano((prev) => ({ ...prev, autor: e.target.value }))}
                    className="px-3 py-2 text-sm border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white"
                  />
                  <input
                    type="text"
                    placeholder="Versión"
                    value={nuevoPlano.version}
                    onChange={(e) => setNuevoPlano((prev) => ({ ...prev, version: e.target.value }))}
                    className="px-3 py-2 text-sm border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white"
                  />
                  <select
                    value={nuevoPlano.tipo}
                    onChange={(e) => setNuevoPlano((prev) => ({ ...prev, tipo: e.target.value }))}
                    className="px-3 py-2 text-sm border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white"
                  >
                    <option>Arquitectura</option>
                    <option>Estructura</option>
                    <option>Instalaciones</option>
                    <option>Técnico</option>
                  </select>
                  <label className="lg:col-span-5 text-sm text-slate-600 flex items-center gap-2">
                    <input
                      type="file"
                      accept=".pdf,.dwg,.png,.jpg,.jpeg"
                      onChange={(e) => handleArchivoPlano(e.target.files?.[0])}
                      className="text-sm"
                    />
                    {nuevoPlano.archivoNombre && <span className="text-xs text-slate-500">Archivo: {nuevoPlano.archivoNombre}</span>}
                  </label>
                  <button
                    onClick={agregarPlano}
                    className="flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
                  >
                    <Save className="w-4 h-4" />
                    Guardar plano
                  </button>
                </div>

                {planos.length === 0 ? (
                  <div className="text-center py-12 bg-slate-50 rounded-xl border border-slate-200">
                    <FileText className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                    <p className="text-sm text-slate-500">No hay planos registrados</p>
                    <p className="text-xs text-slate-400 mt-1">Agrega el primer plano usando el formulario superior</p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {planos.map((plano) => (
                      <div
                        key={plano.id}
                        className="flex items-center justify-between p-4 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors group"
                      >
                        <div
                          className="flex items-center gap-4 flex-1 cursor-pointer"
                          onClick={() => navigate(`/proyecto/${id}/plano/${plano.id}`)}
                        >
                          <div className="bg-blue-50 p-2.5 rounded-lg">
                            <FileText className="w-5 h-5 text-blue-600" />
                          </div>
                          <div>
                            <h4 className="text-sm font-semibold text-slate-900">{plano.nombre}</h4>
                            <p className="text-xs text-slate-500">
                              {plano.tipo} • {plano.autor}
                            </p>
                            {plano.archivoNombre && (
                              <p className="text-[10px] text-slate-400">Archivo: {plano.archivoNombre}</p>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="text-right">
                            <span className="inline-block bg-slate-100 px-2.5 py-0.5 rounded-full text-xs font-medium text-slate-600">
                              {plano.version}
                            </span>
                            <p className="text-[10px] text-slate-400 mt-1">{plano.fecha}</p>
                          </div>
                          <button
                            onClick={(e) => { e.stopPropagation(); eliminarPlano(plano.id); }}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors opacity-0 group-hover:opacity-100"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === "avance" && (
              <div>
                <h3 className="text-sm font-semibold text-slate-900 mb-5">
                  Seguimiento de Actividades
                </h3>
                <div className="space-y-3">
                  {actividades.map((actividad) => (
                    <div key={actividad.id} className="border border-slate-200 rounded-xl p-4">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="text-sm font-semibold text-slate-900">{actividad.nombre}</h4>
                        <div className="flex gap-4 text-xs">
                          <span className="text-blue-600 font-medium">Planificado: {actividad.planificado}%</span>
                          <span className="text-emerald-600 font-medium">Real: {actividad.real}%</span>
                        </div>
                      </div>
                      <div className="mb-3">
                        <label className="text-[10px] text-slate-500 block mb-1 uppercase tracking-wider">Actualizar avance real (%)</label>
                        <input
                          type="range"
                          min={0}
                          max={100}
                          value={actividad.real}
                          onChange={(e) => actualizarActividadReal(actividad.id, Number(e.target.value))}
                          className="w-full accent-blue-600"
                        />
                      </div>
                      <div className="space-y-2">
                        <div>
                          <div className="flex items-center justify-between text-[10px] text-slate-500 mb-1">
                            <span>Planificado</span>
                            <span>{actividad.planificado}%</span>
                          </div>
                          <div className="bg-slate-200 rounded-full h-1.5">
                            <div className="bg-blue-500 h-1.5 rounded-full transition-all" style={{ width: `${actividad.planificado}%` }} />
                          </div>
                        </div>
                        <div>
                          <div className="flex items-center justify-between text-[10px] text-slate-500 mb-1">
                            <span>Real</span>
                            <span>{actividad.real}%</span>
                          </div>
                          <div className="bg-slate-200 rounded-full h-1.5">
                            <div
                              className={`h-1.5 rounded-full transition-all ${actividad.real >= actividad.planificado ? "bg-emerald-500" : "bg-amber-500"}`}
                              style={{ width: `${actividad.real}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "evidencias" && (
              <div>
                <div className="flex justify-between items-center mb-5">
                  <h3 className="text-sm font-semibold text-slate-900">
                    Evidencias Fotográficas <span className="text-slate-400 font-normal">({evidencias.length})</span>
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-5 p-4 bg-slate-50 rounded-xl border border-slate-200">
                  <input
                    type="text"
                    placeholder="Descripción"
                    value={nuevaEvidencia.descripcion}
                    onChange={(e) => setNuevaEvidencia((prev) => ({ ...prev, descripcion: e.target.value }))}
                    className="md:col-span-2 px-3 py-2 text-sm border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white"
                  />
                  <input
                    type="date"
                    value={nuevaEvidencia.fecha}
                    onChange={(e) => setNuevaEvidencia((prev) => ({ ...prev, fecha: e.target.value }))}
                    className="px-3 py-2 text-sm border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white"
                  />
                  <label className="flex items-center text-sm text-slate-600">
                    <input type="file" accept="image/*" onChange={(e) => handleArchivoEvidencia(e.target.files?.[0])} />
                  </label>
                  <button
                    onClick={agregarEvidencia}
                    className="md:col-span-4 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
                  >
                    Guardar evidencia
                  </button>
                </div>

                {evidencias.length === 0 ? (
                  <div className="text-center py-12 bg-slate-50 rounded-xl border border-slate-200">
                    <Camera className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                    <h4 className="text-sm font-semibold text-slate-900 mb-1">No hay evidencias</h4>
                    <p className="text-xs text-slate-500">Sube fotos para documentar el progreso de la obra</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {evidencias.map((evidencia) => (
                      <div key={evidencia.id} className="border border-slate-200 rounded-xl overflow-hidden group">
                        <img src={evidencia.url} alt={evidencia.descripcion} className="w-full h-40 object-cover" />
                        <div className="p-3">
                          <p className="text-xs text-slate-900 mb-0.5 truncate">{evidencia.descripcion}</p>
                          <p className="text-[10px] text-slate-400">{evidencia.fecha}</p>
                          <div className="flex gap-2 mt-2">
                            <button
                              onClick={() => { window.open(evidencia.url, "_blank"); }}
                              className="text-[10px] text-blue-600 hover:text-blue-800 font-medium flex items-center gap-1"
                            >
                              <Eye className="w-3 h-3" /> Ver
                            </button>
                            <button
                              onClick={() => eliminarEvidencia(evidencia.id)}
                              className="text-[10px] text-red-600 hover:text-red-800 font-medium flex items-center gap-1"
                            >
                              <Trash2 className="w-3 h-3" /> Eliminar
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
