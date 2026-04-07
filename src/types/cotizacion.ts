export type TipoProyecto =
  | "MUEBLE"
  | "POP_EXHIBIDOR"
  | "POP_SENALIZACION"
  | "POP_DISPLAY"
  | "POP_TOTEM"
  | "POP_CENEFA"
  | "OTRO";

export type EstadoCotizacion =
  | "BORRADOR"
  | "ENVIADA"
  | "APROBADA"
  | "RECHAZADA"
  | "EN_PRODUCCION";

export type CategoriaMaterial =
  | "MADERA"
  | "METAL"
  | "ACRILICO"
  | "VINILO"
  | "HERRAJE"
  | "ACABADO"
  | "PINTURA"
  | "ADHESIVO"
  | "ILUMINACION"
  | "OTRO";

export type UnidadMedida =
  | "M2"
  | "ML"
  | "PIEZA"
  | "LITRO"
  | "KG"
  | "LAMINA"
  | "ROLLO";

export interface Material {
  id: string;
  nombre: string;
  descripcion?: string;
  categoria: CategoriaMaterial;
  subcategoria?: string;
  unidad: UnidadMedida;
  precioUnitario: number;
  proveedor?: string;
  espesor?: number;
  colores?: string[];
  activo: boolean;
}

export interface LineaCotizacion {
  id: string;
  concepto: string;
  materialId?: string;
  materialNombre?: string;
  cantidad: number;
  unidad: UnidadMedida;
  precioUnitario: number;
  subtotal: number;
  proceso?: string;
  tiempoHoras?: number;
  costoManoObra?: number;
}

export interface Cotizacion {
  id: string;
  folio: string;
  cliente: string;
  empresa?: string;
  tipoProyecto: TipoProyecto;
  descripcion: string;
  estado: EstadoCotizacion;
  ancho?: number;
  alto?: number;
  profundidad?: number;
  lineas: LineaCotizacion[];
  subtotal: number;
  margenGanancia: number;
  costoInstalacion?: number;
  costoEnvio?: number;
  iva: number;
  total: number;
  tiempoProduccion?: number;
  notas?: string;
  createdAt: string;
}

export interface ResumenCotizacion {
  subtotalMateriales: number;
  subtotalManoObra: number;
  subtotalDirecto: number;
  montoMargen: number;
  costoInstalacion: number;
  costoEnvio: number;
  subtotalAntesIVA: number;
  montoIVA: number;
  total: number;
}
