import { useState } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { ArrowLeft } from "lucide-react";
import { createFamily } from "../../lib/storage";
import { toast } from "sonner@2.0.3";
import type { Familia } from "../../types";

interface CreateFamilyProps {
  userId: number;
  onBack: () => void;
  onCreated: (family: Familia) => void;
}

export function CreateFamily({ userId, onBack, onCreated }: CreateFamilyProps) {
  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!nombre.trim()) {
      toast.error("Por favor ingresa un nombre para la familia");
      return;
    }

    const newFamily = createFamily(nombre, descripcion, userId);

    toast.success("Familia creada exitosamente", {
      description: `Código de invitación: ${newFamily.codigoInvitacion}`,
    });

    onCreated(newFamily);
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <Button variant="ghost" onClick={onBack} className="mb-6">
        <ArrowLeft className="w-4 h-4 mr-2" />
        Volver
      </Button>

      <Card>
        <CardHeader>
          <CardTitle>Crear Nueva Familia</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="nombre">
                Nombre de la familia <span className="text-red-500">*</span>
              </Label>
              <Input
                id="nombre"
                placeholder="Ej: Casa González, Oficina Eco"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="descripcion">Descripción</Label>
              <Textarea
                id="descripcion"
                placeholder="Ej: Nuestro hogar verde"
                value={descripcion}
                onChange={(e) => setDescripcion(e.target.value)}
                rows={3}
              />
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-blue-900">
                Al crear la familia, recibirás un código de invitación que podrás compartir con otros miembros
                de tu hogar para que se unan.
              </p>
            </div>

            <div className="flex gap-3 pt-4">
              <Button type="button" variant="outline" onClick={onBack} className="flex-1">
                Cancelar
              </Button>
              <Button
                type="submit"
                className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700"
              >
                Crear Familia
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
