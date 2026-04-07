import { Material, CategoriaMaterial } from "@/types/cotizacion";

let counter = 0;
function genId(): string {
  return `mat_${++counter}`;
}

export const MATERIALES_DB: Material[] = [
  // ═══════════════════════════════════════════
  // MADERAS
  // ═══════════════════════════════════════════
  { id: genId(), nombre: "MDF 3mm", descripcion: "Tablero de fibra de densidad media 3mm", categoria: "MADERA", subcategoria: "MDF", unidad: "LAMINA", precioUnitario: 280, espesor: 3, activo: true },
  { id: genId(), nombre: "MDF 6mm", descripcion: "Tablero de fibra de densidad media 6mm", categoria: "MADERA", subcategoria: "MDF", unidad: "LAMINA", precioUnitario: 380, espesor: 6, activo: true },
  { id: genId(), nombre: "MDF 9mm", descripcion: "Tablero de fibra de densidad media 9mm", categoria: "MADERA", subcategoria: "MDF", unidad: "LAMINA", precioUnitario: 480, espesor: 9, activo: true },
  { id: genId(), nombre: "MDF 12mm", descripcion: "Tablero de fibra de densidad media 12mm", categoria: "MADERA", subcategoria: "MDF", unidad: "LAMINA", precioUnitario: 580, espesor: 12, activo: true },
  { id: genId(), nombre: "MDF 15mm", descripcion: "Tablero de fibra de densidad media 15mm", categoria: "MADERA", subcategoria: "MDF", unidad: "LAMINA", precioUnitario: 680, espesor: 15, activo: true },
  { id: genId(), nombre: "MDF 18mm", descripcion: "Tablero de fibra de densidad media 18mm", categoria: "MADERA", subcategoria: "MDF", unidad: "LAMINA", precioUnitario: 780, espesor: 18, activo: true },
  { id: genId(), nombre: "Triplay Pino 18mm", descripcion: "Triplay de pino 18mm (4x8 pies)", categoria: "MADERA", subcategoria: "Triplay", unidad: "LAMINA", precioUnitario: 950, espesor: 18, activo: true },
  { id: genId(), nombre: "Triplay Birch 18mm", descripcion: "Triplay de abedul báltico 18mm", categoria: "MADERA", subcategoria: "Triplay", unidad: "LAMINA", precioUnitario: 1800, espesor: 18, activo: true },
  { id: genId(), nombre: "Melamina Blanca 16mm", descripcion: "Tablero de melamina blanca 16mm", categoria: "MADERA", subcategoria: "Melamina", unidad: "LAMINA", precioUnitario: 750, espesor: 16, activo: true },
  { id: genId(), nombre: "Melamina Color 16mm", descripcion: "Tablero de melamina color (varios) 16mm", categoria: "MADERA", subcategoria: "Melamina", unidad: "LAMINA", precioUnitario: 850, espesor: 16, colores: ["Nogal", "Encino", "Maple", "Wenge", "Gris", "Negro"], activo: true },
  { id: genId(), nombre: "Madera Pino", descripcion: "Madera maciza de pino primera", categoria: "MADERA", subcategoria: "Maciza", unidad: "M2", precioUnitario: 450, activo: true },
  { id: genId(), nombre: "Madera Encino", descripcion: "Madera maciza de encino", categoria: "MADERA", subcategoria: "Maciza", unidad: "M2", precioUnitario: 1200, activo: true },
  { id: genId(), nombre: "Madera Tzalam", descripcion: "Madera maciza de tzalam", categoria: "MADERA", subcategoria: "Maciza", unidad: "M2", precioUnitario: 1400, activo: true },
  { id: genId(), nombre: "Madera Parota", descripcion: "Madera maciza de parota/huanacaxtle", categoria: "MADERA", subcategoria: "Maciza", unidad: "M2", precioUnitario: 1600, activo: true },
  { id: genId(), nombre: "Aglomerado 16mm", descripcion: "Tablero aglomerado 16mm", categoria: "MADERA", subcategoria: "Aglomerado", unidad: "LAMINA", precioUnitario: 420, espesor: 16, activo: true },
  { id: genId(), nombre: "OSB 11mm", descripcion: "Tablero OSB 11mm", categoria: "MADERA", subcategoria: "OSB", unidad: "LAMINA", precioUnitario: 380, espesor: 11, activo: true },

  // ═══════════════════════════════════════════
  // METALES
  // ═══════════════════════════════════════════
  { id: genId(), nombre: "Acero Inoxidable Cal. 18", descripcion: "Lámina de acero inoxidable calibre 18 (304)", categoria: "METAL", subcategoria: "Acero Inoxidable", unidad: "M2", precioUnitario: 1800, activo: true },
  { id: genId(), nombre: "Acero Inoxidable Cal. 20", descripcion: "Lámina de acero inoxidable calibre 20 (304)", categoria: "METAL", subcategoria: "Acero Inoxidable", unidad: "M2", precioUnitario: 1400, activo: true },
  { id: genId(), nombre: "PTR 1\" Cal. 18", descripcion: "Perfil tubular rectangular 1\" calibre 18", categoria: "METAL", subcategoria: "PTR", unidad: "ML", precioUnitario: 85, activo: true },
  { id: genId(), nombre: "PTR 2\" Cal. 14", descripcion: "Perfil tubular rectangular 2\" calibre 14", categoria: "METAL", subcategoria: "PTR", unidad: "ML", precioUnitario: 160, activo: true },
  { id: genId(), nombre: "PTR 3\" Cal. 14", descripcion: "Perfil tubular rectangular 3\" calibre 14", categoria: "METAL", subcategoria: "PTR", unidad: "ML", precioUnitario: 220, activo: true },
  { id: genId(), nombre: "Perfil Tubular Redondo 1\"", descripcion: "Tubo redondo 1\" calibre 18", categoria: "METAL", subcategoria: "Tubular", unidad: "ML", precioUnitario: 70, activo: true },
  { id: genId(), nombre: "Solera 1\" x 3/16\"", descripcion: "Solera de acero 1\" x 3/16\"", categoria: "METAL", subcategoria: "Solera", unidad: "ML", precioUnitario: 45, activo: true },
  { id: genId(), nombre: "Lámina Galvanizada Cal. 22", descripcion: "Lámina galvanizada calibre 22", categoria: "METAL", subcategoria: "Galvanizada", unidad: "M2", precioUnitario: 350, activo: true },
  { id: genId(), nombre: "Lámina Cold Rolled Cal. 20", descripcion: "Lámina cold rolled calibre 20", categoria: "METAL", subcategoria: "Cold Rolled", unidad: "M2", precioUnitario: 420, activo: true },
  { id: genId(), nombre: "Aluminio Perfil Estructural", descripcion: "Perfil de aluminio estructural", categoria: "METAL", subcategoria: "Aluminio", unidad: "ML", precioUnitario: 180, activo: true },
  { id: genId(), nombre: "Aluminio Lámina 1mm", descripcion: "Lámina de aluminio 1mm", categoria: "METAL", subcategoria: "Aluminio", unidad: "M2", precioUnitario: 650, activo: true },

  // ═══════════════════════════════════════════
  // ACRÍLICOS
  // ═══════════════════════════════════════════
  { id: genId(), nombre: "Acrílico Transparente 3mm", descripcion: "Lámina acrílica transparente 3mm", categoria: "ACRILICO", subcategoria: "Transparente", unidad: "M2", precioUnitario: 850, espesor: 3, activo: true },
  { id: genId(), nombre: "Acrílico Transparente 6mm", descripcion: "Lámina acrílica transparente 6mm", categoria: "ACRILICO", subcategoria: "Transparente", unidad: "M2", precioUnitario: 1500, espesor: 6, activo: true },
  { id: genId(), nombre: "Acrílico Opal 3mm", descripcion: "Lámina acrílica opal (difusor) 3mm", categoria: "ACRILICO", subcategoria: "Opal", unidad: "M2", precioUnitario: 900, espesor: 3, activo: true },
  { id: genId(), nombre: "Acrílico Color Sólido 3mm", descripcion: "Lámina acrílica color sólido 3mm", categoria: "ACRILICO", subcategoria: "Color", unidad: "M2", precioUnitario: 950, espesor: 3, colores: ["Blanco", "Negro", "Rojo", "Azul", "Amarillo"], activo: true },
  { id: genId(), nombre: "Acrílico Espejo", descripcion: "Lámina acrílica tipo espejo", categoria: "ACRILICO", subcategoria: "Espejo", unidad: "M2", precioUnitario: 1200, espesor: 3, activo: true },

  // ═══════════════════════════════════════════
  // VINILOS
  // ═══════════════════════════════════════════
  { id: genId(), nombre: "Vinil Adhesivo Corte", descripcion: "Vinil adhesivo para corte (Oracal/similar)", categoria: "VINILO", subcategoria: "Corte", unidad: "ML", precioUnitario: 65, activo: true },
  { id: genId(), nombre: "Vinil Impresión Eco-solvente", descripcion: "Vinil para impresión eco-solvente", categoria: "VINILO", subcategoria: "Impresión", unidad: "M2", precioUnitario: 180, activo: true },
  { id: genId(), nombre: "Vinil Impresión + Laminado", descripcion: "Vinil impreso con laminado de protección", categoria: "VINILO", subcategoria: "Impresión", unidad: "M2", precioUnitario: 280, activo: true },
  { id: genId(), nombre: "Lona Front 13oz", descripcion: "Lona frontlight 13oz para impresión", categoria: "VINILO", subcategoria: "Lona", unidad: "M2", precioUnitario: 120, activo: true },
  { id: genId(), nombre: "Lona Backlight", descripcion: "Lona backlight para cajas de luz", categoria: "VINILO", subcategoria: "Lona", unidad: "M2", precioUnitario: 180, activo: true },

  // ═══════════════════════════════════════════
  // HERRAJES
  // ═══════════════════════════════════════════
  { id: genId(), nombre: "Bisagra de Cazoleta 35mm", descripcion: "Bisagra de cazoleta 35mm cierre suave", categoria: "HERRAJE", subcategoria: "Bisagras", unidad: "PIEZA", precioUnitario: 45, activo: true },
  { id: genId(), nombre: "Bisagra de Piano", descripcion: "Bisagra tipo piano (por metro)", categoria: "HERRAJE", subcategoria: "Bisagras", unidad: "ML", precioUnitario: 120, activo: true },
  { id: genId(), nombre: "Corredera Telescópica 35cm", descripcion: "Corredera telescópica de extensión total 35cm", categoria: "HERRAJE", subcategoria: "Correderas", unidad: "PIEZA", precioUnitario: 180, activo: true },
  { id: genId(), nombre: "Corredera Telescópica 45cm", descripcion: "Corredera telescópica de extensión total 45cm", categoria: "HERRAJE", subcategoria: "Correderas", unidad: "PIEZA", precioUnitario: 220, activo: true },
  { id: genId(), nombre: "Corredera Telescópica 55cm", descripcion: "Corredera telescópica de extensión total 55cm", categoria: "HERRAJE", subcategoria: "Correderas", unidad: "PIEZA", precioUnitario: 260, activo: true },
  { id: genId(), nombre: "Cerradura de Cilindro", descripcion: "Cerradura de cilindro para mueble", categoria: "HERRAJE", subcategoria: "Cerraduras", unidad: "PIEZA", precioUnitario: 85, activo: true },
  { id: genId(), nombre: "Nivelador M8", descripcion: "Nivelador roscado M8 para mueble", categoria: "HERRAJE", subcategoria: "Niveladores", unidad: "PIEZA", precioUnitario: 12, activo: true },
  { id: genId(), nombre: "Jaladera Tubular 128mm", descripcion: "Jaladera tubular acero inox 128mm", categoria: "HERRAJE", subcategoria: "Jaladeras", unidad: "PIEZA", precioUnitario: 65, activo: true },
  { id: genId(), nombre: "Jaladera Embutida", descripcion: "Jaladera embutida de aluminio", categoria: "HERRAJE", subcategoria: "Jaladeras", unidad: "PIEZA", precioUnitario: 95, activo: true },
  { id: genId(), nombre: "Minifix + Perno", descripcion: "Conector minifix con perno", categoria: "HERRAJE", subcategoria: "Conectores", unidad: "PIEZA", precioUnitario: 18, activo: true },
  { id: genId(), nombre: "Tornillo Confirmat 7x50", descripcion: "Tornillo confirmat 7x50mm", categoria: "HERRAJE", subcategoria: "Tornillería", unidad: "PIEZA", precioUnitario: 1.5, activo: true },
  { id: genId(), nombre: "Pistón de Gas para Puerta", descripcion: "Pistón de gas para puertas abatibles", categoria: "HERRAJE", subcategoria: "Pistones", unidad: "PIEZA", precioUnitario: 150, activo: true },
  { id: genId(), nombre: "Riel Inferior para Puerta Corrediza", descripcion: "Riel de aluminio inferior para puerta corrediza", categoria: "HERRAJE", subcategoria: "Rieles", unidad: "ML", precioUnitario: 180, activo: true },

  // ═══════════════════════════════════════════
  // ACABADOS
  // ═══════════════════════════════════════════
  { id: genId(), nombre: "Pintura Electrostática", descripcion: "Pintura electrostática en polvo (por m²)", categoria: "ACABADO", subcategoria: "Electrostática", unidad: "M2", precioUnitario: 250, colores: ["Blanco", "Negro", "Gris", "RAL personalizado"], activo: true },
  { id: genId(), nombre: "Laca Automotriz", descripcion: "Pintura laca automotriz alto brillo", categoria: "ACABADO", subcategoria: "Laca", unidad: "M2", precioUnitario: 450, activo: true },
  { id: genId(), nombre: "Laca Automotriz Mate", descripcion: "Pintura laca automotriz acabado mate", categoria: "ACABADO", subcategoria: "Laca", unidad: "M2", precioUnitario: 480, activo: true },
  { id: genId(), nombre: "Barniz Poliuretano", descripcion: "Barniz poliuretano para madera", categoria: "ACABADO", subcategoria: "Barniz", unidad: "LITRO", precioUnitario: 350, activo: true },
  { id: genId(), nombre: "Sellador para Madera", descripcion: "Sellador nitrocelulosa para madera", categoria: "ACABADO", subcategoria: "Sellador", unidad: "LITRO", precioUnitario: 180, activo: true },
  { id: genId(), nombre: "Chapacinta PVC 22mm", descripcion: "Chapacinta PVC 22mm x 0.45mm (rollo 100m)", categoria: "ACABADO", subcategoria: "Chapacinta", unidad: "ML", precioUnitario: 8, activo: true },
  { id: genId(), nombre: "Chapacinta PVC 42mm", descripcion: "Chapacinta PVC 42mm x 2mm", categoria: "ACABADO", subcategoria: "Chapacinta", unidad: "ML", precioUnitario: 18, activo: true },
  { id: genId(), nombre: "Laminado HPL", descripcion: "Laminado de alta presión (Formica/Wilson Art)", categoria: "ACABADO", subcategoria: "HPL", unidad: "M2", precioUnitario: 550, activo: true },
  { id: genId(), nombre: "Chapa Natural de Madera", descripcion: "Chapa de madera natural (encino, nogal)", categoria: "ACABADO", subcategoria: "Chapa", unidad: "M2", precioUnitario: 380, activo: true },

  // ═══════════════════════════════════════════
  // ILUMINACIÓN
  // ═══════════════════════════════════════════
  { id: genId(), nombre: "Tira LED 12V Blanco Frío", descripcion: "Tira LED 12V 60 LEDs/m blanco frío", categoria: "ILUMINACION", subcategoria: "Tira LED", unidad: "ML", precioUnitario: 65, activo: true },
  { id: genId(), nombre: "Tira LED 12V Blanco Cálido", descripcion: "Tira LED 12V 60 LEDs/m blanco cálido", categoria: "ILUMINACION", subcategoria: "Tira LED", unidad: "ML", precioUnitario: 65, activo: true },
  { id: genId(), nombre: "Tira LED RGB", descripcion: "Tira LED RGB 12V 60 LEDs/m con control", categoria: "ILUMINACION", subcategoria: "Tira LED", unidad: "ML", precioUnitario: 120, activo: true },
  { id: genId(), nombre: "Perfil Aluminio para LED", descripcion: "Perfil de aluminio empotrable con difusor para tira LED", categoria: "ILUMINACION", subcategoria: "Perfil LED", unidad: "ML", precioUnitario: 95, activo: true },
  { id: genId(), nombre: "Fuente de Poder LED 12V 5A", descripcion: "Fuente de poder 12V 5A (60W)", categoria: "ILUMINACION", subcategoria: "Fuente", unidad: "PIEZA", precioUnitario: 180, activo: true },
  { id: genId(), nombre: "Spot LED Empotrable", descripcion: "Spot LED empotrable 5W luz cálida", categoria: "ILUMINACION", subcategoria: "Spot", unidad: "PIEZA", precioUnitario: 120, activo: true },

  // ═══════════════════════════════════════════
  // ADHESIVOS Y OTROS
  // ═══════════════════════════════════════════
  { id: genId(), nombre: "Pegamento PVA (Resistol)", descripcion: "Pegamento blanco PVA para madera", categoria: "ADHESIVO", subcategoria: "PVA", unidad: "LITRO", precioUnitario: 85, activo: true },
  { id: genId(), nombre: "Pegamento de Contacto", descripcion: "Pegamento de contacto para laminados", categoria: "ADHESIVO", subcategoria: "Contacto", unidad: "LITRO", precioUnitario: 180, activo: true },
  { id: genId(), nombre: "Silicón Transparente", descripcion: "Silicón transparente para sellado", categoria: "ADHESIVO", subcategoria: "Silicón", unidad: "PIEZA", precioUnitario: 65, activo: true },
];

