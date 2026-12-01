/* Muestra cada bloque al entrar en pantalla. Sin JS todo se ve igual. */
(function () {
  if (
    !("IntersectionObserver" in window) ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    return;

  var items = document.querySelectorAll(
    ".section-headline, .section-sub, .stat-item, .stats-closing, " +
      ".service-card, .ticker-wrap, .portfolio-card, .process-step, " +
      ".founder-info-side, .founder-testimonial-side, .faq-item, " +
      ".contact-card-pane, .final-cta-inner > *, .footer-inner, " +
      ".audit-legal .wrap",
  );

  var observer = new IntersectionObserver(
    function (entries) {
      var order = 0;
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        observer.unobserve(el);
        // Los que entran a la vez aparecen en cascada.
        el.style.setProperty("--reveal-delay", Math.min(order++, 5) * 90 + "ms");
        el.classList.add("is-in");
      });
    },
    { rootMargin: "0px 0px -40px 0px" },
  );

  items.forEach(function (el) {
    el.classList.add("reveal");
    // Al terminar se quitan las clases para no interferir con el resto.
    el.addEventListener("animationend", function done(e) {
      if (e.target !== el) return;
      el.classList.remove("reveal", "is-in");
      el.style.removeProperty("--reveal-delay");
      el.removeEventListener("animationend", done);
    });
    observer.observe(el);
  });
})();
