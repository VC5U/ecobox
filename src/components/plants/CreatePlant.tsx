import { useState } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { ArrowLeft, Upload } from "lucide-react";
import { mockTiposPlanta } from "../../lib/mockData";
import { createPlant } from "../../lib/storage";
import { toast } from "sonner@2.0.3";
import type { Planta } from "../../types";

interface CreatePlantProps {
  familyId: number;
  onBack: () => void;
  onCreated: (plant: Planta) => void;
}

export function CreatePlant({ familyId, onBack, onCreated }: CreatePlantProps) {
  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [tipoPlanta, setTipoPlanta] = useState("");
  const [foto, setFoto] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!nombre || !tipoPlanta) {
      toast.error("Por favor completa los campos requeridos");
      return;
    }

    const newPlant = createPlant({
      nombre,
      descripcion,
      idTipoPlanta: parseInt(tipoPlanta),
      idFamilia: familyId,
      foto: foto || undefined,
    });

    toast.success("Planta creada exitosamente", {
      description: `${nombre} ha sido agregada a tu colección`,
    });

    onCreated(newPlant);
  };

  const plantImages = [
    "https://images.unsplash.com/photo-1626929252164-27c26d107b00?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    "https://images.unsplash.com/photo-1550207477-85f418dc3448?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    "https://images.unsplash.com/photo-1719771886166-871859cc768c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    "https://images.unsplash.com/photo-1614977414377-e35ddfe027b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    "https://images.unsplash.com/photo-1592150621744-aca64f48394a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    "https://images.unsplash.com/photo-1551551313-fe7031e26248?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
  ];

  return (
    <div className="max-w-2xl mx-auto p-6">
      <Button variant="ghost" onClick={onBack} className="mb-6">
        <ArrowLeft className="w-4 h-4 mr-2" />
        Volver
      </Button>

      <Card>
        <CardHeader>
          <CardTitle>Agregar Nueva Planta</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="nombre">
                Nombre de la planta <span className="text-red-500">*</span>
              </Label>
              <Input
                id="nombre"
                placeholder="Ej: Monstera del Salón"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="tipo">
                Tipo de planta <span className="text-red-500">*</span>
              </Label>
              <Select value={tipoPlanta} onValueChange={setTipoPlanta}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecciona el tipo de planta" />
                </SelectTrigger>
                <SelectContent>
                  {mockTiposPlanta.map((tipo) => (
                    <SelectItem key={tipo.idTipoPlanta} value={tipo.idTipoPlanta.toString()}>
                      {tipo.nombre}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {tipoPlanta && (
                <p className="text-gray-600">
                  {mockTiposPlanta.find((t) => t.idTipoPlanta.toString() === tipoPlanta)?.cuidadosBasicos}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="descripcion">Descripción</Label>
              <Textarea
                id="descripcion"
                placeholder="Ej: Regalo de cumpleaños, ubicada cerca de la ventana"
                value={descripcion}
                onChange={(e) => setDescripcion(e.target.value)}
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label>Foto de la planta</Label>
              <div className="grid grid-cols-3 gap-3">
                {plantImages.map((url, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setFoto(url)}
                    className={`aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                      foto === url ? "border-green-500 ring-2 ring-green-500" : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <img src={url} alt={`Opción ${index + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <Button type="button" variant="outline" onClick={onBack} className="flex-1">
                Cancelar
              </Button>
              <Button
                type="submit"
                className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700"
              >
                Crear Planta
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
