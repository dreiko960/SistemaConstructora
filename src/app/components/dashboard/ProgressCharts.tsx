import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { Actividad, Project } from "../../data/mockData";
import { getExpectedProgress } from "../../lib/dashboardCalculations";

interface ProgressChartsProps {
  projects: Project[];
  actividades: Actividad[];
}

export default function ProgressCharts({ projects, actividades }: ProgressChartsProps) {
  const projectData = projects.map((p) => {
    const { expected } = getExpectedProgress(p);
    const shortName = p.nombre.length > 22 ? `${p.nombre.slice(0, 22)}…` : p.nombre;
    return {
      name: shortName,
      Avance: p.avance,
      Esperado: expected,
    };
  });

  const actividadData = actividades.map((a) => ({
    name: a.nombre.length > 18 ? `${a.nombre.slice(0, 18)}…` : a.nombre,
    Planificado: a.planificado,
    Real: a.real,
  }));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div>
        <p className="text-xs uppercase tracking-wide text-gray-500 mb-3">
          Avance por proyecto vs avance esperado
        </p>
        {projectData.length ? (
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={projectData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} interval={0} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} unit="%" />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="Avance" fill="#1e3a8a" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Esperado" fill="#94a3b8" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <p className="text-sm text-gray-500 text-center py-12">Sin proyectos para graficar.</p>
        )}
      </div>

      <div>
        <p className="text-xs uppercase tracking-wide text-gray-500 mb-3">
          Planificado vs real por actividad
        </p>
        {actividadData.length ? (
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={actividadData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} interval={0} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} unit="%" />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Line type="monotone" dataKey="Planificado" stroke="#1e3a8a" strokeWidth={2} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="Real" stroke="#10b981" strokeWidth={2} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <p className="text-sm text-gray-500 text-center py-12">Sin actividades para graficar.</p>
        )}
      </div>
    </div>
  );
}
