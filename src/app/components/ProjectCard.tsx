import { MapPin, Calendar, DollarSign, TrendingUp, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router";
import type { Project } from "../data/mockData";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const navigate = useNavigate();

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("es-ES", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const getProgressColor = (avance: number) => {
    if (avance >= 70) return "bg-emerald-500";
    if (avance >= 40) return "bg-blue-500";
    return "bg-amber-500";
  };

  return (
    <div
      onClick={() => navigate(`/proyecto/${project.id}`)}
      className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-lg hover:shadow-slate-200/50 hover:border-slate-300 transition-all duration-200 cursor-pointer group"
    >
      {project.imagenUrl ? (
        <img src={project.imagenUrl} alt={project.nombre} className="w-full h-40 object-cover" />
      ) : (
        <div className="w-full h-40 bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
          <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center">
            <TrendingUp className="w-8 h-8 text-blue-400" />
          </div>
        </div>
      )}
      <div className="p-5">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1 min-w-0">
            <h3 className="text-sm font-semibold text-slate-900 truncate">{project.nombre}</h3>
            <p className="text-xs text-slate-500 mt-0.5">{project.cliente}</p>
          </div>
          <div className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold ${project.avance >= 70 ? "bg-emerald-50 text-emerald-700" : project.avance >= 40 ? "bg-blue-50 text-blue-700" : "bg-amber-50 text-amber-700"}`}>
            <TrendingUp className="w-3 h-3" />
            {project.avance}%
          </div>
        </div>

        <div className="space-y-1.5 mb-4">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
            <span className="truncate">{project.ubicacion}</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Calendar className="w-3.5 h-3.5 flex-shrink-0" />
            <span>{project.fechaInicio} — {project.fechaFin}</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <DollarSign className="w-3.5 h-3.5 flex-shrink-0" />
            <span>{formatCurrency(project.presupuesto)}</span>
          </div>
        </div>

        <div className="w-full bg-slate-100 rounded-full h-1.5 mb-3">
          <div
            className={`h-1.5 rounded-full transition-all ${getProgressColor(project.avance)}`}
            style={{ width: `${project.avance}%` }}
          />
        </div>

        <div className="flex items-center justify-between">
          <span className="text-[10px] text-slate-400 uppercase tracking-wider font-medium">Ver detalle</span>
          <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all" />
        </div>
      </div>
    </div>
  );
}
