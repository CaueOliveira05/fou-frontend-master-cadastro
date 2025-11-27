import { FileText, ShieldCheck } from 'lucide-react';

export function About() {
  return (
    <section id="sobre" className="py-20 px-6 max-w-7xl mx-auto">
      <div className="grid md:grid-cols-2 gap-12 items-start">

        {/* Institucional [cite: 19, 20, 22] */}
        <div>
          <h2 className="text-3xl font-bold text-gray-300 mb-6">Institucional</h2>
          <div className="space-y-4 text-gray-200 leading-relaxed">
            <p>
              A <strong>Associação Amigo de Você</strong> é uma organização sem fins lucrativos fundada com o propósito de fortalecer vínculos comunitários, especialmente em territórios periféricos de Guarulhos e região.
            </p>
            <p>
              Com uma nova gestão composta por atores consolidados na gestão de projetos, reafirmamos nosso compromisso com a ética e a valorização das práticas coletivas.
            </p>
          </div>
        </div>

        {/* Transparência [cite: 23, 24, 25] */}
        <div className="bg-blue-50 p-8 rounded-2xl border border-blue-100">
          <div className="flex items-center gap-3 mb-4">
            <ShieldCheck className="text-blue-600" size={28} />
            <h3 className="text-2xl font-bold text-gray-900">Transparência</h3>
          </div>
          <p className="text-gray-600 mb-6">
            Prezamos pela gestão participativa. Todos os nossos projetos e relatórios financeiros serão divulgados aqui.
            A nova gestão tem como meta documentar cada ação a partir de 2025.
          </p>

          {/* Placeholder para documentos futuros */}
          <div className="p-4 border-2 border-dashed border-blue-200 rounded-lg text-center bg-white/50">
            <FileText className="mx-auto text-blue-400 mb-2" />
            <span className="text-sm text-blue-600 font-medium">
              Relatórios anuais e prestações de contas estarão disponíveis em breve.
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
