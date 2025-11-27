import { ArrowRight } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative py-20 md:py-32 bg-gray-50 overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
          Associação <span className="text-orange-600">Amigo de Você</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-600 leading-relaxed mb-8">
          Fortalecendo vínculos comunitários, promovendo solidariedade e garantindo direitos fundamentais em Guarulhos e região.
        </p>
        <div className="flex justify-center gap-4">
          <a href="#atuacao" className="flex items-center gap-2 px-6 py-3 bg-orange-600 text-white rounded-full font-medium hover:bg-orange-700 transition">
            Conheça nossa atuação <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
