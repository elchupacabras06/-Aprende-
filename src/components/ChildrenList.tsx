import { connection } from "next/server";
import { ChildProfileCard, type ChildCardData } from "@/components/ChildProfileCard";
import { getAdultWithChildren } from "@/lib/queries";

export async function ChildrenList() {
  // Esta función se ejecuta en el servidor durante la solicitud.
  // connection() evita que Next.js congele estos datos en el build.
  await connection();

  const adult = await getAdultWithChildren();

  if (!adult?.children.length) {
    return (
      <p className="mt-4 rounded-2xl bg-[var(--surface-muted)] p-4 text-[var(--text-muted)]">
        No hay perfiles infantiles cargados.
      </p>
    );
  }

  return (
    <>
      <div className="inline-flex flex-wrap items-center gap-2 rounded-full bg-[var(--brand-soft)] px-4 py-2 text-sm text-[var(--foreground)]">
        <span className="font-bold">Cuenta:</span>
        <span className="font-extrabold text-[var(--brand)]">{adult.name}</span>
        <span className="text-[var(--text-muted)]">{adult.email}</span>
        <span className="rounded-full bg-[var(--surface)] px-2 py-0.5 text-xs font-bold">
          {adult.children.length} perfil{adult.children.length === 1 ? "" : "es"}
        </span>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {adult.children.map((child: ChildCardData) => (
          <ChildProfileCard key={child.id} child={child} />
        ))}
      </div>
    </>
  );
}
