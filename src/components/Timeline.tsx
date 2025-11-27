import { ExternalLink, Calendar } from 'lucide-react';

export function Timeline() {
  const events = [
    {
      date: "Maio 2020",
      title: "Distribuição de Cestas Básicas",
      desc: "Ações emergenciais durante a pandemia.",
      link: "https://www.facebook.com/sergioricardo.basso/posts/pfbid0wzNm4VvECrHjjzAvtfb6Nga4K6GSzmqiYHKtXS5QeorAoWgkt7dxmiFhJrqpBUMGl"
    },
    {
      date: "Dez 2019",
      title: "Natal Solidário",
      desc: "Celebração e entrega de presentes para a comunidade.",
      link: "https://www.facebook.com/sergioricardo.basso/posts/pfbid0FTX3NdrWHNNW8Szpfnd4nGBNDdwV8TuNceuWJzNukomYFxTm5KpjVTkHjfaD6mN5l"
    },
    {
      date: "Abril 2019",
      title: "Projeto Padaria Artesanal",
      desc: "Integração social e geração de renda.",
      link: "https://www.facebook.com/profile/100003484341823/search/?q=amigo%20de%20voc%C3%AA"
    },
    {
      date: "Dez 2018",
      title: "Prêmio Santo Dias",
      desc: "21ª Edição do Prêmio de Direitos Humanos na ALESP.",
      link: "https://www.al.sp.gov.br/noticia/?12%2F12%2F2018%2Fpremio-santo-dias-de-direitos-humanos-comemora-21--edicao="
    }
  ];

  return (
    <section id="historico" className="py-20 px-6 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">Reconhecimento e História</h2>
      <div className="space-y-8">
        {events.map((item, idx) => (
          <div key={idx} className="flex flex-col sm:flex-row gap-4 sm:items-center p-6 bg-white border border-gray-100 rounded-lg hover:border-orange-200 transition">
            <div className="flex items-center gap-2 min-w-[140px] text-orange-600 font-bold">
              <Calendar size={18} />
              {item.date}
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-bold text-gray-900">{item.title}</h3>
              <p className="text-gray-600 text-sm">{item.desc}</p>
            </div>
            {item.link && (
              <a href={item.link} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-orange-600">
                <ExternalLink size={20} />
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
