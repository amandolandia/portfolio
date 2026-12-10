(() => {
  const threshold = 48;
  let observer;
  const sectionKeys = ["projetos", "publicacoes", "sobre", "contato"];

  const normalize = (value) => {
    try {
      const url = new URL(value, window.location.href);
      return {
        hash: url.hash.replace("#", ""),
        path: url.pathname.replace(/\/index\.html$/, "/"),
      };
    } catch {
      return { hash: "", path: "" };
    }
  };

  const pageKey = () => {
    const current = normalize(window.location.href);
    if (current.path.includes("/projetos/") || current.path.includes("/mai/") || current.path.includes("/marty/") || current.path.includes("/velocidade-quase-maxima/")) return "projetos";
    if (current.path.includes("/curriculo/")) return "sobre";
    if (sectionKeys.includes(current.hash)) return current.hash;

    let visible = "";
    for (const key of sectionKeys) {
      const section = document.getElementById(key);
      if (!section) continue;
      const rect = section.getBoundingClientRect();
      if (rect.top <= 140 && rect.bottom > 140) visible = key;
    }
    return visible || "home";
  };

  const linkKey = (link) => {
    const text = link.textContent.trim().toLowerCase();
    const href = normalize(link.getAttribute("href") || "");
    if (href.hash === "inicio") return "home";
    if (text.includes("projeto") || href.hash === "projetos" || href.path.includes("/mai/") || href.path.includes("/marty/") || href.path.includes("/velocidade-quase-maxima/")) return "projetos";
    if (text.includes("publica") || href.hash === "publicacoes") return "publicacoes";
    if (text.includes("sobre") || href.hash === "sobre" || href.path.includes("/curriculo/")) return "sobre";
    if (text.includes("contato") || href.hash === "contato") return "contato";
    if (text.includes("home") || href.path.endsWith("/portfolio/") || href.path.endsWith("/")) return "home";
    return "";
  };

  const setMenuOpen = (header, button, open) => {
    const english = document.documentElement.lang === "en";
    header.classList.toggle("is-menu-open", open);
    button.setAttribute("aria-expanded", String(open));
    button.setAttribute("aria-label", english
      ? (open ? "Close menu" : "Open menu")
      : (open ? "Fechar menu" : "Abrir menu"));
  };

  const ensureHamburger = (header) => {
    if (!header.querySelector("nav")) return;
    if (header.querySelector(".menu-toggle-redesign")) return;
    const button = document.createElement("button");
    button.className = "menu-toggle-redesign";
    button.type = "button";
    setMenuOpen(header, button, false);
    button.innerHTML = "<span></span><span></span><span></span>";
    button.addEventListener("click", () => {
      setMenuOpen(header, button, !header.classList.contains("is-menu-open"));
    });
    header.insertBefore(button, header.firstChild);
  };

  const normalizeNavHref = (link, key) => {
    const current = normalize(window.location.href);
    const onHome = !!document.getElementById("projetos");
    const onProjectsPage = current.path.includes("/projetos/");
    const root = onHome ? "" : "../";
    const targets = {
      home: document.getElementById("inicio") ? "#inicio" : onHome ? "./" : "../",
      projetos: onProjectsPage ? "./" : `${root}#projetos`,
      publicacoes: `${root}#publicacoes`,
      sobre: `${root}#sobre`,
      contato: `${root}#contato`,
    };
    if (targets[key]) link.setAttribute("href", targets[key]);
  };

  const syncActiveLinks = (header) => {
    if (!header.querySelector("nav")) return;
    const active = pageKey();
    header.querySelectorAll("nav a").forEach((link) => {
      const key = linkKey(link);
      normalizeNavHref(link, key);
      link.classList.toggle("is-active", key === active);
      if (!link.dataset.menuScrollBound) {
        link.dataset.menuScrollBound = "true";
        link.addEventListener("click", () => {
          const button = header.querySelector(".menu-toggle-redesign");
          if (button) setMenuOpen(header, button, false);
        });
      }
    });
  };

  const tagProjectCards = () => {
    document
      .querySelector("#projetos [style*='min-height: 340px']")
      ?.classList.add("project-card-featured-mobile");

    document
      .querySelector("#projetos [style*='grid-template-columns:1fr 1fr']")
      ?.classList.add("project-card-grid-mobile");
  };

  const update = () => {
    const floating = window.scrollY > threshold;
    document.querySelectorAll("header").forEach((header) => {
      header.classList.toggle("site-nav-shell", !!header.querySelector("nav"));
      header.classList.toggle("is-floating", floating);
      ensureHamburger(header);
      syncActiveLinks(header);
      const button = header.querySelector(".menu-toggle-redesign");
      if (button && header.matches(".home-menu")) {
        setMenuOpen(header, button, floating && header.classList.contains("is-menu-open"));
      }
    });
    tagProjectCards();
  };

  const start = () => {
    update();
    window.addEventListener("scroll", update, { passive: true });

    observer = new MutationObserver(update);
    observer.observe(document.body, { childList: true, subtree: true });

    window.addEventListener("pagehide", () => observer?.disconnect(), { once: true });
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  } else {
    start();
  }
})();
