import Image from "next/image";

export type ChildCardData = {
  id: number;
  displayName: string;
  age: number;
  birthMonth: number;
  avatarKey: string;
  relationshipLabel?: string | null;
};

const months = [
  "Enero","Febrero","Marzo","Abril","Mayo","Junio",
  "Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre",
];

export function ChildProfileCard({ child }: { child: ChildCardData }) {
  return (
    <article className="rounded-3xl border border-orange-100 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-4">
        <Image
          src={child.avatarKey}
          alt={`Avatar de ${child.displayName}`}
          width={72}
          height={72}
          sizes="72px"
          className="h-18 w-18 rounded-full object-cover ring-4 ring-orange-100"
        />
        <div>
          <h3 className="text-xl font-extrabold text-gray-900">{child.displayName}</h3>
          <p className="text-gray-600">{child.age} años · Nace en {months[child.birthMonth - 1]}</p>
          {child.relationshipLabel && (
            <span className="mt-1 inline-block rounded-full bg-orange-50 px-3 py-1 text-sm text-orange-800">
              {child.relationshipLabel}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
