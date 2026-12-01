"use client";

import { useLanguage } from "@/components/language-provider";
import { useYearsOfExperience } from "@/hooks/use-years-of-experience";
import { fillYears } from "@/lib/experience";

// Foto em WebP, em duas larguras; o maior tamanho exibido e 384 px, e a
// versao de 640 px cobre telas de alta densidade.
const PORTRAIT_SRC = "/images/perfil-640.webp";
const PORTRAIT_SRCSET = "/images/perfil-320.webp 320w, /images/perfil-640.webp 640w";
const PORTRAIT_SIZES = "(min-width: 768px) 384px, 320px";

export function HeroSection() {
  const { copy } = useLanguage();
  const years = useYearsOfExperience();

  // Sem data-animate: o hero e o LCP da pagina e aparece desde o primeiro
  // quadro, sem esperar hidratacao nem IntersectionObserver.
  return (
    <section
      id="hero"
      className="glass-panel grid gap-8 overflow-hidden p-6 md:grid-cols-[1.3fr_1fr] md:p-10"
    >
      <div className="space-y-6">
        <h1 className="font-display text-4xl font-semibold leading-tight text-slate-900 dark:text-slate-100 md:text-5xl">
          {copy.heroTitle}
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300 md:text-lg">
          {fillYears(copy.heroText, years)}
        </p>
        <div className="flex flex-wrap gap-3">
          <a href="#contact" className="btn-primary">
            {copy.ctaPrimary}
          </a>
          <a href="#projects" className="btn-secondary">
            {copy.ctaSecondary}
          </a>
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-xs md:max-w-sm">
        <div className="absolute -inset-1 rounded-[2rem] bg-gradient-to-tr from-brand-500/40 via-brand-300/20 to-slate-300/20 blur-md dark:from-brand-300/35 dark:to-slate-700/25" />
        <div className="relative aspect-square w-full overflow-hidden rounded-[2rem] border border-white/70 shadow-card dark:border-slate-700">
          {/* Com `output: "export"`, o next/image nao gera srcset; um <img>
              comum entrega as versoes responsivas. Sem loading="lazy", o
              React gera o preload da foto com o mesmo srcset e sizes. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={PORTRAIT_SRC}
            srcSet={PORTRAIT_SRCSET}
            sizes={PORTRAIT_SIZES}
            width={640}
            height={640}
            alt={copy.portraitAlt}
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
