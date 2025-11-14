import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { ArrowLeft, Droplets, Thermometer, Calendar } from "lucide-react";
import { Line, LineChart, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid, Legend } from "recharts";
import type { Planta } from "../../types";
import { mockSensores, mockMediciones } from "../../lib/mockData";

interface PlantHistoryProps {
  plant: Planta;
  onBack: () => void;
}

export function PlantHistory({ plant, onBack }: PlantHistoryProps) {
  const [period, setPeriod] = useState<"24h" | "7d" | "30d">("7d");

  const getChartData = () => {
    const sensors = mockSensores.filter((s) => s.idPlanta === plant.idPlanta);
    const humiditySensor = sensors.find((s) => s.idTipoSensor === 1);
    const tempSensor = sensors.find((s) => s.idTipoSensor === 2);

    if (!humiditySensor && !tempSensor) return [];

    const now = new Date();
    let periodMs: number;
    let groupBy: "hour" | "day";

    switch (period) {
      case "24h":
        periodMs = 24 * 60 * 60 * 1000;
        groupBy = "hour";
        break;
      case "7d":
        periodMs = 7 * 24 * 60 * 60 * 1000;
        groupBy = "day";
        break;
      case "30d":
        periodMs = 30 * 24 * 60 * 60 * 1000;
        groupBy = "day";
        break;
    }

    const filteredMeasurements = mockMediciones.filter((m) => {
      const sensorMatch =
        (humiditySensor && m.idSensor === humiditySensor.idSensor) ||
        (tempSensor && m.idSensor === tempSensor.idSensor);
      const timeMatch = now.getTime() - new Date(m.fechaMedicion).getTime() <= periodMs;
      return sensorMatch && timeMatch;
    });

    // Group by time period
    const grouped: { [key: string]: { humedad?: number[]; temp?: number[] } } = {};

    filteredMeasurements.forEach((m) => {
      const date = new Date(m.fechaMedicion);
      let key: string;

      if (groupBy === "hour") {
        key = date.toLocaleString("es-ES", { day: "numeric", month: "short", hour: "2-digit" });
      } else {
        key = date.toLocaleDateString("es-ES", { day: "numeric", month: "short" });
      }

      if (!grouped[key]) {
        grouped[key] = { humedad: [], temp: [] };
      }

      if (humiditySensor && m.idSensor === humiditySensor.idSensor) {
        grouped[key].humedad!.push(m.valor);
      }
      if (tempSensor && m.idSensor === tempSensor.idSensor) {
        grouped[key].temp!.push(m.valor);
      }
    });

    // Average values
    return Object.entries(grouped).map(([time, values]) => ({
      time,
      humedad: values.humedad && values.humedad.length > 0
        ? Math.round((values.humedad.reduce((a, b) => a + b, 0) / values.humedad.length) * 10) / 10
        : undefined,
      temperatura: values.temp && values.temp.length > 0
        ? Math.round((values.temp.reduce((a, b) => a + b, 0) / values.temp.length) * 10) / 10
        : undefined,
    }));
  };

  const chartData = getChartData();

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={onBack}>
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <div>
            <h2>{plant.nombre}</h2>
            <p className="text-gray-600">Historial ambiental</p>
          </div>
        </div>

        <div className="flex gap-2">
          <Button
            variant={period === "24h" ? "default" : "outline"}
            size="sm"
            onClick={() => setPeriod("24h")}
          >
            24h
          </Button>
          <Button
            variant={period === "7d" ? "default" : "outline"}
            size="sm"
            onClick={() => setPeriod("7d")}
          >
            7d
          </Button>
          <Button
            variant={period === "30d" ? "default" : "outline"}
            size="sm"
            onClick={() => setPeriod("30d")}
          >
            30d
          </Button>
        </div>
      </div>

      {/* Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Humedad y Temperatura</CardTitle>
        </CardHeader>
        <CardContent>
          {chartData.length > 0 ? (
            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis yAxisId="left" domain={[0, 100]} />
                <YAxis yAxisId="right" orientation="right" domain={[0, 40]} />
                <Tooltip />
                <Legend />
                <Line
                  yAxisId="left"
                  type="monotone"
                  dataKey="humedad"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  name="Humedad (%)"
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="temperatura"
                  stroke="#f97316"
                  strokeWidth={2}
                  name="Temperatura (°C)"
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="text-center py-12 text-gray-500">
              No hay datos disponibles para este período
            </div>
          )}
        </CardContent>
      </Card>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2">
              <Droplets className="w-5 h-5 text-blue-500" />
              Estadísticas de Humedad
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {chartData.filter((d) => d.humedad).length > 0 ? (
              <>
                <div className="flex justify-between">
                  <span className="text-gray-600">Promedio:</span>
                  <span>
                    {Math.round(
                      chartData
                        .filter((d) => d.humedad)
                        .reduce((sum, d) => sum + (d.humedad || 0), 0) / chartData.filter((d) => d.humedad).length
                    )}
                    %
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Máximo:</span>
                  <span>{Math.max(...chartData.filter((d) => d.humedad).map((d) => d.humedad || 0))}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Mínimo:</span>
                  <span>{Math.min(...chartData.filter((d) => d.humedad).map((d) => d.humedad || 0))}%</span>
                </div>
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
              Estadísticas de Temperatura
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {chartData.filter((d) => d.temperatura).length > 0 ? (
              <>
                <div className="flex justify-between">
                  <span className="text-gray-600">Promedio:</span>
                  <span>
                    {Math.round(
                      (chartData
                        .filter((d) => d.temperatura)
                        .reduce((sum, d) => sum + (d.temperatura || 0), 0) /
                        chartData.filter((d) => d.temperatura).length) *
                        10
                    ) / 10}
                    °C
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Máxima:</span>
                  <span>
                    {Math.round(
                      Math.max(...chartData.filter((d) => d.temperatura).map((d) => d.temperatura || 0)) * 10
                    ) / 10}
                    °C
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Mínima:</span>
                  <span>
                    {Math.round(
                      Math.min(...chartData.filter((d) => d.temperatura).map((d) => d.temperatura || 0)) * 10
                    ) / 10}
                    °C
                  </span>
                </div>
              </>
            ) : (
              <p className="text-gray-500">Sin datos</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
