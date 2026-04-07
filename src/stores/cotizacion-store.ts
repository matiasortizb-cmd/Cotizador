"use client";

import { create } from "zustand";
import {
  LineaCotizacion,
  ResumenCotizacion,
  TipoProyecto,
} from "@/types/cotizacion";
import { MensajeChat, DatosExtraidosPDF } from "@/types/chat";
import {
  calcularCotizacion,
  calcularSubtotalLinea,
} from "@/lib/cotizacion-engine";
import { obtenerTarifaManoObra } from "@/lib/materiales-db";

interface CotizacionState {
  // Project info
  tipoProyecto: TipoProyecto | null;
  descripcion: string;
  cliente: string;

  // Dimensions
  ancho: number | null;
  alto: number | null;
  profundidad: number | null;

  // Line items
  lineas: LineaCotizacion[];

  // Costs
  margenGanancia: number;
  costoInstalacion: number;
  costoEnvio: number;
  tasaIVA: number;
  resumen: ResumenCotizacion | null;

  // Chat
  mensajes: MensajeChat[];
  cargando: boolean;

  // PDF data
  datosExtraidos: DatosExtraidosPDF | null;

  // Actions
  setTipoProyecto: (tipo: TipoProyecto, descripcion: string) => void;
  setDimensiones: (d: {
    ancho?: number;
    alto?: number;
    profundidad?: number;
  }) => void;
  agregarLinea: (linea: Omit<LineaCotizacion, "id" | "subtotal">) => void;
  eliminarLinea: (id: string) => void;
  recalcular: (params?: {
    margenGanancia?: number;
    costoInstalacion?: number;
    costoEnvio?: number;
  }) => void;
  agregarMensaje: (mensaje: MensajeChat) => void;
  setCargando: (v: boolean) => void;
  setDatosExtraidos: (d: DatosExtraidosPDF | null) => void;
  setCliente: (c: string) => void;
  resetCotizacion: () => void;
}

let lineaCounter = 0;

export const useCotizacionStore = create<CotizacionState>((set) => ({
  tipoProyecto: null,
  descripcion: "",
  cliente: "",
  ancho: null,
  alto: null,
  profundidad: null,
  lineas: [],
  margenGanancia: 35,
  costoInstalacion: 0,
  costoEnvio: 0,
  tasaIVA: 16,
  resumen: null,
  mensajes: [],
  cargando: false,
  datosExtraidos: null,

  setTipoProyecto: (tipo, descripcion) =>
    set({ tipoProyecto: tipo, descripcion }),

  setDimensiones: (d) =>
    set((state) => ({
      ancho: d.ancho ?? state.ancho,
      alto: d.alto ?? state.alto,
      profundidad: d.profundidad ?? state.profundidad,
    })),

  agregarLinea: (linea) => {
    const id = `linea_${++lineaCounter}`;
    const subtotal = calcularSubtotalLinea(
      linea.cantidad,
      linea.precioUnitario
    );
    const costoManoObra =
      linea.tiempoHoras && linea.proceso
        ? linea.tiempoHoras * obtenerTarifaManoObra(linea.proceso)
        : linea.costoManoObra || 0;

    set((state) => {
      const nuevasLineas = [
        ...state.lineas,
        { ...linea, id, subtotal, costoManoObra },
      ];
      const resumen = calcularCotizacion({
        lineas: nuevasLineas,
        margenGanancia: state.margenGanancia,
        costoInstalacion: state.costoInstalacion,
        costoEnvio: state.costoEnvio,
        tasaIVA: state.tasaIVA,
      });
      return { lineas: nuevasLineas, resumen };
    });
  },

  eliminarLinea: (id) =>
    set((state) => {
      const nuevasLineas = state.lineas.filter((l) => l.id !== id);
      const resumen = calcularCotizacion({
        lineas: nuevasLineas,
        margenGanancia: state.margenGanancia,
        costoInstalacion: state.costoInstalacion,
        costoEnvio: state.costoEnvio,
        tasaIVA: state.tasaIVA,
      });
      return { lineas: nuevasLineas, resumen };
    }),

  recalcular: (params) =>
    set((state) => {
      const margen = params?.margenGanancia ?? state.margenGanancia;
      const instalacion =
        params?.costoInstalacion ?? state.costoInstalacion;
      const envio = params?.costoEnvio ?? state.costoEnvio;

      const resumen = calcularCotizacion({
        lineas: state.lineas,
        margenGanancia: margen,
        costoInstalacion: instalacion,
        costoEnvio: envio,
        tasaIVA: state.tasaIVA,
      });

      return {
        margenGanancia: margen,
        costoInstalacion: instalacion,
        costoEnvio: envio,
        resumen,
      };
    }),

  agregarMensaje: (mensaje) =>
    set((state) => ({
      mensajes: [...state.mensajes, mensaje],
    })),

  setCargando: (v) => set({ cargando: v }),
  setDatosExtraidos: (d) => set({ datosExtraidos: d }),
  setCliente: (c) => set({ cliente: c }),

  resetCotizacion: () =>
    set({
      tipoProyecto: null,
      descripcion: "",
      cliente: "",
      ancho: null,
      alto: null,
      profundidad: null,
      lineas: [],
      margenGanancia: 35,
      costoInstalacion: 0,
      costoEnvio: 0,
      resumen: null,
      mensajes: [],
      datosExtraidos: null,
    }),
}));
