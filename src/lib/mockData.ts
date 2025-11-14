// Mock data for EcoBox Smart Nature App
import type {
  Usuario,
  Familia,
  FamiliaUsuario,
  Rol,
  TipoPlanta,
  Planta,
  TipoSensor,
  EstadoSensor,
  Sensor,
  Medicion,
  Configuracion,
  Riego,
  PrediccionIA,
  Notificacion,
  SeguimientoEstadoPlanta,
} from "../types";

// Roles
export const mockRoles: Rol[] = [
  { idRol: 1, nombreRol: "Admin", descripcion: "Administrador de familia" },
  { idRol: 2, nombreRol: "Miembro", descripcion: "Miembro de familia" },
];

// Usuarios
export const mockUsuarios: Usuario[] = [
  {
    idUsuario: 1,
    nombre: "María González",
    email: "maria@example.com",
    fotoPerfil: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150",
    fechaRegistro: new Date("2024-01-15"),
    ultimoAcceso: new Date(),
  },
  {
    idUsuario: 2,
    nombre: "Carlos Ruiz",
    email: "carlos@example.com",
    fotoPerfil: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150",
    fechaRegistro: new Date("2024-02-01"),
    ultimoAcceso: new Date(),
  },
];

// Familias
export const mockFamilias: Familia[] = [
  {
    idFamilia: 1,
    nombre: "Casa González",
    descripcion: "Nuestro hogar verde",
    codigoInvitacion: "CASA-VERDE-2024",
    fechaCreacion: new Date("2024-01-15"),
  },
  {
    idFamilia: 2,
    nombre: "Oficina Eco",
    descripcion: "Plantas de la oficina",
    codigoInvitacion: "ECO-OFFICE-2024",
    fechaCreacion: new Date("2024-02-10"),
  },
];

// FamiliaUsuario
export const mockFamiliaUsuarios: FamiliaUsuario[] = [
  {
    idFamiliaUsuario: 1,
    idFamilia: 1,
    idUsuario: 1,
    idRol: 1,
    fechaUnion: new Date("2024-01-15"),
  },
  {
    idFamiliaUsuario: 2,
    idFamilia: 2,
    idUsuario: 1,
    idRol: 1,
    fechaUnion: new Date("2024-02-10"),
  },
];

// Tipos de Planta
export const mockTiposPlanta: TipoPlanta[] = [
  {
    idTipoPlanta: 1,
    nombre: "Monstera Deliciosa",
    descripcion: "Planta tropical de hojas grandes",
    cuidadosBasicos: "Riego moderado, luz indirecta",
  },
  {
    idTipoPlanta: 2,
    nombre: "Suculenta",
    descripcion: "Planta resistente que almacena agua",
    cuidadosBasicos: "Riego escaso, mucha luz",
  },
  {
    idTipoPlanta: 3,
    nombre: "Helecho",
    descripcion: "Planta que prefiere humedad",
    cuidadosBasicos: "Riego frecuente, humedad alta",
  },
  {
    idTipoPlanta: 4,
    nombre: "Pothos",
    descripcion: "Planta trepadora fácil de cuidar",
    cuidadosBasicos: "Riego moderado, adaptable",
  },
];

// Plantas
export const mockPlantas: Planta[] = [
  {
    idPlanta: 1,
    idFamilia: 1,
    idTipoPlanta: 1,
    nombre: "Monstera del Salón",
    descripcion: "Mi primera monstera, 2 años",
    foto: "https://images.unsplash.com/photo-1626929252164-27c26d107b00?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    estado: "saludable",
    fechaCreacion: new Date("2024-01-20"),
  },
  {
    idPlanta: 2,
    idFamilia: 1,
    idTipoPlanta: 2,
    nombre: "Suculenta Cocina",
    descripcion: "Pequeña pero resistente",
    foto: "https://images.unsplash.com/photo-1550207477-85f418dc3448?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    estado: "saludable",
    fechaCreacion: new Date("2024-02-05"),
  },
  {
    idPlanta: 3,
    idFamilia: 1,
    idTipoPlanta: 3,
    nombre: "Helecho Baño",
    descripcion: "Le encanta la humedad del baño",
    foto: "https://images.unsplash.com/photo-1719771886166-871859cc768c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    estado: "necesita_atencion",
    fechaCreacion: new Date("2024-03-01"),
  },
  {
    idPlanta: 4,
    idFamilia: 1,
    idTipoPlanta: 4,
    nombre: "Pothos Dormitorio",
    descripcion: "Creciendo rápido",
    foto: "https://images.unsplash.com/photo-1614977414377-e35ddfe027b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    estado: "saludable",
    fechaCreacion: new Date("2024-03-15"),
  },
];

