// Genera auditoria/index.html (ES) y en/audit/index.html (EN).
// Uso: node _audit/build.mjs
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import * as cfg from "./config.mjs";

const root = new URL("../", import.meta.url);
const home = readFileSync(new URL("index.html", root), "utf8").replace(/\r\n/g, "\n");

// Piezas idénticas a las de la home, para no duplicarlas aquí.
function fromHome(re) {
  const m = home.match(re);
  if (!m) throw new Error("No encontrado en index.html: " + re);
  return m[0];
}
const LOGO = fromHome(/<svg\s+class="brand-logo"[\s\S]*?<\/svg>/);
const WA_ICON = fromHome(/<svg viewBox="0 0 24 24" aria-hidden="true">[\s\S]*?<\/svg>/);
const UMAMI = fromHome(/<script>\s*function loadUmami[\s\S]*?<\/script>/);
const FONTS = fromHome(/<link rel="preconnect" href="https:\/\/fonts\.googleapis[\s\S]*?rel="stylesheet"\s*\/>/);
const ICONS = fromHome(/<link rel="icon" type="image\/x-icon"[\s\S]*?site\.webmanifest" \/>/).replaceAll('href="assets/', 'href="/assets/');
const CONSENT = fromHome(/function setCookieConsent[\s\S]*?(?=\n\s*var locale)/);

const URLS = { es: "/auditoria/", en: "/en/audit/" };
const SITE = "https://arkeondata.com";
const WA = "https://wa.me/34623806299";
const NBSP = " ";

function money(n, lang) {
  const v = Number.isInteger(n) ? String(n) : n.toFixed(2);
  return lang === "es" ? v.replace(".", ",") + NBSP + "€" : "€" + v;
}

function content(lang) {
  const price = money(cfg.AUDIT_PRICE, lang);
  const total = money(
    Math.round(cfg.AUDIT_PRICE * (100 + cfg.AUDIT_VAT_PERCENT)) / 100,
    lang,
  );
  const es = {
    title: "Auditoría de IA para empresas | Arkeon",
    description: `Descubre dónde la IA puede ahorrar tiempo en tu empresa. Sesión de análisis y plan de acción por escrito por ${price} + IVA.`,
    nav: ["Servicios", "Proyectos", "Nosotros", "Auditoría"],
    call: "Agendar llamada",
    kicker: "Auditoría de IA",
    h1: ["Descubre dónde la IA puede", "ahorrar tiempo en tu empresa."],
    sub: "Analizamos cómo trabajáis y te entregamos un plan de acción concreto, hecho para tu empresa, no una plantilla.",
    price: `${price} + IVA`,
    priceLabel: cfg.AUDIT_PRICE_LABEL_ES,
    originalLabel: "Precio original:",
    discount: `Si después hacemos el proyecto juntos, los ${price} se descuentan.`,
    cta: "Reservar auditoría",
    includedH: "Qué incluye",
    included: [
      ["Sesión de análisis", "Videollamada en la que repasamos cómo trabajáis y qué tareas os quitan más tiempo."],
      ["Plan de acción por escrito", "Un documento hecho para tu empresa: dónde aplicar la IA, dónde no merece la pena, qué decisiones hay que tomar y cómo lo pondríamos en marcha por fases."],
      ["Presentación del plan", "Segunda videollamada en la que te explicamos el plan y resolvemos tus dudas."],
    ],
    howH: "Cómo funciona",
    how: [
      ["Reservas y pagas", "Pagas la auditoría de forma segura con Stripe y eliges día y hora para la primera videollamada."],
      ["Sesión de análisis", "Nos cuentas cómo trabajáis, qué programas usáis y qué os gustaría mejorar."],
      ["Preparamos tu plan", `Preparamos el plan de acción específico para tu empresa.`],
      ["Te lo presentamos", "Repasamos juntos el plan. Tú decides si seguir adelante con nosotros, por tu cuenta o no seguir."],
    ],
    whoH: "Para quién es",
    yesH: "Es para ti si",
    yes: [
      "Sabes que la IA puede ayudar a tu empresa pero no sabes por dónde empezar",
      "Tu equipo dedica horas a tareas repetitivas: presupuestos, pedidos, facturas, emails",
      "Quieres una opinión clara antes de invertir en un proyecto",
    ],
    noH: "No es para ti si",
    no: [
      "Buscas un curso o una formación general sobre IA",
      "Quieres que te hagamos el proyecto sin analizar antes vuestro caso",
    ],
    trust: [
      ["Sin compromiso", "la auditoría no te obliga a contratar nada después. El plan es tuyo."],
      ["Confidencialidad", "lo que nos cuentes y los datos que compartas solo se usan para preparar tu plan."],
    ],
    faqH: "¿Tienes dudas?<br />Las resolvemos.",
    faq: [
      ["¿Qué tengo que preparar?", "Nada especial. Solo tener claro qué tareas os quitan más tiempo. Si quieres, puedes enseñarnos los programas que usáis durante la llamada."],
      ["¿Tengo que contratar algo después?", `No. Si decides hacer el proyecto con nosotros, los ${price} se descuentan.`],
      ["¿Cómo se paga?", `Con tarjeta, de forma segura a través de Stripe. Recibirás la factura de ${cfg.COMPANY}`],
      ["¿Quién hace la auditoría?", "El equipo de Arkeon, especializado en aplicar IA y software a medida en empresas."],
    ],
    finalH: "¿Vemos dónde puede ayudar la IA en tu empresa?",
    doubts: (wa, mail) => `¿Tienes dudas antes de reservar? Escríbenos por WhatsApp al ${wa} o a ${mail}.`,
    legalBy: `Servicio prestado por ${cfg.COMPANY} · NIF ${cfg.COMPANY_NIF} · Barcelona`,
    legalPrice: `Precio: ${price} + IVA (${cfg.AUDIT_VAT_PERCENT}%), total ${total}`,
    links: ["Aviso legal", "Privacidad", "Términos de uso"],
    waMsg: "Hola, tengo una duda sobre la Auditoría de IA.",
    waTip: "Escríbenos por WhatsApp",
    cookie: (a) => `Usamos Umami, una herramienta de analítica sin cookies de seguimiento individual, para entender de forma agregada cómo se usa la web. Puedes aceptarlo o rechazarlo. Más info en nuestra ${a("Política de Privacidad")}.`,
    cookieBtns: ["Rechazar", "Aceptar"],
  };
  const en = {
    title: "AI Audit for Businesses | Arkeon",
    description: `Find out where AI can save your company time. Analysis session and written action plan for ${price} + VAT.`,
    nav: ["Services", "Work", "About", "Audit"],
    call: "Book a call",
    kicker: "AI Audit",
    h1: ["Find out where AI can", "save your company time."],
    sub: "We look at how you work and hand you a concrete action plan built for your business, not a template.",
    price: `${price} + VAT`,
    priceLabel: cfg.AUDIT_PRICE_LABEL_EN,
    originalLabel: "Original price:",
    discount: `If we then build the project together, the ${price} is deducted.`,
    cta: "Book the audit",
    includedH: "What's included",
    included: [
      ["Analysis session", `A video call where we go through how you work and which tasks take up most of your time.`],
      ["Written action plan", "A document built for your company: where to apply AI, where it isn't worth it, which decisions need to be made and how we'd roll it out in phases."],
      ["Plan walkthrough", "A second video call where we walk you through the plan and answer your questions."],
    ],
    howH: "How it works",
    how: [
      ["Book and pay", "You pay securely with Stripe and choose a date and time for the first call."],
      ["Analysis session", "You tell us how you work, which tools you use and what you'd like to improve."],
      ["We prepare your plan", `We prepare an action plan specific to your company.`],
      ["We present it", "We go through the plan together. You decide whether to move forward with us, on your own, or not at all."],
    ],
    whoH: "Who it's for",
    yesH: "It's for you if",
    yes: [
      "You know AI can help your company but don't know where to start",
      "Your team spends hours on repetitive tasks: quotes, orders, invoices, emails",
      "You want a clear opinion before investing in a project",
    ],
    noH: "It's not for you if",
    no: [
      "You're looking for a course or general training on AI",
      "You want us to build the project without first looking at your case",
    ],
    trust: [
      ["No strings attached", "the audit doesn't commit you to anything afterwards. The plan is yours."],
      ["Confidentiality", "what you tell us and the data you share are only used to prepare your plan."],
    ],
    faqH: "Have questions?<br />We've got answers.",
    faq: [
      ["What do I need to prepare?", "Nothing special. Just be clear about which tasks take up most of your time. If you like, you can show us the tools you use during the call."],
      ["Do I have to hire you afterwards?", `No. If you decide to do the project with us, the ${price} is deducted.`],
      ["How do I pay?", `By card, securely through Stripe. You'll receive the invoice from ${cfg.COMPANY}`],
      ["Who runs the audit?", "The Arkeon team, specialised in applying AI and custom software in companies."],
    ],
    finalH: "Shall we see where AI can help your business?",
    doubts: (wa, mail) => `Any questions before booking? Message us on WhatsApp at ${wa} or email ${mail}.`,
    legalBy: `Service provided by ${cfg.COMPANY} · Tax ID (NIF) ${cfg.COMPANY_NIF} · Barcelona`,
    legalPrice: `Price: ${price} + VAT (${cfg.AUDIT_VAT_PERCENT}%), total ${total}`,
    links: ["Legal notice", "Privacy", "Terms of use"],
    waMsg: "Hi, I have a question about the AI Audit.",
    waTip: "Message us on WhatsApp",
    cookie: (a) => `We use Umami, a cookie-less analytics tool, to understand aggregate site usage. You can accept or reject it. More info in our ${a("Privacy Policy")}.`,
    cookieBtns: ["Reject", "Accept"],
  };
  return lang === "es" ? es : en;
}

function page(lang) {
  const c = content(lang);
  const url = SITE + URLS[lang];
  const cta = `<a href="${cfg.STRIPE_URL}" class="btn-primary" target="_blank" rel="noopener">${c.cta} →</a>`;
  const price = `<div class="audit-price">
              <s class="audit-price-original"><span class="sr-only">${c.originalLabel} </span>${money(cfg.AUDIT_ORIGINAL_PRICE, lang)}</s>
              <span class="audit-price-value">${c.price}</span>
              <span class="step2-header-badge audit-price-label">${c.priceLabel}</span>
            </div>`;
  const points = (items, cls = "") =>
    `<ul class="service-points${cls}">
${items.map((i) => `                <li>${i}</li>`).join("\n")}
              </ul>`;
  const langBtn = (l, flag, title) =>
    `<button${l === lang ? ' class="active"' : ""} onclick="location.href='${URLS[l]}'" title="${title}">
        <img src="https://flagcdn.com/${flag}.svg" alt="${l.toUpperCase()}" class="flag-img" />
      </button>`;

  return `<!doctype html>
<!-- Generado por _audit/build.mjs. No editar a mano. -->
<html lang="${lang}">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${c.title}</title>
    <meta name="description" content="${c.description}" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${url}" />
    <meta property="og:title" content="${c.title}" />
    <meta property="og:description" content="${c.description}" />
    <link rel="canonical" href="${url}" />
    <link rel="alternate" hreflang="es" href="${SITE}${URLS.es}" />
    <link rel="alternate" hreflang="en" href="${SITE}${URLS.en}" />
    ${FONTS}
    ${ICONS}
    <link rel="stylesheet" href="/assets/contact-form.css" />
    <link rel="stylesheet" href="/assets/site.css" />
    <link rel="stylesheet" href="/assets/audit.css" />
    ${UMAMI}
  </head>
  <body>
    <header class="site-header">
      <div class="header-inner">
        <a class="brand" href="/">
          ${LOGO}
        </a>
        <nav class="main-nav">
          <a href="/#services" class="nav-item">${c.nav[0]}</a>
          <a href="/#work" class="nav-item">${c.nav[1]}</a>
          <a href="/#about" class="nav-item">${c.nav[2]}</a>
          <a href="${URLS[lang]}" class="nav-item" aria-current="page">${c.nav[3]}</a>
        </nav>
        <a href="/#contact-form" class="nav-cta">${c.call}</a>
      </div>
    </header>

    <div class="lang-sw">
      ${langBtn("en", "gb", "English")}
      ${langBtn("es", "es", "Español")}
    </div>

    <main id="top">
      <section class="hero">
        <div class="wrap hero-inner">
          <p class="section-label">${c.kicker}</p>
          <h1>${c.h1[0]} <em>${c.h1[1]}</em></h1>
          <p class="hero-sub">${c.sub}</p>
          ${price}
          <p class="audit-discount">${c.discount}</p>
          <div class="hero-actions">
            ${cta}
          </div>
        </div>
      </section>
      <div class="hero-fade" aria-hidden="true"></div>

      <section class="section" id="included">
        <div class="wrap">
          <h2 class="section-headline">${c.includedH}</h2>
          <div class="services-layout audit-cards">
${c.included.map(([t, d]) => `            <div class="service-card">
              <div class="service-title">${t}</div>
              <div class="service-desc">${d}</div>
            </div>`).join("\n")}
          </div>
        </div>
      </section>

      <section class="section audit-alt" id="how">
        <div class="wrap">
          <h2 class="section-headline">${c.howH}</h2>
          <div class="process-list">
${c.how.map(([t, d], i) => `            <div class="process-step">
              <span class="process-num">0${i + 1}</span>
              <div class="process-body">
                <div class="process-title">${t}</div>
                <div class="process-desc">${d}</div>
              </div>
            </div>`).join("\n")}
          </div>
        </div>
      </section>

      <section class="section" id="who">
        <div class="wrap">
          <h2 class="section-headline">${c.whoH}</h2>
          <div class="services-layout">
            <div class="service-card is-featured">
              <div class="service-title">${c.yesH}</div>
              ${points(c.yes)}
            </div>
            <div class="service-card audit-no">
              <div class="service-title">${c.noH}</div>
              ${points(c.no, " is-no")}
            </div>
          </div>
        </div>
      </section>

      <section class="section audit-alt" id="trust">
        <div class="wrap">
          <div class="services-layout audit-trust">
${c.trust.map(([t, d]) => `            <p class="service-card"><span><strong>${t}:</strong> ${d}</span></p>`).join("\n")}
          </div>
        </div>
      </section>

      <section class="section" id="faq">
        <div class="wrap">
          <p class="section-label">FAQ</p>
          <h2 class="section-headline">${c.faqH}</h2>
          <div class="faq-list">
${c.faq.map(([q, a]) => `            <div class="faq-item">
              <button class="faq-question" onclick="toggleFaq(this)">
                <span>${q}</span>
                <em class="faq-icon">+</em>
              </button>
              <div class="faq-answer">${a}</div>
            </div>`).join("\n")}
          </div>
        </div>
      </section>

      <section class="final-cta">
        <div class="wrap final-cta-inner">
          <h2>${c.finalH}</h2>
          ${price}
          ${cta}
          <p class="audit-doubts">${c.doubts(
            `<a href="${WA}" target="_blank" rel="noopener">+34 623 80 62 99</a>`,
            '<a href="mailto:hugo@arkeondata.com">hugo@arkeondata.com</a>',
          )}</p>
        </div>
      </section>

      <section class="audit-legal">
        <div class="wrap">
          <p>${c.legalBy}</p>
          <p>${c.legalPrice}</p>
          <p>
            <a href="/terminos.html">${c.links[2]}</a> ·
            <a href="/privacidad.html">${c.links[1]}</a> ·
            <a href="/aviso-legal.html">${c.links[0]}</a>
          </p>
        </div>
      </section>
    </main>

    <footer>
      <div class="wrap footer-inner">
        <p class="footer-copy">&copy; 2026 ${cfg.COMPANY} · arkeondata.com</p>
        <div class="footer-links">
          <a href="${URLS[lang]}">${c.nav[3]}</a>
          <a href="/aviso-legal.html">${c.links[0]}</a>
          <a href="/privacidad.html">${c.links[1]}</a>
          <a href="/terminos.html">${c.links[2]}</a>
          <a href="https://www.linkedin.com/in/hugo-prado-romero" target="_blank" rel="noopener">LinkedIn</a>
          <a href="/#contact-form">${c.call}</a>
        </div>
      </div>
    </footer>

    <a href="${WA}?text=${encodeURIComponent(c.waMsg)}" class="wa-float" target="_blank" rel="noopener" aria-label="WhatsApp">
      <span class="wa-tooltip">${c.waTip}</span>
      ${WA_ICON}
    </a>

    <div class="cookie-banner" id="cookie-banner" role="dialog" aria-live="polite">
      <p>${c.cookie((t) => `<a href="/privacidad.html">${t}</a>`)}</p>
      <div class="cookie-banner-actions">
        <button class="cookie-btn cookie-btn-reject" onclick="setCookieConsent(false)">${c.cookieBtns[0]}</button>
        <button class="cookie-btn cookie-btn-accept" onclick="setCookieConsent(true)">${c.cookieBtns[1]}</button>
      </div>
    </div>

    <script>
      ${CONSENT}
    </script>
  </body>
</html>
`;
}

for (const lang of ["es", "en"]) {
  const dir = new URL("." + URLS[lang], root);
  mkdirSync(dir, { recursive: true });
  writeFileSync(new URL("index.html", dir), page(lang));
  console.log("OK", URLS[lang]);
}
