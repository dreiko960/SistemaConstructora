import React from "react";
import { Mail, Phone, Shield, Plus, Edit, Trash2, Search, X, UserCheck, UserX } from "lucide-react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import { useMemo, useState } from "react";
import { useUsuarios, type Usuario } from "../lib/domainStorage";
import { toast } from "sonner";

export default function Usuarios() {
  const [searchTerm, setSearchTerm] = useState("");
  const [usuarios, setUsuarios] = useUsuarios();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [nuevoUsuario, setNuevoUsuario] = useState({
    nombre: "",
    email: "",
    telefono: "",
    rol: "Operario" as Usuario["rol"],
    proyecto: "",
    estado: "Activo" as Usuario["estado"],
  });

  const filteredUsuarios = useMemo(
    () =>
      usuarios.filter(
        (user) =>
          user.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.rol.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.proyecto.toLowerCase().includes(searchTerm.toLowerCase())
      ),
    [usuarios, searchTerm]
  );

  const getEstadoColor = (estado: string) => {
    return estado === "Activo"
      ? "bg-emerald-50 text-emerald-700 border-emerald-200"
      : "bg-slate-50 text-slate-600 border-slate-200";
  };

  const getRolColor = (rol: string) => {
    switch (rol) {
      case "Administrador": return "bg-purple-50 text-purple-700 border-purple-200";
      case "Supervisor": return "bg-blue-50 text-blue-700 border-blue-200";
      case "Ingeniero": return "bg-cyan-50 text-cyan-700 border-cyan-200";
      case "Operario": return "bg-slate-50 text-slate-700 border-slate-200";
      default: return "bg-slate-50 text-slate-700 border-slate-200";
    }
  };

  const agregarUsuario = () => {
    if (!nuevoUsuario.nombre.trim() || !nuevoUsuario.email.trim()) {
      toast.error("Completa nombre y email del usuario");
      return;
    }
    const emailExists = usuarios.some((u) => u.email.toLowerCase() === nuevoUsuario.email.trim().toLowerCase());
    if (emailExists) {
      toast.error("Ya existe un usuario con ese email");
      return;
    }
    const newItem: Usuario = {
      id: `u-${Date.now()}`,
      nombre: nuevoUsuario.nombre.trim(),
      email: nuevoUsuario.email.trim(),
      telefono: nuevoUsuario.telefono.trim() || "No registrado",
      rol: nuevoUsuario.rol,
      proyecto: nuevoUsuario.proyecto.trim() || "Sin proyecto",
      estado: nuevoUsuario.estado,
      ultimoAcceso: "Nunca",
    };
    setUsuarios((prev) => [newItem, ...prev]);
    setNuevoUsuario({ nombre: "", email: "", telefono: "", rol: "Operario", proyecto: "", estado: "Activo" });
    setShowForm(false);
    toast.success(`Usuario "${newItem.nombre}" creado correctamente`);
  };

  const updateUsuario = (id: string, changes: Partial<Usuario>) => {
    setUsuarios((prev) => prev.map((u) => (u.id === id ? { ...u, ...changes } : u)));
  };

  const toggleEstado = (id: string) => {
    setUsuarios((prev) =>
      prev.map((u) => (u.id === id ? { ...u, estado: u.estado === "Activo" ? "Inactivo" : "Activo" } : u))
    );
    toast.success("Estado de usuario actualizado");
  };

  const eliminarUsuario = (id: string) => {
    setUsuarios((prev) => prev.filter((u) => u.id !== id));
    toast.success("Usuario eliminado");
  };

  return (
    <div className="min-h-screen bg-[#f8f9fc]">
      <Sidebar />
      <Header title="Usuarios" subtitle="Administra los usuarios del sistema" />

      <div className="ml-64 pt-16 p-6">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200">
          <div className="p-5 border-b border-slate-100">
            <div className="flex items-center justify-between gap-4">
              <div className="flex-1 relative max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Buscar usuarios..."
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
                {showForm ? "Cerrar" : "Nuevo Usuario"}
              </button>
            </div>

            {showForm && (
              <div className="grid grid-cols-1 lg:grid-cols-6 gap-3 mt-4 p-4 bg-slate-50 rounded-xl border border-slate-200">
                <input
                  type="text"
                  placeholder="Nombre completo"
                  value={nuevoUsuario.nombre}
                  onChange={(e) => setNuevoUsuario((prev) => ({ ...prev, nombre: e.target.value }))}
                  className="lg:col-span-2 px-3 py-2 text-sm border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white"
                />
                <input
                  type="email"
                  placeholder="Email"
                  value={nuevoUsuario.email}
                  onChange={(e) => setNuevoUsuario((prev) => ({ ...prev, email: e.target.value }))}
                  className="lg:col-span-2 px-3 py-2 text-sm border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white"
                />
                <input
                  type="text"
                  placeholder="Teléfono"
                  value={nuevoUsuario.telefono}
                  onChange={(e) => setNuevoUsuario((prev) => ({ ...prev, telefono: e.target.value }))}
                  className="px-3 py-2 text-sm border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white"
                />
                <input
                  type="text"
                  placeholder="Proyecto"
                  value={nuevoUsuario.proyecto}
                  onChange={(e) => setNuevoUsuario((prev) => ({ ...prev, proyecto: e.target.value }))}
                  className="px-3 py-2 text-sm border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white"
                />
                <select
                  value={nuevoUsuario.rol}
                  onChange={(e) => setNuevoUsuario((prev) => ({ ...prev, rol: e.target.value as Usuario["rol"] }))}
                  className="px-3 py-2 text-sm border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white"
                >
                  <option value="Administrador">Administrador</option>
                  <option value="Supervisor">Supervisor</option>
                  <option value="Ingeniero">Ingeniero</option>
                  <option value="Operario">Operario</option>
                </select>
                <select
                  value={nuevoUsuario.estado}
                  onChange={(e) => setNuevoUsuario((prev) => ({ ...prev, estado: e.target.value as Usuario["estado"] }))}
                  className="px-3 py-2 text-sm border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white"
                >
                  <option value="Activo">Activo</option>
                  <option value="Inactivo">Inactivo</option>
                </select>
                <button
                  onClick={agregarUsuario}
                  className="lg:col-span-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
                >
                  Guardar usuario
                </button>
              </div>
            )}

            <div className="flex gap-3 mt-4">
              <div className="bg-blue-50 border border-blue-100 px-3 py-2 rounded-lg">
                <p className="text-[10px] text-slate-500 uppercase tracking-wider">Total</p>
                <p className="text-lg font-bold text-blue-700">{usuarios.length}</p>
              </div>
              <div className="bg-emerald-50 border border-emerald-100 px-3 py-2 rounded-lg">
                <p className="text-[10px] text-slate-500 uppercase tracking-wider">Activos</p>
                <p className="text-lg font-bold text-emerald-700">{usuarios.filter((u) => u.estado === "Activo").length}</p>
              </div>
              <div className="bg-purple-50 border border-purple-100 px-3 py-2 rounded-lg">
                <p className="text-[10px] text-slate-500 uppercase tracking-wider">Admins</p>
                <p className="text-lg font-bold text-purple-700">{usuarios.filter((u) => u.rol === "Administrador").length}</p>
              </div>
              <div className="bg-cyan-50 border border-cyan-100 px-3 py-2 rounded-lg">
                <p className="text-[10px] text-slate-500 uppercase tracking-wider">Ingenieros</p>
                <p className="text-lg font-bold text-cyan-700">{usuarios.filter((u) => u.rol === "Ingeniero").length}</p>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="px-5 py-3 text-left text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Usuario</th>
                  <th className="px-5 py-3 text-left text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Contacto</th>
                  <th className="px-5 py-3 text-left text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Rol</th>
                  <th className="px-5 py-3 text-left text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Proyecto</th>
                  <th className="px-5 py-3 text-left text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Último Acceso</th>
                  <th className="px-5 py-3 text-left text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Estado</th>
                  <th className="px-5 py-3 text-left text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredUsuarios.map((user) => (
                  <tr key={user.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center text-white text-xs font-bold">
                          {user.nombre.charAt(0)}
                        </div>
                        <span className="text-sm font-medium text-slate-900">{user.nombre}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex flex-col gap-0.5">
                        <div className="flex items-center gap-1.5 text-xs text-slate-600">
                          <Mail className="w-3 h-3 text-slate-400" />
                          <span className="truncate max-w-[180px]">{user.email}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-slate-500">
                          <Phone className="w-3 h-3 text-slate-400" />
                          {user.telefono}
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      {editingId === user.id ? (
                        <select
                          value={user.rol}
                          onChange={(e) => { updateUsuario(user.id, { rol: e.target.value as Usuario["rol"] }); }}
                          className="px-2 py-1 text-xs border border-slate-200 rounded-lg outline-none"
                        >
                          <option value="Administrador">Administrador</option>
                          <option value="Supervisor">Supervisor</option>
                          <option value="Ingeniero">Ingeniero</option>
                          <option value="Operario">Operario</option>
                        </select>
                      ) : (
                        <span className={`px-2.5 py-0.5 inline-flex items-center gap-1 text-xs font-semibold rounded-full border ${getRolColor(user.rol)}`}>
                          <Shield className="w-3 h-3" />
                          {user.rol}
                        </span>
                      )}
                    </td>
                    <td className="px-5 py-3">
                      {editingId === user.id ? (
                        <input
                          type="text"
                          value={user.proyecto}
                          onChange={(e) => updateUsuario(user.id, { proyecto: e.target.value })}
                          className="px-2 py-1 text-xs border border-slate-200 rounded-lg outline-none w-32"
                        />
                      ) : (
                        <span className="text-sm text-slate-600">{user.proyecto}</span>
                      )}
                    </td>
                    <td className="px-5 py-3 text-xs text-slate-500">{user.ultimoAcceso}</td>
                    <td className="px-5 py-3">
                      <button
                        onClick={() => toggleEstado(user.id)}
                        className={`px-2.5 py-0.5 inline-flex items-center gap-1 text-xs font-semibold rounded-full border transition-opacity hover:opacity-80 ${getEstadoColor(user.estado)}`}
                      >
                        {user.estado === "Activo" ? <UserCheck className="w-3 h-3" /> : <UserX className="w-3 h-3" />}
                        {user.estado}
                      </button>
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex gap-1">
                        <button
                          onClick={() => setEditingId(editingId === user.id ? null : user.id)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                          title="Editar"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => eliminarUsuario(user.id)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                          title="Eliminar"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filteredUsuarios.length === 0 && (
              <div className="text-center py-12">
                <Shield className="w-10 h-10 text-slate-300 mx-auto mb-2" />
                <p className="text-sm text-slate-500">No se encontraron usuarios</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
