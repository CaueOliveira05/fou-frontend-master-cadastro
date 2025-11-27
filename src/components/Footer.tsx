import { Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer id="contato" className="bg-gray-950 text-gray-400 py-12 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12">
        <div>
          <h4 className="text-white text-lg font-bold mb-6">Fale Conosco</h4>
          <div className="space-y-4">
            <div className="flex items-center gap-3 hover:text-white transition">
              <Mail size={18} />
              <span>associacaoamigodevoce@gmail.com</span>
            </div>
            <div className="flex items-center gap-3 hover:text-white transition">
              <Phone size={18} />
              <span>(11) 99021-2772</span>
            </div>
            <div className="flex items-center gap-3 hover:text-white transition">
              <MapPin size={18} />
              <span>Guarulhos – São Paulo</span>
            </div>
          </div>
        </div>
        <div className="text-sm text-gray-600 md:text-right mt-auto">
          <p>© 2025 Associação Amigo de Você.</p>
          <p>Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