// Tipos de Sensor
export const mockTiposSensor: TipoSensor[] = [
  { idTipoSensor: 1, nombre: "Humedad", unidadMedida: "%" },
  { idTipoSensor: 2, nombre: "Temperatura", unidadMedida: "°C" },
  { idTipoSensor: 3, nombre: "Luz", unidadMedida: "lux" },
];

// Estados de Sensor
export const mockEstadosSensor: EstadoSensor[] = [
  { idEstadoSensor: 1, estado: "Activo" },
  { idEstadoSensor: 2, estado: "Inactivo" },
  { idEstadoSensor: 3, estado: "Error" },
];

// Sensores
export const mockSensores: Sensor[] = [
  {
    idSensor: 1,
    idPlanta: 1,
    idTipoSensor: 1,
    idEstadoSensor: 1,
    macAddress: "AA:BB:CC:DD:EE:01",
    nombrePersonalizado: "Sensor Humedad Monstera",
    fechaInstalacion: new Date("2024-01-20"),
    ultimaComunicacion: new Date(),
  },
  {
    idSensor: 2,
    idPlanta: 1,
    idTipoSensor: 2,
    idEstadoSensor: 1,
    macAddress: "AA:BB:CC:DD:EE:02",
    nombrePersonalizado: "Sensor Temp Monstera",
    fechaInstalacion: new Date("2024-01-20"),
    ultimaComunicacion: new Date(),
  },
  {
    idSensor: 3,
    idPlanta: 2,
    idTipoSensor: 1,
    idEstadoSensor: 1,
    macAddress: "AA:BB:CC:DD:EE:03",
    nombrePersonalizado: "Sensor Humedad Suculenta",
    fechaInstalacion: new Date("2024-02-05"),
    ultimaComunicacion: new Date(),
  },
  {
    idSensor: 4,
    idPlanta: 3,
    idTipoSensor: 1,
    idEstadoSensor: 1,
    macAddress: "AA:BB:CC:DD:EE:04",
    nombrePersonalizado: "Sensor Humedad Helecho",
    fechaInstalacion: new Date("2024-03-01"),
    ultimaComunicacion: new Date(),
  },
];

// Generate mediciones for the last 7 days
export const generateMediciones = (): Medicion[] => {
  const mediciones: Medicion[] = [];
  let idCounter = 1;
  const now = new Date();

  // For each sensor, generate readings for the last 7 days
  mockSensores.forEach((sensor) => {
    for (let day = 6; day >= 0; day--) {
      for (let hour = 0; hour < 24; hour += 2) {
        const fecha = new Date(now);
        fecha.setDate(fecha.getDate() - day);
        fecha.setHours(hour, 0, 0, 0);

        let valor: number;
        if (sensor.idTipoSensor === 1) {
          // Humedad
          const baseHumidity = sensor.idPlanta === 1 ? 65 : sensor.idPlanta === 2 ? 35 : 75;
          valor = baseHumidity + Math.random() * 20 - 10;
        } else {
          // Temperatura
          valor = 20 + Math.random() * 8;
        }

        mediciones.push({
          idMedicion: idCounter++,
          idSensor: sensor.idSensor,
          valor: Math.round(valor * 10) / 10,
          fechaMedicion: fecha,
        });
      }
    }
  });

  return mediciones;
};

export const mockMediciones = generateMediciones();

