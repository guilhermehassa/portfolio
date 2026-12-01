/**
 * Tempo de experiencia como desenvolvedor web, contado a partir do primeiro
 * vinculo (nov/2022). Este e o unico ponto do codigo que calcula esse numero:
 * os textos de lib/content.ts trazem o marcador {years}, e os componentes o
 * trocam pelo valor daqui.
 */

const CAREER_START_YEAR = 2022;
/** Mes de 1 a 12. */
const CAREER_START_MONTH = 11;

export const YEARS_PLACEHOLDER = "{years}";

/**
 * Anos completos desde o dia 1 de `month`/`year`, arredondados para baixo.
 * `month` vai de 1 a 12; a data e lida no fuso local de quem chama.
 */
export function yearsSince(year: number, month: number, now: Date = new Date()): number {
  let years = now.getFullYear() - year;
  if (now.getMonth() + 1 < month) {
    years -= 1;
  }
  return Math.max(0, years);
}

export function yearsOfExperience(now: Date = new Date()): number {
  return yearsSince(CAREER_START_YEAR, CAREER_START_MONTH, now);
}

export function fillYears(text: string, years: number): string {
  return text.replaceAll(YEARS_PLACEHOLDER, String(years));
}

/**
 * Data do build, embutida pelo next.config.ts. O HTML estatico sai com o
 * valor calculado nela; no navegador, o valor e recalculado com a data do
 * visitante (ver hooks/use-years-of-experience.ts).
 */
export function buildDate(): Date {
  const stamp = process.env.BUILD_TIMESTAMP;
  return stamp ? new Date(stamp) : new Date();
}
