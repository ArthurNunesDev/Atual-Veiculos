document.addEventListener("DOMContentLoaded", () => {
  const { V, card } = window.AV;
  const form = document.getElementById("filtros");
  const lista = document.getElementById("lista");
  const contagem = document.getElementById("contagem");
  const ordem = document.getElementById("ordem");

  // Opções dinâmicas
  const marcas = [...new Set(V.map((v) => v.marca))].sort();
  form.marca.insertAdjacentHTML("beforeend", marcas.map((m) => `<option>${m}</option>`).join(""));
  const anos = [...new Set(V.map((v) => parseInt(v.ano.split("/")[1], 10)))].sort((a, b) => b - a);
  form.ano.insertAdjacentHTML("beforeend", anos.map((a) => `<option value="${a}">${a}</option>`).join(""));

  // Estado inicial a partir da URL (links de anúncios podem vir filtrados)
  const q = new URLSearchParams(location.search);
  if (q.get("q")) form.q.value = q.get("q");
  if (q.get("marca")) form.marca.value = q.get("marca");
  if (q.get("pmin")) form.pmin.value = q.get("pmin");
  if (q.get("pmax")) form.pmax.value = q.get("pmax");
  if (q.get("ano")) form.ano.value = q.get("ano");
  if (q.get("km")) form.km.value = q.get("km");
  if (q.get("ordem")) ordem.value = q.get("ordem");
  q.getAll("categoria").forEach((c) => { const i = form.querySelector(`[name=categoria][value="${c}"]`); if (i) i.checked = true; });
  q.getAll("cambio").forEach((c) => { const i = form.querySelector(`[name=cambio][value="${c}"]`); if (i) i.checked = true; });

  const norm = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const anoModelo = (v) => parseInt(v.ano.split("/")[1], 10);

  function filtra() {
    const busca = norm(form.q.value.trim());
    const cats = [...form.querySelectorAll("[name=categoria]:checked")].map((i) => i.value);
    const cambios = [...form.querySelectorAll("[name=cambio]:checked")].map((i) => i.value);
    const pmin = +form.pmin.value || 0;
    const pmax = +form.pmax.value || Infinity;
    const ano = +form.ano.value || 0;
    const kmMax = +form.km.value || Infinity;

    let r = V.filter((v) => {
      if (busca && !norm([v.marca, v.modelo, v.versao, v.cambio, v.cor, v.combustivel, v.categoria].join(" ")).includes(busca)) return false;
      if (cats.length && !cats.includes(v.categoria)) return false;
      if (cambios.length && !cambios.some((c) => v.cambio.startsWith(c))) return false;
      if (form.marca.value && v.marca !== form.marca.value) return false;
      if (v.preco < pmin || v.preco > pmax) return false;
      if (anoModelo(v) < ano) return false;
      if (v.km > kmMax) return false;
      return true;
    });

    const ord = {
      recentes: (a, b) => new Date(b.chegouEm) - new Date(a.chegouEm),
      menor: (a, b) => a.preco - b.preco,
      maior: (a, b) => b.preco - a.preco,
      ano: (a, b) => anoModelo(b) - anoModelo(a),
      km: (a, b) => a.km - b.km,
    }[ordem.value];
    const peso = { disponivel: 0, reservado: 1, vendido: 2 };
    r.sort((a, b) => (peso[a.status] - peso[b.status]) || ord(a, b));

    const disp = r.filter((v) => v.status !== "vendido").length;
    contagem.textContent = disp === 1 ? "1 carro disponível" : `${disp} carros disponíveis`;
    lista.innerHTML = r.length
      ? r.map(card).join("")
      : `<div class="vazio"><h3>Nenhum carro com esses filtros</h3><p>Tire algum filtro ou diga no WhatsApp o que você procura. A gente avisa quando chegar.</p>
         <a href="#" class="btn btn-whats" data-whats="Olá! Não achei no site o carro que procuro. Procuro: ">Avisar pelo WhatsApp</a></div>`;
    lista.querySelectorAll(".card").forEach((c, i) => (c.style.animationDelay = Math.min(i, 8) * 45 + "ms"));

    // Mantém a URL com os filtros (para compartilhar)
    const p = new URLSearchParams();
    new FormData(form).forEach((val, key) => val && p.append(key, val));
    if (ordem.value !== "recentes") p.set("ordem", ordem.value);
    history.replaceState(null, "", p.toString() ? "?" + p : location.pathname);
  }

  let t;
  form.addEventListener("input", () => { clearTimeout(t); t = setTimeout(filtra, 120); });
  form.addEventListener("reset", () => setTimeout(filtra, 0));
  ordem.addEventListener("change", filtra);

  // Gaveta de filtros no celular
  const abrir = () => document.body.classList.add("filtros-open");
  const fechar = () => document.body.classList.remove("filtros-open");
  document.getElementById("abrir-filtros").addEventListener("click", abrir);
  document.getElementById("f-ver").addEventListener("click", fechar);
  document.addEventListener("click", (e) => {
    if (document.body.classList.contains("filtros-open") && !e.target.closest("#filtros, #abrir-filtros")) fechar();
  });
  document.addEventListener("keydown", (e) => e.key === "Escape" && fechar());

  filtra();
});
