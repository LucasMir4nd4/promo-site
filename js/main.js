// Dados mock de produtos em promoção
const produtos = [
  {
    nome: "Fone Bluetooth TWS Pro",
    categoria: "📱 Eletrônicos",
    precoAntigo: "R$ 189,90",
    precoAtual: "R$ 79,90",
    desconto: "58%",
    emoji: "🎧",
    loja: "AliExpress",
    destaque: true,
  },
  {
    nome: "Smartwatch Fitness Band 7",
    categoria: "📱 Eletrônicos",
    precoAntigo: "R$ 320,00",
    precoAtual: "R$ 134,99",
    desconto: "42%",
    emoji: "⌚",
    loja: "AliExpress",
    destaque: false,
  },
  {
    nome: "Luminária LED de Mesa USB",
    categoria: "🏠 Casa & Decoração",
    precoAntigo: "R$ 89,00",
    precoAtual: "R$ 32,50",
    desconto: "63%",
    emoji: "💡",
    loja: "AliExpress",
    destaque: false,
  },
  {
    nome: "Teclado Mecânico Gamer RGB",
    categoria: "🎮 Games & Geek",
    precoAntigo: "R$ 450,00",
    precoAtual: "R$ 189,00",
    desconto: "58%",
    emoji: "⌨️",
    loja: "Amazon",
    destaque: true,
  },
  {
    nome: "Cabo USB-C Reforçado 2m",
    categoria: "📱 Eletrônicos",
    precoAntigo: "R$ 45,00",
    precoAtual: "R$ 12,90",
    desconto: "71%",
    emoji: "🔌",
    loja: "AliExpress",
    destaque: false,
  },
  {
    nome: "Suporte Articulado para Notebook",
    categoria: "🏠 Casa & Decoração",
    precoAntigo: "R$ 130,00",
    precoAtual: "R$ 54,90",
    desconto: "57%",
    emoji: "💻",
    loja: "Amazon",
    destaque: false,
  },
];

// Renderiza os cards na página
function renderCards() {
  const container = document.getElementById("cards-container");

  produtos.forEach((p) => {
    const card = document.createElement("div");
    card.className =
      "bg-white rounded-2xl shadow hover:shadow-lg transition overflow-hidden flex flex-col";

    card.innerHTML = `
      <div class="bg-orange-50 flex items-center justify-center py-8 text-6xl relative">
        ${p.emoji}
        ${p.destaque ? `<span class="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">⚡ Destaque</span>` : ""}
        <span class="absolute top-2 right-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full">-${p.desconto}</span>
      </div>
      <div class="p-4 flex flex-col flex-1">
        <span class="text-xs text-gray-400 mb-1">${p.categoria} · ${p.loja}</span>
        <h3 class="font-bold text-gray-800 text-base mb-3 leading-snug">${p.nome}</h3>
        <div class="mt-auto">
          <p class="text-gray-400 text-sm line-through">${p.precoAntigo}</p>
          <p class="text-primary-600 text-2xl font-extrabold">${p.precoAtual}</p>
          <a href="#" class="mt-3 block text-center bg-primary-600 hover:bg-primary-700 text-white font-semibold py-2 rounded-lg transition text-sm">
            Ver oferta →
          </a>
        </div>
      </div>
    `;

    container.appendChild(card);
  });
}

// Inicializa ao carregar a página
document.addEventListener("DOMContentLoaded", renderCards);
