import { useState } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { ArrowLeft, CheckCircle } from "lucide-react";
import { joinFamily } from "../../lib/storage";
import { toast } from "sonner@2.0.3";
import type { Familia } from "../../types";

interface JoinFamilyProps {
  userId: number;
  onBack: () => void;
  onJoined: (family: Familia) => void;
}

export function JoinFamily({ userId, onBack, onJoined }: JoinFamilyProps) {
  const [codigo, setCodigo] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!codigo.trim()) {
      setError("Por favor ingresa un código de invitación");
      return;
    }

    const family = joinFamily(codigo.trim(), userId);
    if (family) {
      toast.success("Te has unido a la familia", {
        description: family.nombre,
      });
      onJoined(family);
    } else {
      setError("Código de invitación inválido");
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <Button variant="ghost" onClick={onBack} className="mb-6">
        <ArrowLeft className="w-4 h-4 mr-2" />
        Volver
      </Button>

      <Card>
        <CardHeader>
          <CardTitle>Unirse a una Familia</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="codigo">
                Código de Invitación <span className="text-red-500">*</span>
              </Label>
              <Input
                id="codigo"
                placeholder="Ej: ECOBOX-ABC123"
                value={codigo}
                onChange={(e) => setCodigo(e.target.value.toUpperCase())}
                required
                className="font-mono"
              />
              {error && <p className="text-red-600">{error}</p>}
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-blue-900 mb-2">
                Ingresa el código de invitación que te compartió el administrador de la familia.
              </p>
              <p className="text-blue-800">
                Ejemplo de código de prueba: <span className="font-mono">CASA-VERDE-2024</span>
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
                Unirse
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
