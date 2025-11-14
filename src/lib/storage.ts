// Local storage utilities for simulating backend
import type { Usuario, Familia, Planta, Notificacion, Riego, SeguimientoEstadoPlanta, Medicion } from "../types";
import {
  mockUsuarios,
  mockFamilias,
  mockPlantas,
  mockNotificaciones,
  mockRiegos,
  mockSeguimientos,
  mockMediciones,
  mockFamiliaUsuarios,
  mockSensores,
} from "./mockData";

// Initialize data in localStorage
const initializeData = () => {
  if (!localStorage.getItem("ecobox_usuarios")) {
    localStorage.setItem("ecobox_usuarios", JSON.stringify(mockUsuarios));
  }
  if (!localStorage.getItem("ecobox_familias")) {
    localStorage.setItem("ecobox_familias", JSON.stringify(mockFamilias));
  }
  if (!localStorage.getItem("ecobox_plantas")) {
    localStorage.setItem("ecobox_plantas", JSON.stringify(mockPlantas));
  }
  if (!localStorage.getItem("ecobox_notificaciones")) {
    localStorage.setItem("ecobox_notificaciones", JSON.stringify(mockNotificaciones));
  }
  if (!localStorage.getItem("ecobox_riegos")) {
    localStorage.setItem("ecobox_riegos", JSON.stringify(mockRiegos));
  }
  if (!localStorage.getItem("ecobox_seguimientos")) {
    localStorage.setItem("ecobox_seguimientos", JSON.stringify(mockSeguimientos));
  }
  if (!localStorage.getItem("ecobox_mediciones")) {
    localStorage.setItem("ecobox_mediciones", JSON.stringify(mockMediciones));
  }
  if (!localStorage.getItem("ecobox_familia_usuarios")) {
    localStorage.setItem("ecobox_familia_usuarios", JSON.stringify(mockFamiliaUsuarios));
  }
  if (!localStorage.getItem("ecobox_sensores")) {
    localStorage.setItem("ecobox_sensores", JSON.stringify(mockSensores));
  }
};

// Auth functions
export const login = (email: string, password: string): Usuario | null => {
  initializeData();
  const usuarios = JSON.parse(localStorage.getItem("ecobox_usuarios") || "[]");
  const usuario = usuarios.find((u: Usuario) => u.email === email);
  
  if (usuario) {
    usuario.ultimoAcceso = new Date();
    localStorage.setItem("ecobox_current_user", JSON.stringify(usuario));
    return usuario;
  }
  return null;
};

export const register = (nombre: string, email: string, password: string): Usuario | null => {
  initializeData();
  const usuarios = JSON.parse(localStorage.getItem("ecobox_usuarios") || "[]");
  
  if (usuarios.find((u: Usuario) => u.email === email)) {
    return null; // Email already exists
  }
  
  const newUser: Usuario = {
    idUsuario: usuarios.length + 1,
    nombre,
    email,
    fechaRegistro: new Date(),
    ultimoAcceso: new Date(),
  };
  
  usuarios.push(newUser);
  localStorage.setItem("ecobox_usuarios", JSON.stringify(usuarios));
  localStorage.setItem("ecobox_current_user", JSON.stringify(newUser));
  return newUser;
};

export const logout = () => {
  localStorage.removeItem("ecobox_current_user");
};

export const getCurrentUser = (): Usuario | null => {
  const userStr = localStorage.getItem("ecobox_current_user");
  if (!userStr) return null;
  return JSON.parse(userStr);
};

// Family functions
export const getFamiliesForUser = (userId: number): Familia[] => {
  initializeData();
  const familiaUsuarios = JSON.parse(localStorage.getItem("ecobox_familia_usuarios") || "[]");
  const familias = JSON.parse(localStorage.getItem("ecobox_familias") || "[]");
  
  const userFamilyIds = familiaUsuarios
    .filter((fu: any) => fu.idUsuario === userId)
    .map((fu: any) => fu.idFamilia);
  
  return familias.filter((f: Familia) => userFamilyIds.includes(f.idFamilia));
};

