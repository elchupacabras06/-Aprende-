import { AreaCard } from "@/components/AreaCard";

export default function Home() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-16">
      <header className="hero-home rounded-[2rem] border border-[var(--border)] p-8 sm:p-12">
        <p className="inline-block rounded-full bg-[var(--surface)] px-4 py-2 text-sm font-bold text-[var(--brand)] shadow-sm">
          Plataforma educativa · 5 a 12 años
        </p>
        <h1 className="mt-4 text-5xl font-black tracking-tight text-[var(--foreground)] sm:text-6xl">
          Aprende<span className="text-[var(--brand)]">+</span>
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[var(--text-muted)]">
          Un espacio para aprender con alegría. Los niños exploran actividades visuales y
          sencillas, mientras los adultos responsables acompañan su progreso con claridad.
        </p>
      </header>

      <section className="mt-10 grid gap-6 md:grid-cols-2" aria-label="Áreas de acceso">
        <AreaCard
          href="/ninos"
          variant="child"
          title="Área infantil"
          description="Juegos y actividades pensadas para aprender jugando, con botones grandes, colores claros y pasos simples."
        />
        <AreaCard
          href="/adultos"
          variant="adult"
          title="Área de adultos responsables"
          description="Gestión y seguimiento en un entorno organizado, para acompañar a los niños con tranquilidad."
        />
      </section>

      <section className="surface-card mt-12 rounded-3xl border p-6 shadow-sm" aria-label="Novedades de la etapa">
        <h2 className="text-xl font-extrabold text-[var(--foreground)]">
          ¿Qué encontrarás en esta primera etapa?
        </h2>
        <ul className="mt-4 grid gap-3 text-[var(--text-muted)] sm:grid-cols-3">
          <li className="rounded-2xl bg-[var(--brand-soft)] p-4 font-semibold text-[var(--brand)]">
            Inicio visual y amigable.
          </li>
          <li className="rounded-2xl bg-[var(--child-bg)] p-4 font-semibold text-[var(--child-text)]">
            Acceso diferenciado por área.
          </li>
          <li className="rounded-2xl bg-[var(--adult-bg)] p-4 font-semibold text-[var(--adult-text)]">
            Gestión inicial de perfiles infantiles.
          </li>
        </ul>
      </section>
    </main>
  );
}
