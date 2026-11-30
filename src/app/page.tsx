import { AreaCard } from "@/components/AreaCard";

export default function Home() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
      <header className="rounded-[2rem] bg-gradient-to-br from-orange-100 via-amber-50 to-sky-100 p-8 sm:p-12">
        <p className="inline-block rounded-full bg-white/80 px-4 py-2 text-sm font-bold text-orange-700">
          Plataforma educativa · 5 a 12 años
        </p>
        <h1 className="mt-4 text-5xl font-black tracking-tight text-gray-900 sm:text-6xl">
          Aprende<span className="text-orange-600">+</span>
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-gray-700">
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

      <section className="mt-12 rounded-3xl border border-orange-100 bg-white p-6">
        <h2 className="text-xl font-extrabold text-gray-900">¿Qué encontrarás en esta primera etapa?</h2>
        <ul className="mt-3 grid gap-2 text-gray-700 sm:grid-cols-3">
          <li className="rounded-2xl bg-orange-50 p-4">Inicio visual y amigable.</li>
          <li className="rounded-2xl bg-green-50 p-4">Acceso diferenciado por área.</li>
          <li className="rounded-2xl bg-blue-50 p-4">Gestión inicial de perfiles infantiles.</li>
        </ul>
      </section>
    </main>
  );
}
