import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Droplets, Thermometer, Plus, Activity } from "lucide-react";
import type { Planta } from "../../types";
import { mockSensores, mockMediciones } from "../../lib/mockData";

interface PlantListProps {
  plants: Planta[];
  onSelectPlant: (plant: Planta) => void;
  onCreatePlant: () => void;
}

export function PlantList({ plants, onSelectPlant, onCreatePlant }: PlantListProps) {
  const getLatestMeasurement = (plantId: number, sensorType: number) => {
    const sensors = mockSensores.filter((s) => s.idPlanta === plantId && s.idTipoSensor === sensorType);
    if (sensors.length === 0) return null;

    const measurements = mockMediciones
      .filter((m) => sensors.some((s) => s.idSensor === m.idSensor))
      .sort((a, b) => new Date(b.fechaMedicion).getTime() - new Date(a.fechaMedicion).getTime());

    return measurements[0] || null;
  };

  const getStatusColor = (estado: string) => {
    switch (estado) {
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

  const getStatusText = (estado: string) => {
    switch (estado) {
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

  if (plants.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] p-8">
        <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
          <Activity className="w-10 h-10 text-gray-400" />
        </div>
        <h3 className="mb-2 text-gray-900">No tienes plantas aún</h3>
        <p className="text-gray-600 mb-6 text-center max-w-md">
          Comienza agregando tu primera planta para monitorear su salud y recibir recomendaciones de riego
        </p>
        <Button onClick={onCreatePlant} className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700">
          <Plus className="w-4 h-4 mr-2" />
          Agregar Primera Planta
        </Button>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2>Mis Plantas</h2>
          <p className="text-gray-600">Gestiona y monitorea todas tus plantas</p>
        </div>
        <Button onClick={onCreatePlant} className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700">
          <Plus className="w-4 h-4 mr-2" />
          Nueva Planta
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {plants.map((plant) => {
          const latestHumidity = getLatestMeasurement(plant.idPlanta, 1);
          const latestTemp = getLatestMeasurement(plant.idPlanta, 2);

          return (
            <Card
              key={plant.idPlanta}
              className="cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => onSelectPlant(plant)}
            >
              <div className="aspect-video w-full overflow-hidden rounded-t-lg bg-gray-100">
                {plant.foto ? (
                  <img src={plant.foto} alt={plant.nombre} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <Activity className="w-12 h-12 text-gray-400" />
                  </div>
                )}
              </div>

              <CardContent className="pt-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="mb-1">{plant.nombre}</h3>
                    <p className="text-gray-600 line-clamp-2">{plant.descripcion}</p>
                  </div>
                  <Badge className={getStatusColor(plant.estado)}>
                    {getStatusText(plant.estado)}
                  </Badge>
                </div>

                <div className="flex items-center gap-4 pt-3 border-t border-gray-100">
                  <div className="flex items-center gap-2">
                    <Droplets className="w-4 h-4 text-blue-500" />
                    <span className="text-blue-600">
                      {latestHumidity ? `${latestHumidity.valor.toFixed(0)}%` : "N/A"}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Thermometer className="w-4 h-4 text-orange-500" />
                    <span className="text-orange-600">
                      {latestTemp ? `${latestTemp.valor.toFixed(1)}°C` : "N/A"}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
