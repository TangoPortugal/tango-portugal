(() => {
  function languageFromHash() {
    return /^#(?:english$|en-)/.test(window.location.hash) ? "en" : "es";
  }

  function showEdition() {
    const lang = languageFromHash();
    document.documentElement.dataset.readingLanguage = lang;
    document.documentElement.lang = lang;
    if (!document.body) return;

    const article = document.querySelector('[data-edition="' + lang + '"]');
    document.title = article.querySelector("h1").textContent.trim();
    document.querySelectorAll(".languages a").forEach((link) => {
      if (link.dataset.lang === lang) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
    const skip = document.querySelector(".skip");
    skip.href = "#" + lang + "-tradicion";
    skip.textContent = lang === "en" ? "Skip to the essay" : "Saltar al texto";
  }

  showEdition();
  document.addEventListener("DOMContentLoaded", showEdition, { once: true });
  window.addEventListener("hashchange", () => {
    const previous = document.documentElement.dataset.readingLanguage;
    showEdition();
    if (previous !== languageFromHash()) {
      const target = document.getElementById(window.location.hash.slice(1));
      if (target) {
        target.scrollIntoView();
        if (target.hasAttribute("tabindex")) target.focus({ preventScroll: true });
      }
    }
  });
})();
