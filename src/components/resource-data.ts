import { Activity, ScanLine, ShieldCheck } from "lucide-react";

export const resourceItems = [
  {
    id: "scanner", path: "/scanner", label: "Scanner", icon: ScanLine,
    menuDescription: "Análisis del equipo",
    eyebrow: "Análisis de equipo", title: "Scanner",
    description: "Prepara el análisis de tu equipo antes de participar en una partida.",
    tags: ["Análisis del equipo", "Windows", "Guía de uso"],
    product: "KellerSS", caption: "Interfaz de análisis",
    steps: ["Descarga el scanner desde el enlace disponible.", "Comprueba el origen del archivo y revisa los permisos solicitados.", "Abre la herramienta y espera a que termine el análisis.", "Comparte una captura completa y legible en el hilo de tu partida."],
  },
  {
    id: "anticheat", path: "/anticheat", label: "Anticheat", icon: ShieldCheck,
    menuDescription: "Protección de partida",
    eyebrow: "Protección durante la partida", title: "Anticheat",
    description: "Consulta cómo preparar la protección de tu sesión de juego.",
    tags: ["Protección en sesión", "Emuladores", "Guía de uso"],
    product: "KellerGuard", caption: "Interfaz de protección",
    steps: ["Descarga el anticheat desde el enlace disponible.", "Comprueba el origen del archivo y los permisos que solicita.", "Abre la herramienta siguiendo las indicaciones del mediador.", "Mantén la protección activa durante la partida si así se solicita."],
  },
  {
    id: "servicios", path: "/servicios", label: "Servicios", icon: Activity,
    menuDescription: "Preparación de Windows",
    eyebrow: "Preparación del sistema", title: "Activador de servicios",
    description: "Consulta los pasos para preparar los servicios de Windows antes del análisis.",
    tags: ["Windows", "Preparación del sistema", "Guía de uso"],
    product: "KellerServices", caption: "Interfaz de servicios",
    steps: ["Descarga el activador desde el enlace disponible.", "Verifica el origen del archivo y revisa los cambios que solicita.", "Sigue las indicaciones del mediador para preparar el sistema.", "Guarda tu trabajo y reinicia la PC al finalizar."],
    systemItems: ["PcaSvc", "PlugPlay", "DPS", "DiagTrack", "SysMain", "Sysmon", "EventLog", "Firewall", "TPM", "Secure Boot"],
  },
] as const;

export type ResourceId = typeof resourceItems[number]["id"];
export type ResourceItem = typeof resourceItems[number];
