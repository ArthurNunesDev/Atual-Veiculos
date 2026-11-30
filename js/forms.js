/* Formulários de financiamento e troca.
   Sem servidor: ao enviar, o lead vai formatado para o WhatsApp do vendedor
   e o evento "Lead" é enviado ao Meta Pixel. */
document.addEventListener("DOMContentLoaded", () => {
  const { abrirWhats, track } = window.AV;

  const mascaras = {
    tel: (v) => v.replace(/\D/g, "").slice(0, 11).replace(/^(\d{2})(\d)/, "($1) $2").replace(/(\d{5})(\d{1,4})$/, "$1-$2"),
    cpf: (v) => v.replace(/\D/g, "").slice(0, 11).replace(/(\d{3})(\d)/, "$1.$2").replace(/(\d{3})(\d)/, "$1.$2").replace(/(\d{3})(\d{1,2})$/, "$1-$2"),
    placa: (v) => v.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 7),
    dinheiro: (v) => { const n = v.replace(/\D/g, ""); return n ? "R$ " + (+n).toLocaleString("pt-BR") : ""; },
    km: (v) => { const n = v.replace(/\D/g, ""); return n ? (+n).toLocaleString("pt-BR") : ""; },
  };
  document.querySelectorAll("[data-mask]").forEach((i) =>
    i.addEventListener("input", () => { i.value = mascaras[i.dataset.mask](i.value); })
  );

  function cpfValido(c) {
    c = c.replace(/\D/g, "");
    if (c.length !== 11 || /^(\d)\1+$/.test(c)) return false;
    for (let t = 9; t < 11; t++) {
      let s = 0;
      for (let i = 0; i < t; i++) s += +c[i] * (t + 1 - i);
      if (((s * 10) % 11) % 10 !== +c[t]) return false;
    }
    return true;
  }

  function erro(campo, texto) {
    const box = campo.closest(".campo") || campo.closest(".check");
    let el = box.querySelector(".erro");
    if (!texto) { campo.removeAttribute("aria-invalid"); el && el.remove(); return true; }
    campo.setAttribute("aria-invalid", "true");
    if (!el) { el = document.createElement("small"); el.className = "erro"; el.id = campo.id + "-erro"; box.appendChild(el); campo.setAttribute("aria-describedby", el.id); }
    el.textContent = texto;
    return false;
  }

  function valida(campo) {
    const v = campo.type === "checkbox" ? campo.checked : campo.value.trim();
    if (campo.required && !v) return erro(campo, campo.type === "checkbox" ? "Marque para continuar." : "Preencha este campo.");
    if (campo.dataset.mask === "tel" && v && v.replace(/\D/g, "").length < 10) return erro(campo, "Digite o telefone com DDD.");
    if (campo.dataset.mask === "cpf" && v && !cpfValido(v)) return erro(campo, "Confira o CPF: os números não batem.");
    return erro(campo, "");
  }

  document.querySelectorAll("form[data-form]").forEach((form) => {
    form.querySelectorAll("input, select, textarea").forEach((c) => c.addEventListener("blur", () => c.hasAttribute("aria-invalid") && valida(c)));

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const campos = [...form.querySelectorAll("input, select, textarea")].filter((c) => c.name);
      const ok = campos.map(valida).every(Boolean);
      if (!ok) { form.querySelector('[aria-invalid="true"]').focus(); return; }

      const linhas = campos
        .filter((c) => c.dataset.label && (c.type === "checkbox" ? false : c.value.trim()))
        .map((c) => `*${c.dataset.label}:* ${c.value.trim()}`);
      const titulo = form.dataset.titulo || "Contato pelo site";
      abrirWhats(`${titulo}\n\n${linhas.join("\n")}`, form.dataset.form);
      track("Lead", { content_name: form.dataset.form });

      form.querySelector(".form-campos").hidden = true;
      form.querySelector(".form-ok").classList.add("is-on");
      form.querySelector(".form-ok").focus();
    });
  });
});
