import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const assetVersion = "20260804-mobile-menu-align";

const linkedinUrl = "https://www.linkedin.com/in/amandagnascimento/";
const behanceUrl = "https://www.behance.net/amandolandia";

function relinkProjectCard(html, title, href) {
  const titleIndex = html.indexOf(`>${title}</h3>`);
  if (titleIndex === -1) return html;
  const anchorIndex = html.lastIndexOf('<a href="../#projetos"', titleIndex);
  if (anchorIndex === -1) return html;
  return `${html.slice(0, anchorIndex)}<a href="${href}"${html.slice(anchorIndex + '<a href="../#projetos"'.length)}`;
}

const pages = [
  {
    source: "Portfolio redesign v2/Portfolio Homepage.dc.html",
    target: "index.html",
    prefix: "redesign",
    title: "Amanda Gomes | Portfolio",
    description: "Portfolio de Amanda Gomes, com projetos, pesquisa e design de produtos digitais.",
    replacements: [
      [/href="#"/, 'href="./"'],
      [/href="#projetos"/g, 'href="#projetos"'],
      [/href="#publicacoes"/g, 'href="#publicacoes"'],
      [/href="#sobre"/g, 'href="#sobre"'],
      [/href="#contato"/g, 'href="#contato"'],
      [/href="#" style="display:inline-flex;align-items:center;gap:8px;font-family:var\(--font-sans\);font-size:var\(--text-base\);font-weight:600;color:var\(--color-primary\);text-decoration:none;white-space:nowrap;margin-top:4px"/, 'href="mai/" style="display:inline-flex;align-items:center;gap:8px;font-family:var(--font-sans);font-size:var(--text-base);font-weight:600;color:var(--color-primary);text-decoration:none;white-space:nowrap;margin-top:4px"'],
      [/href="#" style="display:inline-flex;align-items:center;gap:7px;font-family:var\(--font-sans\);font-size:var\(--text-sm\);font-weight:600;color:var\(--color-primary\);text-decoration:none;white-space:nowrap;padding-top:4px"/, 'href="marty/" style="display:inline-flex;align-items:center;gap:7px;font-family:var(--font-sans);font-size:var(--text-sm);font-weight:600;color:var(--color-primary);text-decoration:none;white-space:nowrap;padding-top:4px"'],
      [/href="#" style="display:inline-flex;align-items:center;gap:7px;font-family:var\(--font-sans\);font-size:var\(--text-sm\);font-weight:600;color:var\(--color-primary\);text-decoration:none;white-space:nowrap;padding-top:4px"/, 'href="velocidade-quase-maxima/" style="display:inline-flex;align-items:center;gap:7px;font-family:var(--font-sans);font-size:var(--text-sm);font-weight:600;color:var(--color-primary);text-decoration:none;white-space:nowrap;padding-top:4px"'],
      [/href="#" style="display:inline-flex;align-items:center;gap:8px;font-family:var\(--font-sans\);font-size:var\(--text-base\);font-weight:600;color:var\(--color-primary\);text-decoration:none;margin-top:4px"/, 'href="curriculo/" style="display:inline-flex;align-items:center;gap:8px;font-family:var(--font-sans);font-size:var(--text-base);font-weight:600;color:var(--color-primary);text-decoration:none;margin-top:4px"'],
      [/href="#" style="flex:none;display:inline-flex;align-items:center;gap:7px;font-family:var\(--font-sans\);font-size:var\(--text-sm\);font-weight:600;color:var\(--color-primary\);text-decoration:none;white-space:nowrap"/, 'href="https://www.proceedings.blucher.com.br/article-details/cartografias-de-resistncia-mapeamento-de-iniciativas-decoloniais-digitais-no-brasil-por-meio-do-design-da-informao-40180" target="_blank" rel="noreferrer" style="flex:none;display:inline-flex;align-items:center;gap:7px;font-family:var(--font-sans);font-size:var(--text-sm);font-weight:600;color:var(--color-primary);text-decoration:none;white-space:nowrap"'],
      [/p3Title: 'Ecotracker'/g, "p3Title: 'Velocidade quase máxima'"],
      [/p3Desc: 'App de gestão energética que transforma decisões complexas em escolhas simples.'/g, "p3Desc: 'Web app para acompanhar ranking, calendário e perfis de pilotos em campeonato amador de kart.'"],
      [/featuredTitle: 'Mai, AprendiZAP Encceja'/g, "featuredTitle: 'Mai, from AprendiZAP Encceja'"],
      [/p2Desc: 'Unofficial virtual assistant for Campus Party Nordeste 2024, built for WhatsApp.'/g, "p2Desc: 'Virtual assistant for Campus Party Nordeste 2024, designed for WhatsApp.'"],
      [/p3Desc: 'Energy management app that turns complex decisions into simple, pleasant choices.'/g, "p3Desc: 'Web app for tracking rankings, race calendars and driver profiles in an amateur karting championship.'"],
      [/bioText: "Product Designer at CESAR, MSc student at UFPE. I create web, mobile and conversational products grounded in real research, arriving at interfaces people actually understand."/g, "bioText: 'Product Designer at CESAR and MSc student at UFPE. I design web, mobile and conversational products grounded in real research, turning complexity into interfaces people can understand.'"],
      [/contactTitle: 'Tem um problema que vale resolver\?'/g, "contactTitle: 'Vamos conversar?'"],
      [/contactSub: 'Esse é o meu tipo favorito\. Me conta\.'/g, "contactSub: 'Me conta no que você está trabalhando.'"],
      [/contactTitle: 'Got a problem worth solving\?'/g, "contactTitle: 'Let\\'s talk?'"],
      [/contactSub: "That's my favourite kind\. Tell me about it\."/g, "contactSub: 'Tell me what you are working on.'"],
      [/contactSub: 'That is my favorite kind\. Tell me about it\.'/g, "contactSub: 'Tell me what you are working on.'"],
      [/setLang: l => this\.setState\(\{ lang: l \}\),/g, `setLang: l => {
        const nextLang = typeof l === 'string' ? l : l?.target?.value || l?.id || 'pt';
        this._currentT = content[nextLang] || content.pt;
        this._clearTypingTimers();
        document.documentElement.lang = nextLang === 'en' ? 'en' : 'pt-BR';
        this.setState({
          lang: nextLang,
          heroPhase: 4,
          typed1: this._currentT.heroBubble1,
          typed2a: this._currentT.heroStatementPt1,
          typed2b: this._currentT.heroStatementPt2,
        });
      },`],
      [/if \(prevState && prevState\.lang !== this\.state\.lang\) \{\n      this\._startTyping\(\);\n    \}/g, "if (prevState && prevState.lang !== this.state.lang) {\n      return;\n    }"],
      [/typed1: this\.state\.typed1,/g, "typed1: phase >= 4 ? t.heroBubble1 : this.state.typed1,"],
      [/typed2a: this\.state\.typed2a,/g, "typed2a: phase >= 4 ? t.heroStatementPt1 : this.state.typed2a,"],
      [/typed2b: this\.state\.typed2b,/g, "typed2b: phase >= 4 ? t.heroStatementPt2 : this.state.typed2b,"],
    ],
  },
  {
    source: "Portfolio redesign v2/Sobre.dc.html",
    target: "curriculo/index.html",
    prefix: "../redesign",
    title: "Sobre | Amanda Gomes",
    description: "Curriculo e trajetória de Amanda Gomes em design de produto.",
  },
  {
    source: "Portfolio redesign v2/Mai - Project Page.dc.html",
    target: "mai/index.html",
    prefix: "../redesign",
    title: "Mai | Amanda Gomes",
    description: "Case Mai, do AprendiZAP Encceja.",
  },
  {
    source: "Portfolio redesign v2/Marty - Project Page.dc.html",
    target: "marty/index.html",
    prefix: "../redesign",
    title: "Marty | Amanda Gomes",
    description: "Case Marty, chatbot para a Campus Party Nordeste.",
  },
  {
    source: "Portfolio redesign v2/Velocidade Quase Máxima - Project Page.dc.html",
    target: "velocidade-quase-maxima/index.html",
    prefix: "../redesign",
    title: "Velocidade Quase Maxima | Amanda Gomes",
    description: "Case Velocidade Quase Maxima, web app para campeonato amador de kart.",
  },
];

