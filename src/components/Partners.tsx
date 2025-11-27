export function Partners() {
  const partners = [
    {
      name: "Ilé Àse Ara Iná Afinná",
      desc: "Casa de axé que fortalece nossa atuação por meio da espiritualidade e cultura.",
      role: "Parceiro Cultural e Espiritual"
    },
    {
      name: "Consultoria Ara Iná",
      desc: "Responsável pelo planejamento, gestão de projetos e transparência.",
      role: "Parceiro Técnico"
    },
    {
      name: "Coletivo Amigo de Você",
      desc: "Voluntários, artistas e educadores que dão vida às campanhas.",
      role: "Braço Operacional"
    }
  ];

  return (
    <section id="parceiros" className="py-20 px-6 bg-orange-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Nossos Parceiros</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {partners.map((p, i) => (
            <div key={i} className="bg-white p-8 rounded-lg shadow-sm hover:shadow-md transition">
              <span className="text-xs font-bold text-orange-600 uppercase tracking-wider mb-2 block">{p.role}</span>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{p.name}</h3>
              <p className="text-gray-600 text-sm">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
