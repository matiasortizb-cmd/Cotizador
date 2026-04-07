export interface MensajeChat {
  id: string;
  rol: "user" | "assistant";
  contenido: string;
  timestamp: string;
  archivoPDF?: {
    nombre: string;
    datosExtraidos?: DatosExtraidosPDF;
  };
}

export interface DatosExtraidosPDF {
  dimensiones?: {
    ancho?: number;
    alto?: number;
    profundidad?: number;
    unidad?: string;
  };
  materiales?: string[];
  acabados?: string[];
  especificaciones?: string[];
  cantidades?: { item: string; cantidad: number }[];
  textoOriginal?: string;
}

export interface ToolCall {
  name: string;
  input: Record<string, unknown>;
}

export interface ChatRequest {
  mensajes: { rol: "user" | "assistant"; contenido: string }[];
  cotizacionActual?: Record<string, unknown>;
  datosExtraidos?: DatosExtraidosPDF;
}