// Configuraciones
export const mockConfiguraciones: Configuracion[] = [
  {
    idConfiguracion: 1,
    idPlanta: 1,
    humedadObjetivo: 60,
    tempMin: 18,
    tempMax: 28,
    alertaHumedadBaja: true,
    alertaHumedadAlta: true,
    alertaTempBaja: true,
    alertaTempAlta: true,
  },
  {
    idConfiguracion: 2,
    idPlanta: 2,
    humedadObjetivo: 30,
    tempMin: 15,
    tempMax: 30,
    alertaHumedadBaja: true,
    alertaHumedadAlta: false,
    alertaTempBaja: true,
    alertaTempAlta: true,
  },
  {
    idConfiguracion: 3,
    idPlanta: 3,
    humedadObjetivo: 75,
    tempMin: 18,
    tempMax: 25,
    alertaHumedadBaja: true,
    alertaHumedadAlta: false,
    alertaTempBaja: true,
    alertaTempAlta: true,
  },
];

// Riegos
export const mockRiegos: Riego[] = [
  {
    idRiego: 1,
    idPlanta: 1,
    cantidad: 500,
    duracion: 30,
    tipoRiego: "automatico",
    fechaRiego: new Date("2024-11-13T08:00:00"),
    idUsuario: 1,
  },
  {
    idRiego: 2,
    idPlanta: 1,
    cantidad: 500,
    duracion: 30,
    tipoRiego: "manual",
    fechaRiego: new Date("2024-11-10T09:30:00"),
    idUsuario: 1,
  },
  {
    idRiego: 3,
    idPlanta: 2,
    cantidad: 200,
    duracion: 15,
    tipoRiego: "manual",
    fechaRiego: new Date("2024-11-12T10:00:00"),
    idUsuario: 1,
  },
];

// Predicciones IA
export const mockPredicciones: PrediccionIA[] = [
  {
    idPrediccion: 1,
    idMedicion: mockMediciones[mockMediciones.length - 1].idMedicion,
    probabilidadRiego: 75,
    recomendacion: "Se recomienda riego moderado en las próximas 24 horas",
    fechaPrediccion: new Date(),
  },
];

// Notificaciones
export const mockNotificaciones: Notificacion[] = [
  {
    idNotificacion: 1,
    idUsuario: 1,
    mensaje: "Helecho Baño necesita agua - Humedad bajo 50%",
    tipo: "humedad_baja",
    prioridad: "alta",
    estado: "no_leida",
    fechaEnvio: new Date(),
  },
  {
    idNotificacion: 2,
    idUsuario: 1,
    mensaje: "Riego automático completado en Monstera del Salón",
    tipo: "riego_completado",
    prioridad: "baja",
    estado: "leida",
    fechaEnvio: new Date("2024-11-13T08:30:00"),
  },
  {
    idNotificacion: 3,
    idUsuario: 1,
    mensaje: "IA recomienda regar Monstera del Salón pronto",
    tipo: "prediccion_ia",
    prioridad: "media",
    estado: "no_leida",
    fechaEnvio: new Date(),
  },
  {
    idNotificacion: 4,
    idUsuario: 1,
    mensaje: "Temperatura alta detectada en Suculenta Cocina (29°C)",
    tipo: "temperatura_alta",
    prioridad: "media",
    estado: "leida",
    fechaEnvio: new Date("2024-11-13T14:00:00"),
  },
];

// Seguimientos
export const mockSeguimientos: SeguimientoEstadoPlanta[] = [
  {
    idSeguimiento: 1,
    idPlanta: 1,
    idUsuario: 1,
    estadoDescripcion: "Nueva hoja brotando",
    foto: "https://images.unsplash.com/photo-1626929252164-27c26d107b00?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    observaciones: "Se ve muy saludable, crecimiento constante",
    fechaRegistro: new Date("2024-11-10"),
  },
  {
    idSeguimiento: 2,
    idPlanta: 3,
    idUsuario: 1,
    estadoDescripcion: "Algunas hojas amarillas",
    foto: "https://images.unsplash.com/photo-1719771886166-871859cc768c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    observaciones: "Podría necesitar más humedad",
    fechaRegistro: new Date("2024-11-12"),
  },
];
