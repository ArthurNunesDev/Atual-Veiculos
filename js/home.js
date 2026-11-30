document.addEventListener("DOMContentLoaded", () => {
  const { L, V, card, carSVG, esc } = window.AV;

  // Destaques: disponíveis, mais recentes primeiro
  const destaques = V.filter((v) => v.status !== "vendido")
    .sort((a, b) => (b.destaque - a.destaque) || new Date(b.chegouEm) - new Date(a.chegouEm))
    .slice(0, 8);
  const trilho = document.getElementById("destaques");
  trilho.innerHTML = destaques.map(card).join("");
  document.querySelectorAll("[data-trilho]").forEach((b) =>
    b.addEventListener("click", () => {
      const w = trilho.querySelector(".card")?.offsetWidth || 300;
      trilho.scrollBy({ left: (w + 20) * +b.dataset.trilho, behavior: "smooth" });
    })
  );

  // Letreiro de marcas (duplicado para rolar sem emenda)
  const marcas = [...new Set(V.map((v) => v.marca))].sort();
  const itens = marcas.map((m) => `<a href="estoque.html?marca=${encodeURIComponent(m)}">${esc(m)}</a>`).join("");
  document.getElementById("marcas").innerHTML = itens + itens.replace(/<a /g, '<a tabindex="-1" aria-hidden="true" ');

  // Categorias
  const cats = [
    ["hatch", "Hatch", "Econômico para a cidade", "#f5b800"],
    ["sedan", "Sedã", "Porta-malas e conforto", "#e7eaee"],
    ["suv", "SUV", "Mais altura e espaço", "#5b8def"],
    ["picape", "Picape", "Para trabalho e lazer", "#e05a47"],
  ];
  document.getElementById("cats").innerHTML = cats.map(([k, nome, txt, cor]) => {
    const n = V.filter((v) => v.categoria === k && v.status !== "vendido").length;
    return `<a class="cat" href="estoque.html?categoria=${k}">
      <div><h3>${nome}</h3><p class="cat-txt">${txt}</p><p class="cat-n">${n} ${n === 1 ? "carro" : "carros"}</p></div>
      ${carSVG({ categoria: k, corHex: cor, marca: nome, modelo: "", cor: "" })}
    </a>`;
  }).join("");

  // Carro que atravessa a pista no hero
  document.getElementById("hero-carro").innerHTML = carSVG({ categoria: "suv", corHex: "#f5b800", marca: "", modelo: "", cor: "" });

  // Animação da troca
  document.getElementById("troca-vis").innerHTML =
    carSVG({ categoria: "hatch", corHex: "#9aa1a9", marca: "", modelo: "", cor: "" }, "a") +
    carSVG({ categoria: "suv", corHex: "#1446a0", marca: "", modelo: "", cor: "" }, "b");

  // Informações da loja
  const ico = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${d}</svg>`;
  document.getElementById("info-loja").innerHTML = `
    <li>${ico('<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/>')}<div><strong>${esc(L.endereco)}</strong><br><a href="${L.mapsUrl}" target="_blank" rel="noopener">Abrir no Google Maps</a></div></li>
    <li>${ico('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>')}<dl class="horarios">${L.horarios.map(([d, h]) => `<dt>${d}</dt><dd>${h}</dd>`).join("")}</dl></li>`;
  document.getElementById("mapa").src = L.mapsEmbed;
});
