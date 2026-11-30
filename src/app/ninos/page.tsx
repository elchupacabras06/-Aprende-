import Link from "next/link";

export default function NinosPage() {
  return (
    <main className="mx-auto max-w-5xl px-5 py-12 sm:px-6">
      <Link
        href="/"
        className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-bold text-[var(--text-muted)] shadow-sm transition hover:text-[var(--child-strong)]"
      >
        ← Volver al inicio
      </Link>

      <section className="hero-child relative mt-6 overflow-hidden rounded-[2rem] border border-[var(--child-border)] p-8 sm:p-12">
        <div aria-hidden="true" className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-[var(--child-strong)] opacity-10 blur-2xl" />

        <div className="relative">
          <p className="inline-block rounded-full bg-[var(--child-strong)] px-4 py-2 text-sm font-bold text-white">
            Área infantil
          </p>
          <h1 className="mt-4 text-4xl font-black text-[var(--child-text)] sm:text-5xl">
            ¡Hola! Vamos a aprender jugando
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[var(--text-muted)]">
            Este espacio está pensado para niñas y niños de 5 a 12 años. En próximas etapas
            vas a encontrar actividades educativas; por ahora es una pantalla inicial de bienvenida.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {["Explorar", "Jugar", "Descubrir"].map((item) => (
              <div
                key={item}
                className="surface-card rounded-3xl border p-6 text-center text-xl font-extrabold text-[var(--child-text)] shadow-sm"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
