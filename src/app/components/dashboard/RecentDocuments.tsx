import { FileText } from "lucide-react";
import type { DocumentStatus, Project, RecentDocument } from "../../data/mockData";

interface RecentDocumentsProps {
  documents: RecentDocument[];
  projects: Project[];
  emptyMessage?: string;
}

const STATUS_TONE: Record<DocumentStatus, string> = {
  Aprobado: "bg-emerald-50 text-emerald-700",
  Pendiente: "bg-amber-50 text-amber-700",
  Revisión: "bg-orange-50 text-orange-700",
};

export default function RecentDocuments({
  documents,
  projects,
  emptyMessage = "No hay documentos recientes con los filtros actuales.",
}: RecentDocumentsProps) {
  if (!documents.length) {
    return <p className="text-sm text-gray-500 text-center py-8">{emptyMessage}</p>;
  }

  const sorted = [...documents].sort(
    (a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime()
  );
  const projectName = (id: string) => projects.find((p) => p.id === id)?.nombre ?? "—";

  return (
    <ul className="divide-y divide-gray-100">
      {sorted.slice(0, 6).map((d) => (
        <li key={d.id} className="py-3 flex items-center gap-3">
          <div className="w-9 h-9 bg-blue-50 rounded-lg flex items-center justify-center text-blue-900 flex-shrink-0">
            <FileText className="w-4 h-4" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate">{d.nombre}</p>
            <p className="text-xs text-gray-500 truncate">
              {d.tipo} · {projectName(d.projectId)}
            </p>
          </div>
          <div className="text-right flex-shrink-0">
            <span
              className={`inline-block px-2 py-0.5 rounded-full text-[11px] font-medium ${STATUS_TONE[d.estado]}`}
            >
              {d.estado}
            </span>
            <p className="text-[11px] text-gray-400 mt-1">{d.fecha}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
