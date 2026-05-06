import { ChevronDown, ChevronUp } from "lucide-react";
import type { ReactNode } from "react";

interface WidgetCardProps {
  title: string;
  subtitle?: string;
  icon?: ReactNode;
  collapsed?: boolean;
  onToggle?: () => void;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
}

export default function WidgetCard({
  title,
  subtitle,
  icon,
  collapsed = false,
  onToggle,
  actions,
  children,
  className = "",
}: WidgetCardProps) {
  return (
    <section
      className={`bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden ${className}`}
    >
      <header className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
        <div className="flex items-center gap-3">
          {icon && (
            <div className="w-9 h-9 bg-blue-50 rounded-lg flex items-center justify-center text-blue-900">
              {icon}
            </div>
          )}
          <div>
            <h3 className="text-sm font-semibold text-gray-900">{title}</h3>
            {subtitle && <p className="text-xs text-gray-500 mt-0.5">{subtitle}</p>}
          </div>
        </div>
        <div className="flex items-center gap-2">
          {actions}
          {onToggle && (
            <button
              type="button"
              onClick={onToggle}
              aria-label={collapsed ? "Expandir" : "Colapsar"}
              className="p-1.5 rounded-md text-gray-500 hover:bg-gray-100 hover:text-gray-700 transition-colors"
            >
              {collapsed ? (
                <ChevronDown className="w-4 h-4" />
              ) : (
                <ChevronUp className="w-4 h-4" />
              )}
            </button>
          )}
        </div>
      </header>
      {!collapsed && <div className="p-5">{children}</div>}
    </section>
  );
}
