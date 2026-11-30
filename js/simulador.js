/* Simulador de parcela com odômetro. Funciona em qualquer página com #simulador. */
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("simulador");
  if (!form) return;
  const { L, brl, parcela, odometro } = window.AV;
  const valor = form.querySelector("#sim-valor");
  const entrada = form.querySelector("#sim-entrada");
  const prazosEl = form.querySelector("#sim-prazos");
  const outV = form.querySelector("#out-valor");
  const outE = form.querySelector("#out-entrada");
  const resumo = form.querySelector("#sim-resumo");
  const cta = form.querySelector("#sim-cta");
  const setOdo = odometro(form.querySelector("#odo"));

  // Valores vindos da URL (ex.: página do veículo -> financiamento)
  const q = new URLSearchParams(location.search);
  if (q.get("valor")) valor.value = q.get("valor");
  if (q.get("entrada")) entrada.value = q.get("entrada");
  let prazo = parseInt(q.get("prazo") || L.financiamento.prazoPadrao, 10);

  prazosEl.innerHTML = L.financiamento.prazos
    .map((p) => `<button type="button" data-p="${p}" aria-pressed="${p === prazo}">${p}x</button>`)
    .join("");
  prazosEl.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    prazo = parseInt(b.dataset.p, 10);
    prazosEl.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === b));
    atualiza();
  });

  const pinta = (r) => r.style.setProperty("--p", ((r.value - r.min) / (r.max - r.min)) * 100 + "%");

  function atualiza() {
    const v = +valor.value;
    entrada.max = Math.round(v * 0.9);
    if (+entrada.value > +entrada.max) entrada.value = entrada.max;
    const e = +entrada.value;
    const p = parcela(v - e, prazo);
    outV.textContent = brl(v);
    outE.textContent = brl(e);
    pinta(valor); pinta(entrada);
    setOdo(brl(Math.round(p)).replace(/\s/g, " "));
    resumo.textContent = `${prazo}x, financiando ${brl(v - e)}`;
    const params = new URLSearchParams({ valor: v, entrada: e, prazo });
    if (cta && cta.tagName === "A" && !cta.hasAttribute("data-local")) cta.href = "financiamento.html?" + params + "#ficha";
    form.dispatchEvent(new CustomEvent("simulou", { detail: { valor: v, entrada: e, prazo, parcela: p } }));
  }
  valor.addEventListener("input", atualiza);
  entrada.addEventListener("input", atualiza);

  // Começa em zero e rola até o valor (momento de abertura)
  setOdo("R$ 0.000");
  requestAnimationFrame(() => setTimeout(atualiza, 450));
});
