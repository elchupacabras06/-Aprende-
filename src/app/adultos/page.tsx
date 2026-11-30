import Link from "next/link";
import { Suspense } from "react";
import { ChildrenList } from "@/components/ChildrenList";

function ChildrenListFallback() {
  return (
    <div aria-live="polite">
      <div className="h-5 w-64 animate-pulse rounded-full bg-[var(--surface-muted)]" />
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <div className="h-32 animate-pulse rounded-3xl bg-[var(--surface-muted)]" />
        <div className="h-32 animate-pulse rounded-3xl bg-[var(--surface-muted)]" />
      </div>
    </div>
  );
}

const summaryCards = [
  {
    icon: "🧑‍🏫",
    title: "Cuenta de adulto",
    text: "Perfil responsable de los niños asociados.",
    tone: "bg-[var(--adult-bg)] text-[var(--adult-text)]",
  },
  {
    icon: "👧🧒",
    title: "Perfiles infantiles",
    text: "Datos ficticios cargados en SQLite local.",
    tone: "bg-[var(--child-bg)] text-[var(--child-text)]",
  },
  {
    icon: "🔒",
    title: "Modo lectura",
    text: "Todavía no hay altas ni edición; eso viene con Server Actions.",
    tone: "bg-[var(--brand-soft)] text-[var(--brand)]",
  },
];

export default function AdultosPage() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-14">
      <Link
        href="/"
        className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-bold text-[var(--text-muted)] shadow-sm transition hover:text-[var(--adult-strong)]"
      >
        ← Volver al inicio
      </Link>

      <header className="hero-adult relative mt-6 overflow-hidden rounded-[2rem] border border-[var(--adult-border)] p-8 sm:p-10">
        <div aria-hidden="true" className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[var(--adult-strong)] opacity-10 blur-2xl" />
        <div aria-hidden="true" className="absolute -bottom-20 right-24 h-40 w-40 rounded-full bg-[var(--brand)] opacity-10 blur-2xl" />

        <div className="relative">
          <p className="inline-block rounded-full bg-[var(--adult-strong)] px-4 py-2 text-sm font-bold text-white">
            Área de adultos responsables
          </p>
          <h1 className="mt-4 text-4xl font-black text-[var(--adult-text)] sm:text-5xl">
            Gestión de perfiles infantiles
          </h1>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-[var(--text-muted)]">
            Aquí podés visualizar los perfiles infantiles asociados a una cuenta de adulto. En esta etapa
            los datos son ficticios y provienen de la base de datos local.
          </p>
        </div>
      </header>

      <section className="mt-6 grid gap-4 sm:grid-cols-3" aria-label="Resumen del área">
        {summaryCards.map((card) => (
          <article
            key={card.title}
            className="surface-card rounded-3xl border p-5 shadow-sm"
          >
            <div className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl text-xl ${card.tone}`}>
              {card.icon}
            </div>
            <h2 className="mt-3 text-lg font-extrabold text-[var(--foreground)]">{card.title}</h2>
            <p className="mt-1 text-sm text-[var(--text-muted)]">{card.text}</p>
          </article>
        ))}
      </section>

      <section className="surface-card mt-6 rounded-3xl border p-6 shadow-sm sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-extrabold text-[var(--foreground)]">Niños asociados</h2>
            <p className="mt-1 text-sm text-[var(--text-muted)]">
              Relación leída desde la tabla puente <code className="rounded bg-[var(--surface-muted)] px-2 py-0.5">adult_child_profiles</code>.
            </p>
          </div>
          <button
            type="button"
            disabled
            title="Disponible en la próxima etapa"
            className="cursor-not-allowed rounded-full bg-[var(--brand-soft)] px-4 py-2 text-sm font-bold text-[var(--brand)] opacity-70"
          >
            + Nuevo perfil · próximamente
          </button>
        </div>

        <div className="my-6 h-px bg-[var(--border)]" />

        <Suspense fallback={<ChildrenListFallback />}>
          <ChildrenList />
        </Suspense>
      </section>

      <p className="mt-6 rounded-2xl border border-[var(--child-border)] bg-[var(--child-bg)] p-4 text-sm font-semibold text-[var(--child-text)]">
        💡 Consejo: el tema claro/oscuro se guarda en tu navegador y se aplica en todas las páginas.
      </p>
    </main>
  );
}
