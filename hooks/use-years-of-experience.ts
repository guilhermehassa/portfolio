"use client";

import { useSyncExternalStore } from "react";
import { buildDate, yearsOfExperience } from "@/lib/experience";

// O valor nao muda enquanto a pagina esta aberta: nao ha o que assinar.
function subscribe() {
  return () => {};
}

function getSnapshot(): number {
  return yearsOfExperience();
}

// Na pre-renderizacao e na hidratacao vale a data do build, a mesma do HTML
// estatico; logo depois o React troca pelo valor do dia do visitante, sem
// aviso de hidratacao.
function getServerSnapshot(): number {
  return yearsOfExperience(buildDate());
}

export function useYearsOfExperience(): number {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