function patchCommon(html, { prefix, title, description, target }) {
  html = html.replace('<html>', '<html lang="pt-BR">');
  html = html.replace(
    '<meta name="viewport" content="width=device-width, initial-scale=1">\n<script src="./support.js"></script>',
    `<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>${title}</title>\n<meta name="description" content="${description}">\n<link rel="icon" href="${prefix}/favicon-star.svg" type="image/svg+xml">\n<script src="${prefix}/i18n.js?v=${assetVersion}"></script>\n<script src="${prefix}/support.js"></script>\n<script src="${prefix}/menu-scroll.js?v=${assetVersion}" defer></script>`,
  );
  html = html.replaceAll("_ds/design-system-c5558690-d213-4254-995e-7d565d69cb37", `${prefix}/_ds/design-system-c5558690-d213-4254-995e-7d565d69cb37`);
  html = html.replace(
    `<link rel="stylesheet" href="${prefix}/_ds/design-system-c5558690-d213-4254-995e-7d565d69cb37/styles.css">`,
    `<link rel="stylesheet" href="${prefix}/_ds/design-system-c5558690-d213-4254-995e-7d565d69cb37/styles.css">\n<link rel="stylesheet" href="${prefix}/site-fixes.css?v=${assetVersion}">`,
  );
  html = html.replaceAll('src="uploads/', `src="${prefix}/uploads/`);
  html = html.replaceAll('href="uploads/', `href="${prefix}/uploads/`);
  html = html.replaceAll("https://amandagomes.design/assets/amanda-gomes.jpg", `${prefix}/uploads/amandaprofile2.webp`);

  const isRoot = target === "index.html";
  const home = isRoot ? "./" : "../";
  const projects = isRoot ? "#projetos" : "../#projetos";
  const publications = isRoot ? "#publicacoes" : "../#publicacoes";
  const about = isRoot ? "#sobre" : "../#sobre";
  const contact = isRoot ? "#contato" : "../#contato";
  const mai = isRoot ? "mai/" : "../mai/";
  const marty = isRoot ? "marty/" : "../marty/";
  const vqm = isRoot ? "velocidade-quase-maxima/" : "../velocidade-quase-maxima/";

  html = html.replaceAll("Portfolio Homepage.dc.html#projetos", projects);
  html = html.replaceAll("Portfolio Homepage.dc.html#publicacoes", publications);
  html = html.replaceAll("Portfolio Homepage.dc.html#sobre", about);
  html = html.replaceAll("Portfolio Homepage.dc.html#contato", contact);
  html = html.replaceAll("Portfolio Homepage.dc.html", home);
  html = html.replaceAll("Mai - Project Page.dc.html", mai);
  html = html.replaceAll("Marty - Project Page.dc.html", marty);
  html = html.replaceAll("Velocidade Quase Máxima - Project Page.dc.html", vqm);
  html = html.replaceAll("href: 'Portfolio Homepage.dc.html#projetos'", `href: '${projects}'`);
  html = html.replaceAll("href: 'Portfolio Homepage.dc.html#publicacoes'", `href: '${publications}'`);
  html = html.replaceAll("href: 'Portfolio Homepage.dc.html#sobre'", `href: '${about}'`);
  html = html.replaceAll("href: 'Portfolio Homepage.dc.html#contato'", `href: '${contact}'`);
  html = html.replaceAll("href: 'Portfolio Homepage.dc.html'", `href: '${home}'`);
  html = html.replaceAll("href: 'Mai - Project Page.dc.html'", `href: '${mai}'`);
  html = html.replaceAll("href: 'Marty - Project Page.dc.html'", `href: '${marty}'`);

  if (!isRoot) {
    html = html.replaceAll("href=\"#\"", `href="${home}"`);
    html = html.replaceAll("href: '#'", `href: '${home}'`);
  }

  html = html.replaceAll(`href="${home}" aria-label="LinkedIn"`, `href="${linkedinUrl}" target="_blank" rel="noreferrer" aria-label="LinkedIn"`);
  html = html.replaceAll(`href="${home}" aria-label="Behance"`, `href="${behanceUrl}" target="_blank" rel="noreferrer" aria-label="Behance"`);
  html = html.replaceAll('href="#" aria-label="LinkedIn"', `href="${linkedinUrl}" target="_blank" rel="noreferrer" aria-label="LinkedIn"`);
  html = html.replaceAll('href="#" aria-label="Behance"', `href="${behanceUrl}" target="_blank" rel="noreferrer" aria-label="Behance"`);
  html = html.replaceAll('<x-import component-from-global-scope="DesignSystem_c55586.LangSwitch" value="pt" hint-size="auto,44px"></x-import>', '<x-import component-from-global-scope="DesignSystem_c55586.LangSwitch" value="{{ lang }}" on-change="{{ setLang }}" hint-size="auto,44px"></x-import>');
  html = html.replaceAll("<!-- Ecotracker -->", "<!-- Velocidade Quase Máxima -->");
  html = html.replaceAll(">Ecotracker</h3>", ">Velocidade quase máxima</h3>");
  html = html.replaceAll(
    ">App de gestão energética que transforma decisões complexas em escolhas simples.</p>",
    ">Web app para acompanhar ranking, calendário e perfis de pilotos em campeonato amador de kart.</p>",
  );
  html = html.replaceAll(">Tem um problema que vale resolver?</div>", ">Vamos conversar?</div>");
  html = html.replaceAll(">Esse é o meu tipo favorito. Me conta.</p>", ">Me conta no que você está trabalhando.</p>");
  html = html.replaceAll(
    '<x-import component-from-global-scope="DesignSystem_c55586.Button" variant="primary" size="lg" href="../#contato" hint-size="auto,52px">Enviar email</x-import>',
    '<x-import component-from-global-scope="DesignSystem_c55586.Button" variant="primary" size="lg" href="mailto:contato@amandagomes.design" hint-size="auto,52px">Enviar email</x-import>',
  );
  html = html.replaceAll(
    '<x-import component-from-global-scope="DesignSystem_c55586.Button" variant="primary" size="lg" href="#contato" hint-size="auto,52px">Enviar email</x-import>',
    '<x-import component-from-global-scope="DesignSystem_c55586.Button" variant="primary" size="lg" href="mailto:contato@amandagomes.design" hint-size="auto,52px">Enviar email</x-import>',
  );
  html = html.replaceAll(
    '<x-import component-from-global-scope="DesignSystem_c55586.Button" variant="primary" size="lg" hint-size="auto,52px">Enviar email</x-import>',
    '<x-import component-from-global-scope="DesignSystem_c55586.Button" variant="primary" size="lg" href="mailto:contato@amandagomes.design" hint-size="auto,52px">Enviar email</x-import>',
  );
  html = relinkProjectCard(html, "Marty", "../marty/");
  html = relinkProjectCard(html, "Velocidade quase máxima", "../velocidade-quase-maxima/");
  html = html.replaceAll("state = { lang: 'pt',", "state = { lang: window.PortfolioI18n?.getInitialLang?.() || 'pt',");
  html = html.replaceAll("state = { scrolled: false, activeNav: 'projetos', lang: 'pt' };", "state = { scrolled: false, activeNav: 'projetos', lang: window.PortfolioI18n?.getInitialLang?.() || 'pt' };");
  html = html.replaceAll("state = { scrolled: false, activeJourney: 'entregadores', activeNav: 'projetos', activeBranch: 'simulado', lang: 'pt' };", "state = { scrolled: false, activeJourney: 'entregadores', activeNav: 'projetos', activeBranch: 'simulado', lang: window.PortfolioI18n?.getInitialLang?.() || 'pt' };");
  html = html.replaceAll("setLang: (id) => this.setState({ lang: id }),", "setLang: (id) => { const nextLang = window.PortfolioI18n?.normalizeLang?.(id) || id; window.PortfolioI18n?.setLang?.(nextLang); this.setState({ lang: nextLang }); },");
  html = html.replace(
    "class Component extends DCLogic {\n  renderVals() {",
    "class Component extends DCLogic {\n  state = { lang: window.PortfolioI18n?.getInitialLang?.() || 'pt' };\n\n  renderVals() {",
  );

  if (!isRoot && target !== "curriculo/index.html") {
    html = html.replace(
      '<section style="position:relative;padding:0 var(--gutter)',
      '<section class="case-hero-safe" style="position:relative;padding:0 var(--gutter)',
    );
    html = html.replace(
      '<section data-screen-label="Hero" style="position:relative;padding:0 var(--gutter)',
      '<section data-screen-label="Hero" class="case-hero-safe" style="position:relative;padding:0 var(--gutter)',
    );
  }

  return html;
}

