/*
 * Estoque da loja. Os carros abaixo são EXEMPLOS para o layout —
 * troque pelos carros reais. Para cada carro:
 *  - id: único, sem espaços (vira o endereço da página)
 *  - categoria: "hatch" | "sedan" | "suv" | "picape"
 *  - status: "disponivel" | "reservado" | "vendido"
 *  - fotos: caminhos em img/estoque/ (ex.: "img/estoque/onix-1.webp").
 *    Sem fotos, o site desenha uma ilustração na cor do carro.
 */
window.VEICULOS = [
  {
    id: "chevrolet-onix-lt-2021", marca: "Chevrolet", modelo: "Onix", versao: "1.0 LT Turbo",
    ano: "2021/2021", km: 48200, preco: 72900, precoAntigo: 75900,
    cambio: "Manual", combustivel: "Flex", cor: "Prata", corHex: "#b9bec4", categoria: "hatch",
    portas: 4, finalPlaca: 7, status: "disponivel", destaque: true, chegouEm: "2026-11-24",
    opcionais: ["Ar-condicionado", "Direção elétrica", "Central multimídia MyLink", "Câmera de ré", "Vidros elétricos", "Travas elétricas", "Sensor de estacionamento"],
    descricao: "Único dono, revisões na concessionária. Turbo econômico, ótimo para o dia a dia na Grande Vitória.",
    laudo: true, fotos: [],
  },
  {
    id: "hyundai-hb20-comfort-2020", marca: "Hyundai", modelo: "HB20", versao: "1.0 Comfort Plus",
    ano: "2020/2020", km: 61500, preco: 64900,
    cambio: "Manual", combustivel: "Flex", cor: "Branco", corHex: "#f2f3f1", categoria: "hatch",
    portas: 4, finalPlaca: 2, status: "disponivel", destaque: true, chegouEm: "2026-11-27",
    opcionais: ["Ar-condicionado", "Direção elétrica", "Multimídia com Android Auto", "Vidros elétricos", "Retrovisores elétricos"],
    descricao: "Carro muito conservado, pneus novos e manual de proprietário.",
    laudo: true, fotos: [],
  },
  {
    id: "jeep-renegade-longitude-2022", marca: "Jeep", modelo: "Renegade", versao: "1.3 T270 Longitude",
    ano: "2022/2023", km: 32000, preco: 106800, precoAntigo: 109900,
    cambio: "Automático", combustivel: "Flex", cor: "Cinza", corHex: "#5d636b", categoria: "suv",
    portas: 4, finalPlaca: 4, status: "disponivel", destaque: true, chegouEm: "2026-11-20",
    opcionais: ["Ar digital", "Bancos em couro", "Multimídia 8,4\"", "Câmera de ré", "Piloto automático", "Rodas de liga 17\"", "Start/Stop"],
    descricao: "SUV completo, turbo, garantia de motor e câmbio por 3 meses.",
    laudo: true, fotos: [],
  },
  {
    id: "toyota-corolla-xei-2019", marca: "Toyota", modelo: "Corolla", versao: "2.0 XEi",
    ano: "2019/2019", km: 78000, preco: 98900,
    cambio: "Automático CVT", combustivel: "Flex", cor: "Preto", corHex: "#23262b", categoria: "sedan",
    portas: 4, finalPlaca: 9, status: "disponivel", destaque: true, chegouEm: "2026-11-12",
    opcionais: ["Ar digital", "Bancos em couro", "Multimídia", "Câmera de ré", "Piloto automático", "Paddle shift"],
    descricao: "Sedã confortável e econômico na estrada. Todas as revisões em dia.",
    laudo: true, fotos: [],
  },
  {
    id: "fiat-strada-freedom-2022", marca: "Fiat", modelo: "Strada", versao: "1.3 Freedom Cabine Dupla",
    ano: "2022/2022", km: 41000, preco: 99900,
    cambio: "Manual", combustivel: "Flex", cor: "Vermelho", corHex: "#b3261e", categoria: "picape",
    portas: 4, finalPlaca: 1, status: "disponivel", destaque: true, chegouEm: "2026-11-28",
    opcionais: ["Ar-condicionado", "Multimídia", "Direção elétrica", "Rodas de liga", "Capota marítima"],
    descricao: "Cabine dupla, ideal para trabalho e família. Capota marítima inclusa.",
    laudo: true, fotos: [],
  },
  {
    id: "volkswagen-polo-msi-2021", marca: "Volkswagen", modelo: "Polo", versao: "1.6 MSI",
    ano: "2021/2021", km: 52000, preco: 71900,
    cambio: "Automático", combustivel: "Flex", cor: "Azul", corHex: "#1f4e8c", categoria: "hatch",
    portas: 4, finalPlaca: 5, status: "disponivel", destaque: false, chegouEm: "2026-11-05",
    opcionais: ["Ar-condicionado", "Multimídia VW Play", "Direção elétrica", "Controle de tração"],
    descricao: "Automático, confortável e com baixo custo de manutenção.",
    laudo: true, fotos: [],
  },
  {
    id: "honda-hrv-exl-2019", marca: "Honda", modelo: "HR-V", versao: "1.8 EXL",
    ano: "2018/2019", km: 89000, preco: 104900,
    cambio: "Automático CVT", combustivel: "Flex", cor: "Branco Pérola", corHex: "#ecebe6", categoria: "suv",
    portas: 4, finalPlaca: 3, status: "reservado", destaque: false, chegouEm: "2026-10-30",
    opcionais: ["Ar digital", "Bancos em couro", "Câmera multivisão", "Piloto automático", "Teto solar"],
    descricao: "Versão topo de linha, teto solar e couro.",
    laudo: true, fotos: [],
  },
  {
    id: "renault-kwid-zen-2023", marca: "Renault", modelo: "Kwid", versao: "1.0 Zen",
    ano: "2023/2023", km: 18000, preco: 54900,
    cambio: "Manual", combustivel: "Flex", cor: "Laranja", corHex: "#d9661f", categoria: "hatch",
    portas: 4, finalPlaca: 8, status: "disponivel", destaque: false, chegouEm: "2026-11-26",
    opcionais: ["Ar-condicionado", "Direção elétrica", "Vidros elétricos"],
    descricao: "Baixa quilometragem, ainda na garantia de fábrica.",
    laudo: true, fotos: [],
  },
  {
    id: "nissan-sentra-sl-2017", marca: "Nissan", modelo: "Sentra", versao: "2.0 SL",
    ano: "2016/2017", km: 112000, preco: 63900, precoAntigo: 66900,
    cambio: "Automático CVT", combustivel: "Flex", cor: "Prata", corHex: "#a9aeb4", categoria: "sedan",
    portas: 4, finalPlaca: 6, status: "disponivel", destaque: false, chegouEm: "2026-10-18",
    opcionais: ["Ar digital", "Bancos em couro", "Teto solar", "Chave presencial", "Câmera de ré"],
    descricao: "Sedã completo com teto solar pelo preço de um compacto.",
    laudo: true, fotos: [],
  },
  {
    id: "chevrolet-s10-ltz-2018", marca: "Chevrolet", modelo: "S10", versao: "2.8 LTZ 4x4 Diesel",
    ano: "2018/2018", km: 138000, preco: 159900,
    cambio: "Automático", combustivel: "Diesel", cor: "Branco", corHex: "#f1f1ef", categoria: "picape",
    portas: 4, finalPlaca: 0, status: "disponivel", destaque: false, chegouEm: "2026-11-02",
    opcionais: ["4x4", "Bancos em couro", "Multimídia", "Câmera de ré", "Piloto automático", "Santantônio"],
    descricao: "Diesel 4x4 automática, pronta para trabalho pesado.",
    laudo: true, fotos: [],
  },
  {
    id: "fiat-argo-drive-2022", marca: "Fiat", modelo: "Argo", versao: "1.0 Drive",
    ano: "2022/2022", km: 36000, preco: 66900,
    cambio: "Manual", combustivel: "Flex", cor: "Cinza", corHex: "#6f747a", categoria: "hatch",
    portas: 4, finalPlaca: 2, status: "vendido", destaque: false, chegouEm: "2026-10-10",
    opcionais: ["Ar-condicionado", "Multimídia", "Direção elétrica"],
    descricao: "Vendido. Temos outros hatches parecidos no estoque.",
    laudo: true, fotos: [],
  },
  {
    id: "hyundai-creta-action-2023", marca: "Hyundai", modelo: "Creta", versao: "1.6 Action",
    ano: "2023/2023", km: 27000, preco: 109900,
    cambio: "Automático", combustivel: "Flex", cor: "Azul", corHex: "#24456e", categoria: "suv",
    portas: 4, finalPlaca: 5, status: "disponivel", destaque: true, chegouEm: "2026-11-29",
    opcionais: ["Ar-condicionado", "Multimídia com CarPlay", "Câmera de ré", "Rodas de liga 16\"", "Controle de estabilidade"],
    descricao: "SUV automático seminovo, ainda com garantia de fábrica.",
    laudo: true, fotos: [],
  },
];
