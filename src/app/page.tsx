import Link from "next/link";
import {
  ArrowRight,
  MessageSquare,
  FileText,
  Ruler,
  Layers,
  Sparkles,
  Hammer,
} from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-orange-50">
      {/* Navbar */}
      <nav className="border-b border-amber-100 bg-white/80 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-amber-600 rounded-lg flex items-center justify-center">
              <Hammer size={18} className="text-white" />
            </div>
            <span className="font-bold text-gray-900">CotiBot</span>
          </div>
          <Link
            href="/cotizador"
            className="bg-amber-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-amber-700 transition-colors flex items-center gap-2"
          >
            Iniciar Cotizaci&oacute;n
            <ArrowRight size={16} />
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 pt-20 pb-16 text-center">
        <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-sm font-medium mb-6">
          <Sparkles size={14} />
          Potenciado por Inteligencia Artificial
        </div>

        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
          Cotiza muebles y<br />
          elementos{" "}
          <span className="text-amber-600">POP</span> al instante
        </h1>

        <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-10">
          Describe tu proyecto o sube un PDF con las especificaciones. Nuestra
          IA te har&aacute; las preguntas necesarias para generar una cotizaci&oacute;n
          profesional y detallada.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/cotizador"
            className="bg-amber-600 text-white px-8 py-3.5 rounded-xl text-base font-medium hover:bg-amber-700 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-amber-200"
          >
            <MessageSquare size={20} />
            Comenzar Cotizaci&oacute;n
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-4 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <FeatureCard
            icon={<MessageSquare size={24} />}
            title="Chat Inteligente"
            description="Conversaci&oacute;n guiada que te hace las preguntas correctas para cotizar con precisi&oacute;n"
          />
          <FeatureCard
            icon={<FileText size={24} />}
            title="Extracci&oacute;n de PDFs"
            description="Sube planos o fichas t&eacute;cnicas y la IA extraer&aacute; autom&aacute;ticamente las especificaciones"
          />
          <FeatureCard
            icon={<Ruler size={24} />}
            title="Base de Materiales"
            description="M&aacute;s de 70 materiales con precios actualizados: maderas, metales, acr&iacute;licos, herrajes y m&aacute;s"
          />
          <FeatureCard
            icon={<Layers size={24} />}
            title="Desglose Detallado"
            description="Cotizaci&oacute;n con materiales, mano de obra, margen de ganancia, IVA y total"
          />
        </div>
      </section>

      {/* What you can quote */}
      <section className="max-w-6xl mx-auto px-4 pb-20">
        <h2 className="text-2xl font-bold text-gray-900 text-center mb-10">
          &iquest;Qu&eacute; puedes cotizar?
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {[
            { label: "Muebles" },
            { label: "Cocinas" },
            { label: "Exhibidores" },
            { label: "Se&ntilde;alizaci&oacute;n" },
            { label: "Cajas de Luz" },
            { label: "Stands" },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-white rounded-xl border border-gray-100 p-4 text-center hover:border-amber-300 hover:shadow-md transition-all"
            >
              <div className="text-sm font-medium text-gray-700 mt-2">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 py-8 text-center text-sm text-gray-500">
        <p>CotiBot - Cotizador Inteligente de Muebles y POP</p>
        <p className="mt-1">
          Dise&ntilde;ado para dise&ntilde;adores industriales y fabricantes
        </p>
      </footer>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 p-6 hover:shadow-lg hover:border-amber-200 transition-all">
      <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center text-amber-600 mb-4">
        {icon}
      </div>
      <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
      <p className="text-sm text-gray-600 leading-relaxed">{description}</p>
    </div>
  );
}
