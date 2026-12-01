/**
 * Icones da stack servidos do proprio dominio, em public/icons/tech/<slug>.svg,
 * ja com a cor oficial aplicada. Origem:
 * - Simple Icons v16.39.0 (pacote npm simple-icons@16.39.0, icons/<slug>.svg),
 *   com o hex oficial do pacote nessa versao aplicado como fill;
 * - Devicon v2.18.0 (tag v2.18.0 de devicons/devicon), para css3
 *   (icons/css3/css3-original.svg) e microsoftazure (icons/azure/azure-original.svg),
 *   que nao existem no Simple Icons dessa versao.
 * Zustand fica com as iniciais: o unico icone disponivel (Devicon) e uma
 * ilustracao de 124 KB, pesada demais para um chip de 16 px.
 * Item sem icone (sem `icon` em lib/content.ts) mostra as iniciais.
 * Para trocar um icone, troque tambem o nome do arquivo: o servidor pode
 * guarda-lo em cache por muito tempo.
 */

/** Icones monocromaticos escuros, invertidos no tema escuro. */
export const DARK_INVERT_ICONS = new Set(["nextdotjs", "github", "vercel", "prisma"]);

export function getTechIconUrl(icon: string): string {
  return `/icons/tech/${icon}.svg`;
}

export function getInitials(label: string): string {
  return label
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}
