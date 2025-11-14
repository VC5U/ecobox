import { useState, useEffect } from "react";
import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Bell, Droplets, Thermometer, Power, TrendingUp, CheckCircle, AlertTriangle } from "lucide-react";
import { getNotificationsForUser, markNotificationAsRead } from "../../lib/storage";
import type { Notificacion } from "../../types";

interface NotificationListProps {
  userId: number;
}

export function NotificationList({ userId }: NotificationListProps) {
  const [notifications, setNotifications] = useState<Notificacion[]>([]);
  const [filter, setFilter] = useState<"all" | "unread">("all");

  useEffect(() => {
    loadNotifications();
  }, [userId]);

  const loadNotifications = () => {
    const notifs = getNotificationsForUser(userId);
    setNotifications(notifs);
  };

  const handleMarkAsRead = (notificationId: number) => {
    markNotificationAsRead(notificationId);
    loadNotifications();
  };

  const getIcon = (tipo: string) => {
    switch (tipo) {
      case "humedad_baja":
      case "humedad_alta":
        return <Droplets className="w-5 h-5 text-blue-500" />;
      case "temperatura_alta":
      case "temperatura_baja":
        return <Thermometer className="w-5 h-5 text-orange-500" />;
      case "riego_completado":
        return <Power className="w-5 h-5 text-green-500" />;
      case "prediccion_ia":
        return <TrendingUp className="w-5 h-5 text-purple-500" />;
      default:
        return <Bell className="w-5 h-5 text-gray-500" />;
    }
  };

  const getPriorityColor = (prioridad: string) => {
    switch (prioridad) {
      case "alta":
        return "bg-red-500";
      case "media":
        return "bg-yellow-500";
      case "baja":
        return "bg-blue-500";
      default:
        return "bg-gray-500";
    }
  };

  const filteredNotifications =
    filter === "unread"
      ? notifications.filter((n) => n.estado === "no_leida")
      : notifications;

  const unreadCount = notifications.filter((n) => n.estado === "no_leida").length;

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2>Notificaciones</h2>
          <p className="text-gray-600">
            {unreadCount > 0 ? `${unreadCount} notificaciones sin leer` : "No tienes notificaciones sin leer"}
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant={filter === "all" ? "default" : "outline"}
            onClick={() => setFilter("all")}
            size="sm"
          >
            Todas
          </Button>
          <Button
            variant={filter === "unread" ? "default" : "outline"}
            onClick={() => setFilter("unread")}
            size="sm"
          >
            Sin leer ({unreadCount})
          </Button>
        </div>
      </div>

      {filteredNotifications.length === 0 ? (
        <Card>
          <CardContent className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Bell className="w-8 h-8 text-gray-400" />
            </div>
            <p className="text-gray-600">
              {filter === "unread"
                ? "No tienes notificaciones sin leer"
                : "No tienes notificaciones aún"}
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {filteredNotifications.map((notification) => (
            <Card
              key={notification.idNotificacion}
              className={`${
                notification.estado === "no_leida" ? "bg-blue-50 border-blue-200" : ""
              }`}
            >
              <CardContent className="flex items-start gap-4 p-4">
                <div className="flex-shrink-0">{getIcon(notification.tipo)}</div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <p className={notification.estado === "no_leida" ? "" : "text-gray-600"}>
                      {notification.mensaje}
                    </p>
                    <Badge className={getPriorityColor(notification.prioridad)}>
                      {notification.prioridad}
                    </Badge>
                  </div>
                  <p className="text-gray-500">
                    {new Date(notification.fechaEnvio).toLocaleString("es-ES", {
                      day: "numeric",
                      month: "short",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>

                {notification.estado === "no_leida" && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleMarkAsRead(notification.idNotificacion)}
                  >
                    <CheckCircle className="w-4 h-4" />
                  </Button>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
