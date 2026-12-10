// Gera public/sitemap.xml e atualiza public/robots.txt antes do build.
import { readFileSync, writeFileSync } from "node:fs";

const base = (
  process.env.VITE_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "") ||
  "https://CONFIGURE-VITE_SITE_URL.example"
).replace(/\/$/, "");
if (base.includes("CONFIGURE")) console.warn("[sitemap] AVISO: defina VITE_SITE_URL com o domínio final do site.");

const fonte = readFileSync("src/data/normas.ts", "utf8");
const ids = [...fonte.matchAll(/numero:\s*(\d+),/g)].map((m) => `nr-${String(m[1]).padStart(2, "0")}`);
const rotas = ["/", "/sobre", "/servicos", "/cursos", "/normas-regulamentadoras", "/empresas", "/contato", "/politica-de-privacidade", "/aviso-legal", ...ids.map((i) => `/normas-regulamentadoras/${i}`)];
const hoje = new Date().toISOString().slice(0, 10);
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rotas.map((r) => `  <url><loc>${base}${r}</loc><lastmod>${hoje}</lastmod></url>`).join("\n")}\n</urlset>\n`;
writeFileSync("public/sitemap.xml", xml);
writeFileSync("public/robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`);
console.log(`[sitemap] ${rotas.length} URLs geradas para ${base}`);
