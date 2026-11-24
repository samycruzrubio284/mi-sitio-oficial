/*
  Animaciones del sitio con Motion.
  Los componentes no importan Motion: solo añaden un atributo al HTML.

    data-revelar           -> el elemento aparece al entrar en pantalla
    data-revelar-cascada   -> sus hijos aparecen uno tras otro

  Cada animación ocurre una sola vez y se desactiva si el usuario
  pidió menos movimiento en su sistema (prefers-reduced-motion).
*/

import { animate, inView, stagger } from "motion";

const DESPLAZAMIENTO = 24; // píxeles que sube el elemento al aparecer

export function iniciarAnimaciones(): void {
  const reducirMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducirMovimiento) return;

  document.querySelectorAll<HTMLElement>("[data-revelar]").forEach((elemento) => {
    inView(
      elemento,
      () => {
        animate(
          elemento,
          { opacity: [0, 1], y: [DESPLAZAMIENTO, 0] },
          { duration: 0.6, ease: "easeOut" },
        );
      },
      { amount: 0.3 },
    );
  });

  document.querySelectorAll<HTMLElement>("[data-revelar-cascada]").forEach((grupo) => {
    const hijos = Array.from(grupo.children) as HTMLElement[];
    inView(
      grupo,
      () => {
        animate(
          hijos,
          { opacity: [0, 1], y: [DESPLAZAMIENTO, 0] },
          { duration: 0.5, ease: "easeOut", delay: stagger(0.12) },
        );
      },
      { amount: 0.2 },
    );
  });
}