export const createFamily = (nombre: string, descripcion: string, userId: number): Familia => {
  const familias = JSON.parse(localStorage.getItem("ecobox_familias") || "[]");
  const familiaUsuarios = JSON.parse(localStorage.getItem("ecobox_familia_usuarios") || "[]");
  
  const newFamily: Familia = {
    idFamilia: familias.length + 1,
    nombre,
    descripcion,
    codigoInvitacion: `ECOBOX-${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
    fechaCreacion: new Date(),
  };
  
  familias.push(newFamily);
  localStorage.setItem("ecobox_familias", JSON.stringify(familias));
  
  // Add user as admin
  const newFamilyUser = {
    idFamiliaUsuario: familiaUsuarios.length + 1,
    idFamilia: newFamily.idFamilia,
    idUsuario: userId,
    idRol: 1, // Admin
    fechaUnion: new Date(),
  };
  
  familiaUsuarios.push(newFamilyUser);
  localStorage.setItem("ecobox_familia_usuarios", JSON.stringify(familiaUsuarios));
  
  return newFamily;
};

export const joinFamily = (codigo: string, userId: number): Familia | null => {
  const familias = JSON.parse(localStorage.getItem("ecobox_familias") || "[]");
  const familiaUsuarios = JSON.parse(localStorage.getItem("ecobox_familia_usuarios") || "[]");
  
  const familia = familias.find((f: Familia) => f.codigoInvitacion === codigo);
  if (!familia) return null;
  
  // Check if user is already member
  const existingMember = familiaUsuarios.find(
    (fu: any) => fu.idFamilia === familia.idFamilia && fu.idUsuario === userId
  );
  if (existingMember) return familia;
  
  const newFamilyUser = {
    idFamiliaUsuario: familiaUsuarios.length + 1,
    idFamilia: familia.idFamilia,
    idUsuario: userId,
    idRol: 2, // Member
    fechaUnion: new Date(),
  };
  
  familiaUsuarios.push(newFamilyUser);
  localStorage.setItem("ecobox_familia_usuarios", JSON.stringify(familiaUsuarios));
  
  return familia;
};

// Plant functions
export const getPlantsForFamily = (familyId: number): Planta[] => {
  initializeData();
  const plantas = JSON.parse(localStorage.getItem("ecobox_plantas") || "[]");
  return plantas.filter((p: Planta) => p.idFamilia === familyId);
};

export const createPlant = (plantData: Partial<Planta>): Planta => {
  const plantas = JSON.parse(localStorage.getItem("ecobox_plantas") || "[]");
  
  const newPlant: Planta = {
    idPlanta: plantas.length + 1,
    idFamilia: plantData.idFamilia!,
    idTipoPlanta: plantData.idTipoPlanta!,
    nombre: plantData.nombre!,
    descripcion: plantData.descripcion,
    foto: plantData.foto,
    estado: "saludable",
    fechaCreacion: new Date(),
  };
  
  plantas.push(newPlant);
  localStorage.setItem("ecobox_plantas", JSON.stringify(plantas));
  return newPlant;
};

// Notification functions
export const getNotificationsForUser = (userId: number): Notificacion[] => {
  initializeData();
  const notificaciones = JSON.parse(localStorage.getItem("ecobox_notificaciones") || "[]");
  return notificaciones
    .filter((n: Notificacion) => n.idUsuario === userId)
    .sort((a: Notificacion, b: Notificacion) => 
      new Date(b.fechaEnvio).getTime() - new Date(a.fechaEnvio).getTime()
    );
};

export const markNotificationAsRead = (notificationId: number) => {
  const notificaciones = JSON.parse(localStorage.getItem("ecobox_notificaciones") || "[]");
  const notification = notificaciones.find((n: Notificacion) => n.idNotificacion === notificationId);
  if (notification) {
    notification.estado = "leida";
    localStorage.setItem("ecobox_notificaciones", JSON.stringify(notificaciones));
  }
};

// Irrigation functions
export const addIrrigation = (plantId: number, userId: number, tipo: 'manual' | 'automatico'): Riego => {
  const riegos = JSON.parse(localStorage.getItem("ecobox_riegos") || "[]");
  
  const newRiego: Riego = {
    idRiego: riegos.length + 1,
    idPlanta: plantId,
    cantidad: 500,
    duracion: 30,
    tipoRiego: tipo,
    fechaRiego: new Date(),
    idUsuario: userId,
  };
  
  riegos.push(newRiego);
  localStorage.setItem("ecobox_riegos", JSON.stringify(riegos));
  return newRiego;
};

export const getIrrigationHistory = (plantId: number): Riego[] => {
  initializeData();
  const riegos = JSON.parse(localStorage.getItem("ecobox_riegos") || "[]");
  return riegos
    .filter((r: Riego) => r.idPlanta === plantId)
    .sort((a: Riego, b: Riego) => 
      new Date(b.fechaRiego).getTime() - new Date(a.fechaRiego).getTime()
    );
};

// Tracking functions
export const addTracking = (trackingData: Partial<SeguimientoEstadoPlanta>): SeguimientoEstadoPlanta => {
  const seguimientos = JSON.parse(localStorage.getItem("ecobox_seguimientos") || "[]");
  
  const newTracking: SeguimientoEstadoPlanta = {
    idSeguimiento: seguimientos.length + 1,
    idPlanta: trackingData.idPlanta!,
    idUsuario: trackingData.idUsuario!,
    estadoDescripcion: trackingData.estadoDescripcion!,
    foto: trackingData.foto,
    observaciones: trackingData.observaciones,
    fechaRegistro: new Date(),
  };
  
  seguimientos.push(newTracking);
  localStorage.setItem("ecobox_seguimientos", JSON.stringify(seguimientos));
  return newTracking;
};

export const getTrackingHistory = (plantId: number): SeguimientoEstadoPlanta[] => {
  initializeData();
  const seguimientos = JSON.parse(localStorage.getItem("ecobox_seguimientos") || "[]");
  return seguimientos
    .filter((s: SeguimientoEstadoPlanta) => s.idPlanta === plantId)
    .sort((a: SeguimientoEstadoPlanta, b: SeguimientoEstadoPlanta) => 
      new Date(b.fechaRegistro).getTime() - new Date(a.fechaRegistro).getTime()
    );
};

// Measurements functions
export const getMeasurementsForPlant = (plantId: number, sensorType?: number): Medicion[] => {
  initializeData();
  const mediciones = JSON.parse(localStorage.getItem("ecobox_mediciones") || "[]");
  const sensores = JSON.parse(localStorage.getItem("ecobox_sensores") || "[]");
  
  const plantSensors = sensores.filter((s: any) => s.idPlanta === plantId);
  let sensorIds = plantSensors.map((s: any) => s.idSensor);
  
  if (sensorType) {
    sensorIds = plantSensors
      .filter((s: any) => s.idTipoSensor === sensorType)
      .map((s: any) => s.idSensor);
  }
  
  return mediciones
    .filter((m: Medicion) => sensorIds.includes(m.idSensor))
    .sort((a: Medicion, b: Medicion) => 
      new Date(b.fechaMedicion).getTime() - new Date(a.fechaMedicion).getTime()
    );
};