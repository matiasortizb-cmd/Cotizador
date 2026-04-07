"use client";

import { useRef, useEffect, useCallback } from "react";
import { useCotizacionStore } from "@/stores/cotizacion-store";
import { ChatMessage } from "./ChatMessage";
import { ChatInput } from "./ChatInput";
import { MensajeChat, DatosExtraidosPDF } from "@/types/chat";
import { Bot, Sparkles } from "lucide-react";
import { useState } from "react";

export function ChatContainer() {
  const {
    mensajes,
    cargando,
    datosExtraidos,
    agregarMensaje,
    setCargando,
    setDatosExtraidos,
    agregarLinea,
    setDimensiones,
    setTipoProyecto,
    recalcular,
    lineas,
    tipoProyecto,
    ancho,
    alto,
    profundidad,
    margenGanancia,
  } = useCotizacionStore();

  const [cargandoPDF, setCargandoPDF] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [mensajes, scrollToBottom]);

  const procesarToolResults = useCallback(
    (toolResults: Array<{ name: string; result: Record<string, unknown> }>) => {
      for (const { name, result } of toolResults) {
        switch (name) {
          case "agregar_linea":
            if (result.success && result.linea) {
              const linea = result.linea as Record<string, unknown>;
              agregarLinea({
                concepto: linea.concepto as string,
                materialNombre: (linea.materialNombre as string) || undefined,
                cantidad: linea.cantidad as number,
                unidad: linea.unidad as "M2" | "ML" | "PIEZA" | "LITRO" | "KG" | "LAMINA" | "ROLLO",
                precioUnitario: linea.precioUnitario as number,
                proceso: (linea.proceso as string) || undefined,
                tiempoHoras: (linea.tiempoHoras as number) || undefined,
                costoManoObra: (linea.costoManoObra as number) || undefined,
              });
            }
            break;
          case "actualizar_dimensiones":
            if (result.success && result.dimensiones) {
              const dims = result.dimensiones as Record<string, number | null>;
              setDimensiones({
                ancho: dims.ancho ?? undefined,
                alto: dims.alto ?? undefined,
                profundidad: dims.profundidad ?? undefined,
              });
            }
            break;
          case "establecer_tipo_proyecto":
            if (result.success) {
              setTipoProyecto(
                result.tipo as "MUEBLE" | "POP_EXHIBIDOR" | "POP_SENALIZACION" | "POP_DISPLAY" | "POP_TOTEM" | "POP_CENEFA" | "OTRO",
                result.descripcion as string
              );
            }
            break;
          case "calcular_total":
            if (result.success && result.parametros) {
              const params = result.parametros as Record<string, number>;
              recalcular({
                margenGanancia: params.margenGanancia,
                costoInstalacion: params.costoInstalacion,
                costoEnvio: params.costoEnvio,
              });
            }
            break;
        }
      }
    },
    [agregarLinea, setDimensiones, setTipoProyecto, recalcular]
  );

  const enviarMensaje = useCallback(
    async (texto: string) => {
      const nuevoMensaje: MensajeChat = {
        id: `msg_${Date.now()}`,
        rol: "user",
        contenido: texto,
        timestamp: new Date().toISOString(),
      };

      agregarMensaje(nuevoMensaje);
      setCargando(true);

      try {
        const mensajesParaAPI = [
          ...mensajes.map((m) => ({
            rol: m.rol,
            contenido: m.contenido,
          })),
          { rol: "user" as const, contenido: texto },
        ];

        const cotizacionActual = {
          tipoProyecto,
          dimensiones: { ancho, alto, profundidad },
          lineas: lineas.map((l) => ({
            concepto: l.concepto,
            cantidad: l.cantidad,
            precioUnitario: l.precioUnitario,
            subtotal: l.subtotal,
          })),
          margenGanancia,
        };

        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            mensajes: mensajesParaAPI,
            cotizacionActual,
            datosExtraidos,
          }),
        });

        const data = await response.json();

        if (data.error) {
          agregarMensaje({
            id: `msg_${Date.now()}`,
            rol: "assistant",
            contenido: `Lo siento, ocurrió un error: ${data.error}`,
            timestamp: new Date().toISOString(),
          });
        } else {
          // Process tool results
          if (data.toolResults?.length > 0) {
            procesarToolResults(data.toolResults);
          }

          agregarMensaje({
            id: `msg_${Date.now()}`,
            rol: "assistant",
            contenido: data.respuesta,
            timestamp: new Date().toISOString(),
          });
        }

        // Clear PDF data after first use
        if (datosExtraidos) {
          setDatosExtraidos(null);
        }
      } catch {
        agregarMensaje({
          id: `msg_${Date.now()}`,
          rol: "assistant",
          contenido:
            "Lo siento, hubo un error de conexión. Por favor intenta de nuevo.",
          timestamp: new Date().toISOString(),
        });
      } finally {
        setCargando(false);
      }
    },
    [
      mensajes,
      datosExtraidos,
      tipoProyecto,
      ancho,
      alto,
      profundidad,
      lineas,
      margenGanancia,
      agregarMensaje,
      setCargando,
      setDatosExtraidos,
      procesarToolResults,
    ]
  );

  const handleFileUpload = useCallback(
    async (file: File) => {
      setCargandoPDF(true);

      try {
        const formData = new FormData();
        formData.append("pdf", file);

        const response = await fetch("/api/pdf-upload", {
          method: "POST",
          body: formData,
        });

        const data = await response.json();

        if (data.error) {
          agregarMensaje({
            id: `msg_${Date.now()}`,
            rol: "assistant",
            contenido: `Error al procesar el PDF: ${data.error}`,
            timestamp: new Date().toISOString(),
          });
          return;
        }

        const extractedData: DatosExtraidosPDF = data.datos;
        setDatosExtraidos(extractedData);

        // Add user message with PDF info
        const pdfMessage: MensajeChat = {
          id: `msg_${Date.now()}`,
          rol: "user",
          contenido: `He subido el archivo "${file.name}" para la cotización.`,
          timestamp: new Date().toISOString(),
          archivoPDF: {
            nombre: file.name,
            datosExtraidos: extractedData,
          },
        };

        agregarMensaje(pdfMessage);

        // Auto-send to get AI analysis
        setTimeout(() => {
          enviarMensaje(
            `Analiza los datos extraídos del PDF "${file.name}" y ayúdame a generar una cotización basada en esa información.`
          );
        }, 500);
      } catch {
        agregarMensaje({
          id: `msg_${Date.now()}`,
          rol: "assistant",
          contenido:
            "Error al subir el archivo. Verifica que sea un PDF válido de menos de 10MB.",
          timestamp: new Date().toISOString(),
        });
      } finally {
        setCargandoPDF(false);
      }
    },
    [agregarMensaje, setDatosExtraidos, enviarMensaje]
  );

  return (
    <div className="flex flex-col h-full">
      {/* Messages area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {mensajes.length === 0 && (
          <WelcomeScreen onSuggestionClick={enviarMensaje} />
        )}

        {mensajes.map((m) => (
          <ChatMessage key={m.id} mensaje={m} />
        ))}

        {cargando && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-amber-600 text-white flex items-center justify-center flex-shrink-0">
              <Bot size={16} />
            </div>
            <div className="bg-gray-100 rounded-2xl rounded-tl-sm px-4 py-3">
              <div className="flex items-center gap-2 text-gray-500 text-sm">
                <div className="flex gap-1">
                  <span className="w-2 h-2 bg-amber-500 rounded-full animate-bounce" />
                  <span
                    className="w-2 h-2 bg-amber-500 rounded-full animate-bounce"
                    style={{ animationDelay: "0.1s" }}
                  />
                  <span
                    className="w-2 h-2 bg-amber-500 rounded-full animate-bounce"
                    style={{ animationDelay: "0.2s" }}
                  />
                </div>
                Analizando tu proyecto...
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <ChatInput
        onSend={enviarMensaje}
        onFileUpload={handleFileUpload}
        disabled={cargando}
        cargandoPDF={cargandoPDF}
      />
    </div>
  );
}

function WelcomeScreen({
  onSuggestionClick,
}: {
  onSuggestionClick: (text: string) => void;
}) {
  const suggestions = [
    {
      text: "Necesito cotizar un escritorio de oficina",
      icon: "🪑",
    },
    {
      text: "Quiero un exhibidor POP para una campaña de producto",
      icon: "🏪",
    },
    {
      text: "Necesito una cocina integral con isla",
      icon: "🍳",
    },
    {
      text: "Cotiza un tótem publicitario con iluminación LED",
      icon: "💡",
    },
  ];

  return (
    <div className="flex flex-col items-center justify-center h-full text-center px-4">
      <div className="w-16 h-16 bg-amber-100 rounded-2xl flex items-center justify-center mb-4">
        <Sparkles size={32} className="text-amber-600" />
      </div>

      <h2 className="text-xl font-bold text-gray-900 mb-2">
        Cotizador Inteligente de Muebles y POP
      </h2>
      <p className="text-gray-500 mb-8 max-w-md">
        Describe tu proyecto o sube un PDF con las especificaciones.
        Te haré las preguntas necesarias para generar una cotización precisa.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-lg">
        {suggestions.map((s, i) => (
          <button
            key={i}
            onClick={() => onSuggestionClick(s.text)}
            className="flex items-center gap-3 text-left p-3 rounded-xl border border-gray-200 hover:border-amber-300 hover:bg-amber-50 transition-all text-sm text-gray-700"
          >
            <span className="text-xl">{s.icon}</span>
            <span>{s.text}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
