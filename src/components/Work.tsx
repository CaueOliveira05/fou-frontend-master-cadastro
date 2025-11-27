import { BookOpen, Heart, Users, MapPin } from 'lucide-react';

export function Work() {
  return (
    <section id="atuacao" className="py-20 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Como Atuamos</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Nossas ações se organizam em três eixos principais para transformar o território.
          </p>
        </div>

        {/* Cards dos Eixos [cite: 29, 30, 31] */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          <div className="bg-gray-800 p-8 rounded-xl border border-gray-700 hover:border-orange-500 transition">
            <BookOpen className="text-orange-500 mb-4" size={32} />
            <h3 className="text-xl font-bold mb-3">Educação e Cultura</h3>
            <p className="text-gray-400 text-sm">
              Oficinas, vivências e eventos culturais que promovem a identidade e a ancestralidade.
            </p>
          </div>
          <div className="bg-gray-800 p-8 rounded-xl border border-gray-700 hover:border-orange-500 transition">
            <Heart className="text-orange-500 mb-4" size={32} />
            <h3 className="text-xl font-bold mb-3">Assistência Social</h3>
            <p className="text-gray-400 text-sm">
              Campanhas, doações e atendimentos que garantem dignidade às famílias em vulnerabilidade.
            </p>
          </div>
          <div className="bg-gray-800 p-8 rounded-xl border border-gray-700 hover:border-orange-500 transition">
            <Users className="text-orange-500 mb-4" size={32} />
            <h3 className="text-xl font-bold mb-3">Formação e Cidadania</h3>
            <p className="text-gray-400 text-sm">
              Atividades de formação para o trabalho, economia solidária e empreendedorismo.
            </p>
          </div>
        </div>

        {/* Onde e Para Quem [cite: 33, 35] */}
        <div className="grid md:grid-cols-2 gap-12 border-t border-gray-800 pt-12">
          <div>
            <div className="flex items-center gap-2 mb-4 text-orange-500">
              <MapPin />
              <h3 className="text-xl font-bold text-white">Onde Atuamos</h3>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Sede em <strong>Guarulhos (SP)</strong>, com foco no bairro <strong>Cidade Soberana</strong> e entorno.
              Parceria com terreiros de matriz africana e organizações locais.
            </p>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-4 text-orange-500">
              <Users />
              <h3 className="text-xl font-bold text-white">Público Alvo</h3>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Famílias em vulnerabilidade, mulheres, juventudes periféricas, povos tradicionais e idosos.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
