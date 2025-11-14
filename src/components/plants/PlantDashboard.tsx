import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Progress } from "../ui/progress";
import {
  Droplets,
  Thermometer,
  Sun,
  Power,
  Calendar,
  TrendingUp,
  AlertTriangle,
  Activity,
  Camera,
  Settings as SettingsIcon,
} from "lucide-react";
import type { Planta, Medicion, Configuracion } from "../../types";
import { mockSensores, mockConfiguraciones, mockMediciones, mockPredicciones } from "../../lib/mockData";
import { addIrrigation } from "../../lib/storage";
import { useAuth } from "../../contexts/AuthContext";
import { toast } from "sonner@2.0.3";
import { Line, LineChart, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

interface PlantDashboardProps {
  plant: Planta;
  onEdit: () => void;
  onTracking: () => void;
  onHistory: () => void;
}

export function PlantDashboard({ plant, onEdit, onTracking, onHistory }: PlantDashboardProps) {
  const { user } = useAuth();
  const [isIrrigating, setIsIrrigating] = useState(false);

  // Get sensors for this plant
  const plantSensors = mockSensores.filter((s) => s.idPlanta === plant.idPlanta);
  const humiditySensor = plantSensors.find((s) => s.idTipoSensor === 1);
  const tempSensor = plantSensors.find((s) => s.idTipoSensor === 2);

  // Get latest measurements
  const latestHumidity = humiditySensor
    ? mockMediciones
        .filter((m) => m.idSensor === humiditySensor.idSensor)
        .sort((a, b) => new Date(b.fechaMedicion).getTime() - new Date(a.fechaMedicion).getTime())[0]
    : null;

  const latestTemp = tempSensor
    ? mockMediciones
        .filter((m) => m.idSensor === tempSensor.idSensor)
        .sort((a, b) => new Date(b.fechaMedicion).getTime() - new Date(a.fechaMedicion).getTime())[0]
    : null;

  // Get configuration
  const config = mockConfiguraciones.find((c) => c.idConfiguracion === plant.idPlanta);

  // Get predictions
  const prediction = mockPredicciones.find((p) => p.idPrediccion === plant.idPlanta);

  // Get chart data for last 24 hours
  const getChartData = () => {
    if (!humiditySensor) return [];

    const last24h = mockMediciones
      .filter((m) => m.idSensor === humiditySensor.idSensor)
      .filter((m) => {
        const measurementDate = new Date(m.fechaMedicion);
        const now = new Date();
        const diff = now.getTime() - measurementDate.getTime();
        return diff <= 24 * 60 * 60 * 1000; // 24 hours
      })
      .sort((a, b) => new Date(a.fechaMedicion).getTime() - new Date(b.fechaMedicion).getTime())
      .slice(-12); // Last 12 readings

    return last24h.map((m) => ({
      time: new Date(m.fechaMedicion).toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" }),
      humedad: m.valor,
    }));
  };

  const handleManualIrrigation = () => {
    if (!user) return;
    
    setIsIrrigating(true);
    setTimeout(() => {
      addIrrigation(plant.idPlanta, user.idUsuario, "manual");
      setIsIrrigating(false);
      toast.success("Riego manual completado", {
        description: `${plant.nombre} ha sido regado exitosamente`,
      });
    }, 3000);
  };

  const getStatusColor = () => {
    switch (plant.estado) {
      case "saludable":
        return "bg-green-500";
      case "necesita_atencion":
        return "bg-yellow-500";
      case "critico":
        return "bg-red-500";
      default:
        return "bg-gray-500";
    }
  };

  const getStatusText = () => {
    switch (plant.estado) {
      case "saludable":
        return "Saludable";
      case "necesita_atencion":
        return "Necesita Atención";
      case "critico":
        return "Crítico";
      default:
        return "Desconocido";
    }
  };

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex items-start gap-6">
        <div className="w-32 h-32 rounded-2xl overflow-hidden bg-gray-100 flex-shrink-0">
          {plant.foto ? (
            <img src={plant.foto} alt={plant.nombre} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <Activity className="w-12 h-12 text-gray-400" />
            </div>
          )}
        </div>

        <div className="flex-1">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="mb-2">{plant.nombre}</h1>
              <p className="text-gray-600 mb-3">{plant.descripcion}</p>
              <Badge className={getStatusColor()}>
                {getStatusText()}
              </Badge>
            </div>

            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={onEdit}>
                <SettingsIcon className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="sm" onClick={onTracking}>
                <Camera className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Current Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2">
              <Droplets className="w-5 h-5 text-blue-500" />
              Humedad
            </CardTitle>
          </CardHeader>
          <CardContent>
            {latestHumidity ? (
              <>
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-blue-600">{latestHumidity.valor.toFixed(1)}%</span>
                  {config && (
                    <span className="text-gray-500">
                      / {config.humedadObjetivo}%
                    </span>
                  )}
                </div>
                <Progress
                  value={config ? (latestHumidity.valor / config.humedadObjetivo) * 100 : latestHumidity.valor}
                  className="h-2"
                />
              </>
            ) : (
              <p className="text-gray-500">Sin datos</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2">
              <Thermometer className="w-5 h-5 text-orange-500" />
              Temperatura
            </CardTitle>
          </CardHeader>
          <CardContent>
            {latestTemp ? (
              <>
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-orange-600">{latestTemp.valor.toFixed(1)}°C</span>
                  {config && (
                    <span className="text-gray-500">
                      {config.tempMin}-{config.tempMax}°C
                    </span>
                  )}
                </div>
                <Progress
                  value={config ? ((latestTemp.valor - config.tempMin) / (config.tempMax - config.tempMin)) * 100 : 50}
                  className="h-2"
                />
              </>
            ) : (
              <p className="text-gray-500">Sin datos</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2">
              <Sun className="w-5 h-5 text-yellow-500" />
              Luz
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline gap-2 mb-2">
              <span className="text-yellow-600">Normal</span>
            </div>
            <Progress value={65} className="h-2" />
          </CardContent>
        </Card>
      </div>

      {/* AI Prediction */}
      {prediction && (
        <Card className="border-purple-200 bg-purple-50">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-purple-600" />
              Predicción IA
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-start gap-3">
              <div className="flex-1">
                <p className="text-purple-900 mb-2">{prediction.recomendacion}</p>
                <div className="flex items-center gap-2">
                  <span className="text-purple-700">Probabilidad de riego:</span>
                  <Badge variant="outline" className="bg-white">
                    {prediction.probabilidadRiego}%
                  </Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Irrigation Control */}
      <Card>
        <CardHeader>
          <CardTitle>Control de Riego</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="mb-1">Riego Manual</p>
              <p className="text-gray-600">Activar bomba de agua</p>
            </div>
            <Button
              size="lg"
              onClick={handleManualIrrigation}
              disabled={isIrrigating}
              className={`${
                isIrrigating
                  ? "bg-blue-500 hover:bg-blue-600"
                  : "bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700"
              }`}
            >
              <Power className={`w-5 h-5 ${isIrrigating ? "animate-spin" : ""}`} />
            </Button>
          </div>

          {isIrrigating && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
              <p className="text-blue-800">Regando planta... Por favor espera</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Humidity Chart */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Historial de Humedad (24h)</CardTitle>
          <Button variant="outline" size="sm" onClick={onHistory}>
            Ver todo
          </Button>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={getChartData()}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis domain={[0, 100]} />
              <Tooltip />
              <Line type="monotone" dataKey="humedad" stroke="#3b82f6" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
