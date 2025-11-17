
  # EcoBox Smart Nature Flow

  This is a code bundle for EcoBox Smart Nature Flow. The original project is available at https://www.figma.com/design/eb4Ug6PSfl3cFAQGQZuS9B/EcoBox-Smart-Nature-Flow.

  ## Running the code

  Run `npm i` to install the dependencies.

  Run `npm run dev` to start the development server.
  # 🌱 EcoBox - Sistema IoT de Monitoreo de Plantas

**Sistema inteligente de monitoreo y cuidado de plantas mediante sensores IoT y aplicación móvil**

## 🚀 Visión del Proyecto
Desarrollar un ecosistema integral que combine hardware IoT y software para revolucionar el cuidado de plantas mediante monitoreo en tiempo real, riego predictivo y recomendaciones inteligentes.

## 🎯 Objetivos SMART
1. **Específico**: Implementar sistema de monitoreo con 4 sensores (humedad, temperatura, luz, humedad suelo)
2. **Medible**: Lograr 95% de precisión en lecturas vs métodos tradicionales
3. **Alcanzable**: Completar MVP funcional en 8 semanas con componentes disponibles
4. **Relevante**: Resolver problema de cuidado inconsistente de plantas en interiores
5. **Temporal**: Entregar primera versión funcional para testing en 30 días

## 🛠️ Arquitectura del Sistema
EcoBox Architecture:
┌─────────────┐ ┌─────────────┐ ┌─────────────┐
│ Hardware │ -> │ Edge │ -> │ Cloud & │
│ Sensors │ │ Processing │ │ Mobile App │
│ ESP32 │ │ (ESP32) │ │ (Flutter) │
└─────────────┘ └─────────────┘ └─────────────┘

## 📋 Características Principales
### 🔌 Hardware
- Monitoreo en tiempo real con sensores DHT22, higrómetro, LDR
- Control automático de riego mediante relé y bomba de agua
- Procesador ESP32 con WiFi integrado

### 📱 Software
- Dashboard en tiempo real
- Alertas inteligentes
- Histórico de datos
- Control manual/automático

## 🚀 Instalación y Configuración

### Prerrequisitos
- Arduino IDE 2.0+
- Board ESP32 instalada
- Git

### Configuración Inicial
```bash
git clone https://github.com/tuusuario/EcoBox-IoT.git
cd EcoBox-IoT
# Abrir Arduino IDE con archivos en /firmware