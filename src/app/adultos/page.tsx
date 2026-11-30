import Link from "next/link";
import { Suspense } from "react";
import { ChildrenList } from "@/components/ChildrenList";

function ChildrenListFallback() {
  return (
    <div aria-live="polite">
      <p className="text-gray-600">Cargando perfiles infantiles…</p>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <div className="h-32 animate-pulse rounded-3xl bg-gray-100" />
        <div className="h-32 animate-pulse rounded-3xl bg-gray-100" />
      </div>
    </div>
  );
}

export default function AdultosPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <Link href="/" className="font-bold text-orange-700 hover:underline">← Volver al inicio</Link>

      <header className="mt-6 rounded-[2rem] border border-blue-100 bg-blue-50 p-8 sm:p-10">
        <p className="inline-block rounded-full bg-blue-600 px-4 py-2 text-sm font-bold text-white">
          Área de adultos responsables
        </p>
        <h1 className="mt-4 text-4xl font-black text-blue-950">Gestión de perfiles infantiles</h1>
        <p className="mt-3 max-w-2xl text-lg text-blue-900">
          Aquí podés visualizar los perfiles infantiles asociados a una cuenta de adulto. En esta etapa
          los datos son ficticios y provienen de la base de datos local.
        </p>
      </header>

      <section className="mt-8 rounded-3xl border border-gray-200 bg-white p-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-extrabold text-gray-900">Niños asociados</h2>
          </div>
          <p className="text-sm text-gray-500">Datos de prueba · Solo lectura en esta etapa</p>
        </div>

        <Suspense fallback={<ChildrenListFallback />}>
          <ChildrenList />
        </Suspense>
      </section>
    </main>
  );
}
