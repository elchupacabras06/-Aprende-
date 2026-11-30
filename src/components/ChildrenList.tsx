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
      <p className="mt-4 rounded-2xl bg-gray-50 p-4 text-gray-600">
        No hay perfiles infantiles cargados.
      </p>
    );
  }

  return (
    <>
      <p className="text-gray-600">
        Cuenta: <span className="font-semibold">{adult.name}</span> ({adult.email})
      </p>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {adult.children.map((child: ChildCardData) => (
          <ChildProfileCard key={child.id} child={child} />
        ))}
      </div>
    </>
  );
}
