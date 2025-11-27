"use client";

import Link from 'next/link';
import { useState } from 'react';
import { Menu } from 'lucide-react';
import { CadastroPopup } from './CadastroPopup';

export function Header() {
   const [openCadastro, setOpenCadastro] = useState(false);

  return (
    <div>
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="text-xl font-bold text-orange-600 uppercase tracking-wide">
          Amigo de Você
        </div>

        {/* Menu Desktop */}
        <nav className="hidden md:flex gap-8 text-sm font-medium text-gray-600">
          <Link href="#sobre" className="hover:text-orange-600 transition">Sobre Nós</Link>
          <Link href="#atuacao" className="hover:text-orange-600 transition">Atuação</Link>
          <Link href="#parceiros" className="hover:text-orange-600 transition">Parceiros</Link>
          <Link href="#historico" className="hover:text-orange-600 transition">Reconhecimento</Link>
          <Link href="#contato" className="hover:text-orange-600 transition">Contato</Link>

          <button onClick={() => setOpenCadastro(true)} className="hover:text-orange-600 transition">
              Cadastro
            </button>
        </nav>

        {/* Botão Mobile */}
        <button className="md:hidden text-gray-600">
          <Menu size={24} />
        </button>
      </div>
    </header>

    {/* Popup */}
      <CadastroPopup open={openCadastro} onClose={() => setOpenCadastro(false)} />
    </div>
  );
}
