import { LineaCotizacion, ResumenCotizacion } from "@/types/cotizacion";

export interface ParametrosCotizacion {
  lineas: LineaCotizacion[];
  margenGanancia: number; // porcentaje (ej: 35)
  costoInstalacion?: number;
  costoEnvio?: number;
  tasaIVA: number; // porcentaje (ej: 16)
}

export function calcularCotizacion(
  params: ParametrosCotizacion
): ResumenCotizacion {
  const { lineas, margenGanancia, costoInstalacion = 0, costoEnvio = 0, tasaIVA } = params;

  const subtotalMateriales = lineas.reduce((acc, l) => acc + l.subtotal, 0);
  const subtotalManoObra = lineas.reduce(
    (acc, l) => acc + (l.costoManoObra || 0),
    0
  );

  const subtotalDirecto = subtotalMateriales + subtotalManoObra;
  const montoMargen = subtotalDirecto * (margenGanancia / 100);

  const subtotalAntesIVA =
    subtotalDirecto + montoMargen + costoInstalacion + costoEnvio;
  const montoIVA = subtotalAntesIVA * (tasaIVA / 100);
  const total = subtotalAntesIVA + montoIVA;

  return {
    subtotalMateriales: round2(subtotalMateriales),
    subtotalManoObra: round2(subtotalManoObra),
    subtotalDirecto: round2(subtotalDirecto),
    montoMargen: round2(montoMargen),
    costoInstalacion: round2(costoInstalacion),
    costoEnvio: round2(costoEnvio),
    subtotalAntesIVA: round2(subtotalAntesIVA),
    montoIVA: round2(montoIVA),
    total: round2(total),
  };
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

export function formatearMoneda(cantidad: number): string {
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    minimumFractionDigits: 2,
  }).format(cantidad);
}

export function calcularSubtotalLinea(
  cantidad: number,
  precioUnitario: number
): number {
  return round2(cantidad * precioUnitario);
}
