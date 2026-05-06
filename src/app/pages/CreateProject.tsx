import React, { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, Save, ImagePlus, X } from "lucide-react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import { type Project } from "../data/mockData";
import { useProjects } from "../lib/domainStorage";
import { toast } from "sonner";

export default function CreateProject() {
  const navigate = useNavigate();
  const [, setProjects] = useProjects();
  const [formData, setFormData] = useState({
    nombre: "",
    cliente: "",
    ubicacion: "",
    fechaInicio: "",
    fechaFin: "",
    presupuesto: "",
    imagenUrl: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.nombre.trim() || !formData.cliente.trim() || !formData.ubicacion.trim() || !formData.fechaInicio || !formData.fechaFin || !formData.presupuesto) {
      toast.error("Completa todos los campos obligatorios");
      return;
    }
    if (new Date(formData.fechaFin) <= new Date(formData.fechaInicio)) {
      toast.error("La fecha de fin debe ser posterior a la fecha de inicio");
      return;
    }
    const newProject: Project = {
      id: `p-${Date.now()}`,
      nombre: formData.nombre.trim(),
      cliente: formData.cliente.trim(),
      ubicacion: formData.ubicacion.trim(),
      fechaInicio: formData.fechaInicio,
      fechaFin: formData.fechaFin,
      presupuesto: Number(formData.presupuesto) || 0,
      avance: 0,
      imagenUrl: formData.imagenUrl || undefined,
    };
    setProjects((prev) => [newProject, ...prev]);
    toast.success(`Proyecto "${newProject.nombre}" creado correctamente`);
    navigate(`/proyecto/${newProject.id}`);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageUpload = (file: File | undefined) => {
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      toast.error("La imagen no debe superar 5MB");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === "string" ? reader.result : "";
      setFormData((prev) => ({ ...prev, imagenUrl: result }));
    };
    reader.readAsDataURL(file);
  };

  const clearImage = () => {
    setFormData((prev) => ({ ...prev, imagenUrl: "" }));
  };

  return (
    <div className="min-h-screen bg-[#f8f9fc]">
      <Sidebar />
      <Header title="Crear Nuevo Proyecto" subtitle="Completa la información del proyecto" />

      <div className="ml-64 pt-16 p-6">
        <button
          onClick={() => navigate("/dashboard")}
          className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-900 mb-5 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Volver a proyectos
        </button>

        <div className="max-w-3xl bg-white rounded-2xl shadow-sm shadow-slate-200/50 border border-slate-200 p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="nombre" className="block text-sm font-medium text-slate-700 mb-1.5">
                Nombre del Proyecto <span className="text-red-500">*</span>
              </label>
              <input
                id="nombre"
                name="nombre"
                type="text"
                value={formData.nombre}
                onChange={handleChange}
                className="w-full px-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all bg-slate-50/50"
                placeholder="Ej: Edificio Residencial Los Pinos"
                required
              />
            </div>

            <div>
              <label htmlFor="cliente" className="block text-sm font-medium text-slate-700 mb-1.5">
                Cliente <span className="text-red-500">*</span>
              </label>
              <input
                id="cliente"
                name="cliente"
                type="text"
                value={formData.cliente}
                onChange={handleChange}
                className="w-full px-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all bg-slate-50/50"
                placeholder="Nombre del cliente"
                required
              />
            </div>

            <div>
              <label htmlFor="ubicacion" className="block text-sm font-medium text-slate-700 mb-1.5">
                Ubicación <span className="text-red-500">*</span>
              </label>
              <input
                id="ubicacion"
                name="ubicacion"
                type="text"
                value={formData.ubicacion}
                onChange={handleChange}
                className="w-full px-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all bg-slate-50/50"
                placeholder="Dirección completa"
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="fechaInicio" className="block text-sm font-medium text-slate-700 mb-1.5">
                  Fecha de Inicio <span className="text-red-500">*</span>
                </label>
                <input
                  id="fechaInicio"
                  name="fechaInicio"
                  type="date"
                  value={formData.fechaInicio}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all bg-slate-50/50"
                  required
                />
              </div>
              <div>
                <label htmlFor="fechaFin" className="block text-sm font-medium text-slate-700 mb-1.5">
                  Fecha de Fin <span className="text-red-500">*</span>
                </label>
                <input
                  id="fechaFin"
                  name="fechaFin"
                  type="date"
                  value={formData.fechaFin}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all bg-slate-50/50"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                Imagen del Proyecto
              </label>
              {formData.imagenUrl ? (
                <div className="relative">
                  <img
                    src={formData.imagenUrl}
                    alt="Vista previa"
                    className="w-full h-48 object-cover rounded-xl border border-slate-200"
                  />
                  <button
                    type="button"
                    onClick={clearImage}
                    className="absolute top-2 right-2 p-1.5 bg-white/90 rounded-lg shadow hover:bg-white transition-colors"
                  >
                    <X className="w-4 h-4 text-slate-600" />
                  </button>
                </div>
              ) : (
                <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-slate-200 rounded-xl cursor-pointer hover:border-blue-400 hover:bg-blue-50/30 transition-all">
                  <ImagePlus className="w-8 h-8 text-slate-400 mb-2" />
                  <span className="text-sm text-slate-500">Haz clic para subir imagen</span>
                  <span className="text-xs text-slate-400 mt-1">PNG, JPG hasta 5MB</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageUpload(e.target.files?.[0])}
                    className="hidden"
                  />
                </label>
              )}
            </div>

            <div>
              <label htmlFor="presupuesto" className="block text-sm font-medium text-slate-700 mb-1.5">
                Presupuesto (USD) <span className="text-red-500">*</span>
              </label>
              <input
                id="presupuesto"
                name="presupuesto"
                type="number"
                value={formData.presupuesto}
                onChange={handleChange}
                className="w-full px-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all bg-slate-50/50"
                placeholder="0.00"
                min="0"
                step="0.01"
                required
              />
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => navigate("/dashboard")}
                className="flex-1 px-6 py-2.5 border border-slate-200 text-slate-700 rounded-xl text-sm font-semibold hover:bg-slate-50 transition-colors"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="flex-1 flex items-center justify-center gap-2 px-6 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl text-sm font-semibold hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg shadow-blue-600/20"
              >
                <Save className="w-4 h-4" />
                Crear Proyecto
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
