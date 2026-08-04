import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const assetVersion = "20260804-case-hero-spacing";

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
      [/contactSub: "That's my favourite kind. Tell me about it."/g, "contactSub: 'That is my favorite kind. Tell me about it.'"],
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
    `<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>${title}</title>\n<meta name="description" content="${description}">\n<link rel="icon" href="${prefix}/uploads/amandaprofile2.webp">\n<script src="${prefix}/support.js"></script>\n<script src="${prefix}/menu-scroll.js?v=${assetVersion}" defer></script>`,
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
  html = html.replaceAll("<!-- Ecotracker -->", "<!-- Velocidade Quase Máxima -->");
  html = html.replaceAll(">Ecotracker</h3>", ">Velocidade quase máxima</h3>");
  html = html.replaceAll(
    ">App de gestão energética que transforma decisões complexas em escolhas simples.</p>",
    ">Web app para acompanhar ranking, calendário e perfis de pilotos em campeonato amador de kart.</p>",
  );
  html = relinkProjectCard(html, "Marty", "../marty/");
  html = relinkProjectCard(html, "Velocidade quase máxima", "../velocidade-quase-maxima/");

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

for (const page of pages) {
  let html = readFileSync(page.source, "utf8");
  html = patchCommon(html, page);
  for (const [from, to] of page.replacements ?? []) {
    html = html.replace(from, to);
  }
  if (page.target === "index.html") {
    html = html.replace(
      'style="border: 1px solid var(--border); border-radius: 28px; overflow: hidden; background: #fff; min-height: 340px; display: flex; position: relative; box-shadow: 0px 2px 6px 0px #0e15250f; transition: transform var(--dur-base) var(--ease-out),box-shadow var(--dur-base) var(--ease-out)" class="ds-reveal"',
      'style="border: 1px solid var(--border); border-radius: 28px; overflow: hidden; background: #fff; min-height: 340px; display: flex; position: relative; box-shadow: 0px 2px 6px 0px #0e15250f; transition: transform var(--dur-base) var(--ease-out),box-shadow var(--dur-base) var(--ease-out)" class="ds-reveal project-card-featured-mobile"',
    );
    html = html.replace(
      'style="display:grid;grid-template-columns:1fr 1fr;gap:20px" class="ds-reveal"',
      'style="display:grid;grid-template-columns:1fr 1fr;gap:20px" class="ds-reveal project-card-grid-mobile"',
    );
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
  }
  mkdirSync(dirname(page.target), { recursive: true });
  writeFileSync(page.target, html);
}
