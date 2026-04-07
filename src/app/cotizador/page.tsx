"use client";

import { ChatContainer } from "@/components/chat/ChatContainer";
import { CotizacionPanel } from "@/components/cotizacion/CotizacionPanel";
import { useState } from "react";
import { MessageSquare, Calculator, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function CotizadorPage() {
  const [activeTab, setActiveTab] = useState<"chat" | "cotizacion">("chat");

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Top bar */}
      <header className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="p-1.5 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <ArrowLeft size={18} />
          </Link>
          <div>
            <h1 className="font-bold text-gray-900 text-sm">
              Cotizador IA
            </h1>
            <p className="text-xs text-gray-500">
              Muebles y elementos POP
            </p>
          </div>
        </div>

        {/* Mobile tab switcher */}
        <div className="flex lg:hidden bg-gray-100 rounded-lg p-0.5">
          <button
            onClick={() => setActiveTab("chat")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
              activeTab === "chat"
                ? "bg-white text-gray-900 shadow-sm"
                : "text-gray-500"
            }`}
          >
            <MessageSquare size={14} />
            Chat
          </button>
          <button
            onClick={() => setActiveTab("cotizacion")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
              activeTab === "cotizacion"
                ? "bg-white text-gray-900 shadow-sm"
                : "text-gray-500"
            }`}
          >
            <Calculator size={14} />
            Cotización
          </button>
        </div>
      </header>

      {/* Main content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Chat - always visible on desktop, toggleable on mobile */}
        <div
          className={`${
            activeTab === "chat" ? "flex" : "hidden"
          } lg:flex flex-col w-full lg:w-[60%] border-r border-gray-200 bg-white`}
        >
          <ChatContainer />
        </div>

        {/* Cotización panel */}
        <div
          className={`${
            activeTab === "cotizacion" ? "flex" : "hidden"
          } lg:flex flex-col w-full lg:w-[40%]`}
        >
          <CotizacionPanel />
        </div>
      </div>
    </div>
  );
}
