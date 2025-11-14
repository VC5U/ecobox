// Types for EcoBox Smart Nature App

export interface Usuario {
  idUsuario: number;
  nombre: string;
  email: string;
  password?: string;
  fotoPerfil?: string;
  fechaRegistro: Date;
  ultimoAcceso?: Date;
}

export interface Familia {
  idFamilia: number;
  nombre: string;
  descripcion?: string;
  codigoInvitacion: string;
  fechaCreacion: Date;
}

export interface FamiliaUsuario {
  idFamiliaUsuario: number;
  idFamilia: number;
  idUsuario: number;
  idRol: number;
  fechaUnion: Date;
  rol?: Rol;
  usuario?: Usuario;
}

export interface Rol {
  idRol: number;
  nombreRol: string;
  descripcion?: string;
}

export interface TipoPlanta {
  idTipoPlanta: number;
  nombre: string;
  descripcion?: string;
  cuidadosBasicos?: string;
}

export interface Planta {
  idPlanta: number;
  idFamilia: number;
  idTipoPlanta: number;
  nombre: string;
  descripcion?: string;
  foto?: string;
  estado: 'saludable' | 'necesita_atencion' | 'critico';
  fechaCreacion: Date;
  tipoPlanta?: TipoPlanta;
}

export interface TipoSensor {
  idTipoSensor: number;
  nombre: string;
  unidadMedida: string;
}

export interface EstadoSensor {
  idEstadoSensor: number;
  estado: string;
}

export interface Sensor {
  idSensor: number;
  idPlanta: number;
  idTipoSensor: number;
  idEstadoSensor: number;
  macAddress: string;
  nombrePersonalizado?: string;
  fechaInstalacion: Date;
  ultimaComunicacion?: Date;
  tipoSensor?: TipoSensor;
  estadoSensor?: EstadoSensor;
}

export interface Medicion {
  idMedicion: number;
  idSensor: number;
  valor: number;
  fechaMedicion: Date;
  sensor?: Sensor;
}

export interface Configuracion {
  idConfiguracion: number;
  idPlanta: number;
  humedadObjetivo?: number;
  tempMin?: number;
  tempMax?: number;
  alertaHumedadBaja?: boolean;
  alertaHumedadAlta?: boolean;
  alertaTempBaja?: boolean;
  alertaTempAlta?: boolean;
}

export interface Riego {
  idRiego: number;
  idPlanta: number;
  cantidad?: number;
  duracion?: number;
  tipoRiego: 'manual' | 'automatico';
  fechaRiego: Date;
  idUsuario?: number;
}

export interface PrediccionIA {
  idPrediccion: number;
  idMedicion: number;
  probabilidadRiego: number;
  recomendacion: string;
  fechaPrediccion: Date;
}

export interface Notificacion {
  idNotificacion: number;
  idUsuario: number;
  mensaje: string;
  tipo: string;
  prioridad: 'baja' | 'media' | 'alta';
  estado: 'no_leida' | 'leida';
  fechaEnvio: Date;
}

export interface SeguimientoEstadoPlanta {
  idSeguimiento: number;
  idPlanta: number;
  idUsuario: number;
  estadoDescripcion: string;
  foto?: string;
  observaciones?: string;
  fechaRegistro: Date;
}

export interface LogSistema {
  idLog: number;
  evento: string;
  detalles?: string;
  fechaEvento: Date;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: Usuario | null;
  currentFamily: Familia | null;
}
