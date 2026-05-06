import { BarChart3, TrendingUp, DollarSign, Calendar, Download, FileDown } from "lucide-react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { toast } from "sonner";

const avanceData = [
  { nombre: "Edificio Los Pinos", avance: 45, presupuesto: 2500000 },
  { nombre: "Plaza Norte", avance: 30, presupuesto: 5000000 },
  { nombre: "Industrial Sur", avance: 65, presupuesto: 3200000 },
];

const mensualData = [
  { mes: "Ene", gastos: 450000, planificado: 400000 },
  { mes: "Feb", gastos: 520000, planificado: 500000 },
  { mes: "Mar", gastos: 480000, planificado: 550000 },
  { mes: "Abr", gastos: 590000, planificado: 600000 },
  { mes: "May", gastos: 620000, planificado: 650000 },
  { mes: "Jun", gastos: 580000, planificado: 600000 },
];

const tipoProyectoData = [
  { nombre: "Residencial", valor: 35, color: "#1e3a5f" },
  { nombre: "Comercial", valor: 45, color: "#0ea5e9" },
  { nombre: "Industrial", valor: 20, color: "#f59e0b" },
];

export default function Reportes() {
  const formatCurrency = (value: number) => {
    return `$${(value / 1000000).toFixed(1)}M`;
  };

  const exportCSV = () => {
    const headers = ["Proyecto", "Avance %", "Presupuesto"];
    const rows = avanceData.map((d) => [d.nombre, d.avance, d.presupuesto]);
    const csv = [headers, ...rows].map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "reporte-proyectos.csv";
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Reporte CSV exportado correctamente");
  };

  const exportPDF = () => {
    window.print();
    toast.info("Preparando vista de impresión...");
  };

  return (
    <div className="min-h-screen bg-[#f8f9fc]">
      <Sidebar />
      <Header title="Reportes" subtitle="Visualiza el estado general de tus proyectos" />

      <div className="ml-64 pt-16 p-6">
        <div className="flex justify-end gap-2 mb-5">
          <button
            onClick={exportCSV}
            className="flex items-center gap-2 px-3 py-2 text-sm bg-white border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50 transition-colors"
          >
            <Download className="w-4 h-4" />
            Exportar CSV
          </button>
          <button
            onClick={exportPDF}
            className="flex items-center gap-2 px-3 py-2 text-sm bg-white border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50 transition-colors"
          >
            <FileDown className="w-4 h-4" />
            Exportar PDF
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Proyectos Activos</h3>
              <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center">
                <BarChart3 className="w-4 h-4 text-blue-600" />
              </div>
            </div>
            <p className="text-2xl font-bold text-slate-900">3</p>
            <p className="text-xs text-emerald-600 mt-1 font-medium">+1 este mes</p>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Avance Promedio</h3>
              <div className="w-8 h-8 bg-emerald-50 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-4 h-4 text-emerald-600" />
              </div>
            </div>
            <p className="text-2xl font-bold text-slate-900">47%</p>
            <p className="text-xs text-emerald-600 mt-1 font-medium">+5% este mes</p>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Presupuesto Total</h3>
              <div className="w-8 h-8 bg-purple-50 rounded-lg flex items-center justify-center">
                <DollarSign className="w-4 h-4 text-purple-600" />
              </div>
            </div>
            <p className="text-2xl font-bold text-slate-900">$10.7M</p>
            <p className="text-xs text-slate-500 mt-1">3 proyectos</p>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Fecha Promedio</h3>
              <div className="w-8 h-8 bg-amber-50 rounded-lg flex items-center justify-center">
                <Calendar className="w-4 h-4 text-amber-600" />
              </div>
            </div>
            <p className="text-2xl font-bold text-slate-900">8</p>
            <p className="text-xs text-slate-500 mt-1">meses restantes</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-5">
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
            <h3 className="text-sm font-semibold text-slate-900 mb-4">Avance por Proyecto</h3>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={avanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="nombre" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip contentStyle={{ borderRadius: "0.75rem", border: "1px solid #e2e8f0", fontSize: "0.8rem" }} />
                <Legend wrapperStyle={{ fontSize: "0.8rem" }} />
                <Bar dataKey="avance" fill="#1e3a5f" name="Avance %" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
            <h3 className="text-sm font-semibold text-slate-900 mb-4">Distribución por Tipo de Proyecto</h3>
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={tipoProyectoData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ nombre, valor }) => `${nombre}: ${valor}%`}
                  outerRadius={90}
                  fill="#8884d8"
                  dataKey="valor"
                >
                  {tipoProyectoData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: "0.75rem", border: "1px solid #e2e8f0", fontSize: "0.8rem" }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <h3 className="text-sm font-semibold text-slate-900 mb-4">Gastos vs Planificado (Mensual)</h3>
          <ResponsiveContainer width="100%" height={320}>
            <LineChart data={mensualData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="mes" tick={{ fontSize: 11 }} />
              <YAxis tickFormatter={formatCurrency} tick={{ fontSize: 11 }} />
              <Tooltip formatter={(value: number) => formatCurrency(value)} contentStyle={{ borderRadius: "0.75rem", border: "1px solid #e2e8f0", fontSize: "0.8rem" }} />
              <Legend wrapperStyle={{ fontSize: "0.8rem" }} />
              <Line type="monotone" dataKey="gastos" stroke="#1e3a5f" strokeWidth={2} name="Gastos Reales" dot={{ r: 3 }} />
              <Line type="monotone" dataKey="planificado" stroke="#0ea5e9" strokeWidth={2} strokeDasharray="5 5" name="Planificado" dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
