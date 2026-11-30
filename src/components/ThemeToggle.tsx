"use client";

import { useLayoutEffect, useSyncExternalStore } from "react";

type Theme = "light" | "dark";

const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): Theme {
  return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
}

function getServerSnapshot(): Theme {
  // El servidor no conoce localStorage: renderiza el tema claro por defecto.
  return "light";
}

function notify() {
  listeners.forEach((listener) => listener());
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  // En dev, Strict Mode remonta y limpia atributos del <html>. Esto lo reaplica antes del paint.
  useLayoutEffect(() => {
    const stored = localStorage.getItem("theme");
    const current: Theme =
      stored === "dark" || stored === "light"
        ? stored
        : window.matchMedia?.("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light";

    document.documentElement.setAttribute("data-theme", current);
  }, []);

  function toggleTheme() {
    const next: Theme = theme === "dark" ? "light" : "dark";

    localStorage.setItem("theme", next);
    document.documentElement.setAttribute("data-theme", next);
    notify();
  }

  const label = theme === "dark" ? "☀️ Modo claro" : "🌙 Modo oscuro";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className="surface-card rounded-full border px-4 py-2 text-sm font-bold shadow-sm transition hover:shadow-md focus:outline-none focus:ring-4 focus:ring-[var(--ring)]"
    >
      {label}
    </button>
  );
}
