import { Bell, Search, ChevronDown } from "lucide-react";
import { useState } from "react";

interface HeaderProps {
  title: string;
  subtitle?: string;
}

export default function Header({ title, subtitle }: HeaderProps) {
  const [showNotif, setShowNotif] = useState(false);
  const [showUser, setShowUser] = useState(false);

  return (
    <header className="h-16 bg-white border-b border-slate-200 fixed top-0 right-0 left-64 z-20 flex items-center justify-between px-6">
      <div>
        <h1 className="text-lg font-semibold text-slate-900 leading-tight">{title}</h1>
        {subtitle && <p className="text-xs text-slate-500 leading-tight">{subtitle}</p>}
      </div>

      <div className="flex items-center gap-2">
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Buscar..."
            className="pl-9 pr-4 py-1.5 text-sm bg-slate-50 border border-slate-200 rounded-lg w-56 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
          />
        </div>

        <div className="relative">
          <button
            onClick={() => { setShowNotif(!showNotif); setShowUser(false); }}
            className="relative p-2 rounded-lg hover:bg-slate-100 transition-colors"
          >
            <Bell className="w-5 h-5 text-slate-500" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-blue-500 rounded-full ring-2 ring-white"></span>
          </button>
          {showNotif && (
            <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-xl shadow-xl border border-slate-200 py-2 z-50">
              <div className="px-4 py-2 border-b border-slate-100">
                <p className="text-sm font-semibold text-slate-900">Notificaciones</p>
              </div>
              <div className="max-h-64 overflow-y-auto">
                <div className="px-4 py-3 hover:bg-slate-50 cursor-pointer border-b border-slate-50">
                  <p className="text-sm text-slate-900 font-medium">Hito atrasado</p>
                  <p className="text-xs text-slate-500 mt-0.5">Aprobación plano eléctrico vencida</p>
                  <p className="text-[10px] text-slate-400 mt-1">Hace 2 días</p>
                </div>
                <div className="px-4 py-3 hover:bg-slate-50 cursor-pointer border-b border-slate-50">
                  <p className="text-sm text-slate-900 font-medium">Nuevo documento</p>
                  <p className="text-xs text-slate-500 mt-0.5">Cronograma actualizado subido</p>
                  <p className="text-[10px] text-slate-400 mt-1">Hace 5 horas</p>
                </div>
                <div className="px-4 py-3 hover:bg-slate-50 cursor-pointer">
                  <p className="text-sm text-slate-900 font-medium">Tarea completada</p>
                  <p className="text-xs text-slate-500 mt-0.5">Inspección de calidad zona A</p>
                  <p className="text-[10px] text-slate-400 mt-1">Hace 1 día</p>
                </div>
              </div>
              <div className="px-4 py-2 border-t border-slate-100">
                <button className="text-xs text-blue-600 hover:text-blue-800 font-medium">Ver todas</button>
              </div>
            </div>
          )}
        </div>

        <div className="w-px h-8 bg-slate-200 mx-1"></div>

        <div className="relative">
          <button
            onClick={() => { setShowUser(!showUser); setShowNotif(false); }}
            className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-slate-100 transition-colors"
          >
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center text-white text-xs font-bold">
              AU
            </div>
            <div className="hidden md:block text-left">
              <p className="text-sm font-medium text-slate-900 leading-tight">Admin Usuario</p>
              <p className="text-[10px] text-slate-500 leading-tight">Administrador</p>
            </div>
            <ChevronDown className="w-4 h-4 text-slate-400 hidden md:block" />
          </button>
          {showUser && (
            <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-xl shadow-xl border border-slate-200 py-1 z-50">
              <button className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">Mi perfil</button>
              <button className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">Configuración</button>
              <div className="border-t border-slate-100 my-1"></div>
              <button className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50">Cerrar sesión</button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
