import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  // Site estatico: `npm run build` gera `out/` com HTML/CSS/JS puros, servidos
  // direto pelo Caddy da VPS. Sem container, sem servidor Node em producao.
  // Desliga Server Actions, Route Handlers, ISR e middleware - o formulario de
  // contato posta num Cloudflare Worker (ver worker/).
  output: "export",
  // Sem servidor, nao ha quem otimize imagem em runtime.
  images: { unoptimized: true },
  // Mantem as URLs sem barra final; o Caddy resolve /rota -> /rota.html via
  // try_files (ver bloco do Caddyfile no README).
  trailingSlash: false,
  // Data do build, embutida no bundle: o tempo de experiencia do HTML estatico
  // e calculado com ela e o cliente recalcula com a data do visitante
  // (ver lib/experience.ts).
  env: {
    BUILD_TIMESTAMP: new Date().toISOString(),
  },
};

export default nextConfig;
