// eslint-disable-next-line @typescript-eslint/no-require-imports
const pdfParse = require("pdf-parse");
import { anthropic } from "./claude";
import { DatosExtraidosPDF } from "@/types/chat";

const PDF_EXTRACTION_PROMPT = `Analiza el siguiente texto extraído de un documento PDF técnico (puede ser un plano, ficha técnica, lista de materiales o especificaciones de un mueble o elemento publicitario POP).

Extrae la siguiente información en formato JSON:

{
  "dimensiones": {
    "ancho": <número en cm o null>,
    "alto": <número en cm o null>,
    "profundidad": <número en cm o null>,
    "unidad": "cm" o "mm" o "pulgadas"
  },
  "materiales": ["lista de materiales mencionados"],
  "acabados": ["lista de acabados o terminaciones mencionadas"],
  "especificaciones": ["lista de especificaciones técnicas relevantes"],
  "cantidades": [{"item": "nombre del item", "cantidad": <número>}],
  "resumen": "Resumen breve de lo que describe el documento"
}

Si algún campo no se encuentra en el texto, usa null o array vacío.
Si las dimensiones están en mm, conviértelas a cm.
Si están en pulgadas, conviértelas a cm.

TEXTO DEL PDF:
`;

export async function extraerDatosPDF(
  buffer: Buffer
): Promise<DatosExtraidosPDF & { resumen?: string }> {
  // Step 1: Extract raw text from PDF
  const pdfData = await pdfParse(buffer);
  const textoExtraido = pdfData.text;

  if (!textoExtraido || textoExtraido.trim().length < 10) {
    return {
      textoOriginal: textoExtraido,
      especificaciones: [
        "No se pudo extraer texto significativo del PDF. El documento puede contener principalmente imágenes.",
      ],
    };
  }

  // Step 2: Use Claude to analyze and structure the extracted text
  try {
    const response = await anthropic.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 2000,
      messages: [
        {
          role: "user",
          content:
            PDF_EXTRACTION_PROMPT + textoExtraido.substring(0, 15000),
        },
      ],
    });

    const textBlock = response.content.find((b) => b.type === "text");
    if (!textBlock || textBlock.type !== "text") {
      return { textoOriginal: textoExtraido };
    }

    // Parse JSON from Claude's response
    const jsonMatch = textBlock.text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const datos = JSON.parse(jsonMatch[0]);
      return {
        dimensiones: datos.dimensiones || undefined,
        materiales: datos.materiales || [],
        acabados: datos.acabados || [],
        especificaciones: datos.especificaciones || [],
        cantidades: datos.cantidades || [],
        textoOriginal: textoExtraido.substring(0, 3000),
        resumen: datos.resumen,
      };
    }

    return { textoOriginal: textoExtraido };
  } catch {
    // If Claude analysis fails, return raw text
    return {
      textoOriginal: textoExtraido.substring(0, 3000),
      especificaciones: [
        "Texto extraído del PDF disponible. Análisis automático no disponible.",
      ],
    };
  }
}
