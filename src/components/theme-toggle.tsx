"use client";

import { Moon, Sun } from "lucide-react";

const DURATION = 700;

function switchTheme() {
  const dark = document.documentElement.classList.toggle("dark");
  try {
    localStorage.setItem("theme", dark ? "dark" : "light");
  } catch {
    // Sem armazenamento (navegação privada): vale só até recarregar.
  }
}

/**
 * Alterna claro e escuro com um círculo que se abre a partir do botão (baseado no AnimatedThemeToggler do Magic UI).
 * Os ícones trocam por CSS, então não há estado para hidratar.
 */
export function ThemeToggle() {
  function toggle(event: React.MouseEvent<HTMLButtonElement>) {
    const root = document.documentElement;
    if (root.dataset.themeVt) return; // a troca anterior ainda está na tela
    if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return switchTheme();

    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    const x = left + width / 2;
    const y = top + height / 2;
    const w = innerWidth;
    const h = innerHeight;
    // Em porcentagem: com a tela do Windows em 125% ou 150%, o Chrome erra a posição de valores em px.
    const at = `at ${(x / w) * 100}% ${(y / h) * 100}%`;
    const radius = (Math.hypot(Math.max(x, w - x), Math.max(y, h - y)) / (Math.hypot(w, h) / Math.SQRT2)) * 100;
    const from = `circle(0% ${at})`;

    root.dataset.themeVt = "active";
    root.style.setProperty("--theme-vt-from", from);
    const transition = document.startViewTransition(switchTheme);
    transition.ready
      .then(() =>
        root.animate(
          { clipPath: [from, `circle(${radius}% ${at})`] },
          { duration: DURATION, easing: "cubic-bezier(0.4, 0, 0.2, 1)", fill: "forwards", pseudoElement: "::view-transition-new(root)" },
        ),
      )
      .catch(() => {}); // o navegador pulou a animação (aba oculta, por exemplo): o tema já trocou
    transition.finished
      .finally(() => {
        delete root.dataset.themeVt;
        root.style.removeProperty("--theme-vt-from");
      })
      .catch(() => {});
  }
  return (
    <button
      type="button"
      onClick={toggle}
      className="grid size-10 place-items-center rounded-full border-2 border-hairline transition-colors hover:bg-surface"
    >
      <Moon className="size-5 dark:hidden" aria-hidden />
      <Sun className="hidden size-5 dark:block" aria-hidden />
      <span className="sr-only dark:hidden">Usar modo escuro</span>
      <span className="sr-only hidden dark:inline">Usar modo claro</span>
    </button>
  );
}