function navMarkup(prefix = "../") {
  const home = prefix === "./" ? "./" : "../";
  const star = '<svg width="6" height="6" viewBox="0 0 24 24" fill="var(--color-accent)" aria-hidden="true" style="display:block;flex:none;opacity:0"><path d="M12 0c.9 6.4 4.6 10.1 12 12-7.4 1.9-11.1 5.6-12 12-.9-6.4-4.6-10.1-12-12C7.4 10.1 11.1 6.4 12 0Z"></path></svg>';
  const item = (href, label) => `<a href="${href}" style="padding:8px 14px;font-family:var(--font-sans);font-size:14px;font-weight:400;color:var(--ink-500);text-decoration:none;display:inline-flex;flex-direction:row;align-items:center;gap:6px;white-space:nowrap;transition:color var(--dur-base) var(--ease-out)">${star}${label}${star}</a>`;
  return `
      <div style="display:flex;align-items:center;justify-content:center;gap:clamp(6px,2vw,26px);padding:0">
        ${item(home, "home")}
        ${item("./", "projetos")}
        ${item(`${home}#publicacoes`, "publicações")}
        ${item(`${home}#sobre`, "sobre")}
        ${item(`${home}#contato`, "contato")}
      </div>`;
}

function projectCard({ href, category, title, description, images, alt, bg = "linear-gradient(180deg,#fff 0%,#f8f8fb 100%)" }) {
  return `
        <article style="border:1px solid var(--border);border-radius:var(--radius-xl);overflow:hidden;background:#fff;box-shadow:var(--shadow-sm);transition:transform var(--dur-base) var(--ease-out),box-shadow var(--dur-base) var(--ease-out);display:flex;flex-direction:column">
          <div style="padding:24px 28px 20px;display:flex;flex-direction:column;gap:10px">
            <span style="font-family:var(--font-mono);font-size:var(--text-xs);letter-spacing:var(--tracking-label);text-transform:uppercase;color:var(--color-accent)">${category}</span>
            <h2 style="font-family:var(--font-display);font-size:var(--text-2xl);font-weight:400;line-height:1.12;letter-spacing:-0.02em;color:var(--text-strong);margin:0">${title}</h2>
            <p style="font-family:var(--font-sans);font-size:var(--text-sm);line-height:1.6;color:var(--text-muted);margin:0">${description}</p>
            <a href="${href}" style="display:inline-flex;align-items:center;gap:7px;font-family:var(--font-sans);font-size:var(--text-sm);font-weight:600;color:var(--color-primary);text-decoration:none;white-space:nowrap;padding-top:4px">Ver projeto <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"></path><path d="m13 6 6 6-6 6"></path></svg></a>
          </div>
          <div style="flex:1;min-height:240px;position:relative;overflow:hidden;padding-top:28px;background:${bg}">
            ${images}
          </div>
        </article>`;
}

function projectsCatalogPage() {
  const prefix = "../redesign";
  const cards = [
    projectCard({
      href: "../mai/",
      category: "Design conversacional",
      title: "Mai, do AprendiZAP Encceja",
      description: "Chatbot para WhatsApp que orienta parceiros iFood em uma jornada educacional simples, humana e acessível.",
      bg: "linear-gradient(180deg,#fff 0%,#F3FAF7 100%)",
      images: '<img src="../redesign/uploads/mai2.png" alt="Mai — AprendiZAP Encceja WhatsApp bot" style="position:absolute;top:22px;left:50%;transform:translateX(-50%) rotate(2deg);width:min(235px,72%);height:auto;display:block;border-radius:18px;filter:drop-shadow(0 18px 36px rgba(0,0,0,.20))">',
    }),
    projectCard({
      href: "../marty/",
      category: "Design conversacional",
      title: "Marty",
      description: "Assistente virtual para a Campus Party Nordeste 2024, criado para responder dúvidas no WhatsApp com clareza e contexto.",
      images: '<img src="../redesign/uploads/marty4.png" alt="" aria-hidden="true" style="position:absolute;width:62%;border-radius:14px;box-shadow:0 8px 24px rgba(0,0,0,.14);transform:rotate(-4deg);transform-origin:top left;top:28px;left:10%;object-fit:cover;object-position:top;z-index:1"><img src="../redesign/uploads/marty5.png" alt="Marty — Campus Party Nordeste bot" style="position:absolute;width:62%;border-radius:14px;box-shadow:0 12px 36px rgba(0,0,0,.32);transform:rotate(4deg);transform-origin:top right;top:28px;right:8%;object-fit:cover;object-position:top;z-index:2">',
    }),
    projectCard({
      href: "../velocidade-quase-maxima/",
      category: "Produto digital",
      title: "Velocidade quase máxima",
      description: "Web app para acompanhar ranking, calendário e perfis de pilotos em campeonato amador de kart.",
      images: '<img src="../redesign/uploads/vqm-ranking.png" alt="" aria-hidden="true" style="position:absolute;width:58%;border-radius:18px;box-shadow:0 8px 24px rgba(0,0,0,.14);transform:rotate(-4deg);transform-origin:top left;top:24px;left:9%;object-fit:cover;object-position:top;z-index:1"><img src="../redesign/uploads/vqm-perfil.png" alt="Velocidade quase máxima — telas de temporada e perfil do piloto" style="position:absolute;width:58%;border-radius:18px;box-shadow:0 12px 36px rgba(0,0,0,.26);transform:rotate(4deg);transform-origin:top right;top:24px;right:7%;object-fit:cover;object-position:top;z-index:2">',
    }),
  ].join("\n");

  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Projetos | Amanda Gomes</title>
<meta name="description" content="Catálogo de projetos de Amanda Gomes em design de produto, interfaces conversacionais e experiência do usuário.">
<link rel="icon" href="${prefix}/favicon-star.svg" type="image/svg+xml">
<script src="${prefix}/i18n.js?v=${assetVersion}"></script>
<script src="${prefix}/menu-scroll.js?v=${assetVersion}" defer></script>
<link rel="stylesheet" href="${prefix}/_ds/design-system-c5558690-d213-4254-995e-7d565d69cb37/fonts/fonts.css">
<link rel="stylesheet" href="${prefix}/_ds/design-system-c5558690-d213-4254-995e-7d565d69cb37/tokens/colors.css">
<link rel="stylesheet" href="${prefix}/_ds/design-system-c5558690-d213-4254-995e-7d565d69cb37/tokens/typography.css">
<link rel="stylesheet" href="${prefix}/_ds/design-system-c5558690-d213-4254-995e-7d565d69cb37/tokens/spacing.css">
<link rel="stylesheet" href="${prefix}/_ds/design-system-c5558690-d213-4254-995e-7d565d69cb37/tokens/effects.css">
<link rel="stylesheet" href="${prefix}/_ds/design-system-c5558690-d213-4254-995e-7d565d69cb37/tokens/animations.css">
<link rel="stylesheet" href="${prefix}/_ds/design-system-c5558690-d213-4254-995e-7d565d69cb37/tokens/base.css">
<link rel="stylesheet" href="${prefix}/_ds/design-system-c5558690-d213-4254-995e-7d565d69cb37/styles.css">
<link rel="stylesheet" href="${prefix}/site-fixes.css?v=${assetVersion}">
<style>
  *, *::before, *::after { box-sizing: border-box; }
  html, body { width: 100%; margin: 0; padding: 0; background: var(--color-bg); overflow-x: hidden; }
  main { overflow: hidden; }
  .projects-catalog-hero[style] { margin-top: 0 !important; padding-top: 128px !important; padding-bottom: 80px !important; }
  .projects-catalog-hero > div:last-child[style] { max-width: min(var(--container), calc(100vw - (var(--gutter) * 2))) !important; }
  .catalog-card-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; }
  .catalog-card-grid article { width: 100%; min-width: 0; max-width: 100%; }
  .catalog-card-grid article > div:first-child { min-width: 0; }
  .catalog-card-grid article h2,
  .catalog-card-grid article p { max-width: 100%; white-space: normal !important; overflow-wrap: break-word; }
  .catalog-card-grid article:hover { transform: translateY(-4px); box-shadow: var(--shadow-md); }
  @media (max-width: 980px) { .catalog-card-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
  @media (max-width: 720px) {
    .projects-catalog-hero[style] { padding-top: 104px !important; padding-bottom: 56px !important; }
    .projects-catalog-hero h1[style] { width: 100%; max-width: 100% !important; font-size: clamp(34px, 11vw, 42px) !important; overflow-wrap: anywhere; }
    .projects-catalog-hero h1 .catalog-title-line { display: block; }
    .projects-catalog-hero p[style] { width: min(100%, 30rem); max-width: 100% !important; overflow-wrap: break-word; }
    .catalog-card-grid { grid-template-columns: minmax(0, 1fr); }
    .catalog-card-grid article p,
    .catalog-card-grid article h2 { overflow-wrap: anywhere; }
  }
</style>
</head>
<body>
<div style="background:var(--color-bg);min-height:100vh;font-family:var(--font-sans)">
  <header style="position:sticky;top:0;z-index:100;padding:16px var(--gutter)">
    <nav style="display:flex;justify-content:center">${navMarkup("../")}</nav>
  </header>

  <main>
    <section class="projects-catalog-hero" style="position:relative;padding:0 var(--gutter) 72px;background:linear-gradient(135deg,#EAF0FF 0%,#F3F6FE 38%,#FDF4F0 100%);margin-top:0;padding-top:112px;display:flex;flex-direction:column;justify-content:center">
      <div style="position:absolute;inset:0;overflow:hidden;pointer-events:none">
        <div style="position:absolute;top:-140px;right:-120px;width:560px;height:560px;border-radius:50%;background:radial-gradient(circle,color-mix(in srgb,var(--color-accent) 5%,transparent) 0%,transparent 65%)"></div>
        <div style="position:absolute;bottom:-80px;left:-110px;width:420px;height:420px;border-radius:50%;background:radial-gradient(circle,color-mix(in srgb,var(--color-primary) 4%,transparent) 0%,transparent 65%)"></div>
      </div>
      <div aria-hidden="true" style="position:absolute;bottom:-40px;left:0;right:0;height:160px;background:linear-gradient(to bottom,rgba(251,252,254,0) 0%,rgba(251,252,254,.55) 40%,rgba(251,252,254,.9) 70%,rgba(251,252,254,1) 100%);pointer-events:none;z-index:1"></div>
      <div style="max-width:var(--container);margin:0 auto;width:100%;position:relative;text-align:center;display:flex;flex-direction:column;gap:18px;align-items:center">
        <p style="font-family:var(--font-mono);font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:var(--color-accent);margin:0">projetos</p>
        <h1 style="font-family:var(--font-display);font-size:clamp(42px,6vw,76px);line-height:1.04;letter-spacing:-0.025em;color:var(--ink-900);margin:0;max-width:780px"><span class="catalog-title-line">Catálogo de</span> <span class="catalog-title-line">projetos.</span></h1>
        <p style="font-family:var(--font-sans);font-size:clamp(15px,1.5vw,19px);color:var(--ink-500);line-height:1.65;max-width:620px;margin:0">Uma visão geral dos cases de produto, design conversacional e experiências digitais.</p>
      </div>
    </section>

    <section style="padding:var(--section-y) var(--gutter)">
      <div style="max-width:var(--container);margin:0 auto;display:flex;flex-direction:column;gap:28px">
        <div class="catalog-card-grid">
${cards}
        </div>
      </div>
    </section>
  </main>

  <footer id="contato" style="padding:var(--section-y) var(--gutter);background:var(--color-bg);position:relative;z-index:2">
    <div style="max-width:var(--container);margin:0 auto;border-radius:var(--radius-2xl);overflow:hidden;border:1px solid var(--border)">
      <div style="padding:64px 72px;display:flex;gap:80px;align-items:center">
        <div style="flex:1;display:flex;flex-direction:column;gap:20px">
          <div style="font-family:var(--font-mono);font-size:var(--text-xs);letter-spacing:var(--tracking-label);text-transform:uppercase;color:var(--color-accent)">contato</div>
          <div style="font-family:var(--font-display);font-size:clamp(28px,3.4vw,48px);line-height:1.08;letter-spacing:-0.022em;color:var(--text-strong)">Vamos conversar?</div>
          <p style="font-family:var(--font-sans);font-size:var(--text-base);line-height:1.6;color:var(--text-muted);margin:0;max-width:40ch">Me conta no que você está trabalhando.</p>
          <x-import component-from-global-scope="DesignSystem_c55586.Button" variant="primary" size="lg" href="mailto:contato@amandagomes.design" hint-size="auto,52px">Enviar email</x-import>
        </div>
        <div style="flex:none;width:1px;height:180px;background:var(--border)"></div>
        <div style="flex:none;display:flex;flex-direction:column;gap:20px;align-items:flex-start">
          <div style="font-family:var(--font-sans);font-size:13px;color:var(--text-muted)">Me encontra também em</div>
          <div style="display:flex;gap:10px">
            <a href="${linkedinUrl}" target="_blank" rel="noreferrer" aria-label="LinkedIn" style="width:44px;height:44px;border-radius:50%;border:1.5px solid var(--border-strong);display:inline-flex;align-items:center;justify-content:center;color:var(--text-body);font-family:var(--font-mono);font-size:11px;font-weight:700;text-decoration:none">in</a>
            <a href="${behanceUrl}" target="_blank" rel="noreferrer" aria-label="Behance" style="width:44px;height:44px;border-radius:50%;border:1.5px solid var(--border-strong);display:inline-flex;align-items:center;justify-content:center;color:var(--text-body);font-family:var(--font-mono);font-size:11px;font-weight:700;text-decoration:none">Bē</a>
          </div>
          <div class="portfolio-lang-switch" role="group" aria-label="Language" style="display:inline-flex;gap:3px;padding:4px;background:var(--color-surface);border:1px solid var(--border);border-radius:var(--radius-pill);box-shadow:var(--shadow-sm)">
            <button type="button" data-lang-choice="pt" aria-pressed="true" style="display:inline-flex;align-items:center;gap:6px;padding:6px 13px;font-family:var(--font-mono);font-size:12px;font-weight:700;letter-spacing:0.04em;color:var(--color-on-primary);background:var(--color-primary);border:0;border-radius:var(--radius-pill);cursor:pointer;transition:all var(--dur-base) var(--ease-out)"><span aria-hidden="true" style="font-family:var(--font-sans)">🇧🇷</span>PT</button>
            <button type="button" data-lang-choice="en" aria-pressed="false" style="display:inline-flex;align-items:center;gap:6px;padding:6px 13px;font-family:var(--font-mono);font-size:12px;font-weight:700;letter-spacing:0.04em;color:var(--text-muted);background:transparent;border:0;border-radius:var(--radius-pill);cursor:pointer;transition:all var(--dur-base) var(--ease-out)"><span aria-hidden="true" style="font-family:var(--font-sans)">🇺🇸</span>EN</button>
          </div>
        </div>
      </div>
      <div style="padding:18px 72px;border-top:1px solid var(--border);display:flex;justify-content:space-between;align-items:center">
        <div style="font-family:var(--font-sans);font-size:13px;color:var(--text-muted)">© 2025 Amanda Gomes.</div>
      </div>
    </div>
  </footer>
</div>
</body>
</html>`;
}

