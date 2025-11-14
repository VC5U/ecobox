import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { ArrowLeft, Camera, Calendar } from "lucide-react";
import type { Planta } from "../../types";
import { addTracking, getTrackingHistory } from "../../lib/storage";
import { useAuth } from "../../contexts/AuthContext";
import { toast } from "sonner@2.0.3";

interface PlantTrackingProps {
  plant: Planta;
  onBack: () => void;
}

export function PlantTracking({ plant, onBack }: PlantTrackingProps) {
  const { user } = useAuth();
  const [isAdding, setIsAdding] = useState(false);
  const [estadoDescripcion, setEstadoDescripcion] = useState("");
  const [observaciones, setObservaciones] = useState("");
  const [foto, setFoto] = useState("");

  const trackingHistory = getTrackingHistory(plant.idPlanta);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!user || !estadoDescripcion.trim()) {
      toast.error("Por favor completa la descripción del estado");
      return;
    }

    addTracking({
      idPlanta: plant.idPlanta,
      idUsuario: user.idUsuario,
      estadoDescripcion,
      observaciones,
      foto: foto || undefined,
    });

    toast.success("Seguimiento agregado exitosamente");
    setEstadoDescripcion("");
    setObservaciones("");
    setFoto("");
    setIsAdding(false);
  };

  const plantImages = [
    plant.foto,
    "https://images.unsplash.com/photo-1626929252164-27c26d107b00?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    "https://images.unsplash.com/photo-1550207477-85f418dc3448?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    "https://images.unsplash.com/photo-1719771886166-871859cc768c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
  ].filter(Boolean);

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={onBack}>
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <div>
            <h2>{plant.nombre}</h2>
            <p className="text-gray-600">Seguimiento visual</p>
          </div>
        </div>

        {!isAdding && (
          <Button
            onClick={() => setIsAdding(true)}
            className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700"
          >
            <Camera className="w-4 h-4 mr-2" />
            Agregar Seguimiento
          </Button>
        )}
      </div>

      {/* Add tracking form */}
      {isAdding && (
        <Card>
          <CardHeader>
            <CardTitle>Nuevo Seguimiento</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="estado">
                  Descripción del estado <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="estado"
                  placeholder="Ej: Nueva hoja brotando, hojas amarillas, etc."
                  value={estadoDescripcion}
                  onChange={(e) => setEstadoDescripcion(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="observaciones">Observaciones</Label>
                <Textarea
                  id="observaciones"
                  placeholder="Notas adicionales sobre el estado de la planta"
                  value={observaciones}
                  onChange={(e) => setObservaciones(e.target.value)}
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label>Foto (opcional)</Label>
                <div className="grid grid-cols-4 gap-3">
                  {plantImages.map((url, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => setFoto(url || "")}
                      className={`aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                        foto === url
                          ? "border-green-500 ring-2 ring-green-500"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <img src={url || ""} alt={`Opción ${index + 1}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-3">
                <Button type="button" variant="outline" onClick={() => setIsAdding(false)} className="flex-1">
                  Cancelar
                </Button>
                <Button type="submit" className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700">
                  Guardar
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Tracking history */}
      <div className="space-y-4">
        <h3>Historial</h3>
        {trackingHistory.length === 0 ? (
          <Card>
            <CardContent className="text-center py-12">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Camera className="w-8 h-8 text-gray-400" />
              </div>
              <p className="text-gray-600">No hay seguimientos registrados aún</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {trackingHistory.map((tracking) => (
              <Card key={tracking.idSeguimiento}>
                {tracking.foto && (
                  <div className="aspect-video w-full overflow-hidden rounded-t-lg bg-gray-100">
                    <img src={tracking.foto} alt={tracking.estadoDescripcion} className="w-full h-full object-cover" />
                  </div>
                )}
                <CardContent className="pt-4">
                  <div className="flex items-start justify-between mb-2">
                    <h3>{tracking.estadoDescripcion}</h3>
                  </div>
                  {tracking.observaciones && (
                    <p className="text-gray-600 mb-3">{tracking.observaciones}</p>
                  )}
                  <div className="flex items-center gap-2 text-gray-500 pt-2 border-t border-gray-100">
                    <Calendar className="w-4 h-4" />
                    <span>
                      {new Date(tracking.fechaRegistro).toLocaleDateString("es-ES", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
