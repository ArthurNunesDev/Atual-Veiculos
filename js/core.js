/* Atual Veículos — funções compartilhadas por todas as páginas */
(function () {
  const L = window.LOJA;
  const V = window.VEICULOS || [];

  /* ---------- Formatação ---------- */
  const brl = (n, dec = 0) =>
    n.toLocaleString("pt-BR", { style: "currency", currency: "BRL", minimumFractionDigits: dec, maximumFractionDigits: dec });
  const km = (n) => n.toLocaleString("pt-BR") + " km";
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* Parcela pela tabela Price */
  function parcela(valorFinanciado, meses, taxa = L.financiamento.taxaMensal) {
    if (valorFinanciado <= 0) return 0;
    if (!taxa) return valorFinanciado / meses;
    return (valorFinanciado * taxa) / (1 - Math.pow(1 + taxa, -meses));
  }
  const parcelaPadrao = (preco) =>
    parcela(preco * (1 - L.financiamento.entradaPadrao), L.financiamento.prazoPadrao);

  /* ---------- WhatsApp com rodízio de vendedores ---------- */
  function vendedorDaVez() {
    const vs = L.vendedores;
    let i = 0;
    try {
      i = parseInt(localStorage.getItem("av_vend") || "0", 10) % vs.length;
      localStorage.setItem("av_vend", String((i + 1) % vs.length));
    } catch (e) {}
    return vs[i] || vs[0];
  }
  function waLink(msg) {
    const v = vendedorDaVez();
    return "https://wa.me/" + v.whatsapp + "?text=" + encodeURIComponent(msg);
  }
  function abrirWhats(msg, origem) {
    track("Contact", { content_name: origem || "whatsapp" });
    window.open(waLink(msg), "_blank", "noopener");
  }

  /* ---------- Meta Pixel ---------- */
  function initPixel() {
    if (!L.metaPixelId) return;
    /* eslint-disable */
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
    n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
    document,'script','https://connect.facebook.net/en_US/fbevents.js');
    /* eslint-enable */
    fbq("init", L.metaPixelId);
    fbq("track", "PageView");
  }
  function track(evento, dados) {
    if (window.fbq) window.fbq("track", evento, dados || {});
  }

  /* ---------- Ilustração do carro (quando não há foto) ---------- */
  const SHAPES = {
    hatch: {
      body: "M22 120 L22 100 C22 88 30 82 46 80 L110 74 C130 56 150 44 175 42 L285 42 C305 42 318 52 330 70 L350 90 C356 98 358 108 358 120 Z",
      win: "M122 74 C140 58 156 50 176 50 L230 50 L230 74 Z M240 50 L282 50 C298 50 308 57 318 72 L240 74 Z",
      wheels: [92, 292],
    },
    sedan: {
      body: "M12 120 L12 102 C12 90 20 84 38 82 L104 76 C128 56 150 44 180 42 L262 42 C285 42 300 54 318 76 L368 82 C380 84 388 94 388 106 L388 120 Z",
      win: "M118 76 C138 58 156 50 182 50 L230 50 L230 76 Z M240 50 L262 50 C280 50 292 58 304 76 L240 76 Z",
      wheels: [86, 318],
    },
    suv: {
      body: "M16 120 L16 94 C16 82 24 76 40 74 L90 68 C108 46 122 32 150 32 L304 32 C320 32 330 40 338 56 L356 86 C362 96 364 108 364 120 Z",
      win: "M104 68 C118 50 130 40 152 40 L218 40 L218 68 Z M228 40 L300 40 C314 40 320 46 326 58 L330 68 L228 68 Z",
      wheels: [94, 296],
    },
    picape: {
      body: "M10 120 L10 98 C10 86 18 80 34 78 L94 72 C112 50 128 38 154 38 L236 38 C248 38 254 46 258 58 L262 76 L384 76 C390 76 392 82 392 90 L392 120 Z",
      win: "M108 72 C124 54 136 46 156 46 L196 46 L196 72 Z M204 46 L236 46 C244 46 248 52 250 60 L252 72 L204 72 Z",
      wheels: [80, 322],
    },
  };
  function carSVG(v, extraClass = "") {
    const s = SHAPES[v.categoria] || SHAPES.hatch;
    const wheel = (cx) => `
      <g class="wheel" style="transform-origin:${cx}px 120px">
        <circle cx="${cx}" cy="120" r="25" fill="#16191d"/>
        <circle cx="${cx}" cy="120" r="14" fill="#c9ced4"/>
        <path d="M${cx} 108 L${cx} 132 M${cx - 12} 120 L${cx + 12} 120" stroke="#7c838b" stroke-width="3"/>
        <circle cx="${cx}" cy="120" r="4" fill="#16191d"/>
      </g>`;
    return `<svg class="car-svg ${extraClass}" viewBox="0 0 400 160" role="img" aria-label="${esc(v.marca + " " + v.modelo)} ${esc(v.cor)}">
      <ellipse cx="200" cy="146" rx="180" ry="7" fill="rgba(0,0,0,.18)"/>
      <g class="car-body">
        <path d="${s.body}" fill="${v.corHex}" stroke="rgba(0,0,0,.35)" stroke-width="1.5"/>
        <path d="${s.win}" fill="#2a3644" opacity=".88"/>
        <path d="M30 98 L370 98" stroke="rgba(255,255,255,.35)" stroke-width="2"/>
        <rect x="${s.wheels[0] - 70}" y="88" width="16" height="6" rx="3" fill="#ffe9a8"/>
        ${s.wheels.map(wheel).join("")}
      </g>
    </svg>`;
  }
  function midia(v, cls = "") {
    if (v.fotos && v.fotos.length) {
      return `<img src="${esc(v.fotos[0])}" alt="${esc(v.marca + " " + v.modelo + " " + v.versao)}" loading="lazy" class="${cls}">`;
    }
    return carSVG(v, cls);
  }

  /* ---------- Card de veículo ---------- */
  const novo = (v) => v.chegouEm && (Date.now() - new Date(v.chegouEm)) / 864e5 <= 10;
  function selo(v) {
    if (v.status === "vendido") return `<span class="selo selo-vendido">Vendido</span>`;
    if (v.status === "reservado") return `<span class="selo selo-reservado">Reservado</span>`;
    if (v.precoAntigo) return `<span class="selo selo-baixou">Baixou o preço</span>`;
    if (novo(v)) return `<span class="selo selo-novo">Acabou de chegar</span>`;
    return "";
  }
  function card(v) {
    const url = "veiculo.html?id=" + encodeURIComponent(v.id);
    const vendido = v.status === "vendido";
    return `<article class="card${vendido ? " is-vendido" : ""}">
      <a href="${url}" class="card-link" aria-label="Ver ${esc(v.marca + " " + v.modelo + " " + v.ano)}">
        <div class="card-media cat-${v.categoria}">${midia(v)}${selo(v)}</div>
        <div class="card-body">
          <h3 class="card-title">${esc(v.marca)} ${esc(v.modelo)}</h3>
          <p class="card-versao">${esc(v.versao)}</p>
          <ul class="card-specs">
            <li>${esc(v.ano)}</li><li>${km(v.km)}</li><li>${esc(v.cambio.replace(" CVT", ""))}</li>
          </ul>
          <div class="card-preco">
            ${v.precoAntigo ? `<s>${brl(v.precoAntigo)}</s>` : ""}
            <strong>${brl(v.preco)}</strong>
            ${vendido ? "" : `<span>ou ${L.financiamento.prazoPadrao}x de ${brl(parcelaPadrao(v.preco))}*</span>`}
          </div>
        </div>
      </a>
    </article>`;
  }

  /* ---------- Cabeçalho e rodapé ---------- */
  const NAV = [
    ["index.html", "Início"],
    ["estoque.html", "Estoque"],
    ["financiamento.html", "Financiamento"],
    ["troca.html", "Venda ou troque"],
    ["sobre.html", "A loja"],
  ];
  const logo = `<span class="placa" aria-hidden="true"><span class="placa-faixa">BRASIL</span><span class="placa-txt">ATUAL</span></span><span class="logo-sub">Veículos</span>`;
  const icoWhats = `<svg viewBox="0 0 24 24" aria-hidden="true" class="ico"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.3.8 3.2.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.2-.2-.4-.3Z"/></svg>`;

  function header() {
    const here = location.pathname.split("/").pop() || "index.html";
    const el = document.getElementById("site-header");
    if (!el) return;
    el.innerHTML = `
      <div class="wrap header-in">
        <a href="index.html" class="logo" aria-label="${L.nome} — início">${logo}</a>
        <nav class="nav" id="nav" aria-label="Principal">
          ${NAV.map(([h, t]) => `<a href="${h}"${here === h || (here === "veiculo.html" && h === "estoque.html") ? ' aria-current="page"' : ""}>${t}</a>`).join("")}
          <a href="#" class="btn btn-whats nav-whats" data-whats="Olá! Vim pelo site da Atual Veículos e quero atendimento.">${icoWhats}Falar no WhatsApp</a>
        </nav>
        <button class="menu-btn" aria-controls="nav" aria-expanded="false" aria-label="Abrir menu"><span></span><span></span><span></span></button>
      </div>`;
    const btn = el.querySelector(".menu-btn");
    btn.addEventListener("click", () => {
      const open = document.body.classList.toggle("menu-open");
      btn.setAttribute("aria-expanded", open);
      btn.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    });
    const onScroll = () => el.classList.toggle("is-scrolled", scrollY > 8);
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function footer() {
    const el = document.getElementById("site-footer");
    if (!el) return;
    el.innerHTML = `
      <div class="wrap footer-grid">
        <div>
          <a href="index.html" class="logo logo-footer">${logo}</a>
          <p class="footer-slogan">${L.slogan}. ${L.cidade}, ${L.estado}.</p>
        </div>
        <div>
          <h2 class="footer-h">Visite a loja</h2>
          <p>${esc(L.endereco)}</p>
          <p><a href="${L.mapsUrl}" target="_blank" rel="noopener">Como chegar</a></p>
        </div>
        <div>
          <h2 class="footer-h">Horários</h2>
          <dl class="horarios">${L.horarios.map(([d, h]) => `<dt>${d}</dt><dd>${h}</dd>`).join("")}</dl>
        </div>
        <div>
          <h2 class="footer-h">Contato</h2>
          <p><a href="#" data-whats="Olá! Vim pelo site e quero atendimento.">WhatsApp ${esc(L.telefone)}</a></p>
          <p><a href="${L.instagram}" target="_blank" rel="noopener">Instagram @atual.veiculos</a></p>
        </div>
      </div>
      <div class="wrap footer-base">
        <p>© ${new Date().getFullYear()} ${L.nome} · CNPJ ${L.cnpj}</p>
        <p>*Parcelas estimadas com ${Math.round(L.financiamento.entradaPadrao * 100)}% de entrada e taxa de ${(L.financiamento.taxaMensal * 100).toFixed(2).replace(".", ",")}% a.m., sujeitas à aprovação de crédito. <a href="privacidade.html">Privacidade</a></p>
      </div>`;
  }

  function whatsFlutuante() {
    if (document.querySelector(".whats-float")) return;
    const a = document.createElement("a");
    a.href = "#";
    a.className = "whats-float";
    a.setAttribute("aria-label", "Falar no WhatsApp");
    a.dataset.whats = document.body.dataset.whatsMsg || "Olá! Vim pelo site da Atual Veículos e quero atendimento.";
    a.innerHTML = icoWhats + `<span>Fale com a gente</span>`;
    document.body.appendChild(a);
  }

  /* Delegação: qualquer elemento com data-whats abre o WhatsApp */
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-whats]");
    if (!t) return;
    e.preventDefault();
    abrirWhats(t.dataset.whats, t.dataset.origem);
  });

  /* ---------- Animações ao rolar ---------- */
  function reveal() {
    const els = document.querySelectorAll("[data-reveal]");
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach((e) => e.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      }),
      { rootMargin: "0px 0px -8% 0px" }
    );
    els.forEach((e) => io.observe(e));
  }

  /* ---------- Odômetro (dígitos que rolam) ---------- */
  function odometro(el) {
    let atual = "";
    return function set(texto) {
      if (texto === atual) return;
      const chars = texto.split("");
      if (chars.length !== atual.length) {
        el.innerHTML = chars.map((c) =>
          /\d/.test(c)
            ? `<span class="odo-d"><span class="odo-strip">${"0123456789".split("").map((d) => `<span>${d}</span>`).join("")}</span></span>`
            : `<span class="odo-s">${c}</span>`
        ).join("");
        el.setAttribute("aria-label", texto);
        void el.offsetWidth; // força layout para a transição partir do 0
      }
      const strips = el.querySelectorAll(".odo-d .odo-strip");
      let k = 0;
      chars.forEach((c) => {
        if (/\d/.test(c)) strips[k++].style.transform = `translateY(-${parseInt(c, 10) * 10}%)`;
      });
      el.setAttribute("aria-label", texto);
      atual = texto;
    };
  }

  window.AV = { L, V, brl, km, esc, parcela, parcelaPadrao, card, carSVG, midia, waLink, abrirWhats, track, odometro, icoWhats, novo };

  document.addEventListener("DOMContentLoaded", () => {
    header();
    footer();
    whatsFlutuante();
    initPixel();
    reveal();
    document.documentElement.classList.add("js-ready");
  });
})();
