import React from "react";
import { FileText, Download, Eye, Upload, Search, Trash2, Edit, Plus, X } from "lucide-react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import { useMemo, useState } from "react";
import { useDocumentos, type Documento } from "../lib/domainStorage";
import { toast } from "sonner";

export default function Documentos() {
  const [searchTerm, setSearchTerm] = useState("");
  const [documentos, setDocumentos] = useDocumentos();
  const [nuevoDocumento, setNuevoDocumento] = useState({
    nombre: "",
    tipo: "General",
    proyecto: "",
    estado: "Pendiente" as Documento["estado"],
    archivoNombre: "",
    contenido: "",
  });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);

  const filteredDocumentos = useMemo(
    () =>
      documentos.filter(
        (doc) =>
          doc.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
          doc.proyecto.toLowerCase().includes(searchTerm.toLowerCase()) ||
          doc.tipo.toLowerCase().includes(searchTerm.toLowerCase())
      ),
    [documentos, searchTerm]
  );

  const getEstadoColor = (estado: string) => {
    switch (estado) {
      case "Aprobado": return "bg-emerald-50 text-emerald-700 border-emerald-200";
      case "Pendiente": return "bg-amber-50 text-amber-700 border-amber-200";
      case "Revisión": return "bg-orange-50 text-orange-700 border-orange-200";
      default: return "bg-slate-50 text-slate-700 border-slate-200";
    }
  };

  const handleArchivo = (file: File | undefined) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setNuevoDocumento((prev) => ({
        ...prev,
        archivoNombre: file.name,
        contenido: typeof reader.result === "string" ? reader.result : "",
      }));
    };
    reader.readAsDataURL(file);
  };

  const agregarDocumento = () => {
    if (!nuevoDocumento.nombre.trim() || !nuevoDocumento.proyecto.trim()) {
      toast.error("Completa nombre y proyecto del documento");
      return;
    }
    const fileSizeMb = Math.max(0.1, (nuevoDocumento.contenido.length * 0.75) / (1024 * 1024));
    const item: Documento = {
      id: `doc-${Date.now()}`,
      nombre: nuevoDocumento.nombre.trim(),
      tipo: nuevoDocumento.tipo.trim(),
      proyecto: nuevoDocumento.proyecto.trim(),
      fecha: new Date().toISOString().slice(0, 10),
      tamaño: nuevoDocumento.contenido ? `${fileSizeMb.toFixed(1)} MB` : "Sin archivo",
      estado: nuevoDocumento.estado,
      contenido: nuevoDocumento.contenido,
    };
    setDocumentos((prev) => [item, ...prev]);
    setNuevoDocumento({ nombre: "", tipo: "General", proyecto: "", estado: "Pendiente", archivoNombre: "", contenido: "" });
    setShowForm(false);
    toast.success(`Documento "${item.nombre}" agregado correctamente`);
  };

  const updateEstado = (id: string, estado: Documento["estado"]) => {
    setDocumentos((prev) => prev.map((d) => (d.id === id ? { ...d, estado } : d)));
    toast.success("Estado actualizado");
  };

  const eliminarDocumento = (id: string) => {
    setDocumentos((prev) => prev.filter((d) => d.id !== id));
    toast.success("Documento eliminado");
  };

  const verDocumento = (doc: Documento) => {
    if (doc.contenido) {
      window.open(doc.contenido, "_blank");
      return;
    }
    toast.info(`Documento: ${doc.nombre}\nTipo: ${doc.tipo}\nProyecto: ${doc.proyecto}`);
  };

  const descargarDocumento = (doc: Documento) => {
    if (!doc.contenido) {
      toast.warning("Este documento no tiene archivo cargado para descargar");
      return;
    }
    const link = document.createElement("a");
    link.href = doc.contenido;
    link.download = `${doc.nombre}.pdf`;
    link.click();
    toast.success(`Descargando ${doc.nombre}...`);
  };

  return (
    <div className="min-h-screen bg-[#f8f9fc]">
      <Sidebar />
      <Header title="Documentos" subtitle="Gestiona todos los documentos del sistema" />

      <div className="ml-64 pt-16 p-6">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200">
          <div className="p-5 border-b border-slate-100">
            <div className="flex items-center justify-between gap-4">
              <div className="flex-1 relative max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Buscar documentos..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all bg-slate-50/50"
                />
              </div>
              <button
                onClick={() => setShowForm(!showForm)}
                className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-2 rounded-xl text-sm font-semibold hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg shadow-blue-600/20"
              >
                {showForm ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                {showForm ? "Cerrar" : "Nuevo Documento"}
              </button>
            </div>

            {showForm && (
              <div className="grid grid-cols-1 lg:grid-cols-6 gap-3 mt-4 p-4 bg-slate-50 rounded-xl border border-slate-200">
                <input
                  type="text"
                  placeholder="Nombre del documento"
                  value={nuevoDocumento.nombre}
                  onChange={(e) => setNuevoDocumento((prev) => ({ ...prev, nombre: e.target.value }))}
                  className="lg:col-span-2 px-3 py-2 text-sm border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white"
                />
                <input
                  type="text"
                  placeholder="Proyecto"
                  value={nuevoDocumento.proyecto}
                  onChange={(e) => setNuevoDocumento((prev) => ({ ...prev, proyecto: e.target.value }))}
                  className="px-3 py-2 text-sm border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white"
                />
                <input
                  type="text"
                  placeholder="Tipo"
                  value={nuevoDocumento.tipo}
                  onChange={(e) => setNuevoDocumento((prev) => ({ ...prev, tipo: e.target.value }))}
                  className="px-3 py-2 text-sm border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white"
                />
                <select
                  value={nuevoDocumento.estado}
                  onChange={(e) => setNuevoDocumento((prev) => ({ ...prev, estado: e.target.value as Documento["estado"] }))}
                  className="px-3 py-2 text-sm border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white"
                >
                  <option value="Pendiente">Pendiente</option>
                  <option value="Revisión">Revisión</option>
                  <option value="Aprobado">Aprobado</option>
                </select>
                <label className="text-sm text-slate-600 flex items-center">
                  <input type="file" accept=".pdf,.doc,.docx,.xlsx,.png,.jpg,.jpeg" onChange={(e) => handleArchivo(e.target.files?.[0])} />
                </label>
                <button
                  onClick={agregarDocumento}
                  className="lg:col-span-6 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
                >
                  Guardar documento
                </button>
              </div>
            )}

            <div className="flex gap-3 mt-4">
              <div className="bg-blue-50 border border-blue-100 px-3 py-2 rounded-lg">
                <p className="text-[10px] text-slate-500 uppercase tracking-wider">Total</p>
                <p className="text-lg font-bold text-blue-700">{documentos.length}</p>
              </div>
              <div className="bg-emerald-50 border border-emerald-100 px-3 py-2 rounded-lg">
                <p className="text-[10px] text-slate-500 uppercase tracking-wider">Aprobados</p>
                <p className="text-lg font-bold text-emerald-700">{documentos.filter((d) => d.estado === "Aprobado").length}</p>
              </div>
              <div className="bg-orange-50 border border-orange-100 px-3 py-2 rounded-lg">
                <p className="text-[10px] text-slate-500 uppercase tracking-wider">En Revisión</p>
                <p className="text-lg font-bold text-orange-700">{documentos.filter((d) => d.estado === "Revisión").length}</p>
              </div>
              <div className="bg-amber-50 border border-amber-100 px-3 py-2 rounded-lg">
                <p className="text-[10px] text-slate-500 uppercase tracking-wider">Pendientes</p>
                <p className="text-lg font-bold text-amber-700">{documentos.filter((d) => d.estado === "Pendiente").length}</p>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="px-5 py-3 text-left text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Documento</th>
                  <th className="px-5 py-3 text-left text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Tipo</th>
                  <th className="px-5 py-3 text-left text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Proyecto</th>
                  <th className="px-5 py-3 text-left text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Fecha</th>
                  <th className="px-5 py-3 text-left text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Tamaño</th>
                  <th className="px-5 py-3 text-left text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Estado</th>
                  <th className="px-5 py-3 text-left text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredDocumentos.map((doc) => (
                  <tr key={doc.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <div className="bg-blue-50 p-2 rounded-lg">
                          <FileText className="w-4 h-4 text-blue-600" />
                        </div>
                        <span className="text-sm font-medium text-slate-900">{doc.nombre}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3 text-sm text-slate-600">{doc.tipo}</td>
                    <td className="px-5 py-3 text-sm text-slate-600">{doc.proyecto}</td>
                    <td className="px-5 py-3 text-sm text-slate-500">{doc.fecha}</td>
                    <td className="px-5 py-3 text-sm text-slate-500">{doc.tamaño}</td>
                    <td className="px-5 py-3">
                      {editingId === doc.id ? (
                        <select
                          value={doc.estado}
                          onChange={(e) => { updateEstado(doc.id, e.target.value as Documento["estado"]); setEditingId(null); }}
                          onBlur={() => setEditingId(null)}
                          autoFocus
                          className="px-2 py-1 text-xs border border-slate-200 rounded-lg outline-none"
                        >
                          <option value="Pendiente">Pendiente</option>
                          <option value="Revisión">Revisión</option>
                          <option value="Aprobado">Aprobado</option>
                        </select>
                      ) : (
                        <button
                          onClick={() => setEditingId(doc.id)}
                          className={`px-2.5 py-0.5 text-xs font-semibold rounded-full border ${getEstadoColor(doc.estado)} hover:opacity-80 transition-opacity`}
                        >
                          {doc.estado}
                        </button>
                      )}
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex gap-1">
                        <button onClick={() => verDocumento(doc)} className="p-1.5 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-colors" title="Ver">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button onClick={() => descargarDocumento(doc)} className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors" title="Descargar">
                          <Download className="w-4 h-4" />
                        </button>
                        <button onClick={() => setEditingId(editingId === doc.id ? null : doc.id)} className="p-1.5 rounded-lg text-slate-400 hover:text-amber-600 hover:bg-amber-50 transition-colors" title="Editar estado">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button onClick={() => eliminarDocumento(doc.id)} className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors" title="Eliminar">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filteredDocumentos.length === 0 && (
              <div className="text-center py-12">
                <FileText className="w-10 h-10 text-slate-300 mx-auto mb-2" />
                <p className="text-sm text-slate-500">No se encontraron documentos</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
