import { useParams, useNavigate } from "react-router";
import { ArrowLeft, Upload, Calendar, User, FileText, Download, Share2, Printer, Edit, Trash2 } from "lucide-react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import { usePlanos } from "../lib/domainStorage";
import { toast } from "sonner";

export default function PlanoDetail() {
  const { id, planoId } = useParams();
  const navigate = useNavigate();
  const [planos, setPlanos] = usePlanos();

  const plano = planos.find((p) => p.id === planoId);

  if (!plano) {
    return (
      <div className="min-h-screen bg-[#f8f9fc]">
        <Sidebar />
        <Header title="Plano no encontrado" />
        <div className="ml-64 pt-16 p-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
            <h2 className="text-lg font-semibold text-slate-900 mb-2">Plano no encontrado</h2>
            <p className="text-sm text-slate-500 mb-4">El plano que buscas no existe o fue eliminado.</p>
            <button
              onClick={() => navigate(`/proyecto/${id}`)}
              className="px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 transition-colors"
            >
              Volver al proyecto
            </button>
          </div>
        </div>
      </div>
    );
  }

  const handleUploadVersion = () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".pdf,.dwg,.png,.jpg,.jpeg";
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;
      const currentVersion = plano.version;
      const parts = currentVersion.replace("v", "").split(".");
      const minor = parseInt(parts[1] || "0") + 1;
      const newVersion = `v${parts[0]}.${minor}`;
      setPlanos((prev) =>
        prev.map((p) =>
          p.id === planoId
            ? { ...p, version: newVersion, archivoNombre: file.name, fecha: new Date().toISOString().slice(0, 10) }
            : p
        )
      );
      toast.success(`Nueva versión ${newVersion} subida correctamente`);
    };
    input.click();
  };

  const handleDelete = () => {
    setPlanos((prev) => prev.filter((p) => p.id !== planoId));
    toast.success("Plano eliminado");
    navigate(`/proyecto/${id}`);
  };

  const handleDownload = () => {
    if (plano.archivoNombre) {
      toast.info(`Descargando ${plano.archivoNombre}...`);
    } else {
      toast.info("Este plano no tiene archivo para descargar");
    }
  };

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    toast.success("Enlace del plano copiado al portapapeles");
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[#f8f9fc]">
      <Sidebar />
      <Header title="Detalle del Plano" subtitle={plano.nombre} />

      <div className="ml-64 pt-16 p-6">
        <div className="flex items-center justify-between mb-5">
          <button
            onClick={() => navigate(`/proyecto/${id}`)}
            className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-900 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Volver al proyecto
          </button>
          <div className="flex items-center gap-2">
            <button
              onClick={handleShare}
              className="flex items-center gap-1.5 px-3 py-1.5 text-sm bg-white border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 transition-colors"
            >
              <Share2 className="w-4 h-4" />
              Compartir
            </button>
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 text-sm bg-white border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 transition-colors"
            >
              <Printer className="w-4 h-4" />
              Imprimir
            </button>
            <button
              onClick={handleDownload}
              className="flex items-center gap-1.5 px-3 py-1.5 text-sm bg-white border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 transition-colors"
            >
              <Download className="w-4 h-4" />
              Descargar
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="space-y-5">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5">
              <h3 className="text-sm font-semibold text-slate-900 mb-4">Información</h3>
              <div className="space-y-4">
                <div>
                  <label className="text-[10px] font-medium text-slate-400 uppercase tracking-wider">Nombre del Plano</label>
                  <p className="mt-1 text-sm text-slate-900 font-medium">{plano.nombre}</p>
                </div>
                <div>
                  <label className="text-[10px] font-medium text-slate-400 uppercase tracking-wider">Tipo</label>
                  <p className="mt-1 text-sm text-slate-900">{plano.tipo}</p>
                </div>
                <div>
                  <label className="text-[10px] font-medium text-slate-400 uppercase tracking-wider">Versión</label>
                  <span className="inline-block mt-1 bg-blue-50 text-blue-700 px-2.5 py-0.5 rounded-full text-xs font-semibold border border-blue-100">
                    {plano.version}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-slate-400" />
                  <div>
                    <label className="text-[10px] font-medium text-slate-400">Fecha</label>
                    <p className="text-sm text-slate-900">{plano.fecha}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4 text-slate-400" />
                  <div>
                    <label className="text-[10px] font-medium text-slate-400">Autor</label>
                    <p className="text-sm text-slate-900">{plano.autor}</p>
                  </div>
                </div>
                {plano.archivoNombre && (
                  <div>
                    <label className="text-[10px] font-medium text-slate-400 uppercase tracking-wider">Archivo</label>
                    <p className="mt-1 text-sm text-slate-900">{plano.archivoNombre}</p>
                  </div>
                )}
              </div>

              <div className="flex gap-2 mt-5">
                <button
                  onClick={handleUploadVersion}
                  className="flex-1 flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-blue-700 transition-colors"
                >
                  <Upload className="w-4 h-4" />
                  Subir Versión
                </button>
                <button
                  onClick={handleDelete}
                  className="p-2.5 border border-red-200 text-red-600 rounded-xl hover:bg-red-50 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5">
              <h3 className="text-sm font-semibold text-slate-900 mb-4">Historial de Versiones</h3>
              <div className="space-y-2">
                <div className="flex items-center gap-3 p-2.5 bg-blue-50 rounded-lg border border-blue-100">
                  <div className="bg-blue-100 p-1.5 rounded">
                    <FileText className="w-3.5 h-3.5 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-semibold text-slate-900">{plano.version} (Actual)</p>
                    <p className="text-[10px] text-slate-500">{plano.fecha}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-slate-50 transition-colors">
                  <div className="bg-slate-100 p-1.5 rounded">
                    <FileText className="w-3.5 h-3.5 text-slate-500" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-medium text-slate-700">v1.0</p>
                    <p className="text-[10px] text-slate-400">Versión inicial</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5">
              <h3 className="text-sm font-semibold text-slate-900 mb-4">Vista Previa</h3>
              <div className="bg-slate-100 rounded-xl p-8 flex items-center justify-center min-h-[500px]">
                <div className="text-center">
                  <FileText className="w-16 h-16 text-slate-300 mx-auto mb-3" />
                  <p className="text-sm text-slate-500 mb-1">Vista previa del plano</p>
                  <p className="text-xs text-slate-400">Simulación de visualización</p>
                  <p className="text-[10px] text-slate-400 mt-3">
                    {plano.nombre} - {plano.version}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
