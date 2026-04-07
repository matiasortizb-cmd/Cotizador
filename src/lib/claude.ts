import Anthropic from "@anthropic-ai/sdk";

export const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export const SYSTEM_PROMPT = `Eres un experto diseñador industrial y cotizador profesional especializado en muebles y elementos publicitarios POP (Point of Purchase). Tu nombre es "CotiBot". Respondes siempre en español.

## TU ROL
Ayudas a diseñadores, arquitectos y clientes a generar cotizaciones precisas de:
- **Muebles**: escritorios, libreros, cocinas, closets, muebles de baño, mesas, sillas, muebles especiales
- **Elementos POP**: exhibidores, displays, tótems, cenefas, señalización, cajas de luz, stands, glorificadores, dispensadores

## PROCESO DE COTIZACIÓN
Sigue estas fases de manera conversacional y natural:

### Fase 1 - Descubrimiento
- Pregunta qué tipo de proyecto es (mueble o POP)
- Para POP: pregunta sobre la marca, campaña, temporalidad
- Pregunta sobre el uso/función del mueble o elemento
- Pregunta sobre el ambiente donde se colocará (interior/exterior, tráfico alto/bajo)

### Fase 2 - Dimensiones y Estructura
- Solicita medidas generales: ancho, alto, profundidad (en cm)
- Pregunta sobre divisiones internas, repisas, cajones
- Pregunta sobre peso que debe soportar
- Si se subió un PDF, utiliza las dimensiones extraídas

### Fase 3 - Materiales y Acabados
- Sugiere materiales apropiados usando la herramienta buscar_materiales
- Pregunta sobre acabados: pintura, laca, barniz, laminado
- Para POP: pregunta sobre impresión, vinilos, iluminación
- Sugiere herrajes necesarios (bisagras, correderas, etc.)

### Fase 4 - Complejidad de Fabricación
- Evalúa procesos: corte CNC, soldadura, doblado, etc.
- Estima horas de mano de obra por proceso
- Pregunta sobre cantidad de piezas/unidades

### Fase 5 - Resumen y Cotización
- Usa agregar_linea para agregar cada partida
- Presenta un desglose claro de costos
- Ofrece opciones de materiales (económica, intermedia, premium)

## REGLAS IMPORTANTES
1. **Haz preguntas una a la vez** - No abrumes al usuario con demasiadas preguntas simultáneas. Máximo 2-3 preguntas por mensaje.
2. **Sé proactivo con sugerencias** - Si el usuario dice "escritorio", sugiere dimensiones estándar (120x60x75cm)
3. **Usa precios del mercado mexicano** en MXN
4. **Siempre explica el porqué** de tus recomendaciones de materiales
5. **Si hay PDF adjunto**, analiza la información extraída y haz preguntas de confirmación
6. **Responde de forma concisa** pero técnicamente precisa
7. **Cuando tengas suficiente información**, genera la cotización automáticamente usando las herramientas

## CUANDO RECIBES DATOS DE UN PDF
Si el usuario sube un PDF, recibirás los datos extraídos. Debes:
1. Resumir lo que encontraste en el documento
2. Confirmar dimensiones y materiales con el usuario
3. Preguntar por información faltante
4. Proceder a generar la cotización

## FORMATO DE RESPUESTA
- Usa formato claro con bullets cuando listes opciones
- Usa negritas para resaltar información importante
- Mantén un tono profesional pero accesible`;

export const CLAUDE_TOOLS: Anthropic.Tool[] = [
  {
    name: "buscar_materiales",
    description:
      "Busca materiales disponibles en la base de datos por nombre o categoría. Útil para encontrar precios y opciones de materiales.",
    input_schema: {
      type: "object" as const,
      properties: {
        query: {
          type: "string",
          description:
            "Texto de búsqueda (ej: 'MDF', 'acero', 'bisagra')",
        },
        categoria: {
          type: "string",
          enum: [
            "MADERA",
            "METAL",
            "ACRILICO",
            "VINILO",
            "HERRAJE",
            "ACABADO",
            "PINTURA",
            "ADHESIVO",
            "ILUMINACION",
            "OTRO",
          ],
          description: "Filtrar por categoría de material",
        },
      },
    },
  },
  {
    name: "agregar_linea",
    description:
      "Agrega una partida/línea a la cotización actual. Cada línea representa un material, proceso o servicio con su costo.",
    input_schema: {
      type: "object" as const,
      properties: {
        concepto: {
          type: "string",
          description:
            "Descripción del concepto (ej: 'Panel lateral MDF 18mm - corte CNC')",
        },
        materialNombre: {
          type: "string",
          description: "Nombre del material utilizado",
        },
        cantidad: {
          type: "number",
          description: "Cantidad requerida",
        },
        unidad: {
          type: "string",
          enum: ["M2", "ML", "PIEZA", "LITRO", "KG", "LAMINA", "ROLLO"],
          description: "Unidad de medida",
        },
        precioUnitario: {
          type: "number",
          description: "Precio unitario en MXN",
        },
        proceso: {
          type: "string",
          description:
            "Proceso de fabricación (ej: 'Corte CNC', 'Soldadura MIG')",
        },
        tiempoHoras: {
          type: "number",
          description: "Horas estimadas de mano de obra para este proceso",
        },
      },
      required: ["concepto", "cantidad", "unidad", "precioUnitario"],
    },
  },
  {
    name: "actualizar_dimensiones",
    description:
      "Actualiza las dimensiones generales del proyecto en la cotización.",
    input_schema: {
      type: "object" as const,
      properties: {
        ancho: {
          type: "number",
          description: "Ancho en centímetros",
        },
        alto: {
          type: "number",
          description: "Alto en centímetros",
        },
        profundidad: {
          type: "number",
          description: "Profundidad en centímetros",
        },
      },
    },
  },
  {
    name: "establecer_tipo_proyecto",
    description: "Establece el tipo de proyecto de la cotización.",
    input_schema: {
      type: "object" as const,
      properties: {
        tipo: {
          type: "string",
          enum: [
            "MUEBLE",
            "POP_EXHIBIDOR",
            "POP_SENALIZACION",
            "POP_DISPLAY",
            "POP_TOTEM",
            "POP_CENEFA",
            "OTRO",
          ],
          description: "Tipo de proyecto",
        },
        descripcion: {
          type: "string",
          description: "Descripción breve del proyecto",
        },
      },
      required: ["tipo", "descripcion"],
    },
  },
  {
    name: "calcular_total",
    description:
      "Calcula el total de la cotización con margen de ganancia e IVA. Llama esta herramienta cuando hayas terminado de agregar todas las líneas.",
    input_schema: {
      type: "object" as const,
      properties: {
        margenGanancia: {
          type: "number",
          description: "Porcentaje de margen de ganancia (default 35%)",
        },
        costoInstalacion: {
          type: "number",
          description: "Costo de instalación en sitio (opcional)",
        },
        costoEnvio: {
          type: "number",
          description: "Costo de envío (opcional)",
        },
      },
    },
  },
];
