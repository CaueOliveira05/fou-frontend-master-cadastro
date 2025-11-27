interface CadastroPopupProps {
  open: boolean;
  onClose: () => void;
}

export function CadastroPopup({ open, onClose }: CadastroPopupProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
      onClick={onClose}
    >
      <div
        className="bg-white p-6 rounded-xl w-[550px] shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-xl font-bold mb-4">Cadastro</h2>

<form className="flex flex-col gap-4">
  <div className="flex flex-col">
    <label className="font-medium text-sm">Nome Completo</label>
    <input
      type="text"
      required
      placeholder="Digite seu nome"
      className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-600"
    />
  </div>

  <div className="flex flex-col">
    <label className="font-medium text-sm">E-mail</label>
    <input
      type="email"
      required
      placeholder="exemplo@email.com"
      className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-600"
    />
  </div>

  <div className="flex flex-col">
    <label className="font-medium text-sm">Senha</label>
    <input
      type="password"
      required
      placeholder="Crie uma senha"
      className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-600"
    />
  </div>

  <button
    type="submit"
    className="w-full bg-orange-600 text-white py-2 rounded-lg hover:bg-orange-700 transition"
  >
    Cadastrar
  </button>

  <button
    type="button"
    onClick={onClose}
    className="w-full bg-gray-200 text-gray-700 py-2 rounded-lg hover:bg-gray-300 transition"
  >
    Fechar
  </button>
</form>

      </div>
    </div>
  );
}
