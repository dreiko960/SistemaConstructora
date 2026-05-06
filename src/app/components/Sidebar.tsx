import { Building2, LayoutDashboard, FolderKanban, FileText, BarChart3, Users, LogOut, ChevronLeft } from "lucide-react";
import { useNavigate, useLocation } from "react-router";
import { useState } from "react";

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  const menuItems = [
    { icon: LayoutDashboard, label: "Dashboard principal", path: "/dashboard-principal" },
    { icon: FolderKanban, label: "Proyectos", path: "/dashboard" },
    { icon: FileText, label: "Documentos", path: "/documentos" },
    { icon: BarChart3, label: "Reportes", path: "/reportes" },
    { icon: Users, label: "Usuarios", path: "/usuarios" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <aside className={`fixed left-0 top-0 h-screen bg-slate-900 text-slate-300 flex flex-col z-30 transition-all duration-300 ${collapsed ? "w-[72px]" : "w-64"}`}>
      <div className="flex items-center justify-between px-4 h-16 border-b border-slate-700/50 flex-shrink-0">
        {!collapsed && (
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center">
              <Building2 className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="font-bold text-sm text-white leading-tight">GestObras</h2>
              <p className="text-[10px] text-slate-400 leading-tight">Project Management</p>
            </div>
          </div>
        )}
        {collapsed && (
          <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center mx-auto">
            <Building2 className="w-5 h-5 text-white" />
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className={`p-1.5 rounded-md hover:bg-slate-700/50 text-slate-400 hover:text-white transition-colors ${collapsed ? "absolute -right-3 top-5 bg-slate-800 border border-slate-700 shadow-md" : ""}`}
        >
          <ChevronLeft className={`w-4 h-4 transition-transform ${collapsed ? "rotate-180" : ""}`} />
        </button>
      </div>

      <nav className="flex-1 py-4 px-3 overflow-y-auto">
        <ul className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);
            return (
              <li key={item.path}>
                <button
                  onClick={() => navigate(item.path)}
                  title={collapsed ? item.label : undefined}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-150 ${
                    active
                      ? "bg-blue-600 text-white shadow-md shadow-blue-600/20"
                      : "text-slate-400 hover:bg-slate-800 hover:text-slate-100"
                  }`}
                >
                  <Icon className={`w-5 h-5 flex-shrink-0 ${active ? "text-white" : ""}`} />
                  {!collapsed && <span className="text-sm font-medium">{item.label}</span>}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="px-3 py-4 border-t border-slate-700/50 flex-shrink-0">
        <button
          onClick={() => navigate("/")}
          title={collapsed ? "Cerrar sesión" : undefined}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-400 hover:bg-red-500/10 hover:text-red-400 transition-all duration-150"
        >
          <LogOut className="w-5 h-5 flex-shrink-0" />
          {!collapsed && <span className="text-sm font-medium">Cerrar sesión</span>}
        </button>
      </div>
    </aside>
  );
}
