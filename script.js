// ==========================================================================
// Dra. Marta Luzia — Interactive Functionality
// ==========================================================================

const WHATSAPP_NUMBER = "552422260005";

document.addEventListener("DOMContentLoaded", () => {
  initPortraitPlaceholders();
  initStickyHeaderAndNav();
  initMobileDrawer();
  initScrollReveal();
  initTestimonialsCarousel();
  initFaqAccordion();
  initModals();
});

/**
 * Checks whether professional portraits exist at:
 * - assets/images/dra-hero.png
 * - assets/images/dra-sobre.png
 * Displays the luxury placeholder when absent and reveals the photo seamlessly once added.
 */
function initPortraitPlaceholders() {
  const slots = document.querySelectorAll("[data-portrait-slot]");
  slots.forEach((slot) => {
    const img = slot.querySelector(".portrait-img");
    if (!img) return;

    const markLoaded = () => {
      if (img.naturalWidth > 0) {
        slot.classList.add("has-image");
        if (img.naturalWidth < 260) {
          slot.classList.add("low-res-portrait");
        } else {
          slot.classList.remove("low-res-portrait");
        }
      } else {
        slot.classList.remove("has-image");
      }
    };

    const markMissing = () => {
      slot.classList.remove("has-image");
    };

    img.addEventListener("load", markLoaded);
    img.addEventListener("error", markMissing);

    if (img.complete) {
      if (img.naturalWidth > 0) {
        markLoaded();
      } else {
        markMissing();
      }
    }
  });
}

/**
 * Sticky header scroll state and active navigation highlighting
 */
function initStickyHeaderAndNav() {
  const header = document.getElementById("siteHeader");
  const navLinks = document.querySelectorAll(".main-nav .nav-link");
  const sections = Array.from(document.querySelectorAll("main section[id]"));

  const updateOnScroll = () => {
    if (window.scrollY > 24) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }

    const scrollPos = window.scrollY + 140;
    let currentId = "inicio";

    for (const section of sections) {
      if (section.offsetTop <= scrollPos) {
        currentId = section.id;
      }
    }

    navLinks.forEach((link) => {
      const target = link.getAttribute("href").replace("#", "");
      link.classList.toggle("active", target === currentId);
    });
  };

  window.addEventListener("scroll", updateOnScroll, { passive: true });
  updateOnScroll();
}

/**
 * Mobile Navigation Drawer
 */
function initMobileDrawer() {
  const toggleBtn = document.getElementById("mobileMenuToggle");
  const drawer = document.getElementById("mobileNavDrawer");
  if (!toggleBtn || !drawer) return;

  const setOpen = (isOpen) => {
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
    drawer.setAttribute("aria-hidden", String(!isOpen));
    drawer.classList.toggle("open", isOpen);
  };

  toggleBtn.addEventListener("click", () => {
    const currentlyOpen = toggleBtn.getAttribute("aria-expanded") === "true";
    setOpen(!currentlyOpen);
  });

  drawer.querySelectorAll("a, button").forEach((el) => {
    el.addEventListener("click", () => setOpen(false));
  });
}

/**
 * Scroll Reveal Animation with IntersectionObserver
 */
function initScrollReveal() {
  const elements = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  elements.forEach((el) => observer.observe(el));
}

/**
 * Testimonials Carousel with responsive page count and controls
 */