for (const page of pages) {
  let html = readFileSync(page.source, "utf8");
  html = patchCommon(html, page);
  for (const [from, to] of page.replacements ?? []) {
    html = html.replace(from, to);
  }
  if (page.target === "index.html") {
    html = html.replace(
      'style="border: 1px solid var(--border); border-radius: var(--radius-xl); overflow: hidden; background: #fff; min-height: 340px; display: flex; position: relative; box-shadow: var(--shadow-sm); transition: transform var(--dur-base) var(--ease-out),box-shadow var(--dur-base) var(--ease-out)" class="ds-reveal"',
      'style="border: 1px solid var(--border); border-radius: var(--radius-xl); overflow: hidden; background: #fff; min-height: 340px; display: flex; position: relative; box-shadow: var(--shadow-sm); transition: transform var(--dur-base) var(--ease-out),box-shadow var(--dur-base) var(--ease-out)" class="ds-reveal project-card-featured-mobile"',
    );
    html = html.replace(
      'style="display:grid;grid-template-columns:1fr 1fr;gap:20px" class="ds-reveal"',
      'style="display:grid;grid-template-columns:1fr 1fr;gap:20px" class="ds-reveal project-card-grid-mobile"',
    );
    html = html.replace("state = { lang: 'pt',", "state = { lang: window.PortfolioI18n?.getInitialLang?.() || 'pt',");
    html = html.replace("const h1 = makeHover('var(--shadow-xl)');", "const h1 = makeHover();");
    html = html.replace("const lang = this.state.lang || 'pt';", "const lang = this.state.lang || window.PortfolioI18n?.getInitialLang?.() || 'pt';");
    html = html.replace("const nextLang = typeof l === 'string' ? l : l?.target?.value || l?.id || 'pt';", "const nextLang = window.PortfolioI18n?.normalizeLang?.(l) || 'pt';\n        window.PortfolioI18n?.setLang?.(nextLang);");
    html = html.replace(
      'style="display:flex;align-items:center;gap:40px;padding:24px 32px;background:#fff;border-radius:var(--radius-xl);box-shadow:var(--shadow-sm)"',
      'class="publication-card-mobile" style="display:flex;align-items:center;gap:40px;padding:24px 32px;background:#fff;border-radius:var(--radius-xl);box-shadow:var(--shadow-sm)"',
    );
    html = html.replace(
      'style="display:flex;gap:48px;align-items:center;justify-content:center"',
      'class="about-profile-mobile" style="display:flex;gap:48px;align-items:center;justify-content:center"',
    );
    html = html.replace(
      /<!-- UI mockup cards floating, tilted -->\s*<div style="flex:1;min-height:220px;position:relative;overflow:hidden">[\s\S]*?<\/div>\s*<\/div>\s*<\/div>\s*<\/div>\s*<!-- see all -->/,
      `<!-- VQM screenshots: real mobile screens, stacked like Marty -->
          <div style="flex:1;min-height:220px;position:relative;overflow:hidden;padding-top:24px;background:linear-gradient(180deg,#fff 0%,#f8f8fb 100%)">
            <img src="redesign/uploads/vqm-ranking.png" alt="" aria-hidden="true" style="position:absolute;width:58%;border-radius:18px;box-shadow:0 8px 24px rgba(0,0,0,.14);transform:rotate(-4deg);transform-origin:top left;top:24px;left:9%;object-fit:cover;object-position:top;z-index:1">
            <img src="redesign/uploads/vqm-perfil.png" alt="Velocidade quase máxima — telas de temporada e perfil do piloto" style="position:absolute;width:58%;border-radius:18px;box-shadow:0 12px 36px rgba(0,0,0,.26);transform:rotate(4deg);transform-origin:top right;top:24px;right:7%;object-fit:cover;object-position:top;z-index:2">
          </div>
        </div>

      </div>

      <!-- see all -->`,
    );
    html = html.replace(
      `<div style="display:flex;justify-content:center" class="ds-reveal">
        <x-import component-from-global-scope="DesignSystem_c55586.Button" variant="soft" size="md" hint-size="auto,44px">{{ t.projectsAllCta }}</x-import>
      </div>`,
      `<a href="projetos/" style="display:flex;justify-content:center;text-decoration:none" class="ds-reveal">
        <x-import component-from-global-scope="DesignSystem_c55586.Button" variant="soft" size="md" hint-size="auto,44px">{{ t.projectsAllCta }}</x-import>
      </a>`,
    );
    html = html.replace(
      `      <!-- see all — same DS Button as projects -->
      <div style="display:flex;justify-content:center">
        <x-import component-from-global-scope="DesignSystem_c55586.Button" variant="soft" size="md" hint-size="auto,44px">{{ t.pubAllCta }}</x-import>
      </div>
`,
      "",
    );
  }
  if (page.target === "marty/index.html") {
    html = html.replace(
      '<section style="padding:var(--section-y) var(--gutter);background:var(--ink-50)">\n    <div style="max-width:var(--container);margin:0 auto;display:flex;flex-direction:column;gap:44px">\n      <div class="ds-reveal" style="display:flex;flex-direction:column;gap:8px;align-items:center;text-align:center">\n        <p style="font-family:var(--font-mono);font-size:11px;letter-spacing:0.16em;text-transform:uppercase;color:var(--ink-400);margin:0">artefatos de design</p>',
      '<section data-screen-label="Artefatos" style="padding:var(--section-y) var(--gutter);background:var(--ink-50)">\n    <div style="max-width:var(--container);margin:0 auto;display:flex;flex-direction:column;gap:44px">\n      <div class="ds-reveal" style="display:flex;flex-direction:column;gap:8px;align-items:center;text-align:center">\n        <p style="font-family:var(--font-mono);font-size:11px;letter-spacing:0.16em;text-transform:uppercase;color:var(--ink-400);margin:0">artefatos de design</p>',
    );
  }
  if (page.target === "curriculo/index.html") {
    html = html.replace(
      '<section style="position:relative;background:var(--gradient-brand);margin-top:-84px;padding-top:84px;overflow:hidden">',
      '<section data-screen-label="Sobre Hero" style="position:relative;background:var(--gradient-brand);margin-top:-84px;padding-top:84px;overflow:hidden">',
    );
    html = html.replace(
      '<section style="background:var(--color-bg);padding:clamp(64px,7vw,88px) var(--gutter)">\n    <div style="max-width:var(--container,1200px);margin:0 auto">\n      <p style="font-family:var(--font-mono);font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:var(--text-faint);margin:0 0 52px">experiência</p>',
      '<section data-screen-label="Experiência" style="background:var(--color-bg);padding:clamp(64px,7vw,88px) var(--gutter)">\n    <div style="max-width:var(--container,1200px);margin:0 auto">\n      <p style="font-family:var(--font-mono);font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:var(--text-faint);margin:0 0 52px">experiência</p>',
    );
  }
  mkdirSync(dirname(page.target), { recursive: true });
  writeFileSync(page.target, html);
}

mkdirSync("projetos", { recursive: true });
writeFileSync("projetos/index.html", projectsCatalogPage());
