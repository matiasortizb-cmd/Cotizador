import { NextRequest, NextResponse } from "next/server";
import { anthropic, SYSTEM_PROMPT, CLAUDE_TOOLS } from "@/lib/claude";
import {
  buscarMateriales,
  obtenerTarifaManoObra,
} from "@/lib/materiales-db";
import { CategoriaMaterial } from "@/types/cotizacion";

export const maxDuration = 60;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { mensajes, cotizacionActual, datosExtraidos } = body;

    // Build messages for Claude
    const claudeMessages = mensajes.map(
      (m: { rol: string; contenido: string }) => ({
        role: m.rol === "user" ? "user" : "assistant",
        content: m.contenido,
      })
    );

    // Add PDF context if available
    if (datosExtraidos) {
      const lastUserIdx = claudeMessages.length - 1;
      if (claudeMessages[lastUserIdx]?.role === "user") {
        claudeMessages[lastUserIdx].content +=
          `\n\n[DATOS EXTRAÍDOS DEL PDF]\n${JSON.stringify(datosExtraidos, null, 2)}`;
      }
    }

    // Add current quote context
    let systemPrompt = SYSTEM_PROMPT;
    if (cotizacionActual) {
      systemPrompt += `\n\n## ESTADO ACTUAL DE LA COTIZACIÓN\n${JSON.stringify(cotizacionActual, null, 2)}`;
    }

    // Call Claude with tools
    const response = await anthropic.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 4096,
      system: systemPrompt,
      tools: CLAUDE_TOOLS,
      messages: claudeMessages,
    });

    // Process response - handle tool calls
    const toolResults: Array<{
      name: string;
      result: unknown;
    }> = [];
    let textResponse = "";

    for (const block of response.content) {
      if (block.type === "text") {
        textResponse += block.text;
      } else if (block.type === "tool_use") {
        const toolResult = executeToolCall(block.name, block.input as Record<string, unknown>);
        toolResults.push({ name: block.name, result: toolResult });
      }
    }

    // If there were tool calls but no text, we need a follow-up
    if (response.stop_reason === "tool_use") {
      // Build tool results and get follow-up response
      const toolUseBlocks = response.content.filter(
        (b) => b.type === "tool_use"
      );
      const toolResultMessages = toolUseBlocks.map((block) => {
        if (block.type !== "tool_use") return null;
        const result = executeToolCall(block.name, block.input as Record<string, unknown>);
        return {
          type: "tool_result" as const,
          tool_use_id: block.id,
          content: JSON.stringify(result),
        };
      }).filter(Boolean);

      const followUp = await anthropic.messages.create({
        model: "claude-sonnet-4-20250514",
        max_tokens: 4096,
        system: systemPrompt,
        tools: CLAUDE_TOOLS,
        messages: [
          ...claudeMessages,
          { role: "assistant", content: response.content },
          { role: "user", content: toolResultMessages },
        ],
      });

      // Process follow-up for more tool calls (up to 3 iterations)
      let currentResponse = followUp;
      let iterations = 0;

      while (
        currentResponse.stop_reason === "tool_use" &&
        iterations < 3
      ) {
        const moreToolBlocks = currentResponse.content.filter(
          (b) => b.type === "tool_use"
        );
        const moreToolResults = moreToolBlocks.map((block) => {
          if (block.type !== "tool_use") return null;
          const result = executeToolCall(block.name, block.input as Record<string, unknown>);
          toolResults.push({ name: block.name, result });
          return {
            type: "tool_result" as const,
            tool_use_id: block.id,
            content: JSON.stringify(result),
          };
        }).filter(Boolean);

        currentResponse = await anthropic.messages.create({
          model: "claude-sonnet-4-20250514",
          max_tokens: 4096,
          system: systemPrompt,
          tools: CLAUDE_TOOLS,
          messages: [
            ...claudeMessages,
            { role: "assistant", content: response.content },
            { role: "user", content: toolResultMessages },
            { role: "assistant", content: currentResponse.content },
            { role: "user", content: moreToolResults },
          ],
        });

        iterations++;
      }

      // Get final text
      textResponse = "";
      for (const block of currentResponse.content) {
        if (block.type === "text") {
          textResponse += block.text;
        }
      }
    }

    return NextResponse.json({
      respuesta: textResponse,
      toolResults,
    });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      {
        error:
          "Error al procesar la solicitud. Verifica tu API key de Anthropic.",
      },
      { status: 500 }
    );
  }
}

function executeToolCall(
  name: string,
  input: Record<string, unknown>
): unknown {
  switch (name) {
    case "buscar_materiales": {
      const materiales = buscarMateriales(
        input.query as string | undefined,
        input.categoria as CategoriaMaterial | undefined
      );
      return {
        materiales: materiales.map((m) => ({
          id: m.id,
          nombre: m.nombre,
          descripcion: m.descripcion,
          categoria: m.categoria,
          unidad: m.unidad,
          precioUnitario: m.precioUnitario,
          espesor: m.espesor,
          colores: m.colores,
        })),
        total: materiales.length,
      };
    }

    case "agregar_linea": {
      const costoManoObra =
        input.tiempoHoras && input.proceso
          ? (input.tiempoHoras as number) *
            obtenerTarifaManoObra(input.proceso as string)
          : 0;

      return {
        success: true,
        linea: {
          concepto: input.concepto,
          materialNombre: input.materialNombre || null,
          cantidad: input.cantidad,
          unidad: input.unidad,
          precioUnitario: input.precioUnitario,
          subtotal:
            (input.cantidad as number) *
            (input.precioUnitario as number),
          proceso: input.proceso || null,
          tiempoHoras: input.tiempoHoras || null,
          costoManoObra,
        },
      };
    }

    case "actualizar_dimensiones": {
      return {
        success: true,
        dimensiones: {
          ancho: input.ancho || null,
          alto: input.alto || null,
          profundidad: input.profundidad || null,
        },
      };
    }

    case "establecer_tipo_proyecto": {
      return {
        success: true,
        tipo: input.tipo,
        descripcion: input.descripcion,
      };
    }

    case "calcular_total": {
      return {
        success: true,
        parametros: {
          margenGanancia: input.margenGanancia || 35,
          costoInstalacion: input.costoInstalacion || 0,
          costoEnvio: input.costoEnvio || 0,
        },
      };
    }

    default:
      return { error: `Herramienta desconocida: ${name}` };
  }
}