// Tarifas de mano de obra por proceso (MXN/hora)
export const TARIFAS_MANO_OBRA: Record<string, number> = {
  "Corte CNC": 450,
  "Corte Sierra": 200,
  "Corte Láser": 550,
  "Soldadura MIG": 350,
  "Soldadura TIG": 450,
  "Carpintería General": 250,
  "Ebanistería": 400,
  "Laminado/Enchapado": 300,
  "Pintura/Acabado": 280,
  "Tapicería": 300,
  "Instalación Eléctrica (LED)": 350,
  "Armado/Ensamble": 200,
  "Instalación en Sitio": 350,
  "Diseño/Ingeniería": 500,
  "Impresión Gran Formato": 300,
  "Corte de Vinil": 250,
  "Doblado de Metal": 350,
  "Pulido/Desbaste": 250,
};

export function buscarMateriales(
  query?: string,
  categoria?: CategoriaMaterial
): Material[] {
  let resultados = MATERIALES_DB.filter((m) => m.activo);

  if (categoria) {
    resultados = resultados.filter((m) => m.categoria === categoria);
  }

  if (query) {
    const q = query.toLowerCase();
    resultados = resultados.filter(
      (m) =>
        m.nombre.toLowerCase().includes(q) ||
        m.descripcion?.toLowerCase().includes(q) ||
        m.subcategoria?.toLowerCase().includes(q)
    );
  }

  return resultados;
}

export function obtenerMaterial(id: string): Material | undefined {
  return MATERIALES_DB.find((m) => m.id === id);
}

export function obtenerTarifaManoObra(proceso: string): number {
  return TARIFAS_MANO_OBRA[proceso] || 250; // default 250/hr
}
