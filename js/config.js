/*
 * Configuração da loja — edite aqui telefone, endereço, vendedores,
 * taxa de financiamento e Pixel do Meta. Nada mais precisa ser mexido.
 * Itens marcados com TODO precisam ser confirmados com a loja.
 */
window.LOJA = {
  nome: "Atual Veículos",
  slogan: "Seminovos com financiamento em até 60x",
  cidade: "Serra",
  estado: "ES",
  endereco: "Endereço da loja — Serra, ES", // TODO: endereço completo
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Atual+Ve%C3%ADculos+Serra+ES",
  mapsEmbed: "https://www.google.com/maps?q=Serra,+ES&output=embed", // TODO: trocar pelo embed da loja
  telefone: "(27) 99999-9999", // TODO
  cnpj: "00.000.000/0001-00", // TODO
  instagram: "https://www.instagram.com/atual.veiculos/",
  horarios: [
    ["Segunda a sexta", "8h às 18h"],
    ["Sábado", "8h às 13h"],
    ["Domingo", "Fechado"],
  ], // TODO: confirmar

  // Vendedores: o botão de WhatsApp faz rodízio entre eles.
  vendedores: [
    { nome: "Atendimento", whatsapp: "5527999999999" }, // TODO: número real (DDI+DDD+número)
  ],

  // Simulador: taxa mensal usada só para ESTIMATIVA.
  financiamento: {
    taxaMensal: 0.0199, // 1,99% a.m. — TODO: confirmar com a loja
    prazos: [12, 24, 36, 48, 60],
    prazoPadrao: 48,
    entradaPadrao: 0.2, // 20% do valor
  },

  // Meta Pixel: coloque o ID para ativar ViewContent, Contact e Lead.
  metaPixelId: "", // TODO: ex. "123456789012345"
};