function initTestimonialsCarousel() {
  const track = document.getElementById("testimonialsTrack");
  const prevBtn = document.getElementById("testimonialPrev");
  const nextBtn = document.getElementById("testimonialNext");
  const dotsContainer = document.getElementById("testimonialDots");
  if (!track || !prevBtn || !nextBtn || !dotsContainer) return;

  const cards = Array.from(track.querySelectorAll(".testimonial-card"));
  let currentPage = 0;

  const getPerPage = () => {
    if (window.innerWidth <= 640) return 1;
    if (window.innerWidth <= 960) return 2;
    return 3;
  };

  const getTotalPages = () => Math.max(1, Math.ceil(cards.length / getPerPage()));

  const renderDots = () => {
    const totalPages = getTotalPages();
    dotsContainer.innerHTML = "";
    for (let i = 0; i < totalPages; i += 1) {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = `carousel-dot${i === currentPage ? " active" : ""}`;
      dot.setAttribute("aria-label", `Página ${i + 1} de depoimentos`);
      dot.setAttribute("aria-selected", String(i === currentPage));
      dot.addEventListener("click", () => {
        currentPage = i;
        updateCarousel();
      });
      dotsContainer.appendChild(dot);
    }
  };

  const updateCarousel = () => {
    const totalPages = getTotalPages();
    if (currentPage >= totalPages) currentPage = 0;
    if (currentPage < 0) currentPage = totalPages - 1;

    const perPage = getPerPage();
    const firstCardIndex = currentPage * perPage;
    const targetCard = cards[firstCardIndex];
    const offset = targetCard ? targetCard.offsetLeft - cards[0].offsetLeft : 0;

    track.style.transform = `translateX(-${offset}px)`;

    Array.from(dotsContainer.children).forEach((dot, idx) => {
      dot.classList.toggle("active", idx === currentPage);
      dot.setAttribute("aria-selected", String(idx === currentPage));
    });
  };

  prevBtn.addEventListener("click", () => {
    currentPage -= 1;
    updateCarousel();
  });

  nextBtn.addEventListener("click", () => {
    currentPage += 1;
    updateCarousel();
  });

  window.addEventListener("resize", () => {
    renderDots();
    updateCarousel();
  });

  renderDots();
  updateCarousel();
}

/**
 * FAQ Accordion
 */
function initFaqAccordion() {
  const items = document.querySelectorAll(".faq-item");
  if (!items.length) return;

  items.forEach((item) => {
    const button = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");
    if (!button || !answer) return;

    button.addEventListener("click", () => {
      const willOpen = button.getAttribute("aria-expanded") !== "true";

      items.forEach((other) => {
        const otherBtn = other.querySelector(".faq-question");
        const otherAns = other.querySelector(".faq-answer");
        if (!otherBtn || !otherAns) return;
        other.classList.remove("open");
        otherBtn.setAttribute("aria-expanded", "false");
        otherAns.hidden = true;
      });

      if (willOpen) {
        item.classList.add("open");
        button.setAttribute("aria-expanded", "true");
        answer.hidden = false;
      }
    });
  });
}

/**
 * Interactive Modals for Treatments, Biography, and WhatsApp Scheduling
 */
