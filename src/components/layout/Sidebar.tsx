import { Button } from "../ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Badge } from "../ui/badge";
import {
  Leaf,
  Home,
  Bell,
  LogOut,
  Settings,
  Menu,
  X,
} from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";
import { logout, getNotificationsForUser } from "../../lib/storage";
import type { Familia } from "../../types";

interface SidebarProps {
  currentView: string;
  onNavigate: (view: string) => void;
  currentFamily: Familia | null;
  onFamilyClick: () => void;
  isMobileMenuOpen: boolean;
  onToggleMobileMenu: () => void;
}

export function Sidebar({
  currentView,
  onNavigate,
  currentFamily,
  onFamilyClick,
  isMobileMenuOpen,
  onToggleMobileMenu,
}: SidebarProps) {
  const { user, setUser } = useAuth();

  const handleLogout = () => {
    logout();
    setUser(null);
  };

  const unreadNotifications = user
    ? getNotificationsForUser(user.idUsuario).filter((n) => n.estado === "no_leida").length
    : 0;

  const menuItems = [
    { id: "plants", label: "Plantas", icon: Leaf },
    { id: "family", label: "Familia", icon: Home },
    { id: "notifications", label: "Notificaciones", icon: Bell, badge: unreadNotifications },
  ];

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <>
      {/* Mobile header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 z-50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center">
            <Leaf className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3>EcoBox</h3>
            {currentFamily && <p className="text-gray-600">{currentFamily.nombre}</p>}
          </div>
        </div>
        <Button variant="ghost" size="sm" onClick={onToggleMobileMenu}>
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </Button>
      </div>

      {/* Sidebar */}
      <div
        className={`fixed lg:static inset-y-0 left-0 z-40 w-64 bg-white border-r border-gray-200 flex flex-col transition-transform ${
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Logo */}
        <div className="h-16 flex items-center gap-3 px-6 border-b border-gray-200">
          <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center">
            <Leaf className="w-6 h-6 text-white" />
          </div>
          <h2>EcoBox</h2>
        </div>

        {/* Current family */}
        {currentFamily && (
          <button
            onClick={onFamilyClick}
            className="mx-4 mt-4 p-3 bg-green-50 rounded-lg hover:bg-green-100 transition-colors text-left"
          >
            <div className="flex items-center gap-2">
              <Home className="w-4 h-4 text-green-600" />
              <div className="flex-1 min-w-0">
                <p className="text-green-900 truncate">{currentFamily.nombre}</p>
                <p className="text-green-700">Cambiar familia</p>
              </div>
            </div>
          </button>
        )}

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;

            return (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  onToggleMobileMenu();
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive
                    ? "bg-green-100 text-green-900"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="flex-1 text-left">{item.label}</span>
                {item.badge && item.badge > 0 && (
                  <Badge variant="destructive" className="ml-auto">
                    {item.badge}
                  </Badge>
                )}
              </button>
            );
          })}
        </nav>

        {/* User profile */}
        {user && (
          <div className="p-4 border-t border-gray-200">
            <div className="flex items-center gap-3 mb-3">
              <Avatar>
                <AvatarImage src={user.fotoPerfil} />
                <AvatarFallback className="bg-gradient-to-br from-green-500 to-emerald-600 text-white">
                  {getInitials(user.nombre)}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="truncate">{user.nombre}</p>
                <p className="text-gray-600 truncate">{user.email}</p>
              </div>
            </div>
            <Button
              variant="outline"
              className="w-full justify-start"
              onClick={handleLogout}
            >
              <LogOut className="w-4 h-4 mr-2" />
              Cerrar Sesión
            </Button>
          </div>
        )}
      </div>

      {/* Mobile overlay */}
      {isMobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-30"
          onClick={onToggleMobileMenu}
        />
      )}
    </>
  );
}
