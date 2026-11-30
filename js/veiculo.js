document.addEventListener("DOMContentLoaded", () => {
  const { L, V, brl, km, esc, card, midia, parcelaPadrao, track, icoWhats } = window.AV;
  const id = new URLSearchParams(location.search).get("id");
  const v = V.find((x) => x.id === id);
  const box = document.getElementById("veiculo");

  if (!v) {
    document.title = "Carro não encontrado | Atual Veículos";
    box.innerHTML = `<div class="vazio"><h1 style="font-size:2rem">Esse carro não está mais no site</h1>
      <p>Ele pode ter sido vendido. Veja os carros disponíveis ou peça um parecido no WhatsApp.</p>
      <p style="display:flex;gap:.5rem;flex-wrap:wrap"><a href="estoque.html" class="btn">Ver estoque</a>
      <a href="#" class="btn btn-whats" data-whats="Olá! Procuro um carro que vi no site e não encontrei mais.">Pedir pelo WhatsApp</a></p></div>`;
    document.getElementById("semelhantes-sec").remove();
    document.getElementById("barra-mobile").remove();
    document.body.classList.remove("tem-barra");
    return;
  }

  const nome = `${v.marca} ${v.modelo} ${v.versao} ${v.ano.split("/")[1]}`;
  const vendido = v.status === "vendido";
  const parc = parcelaPadrao(v.preco);
  const msg = `Olá! Tenho interesse no ${nome} (${brl(v.preco)}) que vi no site: ${location.href}`;
  const simUrl = `financiamento.html?valor=${v.preco}&entrada=${Math.round(v.preco * L.financiamento.entradaPadrao)}&prazo=${L.financiamento.prazoPadrao}&carro=${encodeURIComponent(nome)}#ficha`;

  document.title = `${nome} – ${brl(v.preco)} | Atual Veículos, Serra ES`;
  document.querySelector('meta[name="description"]').content =
    `${nome}, ${km(v.km)}, ${v.cambio}. ${brl(v.preco)} ou ${L.financiamento.prazoPadrao}x de ${brl(parc)}. Atual Veículos, Serra (ES).`;

  // Dados estruturados para o Google
  const ld = document.createElement("script");
  ld.type = "application/ld+json";
  ld.textContent = JSON.stringify({
    "@context": "https://schema.org", "@type": "Car", name: nome, brand: v.marca, model: v.modelo,
    vehicleModelDate: v.ano.split("/")[1], mileageFromOdometer: { "@type": "QuantitativeValue", value: v.km, unitCode: "KMT" },
    color: v.cor, fuelType: v.combustivel, vehicleTransmission: v.cambio,
    offers: { "@type": "Offer", price: v.preco, priceCurrency: "BRL", availability: vendido ? "https://schema.org/SoldOut" : "https://schema.org/InStock",
      seller: { "@type": "AutoDealer", name: L.nome } },
  });
  document.head.appendChild(ld);

  const fotos = v.fotos || [];
  const ficha = [
    ["Ano", v.ano], ["Quilometragem", km(v.km)], ["Câmbio", v.cambio], ["Combustível", v.combustivel],
    ["Cor", v.cor], ["Portas", v.portas], ["Final da placa", v.finalPlaca], ["Carroceria", { hatch: "Hatch", sedan: "Sedã", suv: "SUV", picape: "Picape" }[v.categoria]],
  ];
  const garantias = [v.laudo && "Laudo cautelar aprovado", "Revisado", "Aceita troca", "Financia em até 60x"].filter(Boolean);

  box.innerHTML = `
    <nav class="migalhas" aria-label="Você está em" style="color:var(--texto-2)"><a href="index.html" style="color:inherit">Início</a> / <a href="estoque.html" style="color:inherit">Estoque</a> / ${esc(v.marca)} ${esc(v.modelo)}</nav>
    <div class="v-grid">
      <div>
        <div class="galeria-main" id="foto-principal">${midia(v)}${vendido ? '<span class="selo selo-vendido">Vendido</span>' : v.status === "reservado" ? '<span class="selo selo-reservado">Reservado</span>' : ""}</div>
        ${fotos.length > 1 ? `<div class="thumbs" id="thumbs">${fotos.map((f, i) => `<button type="button" data-i="${i}" aria-current="${i === 0}" aria-label="Foto ${i + 1}"><img src="${esc(f)}" alt="" loading="lazy"></button>`).join("")}</div>` : ""}

        <h2 style="font-size:1.5rem;margin-top:2.5rem">Ficha técnica</h2>
        <dl class="ficha">${ficha.map(([k, val]) => `<div><dt>${k}</dt><dd>${esc(val)}</dd></div>`).join("")}</dl>

        <h2 style="font-size:1.5rem">Itens e opcionais</h2>
        <ul class="opcionais">${v.opcionais.map((o) => `<li>${esc(o)}</li>`).join("")}</ul>

        ${v.descricao ? `<h2 style="font-size:1.5rem;margin-top:2rem">Sobre este carro</h2><p class="lead" style="max-width:62ch">${esc(v.descricao)}</p>` : ""}
      </div>

      <aside class="v-info">
        <h1>${esc(v.marca)} ${esc(v.modelo)}</h1>
        <p class="v-versao">${esc(v.versao)} · ${esc(v.ano)}</p>
        <ul class="garantias">${garantias.map((g) => `<li>${g}</li>`).join("")}</ul>
        <div class="v-preco-box">
          ${v.precoAntigo ? `<s>${brl(v.precoAntigo)}</s>` : ""}
          <p class="v-preco">${brl(v.preco)}</p>
          ${vendido ? `<p class="v-parcela">Este carro já foi vendido.</p>` : `<p class="v-parcela">ou ${L.financiamento.prazoPadrao}x de ${brl(parc)}*</p>`}
          <div class="v-acoes">
            ${vendido
              ? `<a href="#" class="btn btn-whats btn-lg" data-whats="Olá! Vi que o ${esc(nome)} foi vendido. Vocês têm algum parecido?">${icoWhats}Quero um parecido</a>
                 <a href="estoque.html" class="btn btn-ghost">Ver estoque</a>`
              : `<a href="#" class="btn btn-whats btn-lg" data-whats="${esc(msg)}" data-origem="veiculo">${icoWhats}Falar sobre este carro</a>
                 <a href="${simUrl}" class="btn btn-amarelo">Simular financiamento</a>
                 <a href="troca.html?carro=${encodeURIComponent(nome)}" class="btn btn-ghost">Tenho carro na troca</a>`}
          </div>
        </div>
        <p style="display:flex;gap:1rem;flex-wrap:wrap">
          <button type="button" class="btn btn-ghost" id="compartilhar" style="min-height:42px">Compartilhar</button>
        </p>
      </aside>
    </div>`;

  // Galeria
  const thumbs = document.getElementById("thumbs");
  if (thumbs) thumbs.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    const img = document.querySelector("#foto-principal img");
    img.src = fotos[b.dataset.i];
    thumbs.querySelectorAll("button").forEach((x) => x.setAttribute("aria-current", x === b));
  });

  // Compartilhar
  document.getElementById("compartilhar").addEventListener("click", async (e) => {
    const data = { title: nome, text: `${nome} – ${brl(v.preco)}`, url: location.href };
    if (navigator.share) { try { await navigator.share(data); } catch (_) {} return; }
    try { await navigator.clipboard.writeText(location.href); e.target.textContent = "Link copiado"; } catch (_) {}
  });

  // Barra fixa no celular
  document.getElementById("barra-mobile").innerHTML = vendido
    ? `<div><strong>Vendido</strong><small>Temos outros parecidos</small></div><a href="estoque.html" class="btn">Ver estoque</a>`
    : `<div><strong>${brl(v.preco)}</strong><small>ou ${L.financiamento.prazoPadrao}x de ${brl(parc)}*</small></div>
       <a href="#" class="btn btn-whats" data-whats="${esc(msg)}" data-origem="veiculo">${icoWhats}WhatsApp</a>`;

  // Semelhantes: mesma categoria ou preço até 25% de diferença
  const sem = V.filter((x) => x.id !== v.id && x.status !== "vendido")
    .map((x) => ({ x, d: Math.abs(x.preco - v.preco) / v.preco - (x.categoria === v.categoria ? 0.3 : 0) }))
    .sort((a, b) => a.d - b.d).slice(0, 3).map((o) => o.x);
  document.getElementById("semelhantes").innerHTML = sem.map(card).join("");

  // Pixel: o anúncio de catálogo usa content_ids = id do carro
  setTimeout(() => track("ViewContent", { content_ids: [v.id], content_type: "vehicle", value: v.preco, currency: "BRL" }), 300);
});