function initModals() {
  const backdrop = document.getElementById("modalBackdrop");
  const content = document.getElementById("modalContent");
  const closeBtn = document.getElementById("modalClose");
  if (!backdrop || !content || !closeBtn) return;

  const treatmentsData = {
    facial: {
      label: "Estética Facial e Corporal",
      title: "Estética Facial e Corporal",
      description:
        "Protocolos personalizados que respeitam sua anatomia e expressão natural, promovendo revitalização cutânea, firmeza e contorno harmônico sem exageros.",
      bullets: [
        "Avaliação biológica e mapeamento facial/corporal individualizado",
        "Protocolos de revitalização, luminosidade e textura da pele",
        "Associação de tecnologias seguras e ativos biocompatíveis",
        "Acompanhamento próximo em cada etapa da evolução",
      ],
    },
    bioestimuladores: {
      label: "Bioestimuladores",
      title: "Bioestimuladores de Colágeno",
      description:
        "Estímulo gradual e fisiológico da produção natural de colágeno, devolvendo sustentação, elasticidade e qualidade dérmica de forma progressiva e elegante.",
      bullets: [
        "Melhora visível da firmeza e densidade da pele",
        "Resultados naturais que respeitam seus traços",
        "Planejamento conforme idade biológica e metabolismo celular",
        "Protocolos faciais e corporais de longa duração",
      ],
    },
    pele: {
      label: "Cuidados com a Pele",
      title: "Cuidados com a Pele (Skincare Científico)",
      description:
        "Estratégias clínicas e domiciliares baseadas em biologia celular para restaurar a barreira cutânea, controlar inflamações e prevenir o envelhecimento precoce.",
      bullets: [
        "Diagnóstico do microbioma e necessidades da barreira cutânea",
        "Prescrição de rotina prática e assertiva para o dia a dia",
        "Tratamento integrativo para manchas, acne e sensibilidade",
        "Prevenção antioxidante e fotoproteção inteligente",
      ],
    },
    emagrecimento: {
      label: "Emagrecimento",
      title: "Emagrecimento Saudável",
      description:
        "Abordagem integrativa focada em metabolismo, redução de inflamação crônica e composição corporal sustentável, aliando saúde sistêmica e estética corporal.",
      bullets: [
        "Olhar integrativo sobre metabolismo, sono e rotina",
        "Redução de medidas com preservação da firmeza tecidual",
        "Estratégias combinadas para celulite, retenção e flacidez",
        "Educação de hábitos leves e sustentáveis a longo prazo",
      ],
    },
    hormonal: {
      label: "Equilíbrio Hormonal",
      title: "Equilíbrio Hormonal e Bem-estar",
      description:
        "A pele e o corpo refletem o equilíbrio interno. Avaliamos sinais metabólicos e estilo de vida para potencializar vitalidade, disposição e respostas estéticas.",
      bullets: [
        "Leitura integrativa dos sinais de fadiga, estresse e pele",
        "Suporte à saúde celular, sono reparador e gerenciamento do cortisol",
        "Integração entre mente, corpo e estética consciente",
        "Plano de cuidado contínuo para longevidade com bem-estar",
      ],
    },
  };

  const openModal = (html) => {
    content.innerHTML = html;
    backdrop.classList.add("open");
    backdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    backdrop.classList.remove("open");
    backdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  const renderTreatmentModal = (key = "facial") => {
    const item = treatmentsData[key] || treatmentsData.facial;
    const tabsHtml = Object.entries(treatmentsData)
      .map(
        ([k, v]) =>
          `<button type="button" class="modal-tab${k === key ? " active" : ""}" data-switch-treatment="${k}">${v.label}</button>`
      )
      .join("");

    openModal(`
      <p class="modal-eyebrow">Protocolos Integrativos</p>
      <div class="modal-tabs">${tabsHtml}</div>
      <h2 class="modal-title" id="modalTitle">${item.title}</h2>
      <p class="modal-text">${item.description}</p>
      <ul class="modal-list">
        ${item.bullets.map((b) => `<li>${b}</li>`).join("")}
      </ul>
      <button type="button" class="btn btn-gold" data-open-contact-from-modal="${item.title}">
        <span>Agendar avaliação para este tratamento</span>
        <span class="btn-arrow" aria-hidden="true">→</span>
      </button>
    `);

    content.querySelectorAll("[data-switch-treatment]").forEach((btn) => {
      btn.addEventListener("click", () => {
        renderTreatmentModal(btn.getAttribute("data-switch-treatment"));
      });
    });

    const ctaBtn = content.querySelector("[data-open-contact-from-modal]");
    if (ctaBtn) {
      ctaBtn.addEventListener("click", () => {
        renderContactModal(ctaBtn.getAttribute("data-open-contact-from-modal"));
      });
    }
  };

  const renderHistoryModal = () => {
    openModal(`
      <p class="modal-eyebrow">Trajetória &amp; Propósito</p>
      <h2 class="modal-title" id="modalTitle">Dra. Marta Luzia — Bióloga Esteta Integrativa</h2>
      <p class="modal-text">
        Minha formação em Biologia despertou em mim um olhar profundo sobre como cada célula, tecido e sistema do corpo humano funciona de maneira interligada.
      </p>
      <p class="modal-text">
        Ao unir a ciência biológica à Estética Integrativa, construí um método de atendimento que vai além de procedimentos isolados: investigamos causas, respeitamos a fisiologia natural e desenhamos planos de cuidado éticos, seguros e personalizados.
      </p>
      <ul class="modal-list">
        <li>Graduação em Ciências Biológicas com registro ativo no CRBio</li>
        <li>Especialização em Estética Avançada e Abordagem Integrativa</li>
        <li>Atendimento humanizado focado em naturalidade, saúde e autoestima</li>
      </ul>
      <button type="button" class="btn btn-gold" data-open-contact-from-modal="Avaliação Integrativa">
        <span>Conversar com a Dra. Marta Luzia</span>
        <span class="btn-arrow" aria-hidden="true">→</span>
      </button>
    `);

    const ctaBtn = content.querySelector("[data-open-contact-from-modal]");
    if (ctaBtn) {
      ctaBtn.addEventListener("click", () => {
        renderContactModal("Avaliação Integrativa");
      });
    }
  };

  const renderContactModal = (preselected = "") => {
    const treatmentOptions = [
      "Avaliação Integrativa",
      "Estética Facial e Corporal",
      "Bioestimuladores de Colágeno",
      "Cuidados com a Pele",
      "Emagrecimento Saudável",
      "Equilíbrio Hormonal e Bem-estar",
    ];

    openModal(`
      <p class="modal-eyebrow">Agendamento &amp; Contato</p>
      <h2 class="modal-title" id="modalTitle">Fale com a Dra. Marta Luzia</h2>
      <p class="modal-text">
        Preencha seus dados abaixo para iniciar seu atendimento diretamente pelo WhatsApp <strong>(24) 2226-0005</strong>.
      </p>
      <form class="contact-form" id="contactModalForm">
        <div class="form-field">
          <label for="contactName">Seu nome</label>
          <input type="text" id="contactName" required placeholder="Como gostaria de ser chamada(o)?">
        </div>
        <div class="form-field">
          <label for="contactPhone">WhatsApp / Telefone</label>
          <input type="tel" id="contactPhone" required placeholder="(24) 90000-0000">
        </div>
        <div class="form-field">
          <label for="contactInterest">Assunto / Tratamento de interesse</label>
          <select id="contactInterest">
            ${treatmentOptions
              .map(
                (opt) =>
                  `<option value="${opt}"${preselected === opt ? " selected" : ""}>${opt}</option>`
              )
              .join("")}
          </select>
        </div>
        <div class="form-field">
          <label for="contactMessage">Mensagem (opcional)</label>
          <textarea id="contactMessage" rows="3" placeholder="Conte brevemente seu objetivo ou melhor horário para atendimento..."></textarea>
        </div>
        <div id="contactFormFeedback"></div>
        <button type="submit" class="btn btn-gold">
          <span>Continuar para o WhatsApp</span>
          <span class="btn-arrow" aria-hidden="true">→</span>
        </button>
      </form>
    `);

    const form = document.getElementById("contactModalForm");
    const feedback = document.getElementById("contactFormFeedback");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("contactName").value.trim();
      const phone = document.getElementById("contactPhone").value.trim();
      const interest = document.getElementById("contactInterest").value;
      const msg = document.getElementById("contactMessage").value.trim();

      const whatsappText = encodeURIComponent(
        `Olá, Dra. Marta Luzia! Me chamo ${name} (${phone}) e gostaria de agendar/saber mais sobre: ${interest}.${msg ? ` Observação: ${msg}` : ""}`
      );
      const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappText}`;

      feedback.innerHTML = `
        <div class="form-feedback">
          <strong>Mensagem pronta, ${name}!</strong><br>
          Clique abaixo para abrir a conversa no WhatsApp (24) 2226-0005:<br><br>
          <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-gold">
            Abrir conversa no WhatsApp →
          </a>
        </div>
      `;
    });
  };

  // Trigger bindings
  document.querySelectorAll("[data-treatment]").forEach((btn) => {
    btn.addEventListener("click", () => {
      renderTreatmentModal(btn.getAttribute("data-treatment"));
    });
  });

  document.querySelectorAll("[data-open-treatments]").forEach((btn) => {
    btn.addEventListener("click", () => {
      renderTreatmentModal(btn.getAttribute("data-open-treatments"));
    });
  });

  const historyBtn = document.getElementById("openHistoryBtn");
  if (historyBtn) {
    historyBtn.addEventListener("click", renderHistoryModal);
  }

  document.querySelectorAll("[data-open-contact]").forEach((btn) => {
    btn.addEventListener("click", () => renderContactModal());
  });

  closeBtn.addEventListener("click", closeModal);
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && backdrop.classList.contains("open")) {
      closeModal();
    }
  });
}
