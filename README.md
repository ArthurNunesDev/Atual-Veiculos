# Atual Veículos — site

**Acesse o site:** https://arthurnunesdev.github.io/atual-veiculos/

Site da Atual Veículos (seminovos na Serra, ES): estoque com filtros, página de cada carro, simulador de parcela em até 60x, ficha de financiamento e avaliação de troca. Todo contato vai para o WhatsApp do vendedor.

Site estático (HTML, CSS e JavaScript puro). Não precisa de build nem servidor: funciona no GitHub Pages, Netlify, Vercel ou qualquer hospedagem.

## Rodar localmente

```bash
python3 -m http.server 8000
# abra http://localhost:8000
```

## Publicação (GitHub Pages)

O site é publicado pelo GitHub Actions (`.github/workflows/pages.yml`). Cada push na `main` dispara o deploy e o site atualiza em 1 a 2 minutos. Também dá para rodar manualmente em Actions → Deploy no GitHub Pages → Run workflow.

Endereço: https://arthurnunesdev.github.io/atual-veiculos/

Configuração: Settings → Pages → Source: `GitHub Actions`.

## Onde editar

| O que | Arquivo |
| --- | --- |
| Telefone, WhatsApp dos vendedores, endereço, horários, CNPJ, taxa do simulador, ID do Meta Pixel | `js/config.js` |
| Carros do estoque (preço, km, opcionais, fotos, vendido/reservado) | `js/veiculos.js` |
| Cores e fontes | topo de `css/style.css` (`:root`) |
| Textos da loja | `sobre.html` |

Os carros em `js/veiculos.js` e os itens marcados com `TODO` em `js/config.js` são exemplos e precisam ser trocados pelos dados reais.

### Fotos dos carros

Coloque as fotos em `img/estoque/` (de preferência `.webp`, 1600 px na horizontal) e liste no campo `fotos` do carro:

```js
fotos: ["img/estoque/onix-1.webp", "img/estoque/onix-2.webp"],
```

Sem fotos, o site desenha uma ilustração do carro na cor cadastrada.

## Páginas

- `index.html`: início, com simulador, carros recém-chegados, categorias, passo a passo do financiamento e localização
- `estoque.html`: lista com busca, filtros e ordenação; os filtros ficam no endereço (ex.: `estoque.html?categoria=suv&pmax=110000`), o que permite usar em anúncios
- `veiculo.html?id=...`: página do carro com ficha, opcionais, parcela, botão de WhatsApp com mensagem pronta e carros parecidos
- `financiamento.html`: simulador + ficha de pré-análise
- `troca.html`: avaliação do usado
- `sobre.html`, `privacidade.html`, `404.html`

## Meta Ads

Com `metaPixelId` preenchido em `js/config.js`, o site envia:

| Evento | Quando |
| --- | --- |
| `PageView` | toda página |
| `ViewContent` | abriu a página de um carro (`content_ids` = id do carro) |
| `Contact` | clicou em qualquer botão de WhatsApp |
| `Lead` | enviou ficha de financiamento ou de troca |

## Próximos passos

- Dados reais da loja e do estoque
- Painel para a loja cadastrar carros sem editar código
- API de Conversões do Meta (eventos pelo servidor) e catálogo automático de veículos
- Domínio próprio
