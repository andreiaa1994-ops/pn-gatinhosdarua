/* =====================================================
   PN_GATINHOS DA RUA — SCRIPT GLOBAL
   Menu mobile, links WhatsApp e formulário de contacto.
   ===================================================== */
(() => {
  "use strict";

  const config = window.PN_CONFIG || { whatsappNumber: "351926044168", groupName: "PN_Gatinhos da Rua" };

  window.pnWhatsAppLink = function (message) {
    const number = String(config.whatsappNumber || "").replace(/\D/g, "");
    const text = encodeURIComponent(message || `Olá! Gostaria de falar com a ${config.groupName}.`);
    return `https://wa.me/${number}?text=${text}`;
  };

  document.addEventListener("DOMContentLoaded", () => {
    const menuToggle = document.querySelector(".menu-toggle");
    const nav = document.querySelector(".main-nav");

    if (menuToggle && nav) {
      menuToggle.addEventListener("click", () => {
        const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
        menuToggle.setAttribute("aria-expanded", String(!isOpen));
        nav.classList.toggle("is-open", !isOpen);
        document.body.classList.toggle("menu-open", !isOpen);
      });

      nav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          menuToggle.setAttribute("aria-expanded", "false");
          nav.classList.remove("is-open");
          document.body.classList.remove("menu-open");
        });
      });
    }

    // Atualiza a ligação do menu para destacar a página atual.
    const currentPage = document.body.dataset.page;
    if (currentPage) {
      const currentLink = document.querySelector(`[data-nav="${currentPage}"]`);
      if (currentLink) currentLink.setAttribute("aria-current", "page");
    }

    // Ano automático no rodapé.
    document.querySelectorAll("[data-current-year]").forEach((item) => {
      item.textContent = new Date().getFullYear();
    });

    // Liga qualquer botão com a classe .js-whatsapp ao número central.
    document.querySelectorAll(".js-whatsapp").forEach((link) => {
      const message = link.dataset.waMessage || `Olá! Gostaria de falar com a ${config.groupName}.`;
      link.href = window.pnWhatsAppLink(message);
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    });

    // Formulário de contacto: prepara a mensagem e abre o WhatsApp.
    const contactForm = document.querySelector("#contact-form");
    if (contactForm) {
      contactForm.addEventListener("submit", (event) => {
        event.preventDefault();
        if (!contactForm.reportValidity()) return;
        const formData = new FormData(contactForm);
        const name = String(formData.get("nome") || "").trim();
        const email = String(formData.get("email") || "").trim();
        const subject = String(formData.get("assunto") || "Contacto geral").trim();
        const message = String(formData.get("mensagem") || "").trim();
        const whatsappMessage = `Olá! Sou ${name}.\nAssunto: ${subject}\nEmail: ${email}\nMensagem: ${message}`;
        window.open(window.pnWhatsAppLink(whatsappMessage), "_blank", "noopener,noreferrer");
        const feedback = contactForm.querySelector("[data-form-feedback]");
        if (feedback) feedback.textContent = "O WhatsApp foi aberto com a tua mensagem preparada. Envia-a para concluir o contacto.";
      });
    }

    // Pequena animação de entrada, respeitando a preferência por movimento reduzido.
    const revealItems = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const observer = new IntersectionObserver((entries, activeObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            activeObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
      revealItems.forEach((item) => observer.observe(item));
    } else {
      revealItems.forEach((item) => item.classList.add("is-visible"));
    }
  });
})();

// CARROSSEL DO HERO

document.addEventListener("DOMContentLoaded", () => {
  const carousel = document.querySelector(".hero-carousel");

  if (!carousel) return;

  const slides = carousel.querySelectorAll(".carousel-slide");
  const dots = carousel.querySelectorAll(".carousel-dot");
  const prev = carousel.querySelector(".carousel-prev");
  const next = carousel.querySelector(".carousel-next");

  let current = 0;
  let interval;

  function showSlide(index) {
    current = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {
      slide.classList.toggle("active", i === current);
    });

    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === current);
      dot.setAttribute("aria-current", i === current ? "true" : "false");
    });
  }

  function startCarousel() {
    clearInterval(interval);
    interval = setInterval(() => {
      showSlide(current + 1);
    }, 4000);
  }

  prev.addEventListener("click", () => {
    showSlide(current - 1);
    startCarousel();
  });

  next.addEventListener("click", () => {
    showSlide(current + 1);
    startCarousel();
  });

  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      showSlide(index);
      startCarousel();
    });
  });

  showSlide(0);
  startCarousel();
});

document.addEventListener("DOMContentLoaded", () => {

  const carousel = document.querySelector(".hero-carousel");

  if (!carousel) return;

  const slides = carousel.querySelectorAll(".carousel-slide");
  const dots = carousel.querySelectorAll(".carousel-dot");
  const prev = carousel.querySelector(".carousel-prev");
  const next = carousel.querySelector(".carousel-next");

  let current = 0;
  let interval;

  function showSlide(index) {

    current = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {
      slide.classList.toggle("active", i === current);
    });

    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === current);
    });
  }

  function startCarousel() {
    clearInterval(interval);

    interval = setInterval(() => {
      showSlide(current + 1);
    }, 5000);
  }

  prev.addEventListener("click", () => {
    showSlide(current - 1);
    startCarousel();
  });

  next.addEventListener("click", () => {
    showSlide(current + 1);
    startCarousel();
  });

  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      showSlide(index);
      startCarousel();
    });
  });

  showSlide(0);
  startCarousel();

});

/* =========================================
   CARROSSEL PRINCIPAL
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  const carousel = document.querySelector(
    ".hero-full-carousel .hero-carousel"
  );

  if (!carousel) return;

  const slides = carousel.querySelectorAll(".carousel-slide");
  const dots = carousel.querySelectorAll(".carousel-dot");

  const prev = carousel.querySelector(".carousel-prev");
  const next = carousel.querySelector(".carousel-next");

  if (!slides.length || !prev || !next) return;

  let current = 0;
  let timer;

  function showSlide(index) {

    current = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {
      slide.classList.toggle("active", i === current);
    });

    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === current);

      dot.setAttribute(
        "aria-current",
        i === current ? "true" : "false"
      );
    });

  }

  function restartTimer() {

    clearInterval(timer);

    timer = setInterval(() => {
      showSlide(current + 1);
    }, 5000);

  }

  prev.addEventListener("click", () => {

    showSlide(current - 1);
    restartTimer();

  });

  next.addEventListener("click", () => {

    showSlide(current + 1);
    restartTimer();

  });

  dots.forEach((dot, index) => {

    dot.addEventListener("click", () => {

      showSlide(index);
      restartTimer();

    });

  });

  showSlide(0);
  restartTimer();

});

document.querySelectorAll(".donation-copy").forEach(button => {
    button.addEventListener("click", async () => {
        const value = button.dataset.copy;

        try {
            await navigator.clipboard.writeText(value);

            const originalText = button.textContent;
            button.textContent = "Copiado!";

            setTimeout(() => {
                button.textContent = originalText;
            }, 2000);

        } catch (error) {
            button.textContent = "Não foi possível copiar";
        }
    });
});