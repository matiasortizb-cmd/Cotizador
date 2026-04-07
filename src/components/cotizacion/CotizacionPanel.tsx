"use client";

import { useCotizacionStore } from "@/stores/cotizacion-store";
import { formatearMoneda } from "@/lib/cotizacion-engine";
import {
  Ruler,
  Package,
  Trash2,
  Calculator,
  FileDown,
  RotateCcw,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { useState } from "react";

const TIPO_PROYECTO_LABELS: Record<string, string> = {
  MUEBLE: "Mueble",
  POP_EXHIBIDOR: "Exhibidor POP",
  POP_SENALIZACION: "Señalización POP",
  POP_DISPLAY: "Display POP",
  POP_TOTEM: "Tótem POP",
  POP_CENEFA: "Cenefa POP",
  OTRO: "Otro",
};

export function CotizacionPanel() {
  const {
    tipoProyecto,
    descripcion,
    ancho,
    alto,
    profundidad,
    lineas,
    resumen,
    margenGanancia,
    costoInstalacion,
    costoEnvio,
    recalcular,
    eliminarLinea,
    resetCotizacion,
  } = useCotizacionStore();

  const [showConfig, setShowConfig] = useState(false);
  const [margenInput, setMargenInput] = useState(margenGanancia.toString());
  const [instalacionInput, setInstalacionInput] = useState(
    costoInstalacion.toString()
  );
  const [envioInput, setEnvioInput] = useState(costoEnvio.toString());

  const handleRecalcular = () => {
    recalcular({
      margenGanancia: parseFloat(margenInput) || 35,
      costoInstalacion: parseFloat(instalacionInput) || 0,
      costoEnvio: parseFloat(envioInput) || 0,
    });
  };

  const handleExportCSV = () => {
    if (lineas.length === 0) return;

    const headers = [
      "Concepto",
      "Material",
      "Cantidad",
      "Unidad",
      "Precio Unitario",
      "Subtotal",
      "Proceso",
      "Horas M.O.",
      "Costo M.O.",
    ];
    const rows = lineas.map((l) => [
      l.concepto,
      l.materialNombre || "",
      l.cantidad,
      l.unidad,
      l.precioUnitario,
      l.subtotal,
      l.proceso || "",
      l.tiempoHoras || "",
      l.costoManoObra || "",
    ]);

    let csv = headers.join(",") + "\n";
    rows.forEach((r) => {
      csv += r.map((c) => `"${c}"`).join(",") + "\n";
    });

    if (resumen) {
      csv += "\n";
      csv += `"Subtotal Materiales","${resumen.subtotalMateriales}"\n`;
      csv += `"Subtotal Mano de Obra","${resumen.subtotalManoObra}"\n`;
      csv += `"Margen (${margenGanancia}%)","${resumen.montoMargen}"\n`;
      csv += `"Instalación","${resumen.costoInstalacion}"\n`;
      csv += `"Envío","${resumen.costoEnvio}"\n`;
      csv += `"IVA (16%)","${resumen.montoIVA}"\n`;
      csv += `"TOTAL","${resumen.total}"\n`;
    }

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `cotizacion_${Date.now()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between mb-2">
          <h2 className="font-bold text-gray-900 flex items-center gap-2">
            <Calculator size={18} className="text-amber-600" />
            Cotización
          </h2>
          <div className="flex items-center gap-1">
            <button
              onClick={handleExportCSV}
              disabled={lineas.length === 0}
              className="p-1.5 text-gray-400 hover:text-amber-600 rounded-lg hover:bg-amber-50 disabled:opacity-30 transition-colors"
              title="Exportar CSV"
            >
              <FileDown size={16} />
            </button>
            <button
              onClick={resetCotizacion}
              className="p-1.5 text-gray-400 hover:text-red-500 rounded-lg hover:bg-red-50 transition-colors"
              title="Nueva cotización"
            >
              <RotateCcw size={16} />
            </button>
          </div>
        </div>

        {/* Project info */}
        {tipoProyecto && (
          <div className="text-sm">
            <span className="inline-block bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full text-xs font-medium">
              {TIPO_PROYECTO_LABELS[tipoProyecto] || tipoProyecto}
            </span>
            {descripcion && (
              <p className="text-gray-600 mt-1 text-xs">{descripcion}</p>
            )}
          </div>
        )}

        {/* Dimensions */}
        {(ancho || alto || profundidad) && (
          <div className="flex items-center gap-3 mt-2 text-xs text-gray-500">
            <Ruler size={14} />
            {ancho && <span>{ancho}cm ancho</span>}
            {alto && <span>{alto}cm alto</span>}
            {profundidad && <span>{profundidad}cm prof.</span>}
          </div>
        )}
      </div>

      {/* Line items */}
      <div className="flex-1 overflow-y-auto p-4">
        {lineas.length === 0 ? (
          <div className="text-center py-8 text-gray-400">
            <Package size={32} className="mx-auto mb-2 opacity-50" />
            <p className="text-sm">Aún no hay partidas</p>
            <p className="text-xs mt-1">
              Las partidas se agregarán conforme avance la conversación
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {lineas.map((linea, index) => (
              <div
                key={linea.id}
                className="bg-gray-50 rounded-lg p-3 text-sm group relative"
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-400 font-mono">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="font-medium text-gray-900 truncate">
                        {linea.concepto}
                      </span>
                    </div>
                    {linea.materialNombre && (
                      <p className="text-xs text-gray-500 ml-6 mt-0.5">
                        {linea.materialNombre}
                      </p>
                    )}
                    <div className="text-xs text-gray-400 ml-6 mt-0.5">
                      {linea.cantidad} {linea.unidad} x{" "}
                      {formatearMoneda(linea.precioUnitario)}
                      {linea.proceso && (
                        <span className="ml-2 text-amber-600">
                          {linea.proceso}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-gray-900 whitespace-nowrap">
                      {formatearMoneda(linea.subtotal)}
                    </span>
                    <button
                      onClick={() => eliminarLinea(linea.id)}
                      className="opacity-0 group-hover:opacity-100 p-1 text-gray-300 hover:text-red-500 transition-all"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
                {linea.costoManoObra ? (
                  <div className="text-xs text-blue-600 ml-6 mt-1">
                    + M.O.: {formatearMoneda(linea.costoManoObra)}
                    {linea.tiempoHoras && ` (${linea.tiempoHoras}h)`}
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Totals and config */}
      {lineas.length > 0 && (
        <div className="border-t border-gray-200 p-4">
          {/* Config toggle */}
          <button
            onClick={() => setShowConfig(!showConfig)}
            className="flex items-center gap-1 text-xs text-gray-500 hover:text-gray-700 mb-3 w-full"
          >
            {showConfig ? (
              <ChevronUp size={14} />
            ) : (
              <ChevronDown size={14} />
            )}
            Configurar margen, instalación y envío
          </button>

          {showConfig && (
            <div className="space-y-2 mb-3 p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-2">
                <label className="text-xs text-gray-500 w-24">
                  Margen %
                </label>
                <input
                  type="number"
                  value={margenInput}
                  onChange={(e) => setMargenInput(e.target.value)}
                  className="flex-1 text-xs border rounded px-2 py-1"
                />
              </div>
              <div className="flex items-center gap-2">
                <label className="text-xs text-gray-500 w-24">
                  Instalación
                </label>
                <input
                  type="number"
                  value={instalacionInput}
                  onChange={(e) => setInstalacionInput(e.target.value)}
                  className="flex-1 text-xs border rounded px-2 py-1"
                />
              </div>
              <div className="flex items-center gap-2">
                <label className="text-xs text-gray-500 w-24">
                  Envío
                </label>
                <input
                  type="number"
                  value={envioInput}
                  onChange={(e) => setEnvioInput(e.target.value)}
                  className="flex-1 text-xs border rounded px-2 py-1"
                />
              </div>
              <button
                onClick={handleRecalcular}
                className="w-full text-xs bg-amber-600 text-white rounded py-1.5 hover:bg-amber-700 transition-colors"
              >
                Recalcular
              </button>
            </div>
          )}

          {/* Cost breakdown */}
          {resumen && (
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal materiales</span>
                <span>{formatearMoneda(resumen.subtotalMateriales)}</span>
              </div>
              {resumen.subtotalManoObra > 0 && (
                <div className="flex justify-between text-gray-600">
                  <span>Mano de obra</span>
                  <span>{formatearMoneda(resumen.subtotalManoObra)}</span>
                </div>
              )}
              <div className="flex justify-between text-gray-600">
                <span>Margen ({margenGanancia}%)</span>
                <span>{formatearMoneda(resumen.montoMargen)}</span>
              </div>
              {resumen.costoInstalacion > 0 && (
                <div className="flex justify-between text-gray-600">
                  <span>Instalación</span>
                  <span>{formatearMoneda(resumen.costoInstalacion)}</span>
                </div>
              )}
              {resumen.costoEnvio > 0 && (
                <div className="flex justify-between text-gray-600">
                  <span>Envío</span>
                  <span>{formatearMoneda(resumen.costoEnvio)}</span>
                </div>
              )}
              <div className="flex justify-between text-gray-600">
                <span>IVA (16%)</span>
                <span>{formatearMoneda(resumen.montoIVA)}</span>
              </div>
              <div className="flex justify-between font-bold text-lg text-gray-900 pt-2 border-t border-gray-200">
                <span>Total</span>
                <span className="text-amber-700">
                  {formatearMoneda(resumen.total)}
                </span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
