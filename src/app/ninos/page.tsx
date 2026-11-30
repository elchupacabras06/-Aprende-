import Link from "next/link";

export default function NinosPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <Link href="/" className="font-bold text-orange-700 hover:underline">← Volver al inicio</Link>
      <section className="mt-6 rounded-[2rem] bg-green-50 p-8 sm:p-12 border border-green-100">
        <p className="inline-block rounded-full bg-green-600 px-4 py-2 text-sm font-bold text-white">Área infantil</p>
        <h1 className="mt-4 text-4xl font-black text-green-950 sm:text-5xl">¡Hola! Vamos a aprender jugando</h1>
        <p className="mt-4 max-w-2xl text-lg text-green-900">
          Este espacio está pensado para niñas y niños de 5 a 12 años. En próximas etapas
          vas a encontrar actividades educativas; por ahora es una pantalla inicial de bienvenida.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {["Explorar", "Jugar", "Descubrir"].map((item) => (
            <div key={item} className="rounded-3xl bg-white p-6 text-center text-xl font-extrabold text-green-800 shadow-sm">
              {item}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
