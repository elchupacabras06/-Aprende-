import Link from "next/link";

type Props = {
  href: string;
  title: string;
  description: string;
  variant: "adult" | "child";
};

export function AreaCard({ href, title, description, variant }: Props) {
  const styles =
    variant === "adult"
      ? "border-[var(--adult-border)] bg-[var(--adult-bg)] text-[var(--adult-text)]"
      : "border-[var(--child-border)] bg-[var(--child-bg)] text-[var(--child-text)]";
  const badge =
    variant === "adult"
      ? "bg-[var(--adult-strong)] text-white"
      : "bg-[var(--child-strong)] text-white";
  const label = variant === "adult" ? "Para adultos" : "Para niños";

  return (
    <Link
      href={href}
      className={`block rounded-3xl border p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus:ring-4 focus:ring-[var(--ring)] ${styles}`}
    >
      <span className={`inline-block rounded-full px-3 py-1 text-sm font-semibold ${badge}`}>
        {label}
      </span>
      <h2 className="mt-4 text-2xl font-extrabold">{title}</h2>
      <p className="mt-2 text-base leading-relaxed">{description}</p>
      <span className="mt-4 inline-block font-bold">Ingresar →</span>
    </Link>
  );
}
