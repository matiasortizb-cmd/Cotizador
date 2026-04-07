"use client";

import { MensajeChat } from "@/types/chat";
import { Bot, User, FileText } from "lucide-react";

interface ChatMessageProps {
  mensaje: MensajeChat;
}

export function ChatMessage({ mensaje }: ChatMessageProps) {
  const isUser = mensaje.rol === "user";

  return (
    <div
      className={`flex gap-3 ${isUser ? "flex-row-reverse" : "flex-row"}`}
    >
      <div
        className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
          isUser
            ? "bg-blue-600 text-white"
            : "bg-amber-600 text-white"
        }`}
      >
        {isUser ? <User size={16} /> : <Bot size={16} />}
      </div>

      <div
        className={`max-w-[80%] rounded-2xl px-4 py-3 ${
          isUser
            ? "bg-blue-600 text-white rounded-tr-sm"
            : "bg-gray-100 text-gray-900 rounded-tl-sm"
        }`}
      >
        {mensaje.archivoPDF && (
          <div
            className={`flex items-center gap-2 mb-2 pb-2 border-b ${
              isUser ? "border-blue-500" : "border-gray-300"
            }`}
          >
            <FileText size={16} />
            <span className="text-sm font-medium">
              {mensaje.archivoPDF.nombre}
            </span>
          </div>
        )}

        <div className="whitespace-pre-wrap text-sm leading-relaxed prose-sm">
          <FormattedText text={mensaje.contenido} isUser={isUser} />
        </div>

        <div
          className={`text-xs mt-1 ${
            isUser ? "text-blue-200" : "text-gray-400"
          }`}
        >
          {new Date(mensaje.timestamp).toLocaleTimeString("es-MX", {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </div>
      </div>
    </div>
  );
}

function FormattedText({
  text,
  isUser,
}: {
  text: string;
  isUser: boolean;
}) {
  // Simple markdown-like formatting
  const parts = text.split(/(\*\*[^*]+\*\*)/g);

  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return (
            <strong key={i} className={isUser ? "text-white" : "text-gray-900"}>
              {part.slice(2, -2)}
            </strong>
          );
        }
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}
