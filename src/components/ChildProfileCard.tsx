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
  "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
  "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre",
];

export function ChildProfileCard({ child }: { child: ChildCardData }) {
  return (
    <article className="surface-card rounded-3xl border p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-center gap-4">
        <Image
          src={child.avatarKey}
          alt={`Avatar de ${child.displayName}`}
          width={72}
          height={72}
          sizes="72px"
          className="h-18 w-18 rounded-full object-cover ring-4 ring-[var(--ring)]"
        />
        <div className="min-w-0">
          <h3 className="truncate text-xl font-extrabold text-[var(--foreground)]">
            {child.displayName}
          </h3>
          <p className="text-sm text-[var(--text-muted)]">Perfil infantil</p>
          {child.relationshipLabel && (
            <span className="mt-2 inline-block rounded-full bg-[var(--brand-soft)] px-3 py-1 text-xs font-bold text-[var(--brand)]">
              {child.relationshipLabel}
            </span>
          )}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        <span className="rounded-full bg-[var(--child-bg)] px-3 py-1 text-sm font-bold text-[var(--child-text)]">
          🎂 {child.age} años
        </span>
        <span className="rounded-full bg-[var(--adult-bg)] px-3 py-1 text-sm font-bold text-[var(--adult-text)]">
          📅 {months[child.birthMonth - 1]}
        </span>
      </div>
    </article>
  );
}
