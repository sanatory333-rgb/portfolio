const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Відкрити меню" : "Закрити меню");
    mainNav.classList.toggle("is-open", !isOpen);
    document.body.classList.toggle("menu-open", !isOpen);
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Відкрити меню");
      mainNav.classList.remove("is-open");
      document.body.classList.remove("menu-open");
    });
  });
}

const revealElements = document.querySelectorAll(
  ".section-heading, .project-card, .service-card, .benefit-card, .contact-shell",
);

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );

  revealElements.forEach((element, index) => {
    element.classList.add("reveal");
    element.style.transitionDelay = `${Math.min(index % 3, 2) * 70}ms`;
    revealObserver.observe(element);
  });
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

const contactForm = document.querySelector("#contact-form");
const toast = document.querySelector(".toast");
let toastTimeout;

if (contactForm && toast) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;

    const formData = new FormData(contactForm);
    const name = String(formData.get("name")).trim();
    const niche = String(formData.get("niche")).trim();
    const contact = String(formData.get("contact")).trim();
    const message = [
      "Вітаю! Хочу обговорити проєкт.",
      `Ім'я: ${name}`,
      `Ніша: ${niche}`,
      `Контакт: ${contact}`,
    ].join("\n");
    const telegramUrl = `https://t.me/MrJackq?text=${encodeURIComponent(message)}`;

    toast.textContent = "Відкриваємо Telegram із вашим запитом…";
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimeout);
    toastTimeout = window.setTimeout(() => toast.classList.remove("is-visible"), 4000);
    window.setTimeout(() => {
      window.location.href = telegramUrl;
    }, 850);
  });
}
