import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { Home, Plus, Users } from "lucide-react";
import type { Familia } from "../../types";

interface FamilySelectorProps {
  families: Familia[];
  currentFamily: Familia | null;
  onSelectFamily: (family: Familia) => void;
  onCreateFamily: () => void;
  onJoinFamily: () => void;
}

export function FamilySelector({
  families,
  currentFamily,
  onSelectFamily,
  onCreateFamily,
  onJoinFamily,
}: FamilySelectorProps) {
  if (families.length === 0) {
    return (
      <div className="max-w-2xl mx-auto p-6">
        <Card>
          <CardContent className="pt-6">
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Home className="w-8 h-8 text-green-600" />
              </div>
              <h2 className="mb-2">Crea o únete a una familia</h2>
              <p className="text-gray-600 mb-6">
                Las familias te permiten compartir el cuidado de tus plantas con otros miembros del hogar
              </p>
              <div className="flex gap-3 justify-center">
                <Button onClick={onCreateFamily} className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700">
                  <Plus className="w-4 h-4 mr-2" />
                  Crear Familia
                </Button>
                <Button onClick={onJoinFamily} variant="outline">
                  <Users className="w-4 h-4 mr-2" />
                  Unirse con Código
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-6">
      <div>
        <h2>Mis Familias</h2>
        <p className="text-gray-600">Selecciona una familia o crea una nueva</p>
      </div>

      <div className="space-y-3">
        {families.map((family) => (
          <Card
            key={family.idFamilia}
            className={`cursor-pointer transition-all ${
              currentFamily?.idFamilia === family.idFamilia
                ? "ring-2 ring-green-500 bg-green-50"
                : "hover:shadow-md"
            }`}
            onClick={() => onSelectFamily(family)}
          >
            <CardContent className="flex items-center gap-4 p-4">
              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center flex-shrink-0">
                <Home className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h3>{family.nombre}</h3>
                <p className="text-gray-600">{family.descripcion || "Sin descripción"}</p>
                <p className="text-gray-500 mt-1">
                  Código: <span className="font-mono">{family.codigoInvitacion}</span>
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="flex gap-3">
        <Button onClick={onCreateFamily} variant="outline" className="flex-1">
          <Plus className="w-4 h-4 mr-2" />
          Nueva Familia
        </Button>
        <Button onClick={onJoinFamily} variant="outline" className="flex-1">
          <Users className="w-4 h-4 mr-2" />
          Unirse
        </Button>
      </div>
    </div>
  );
}
