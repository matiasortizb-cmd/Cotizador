import { NextRequest, NextResponse } from "next/server";
import { extraerDatosPDF } from "@/lib/pdf-extractor";

export const maxDuration = 60;

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("pdf") as File | null;

    if (!file) {
      return NextResponse.json(
        { error: "No se proporcionó un archivo PDF" },
        { status: 400 }
      );
    }

    if (!file.name.toLowerCase().endsWith(".pdf")) {
      return NextResponse.json(
        { error: "El archivo debe ser un PDF" },
        { status: 400 }
      );
    }

    // Max 10MB
    if (file.size > 10 * 1024 * 1024) {
      return NextResponse.json(
        { error: "El archivo no debe exceder 10MB" },
        { status: 400 }
      );
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const datos = await extraerDatosPDF(buffer);

    return NextResponse.json({
      success: true,
      nombreArchivo: file.name,
      datos,
    });
  } catch (error) {
    console.error("PDF upload error:", error);
    return NextResponse.json(
      { error: "Error al procesar el archivo PDF" },
      { status: 500 }
    );
  }
}
