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
      ? "border-blue-200 bg-blue-50 hover:bg-blue-100 text-blue-900"
      : "border-green-200 bg-green-50 hover:bg-green-100 text-green-900";
  const badge =
    variant === "adult" ? "bg-blue-600 text-white" : "bg-green-600 text-white";
  const label = variant === "adult" ? "Para adultos" : "Para niños";

  return (
    <Link
      href={href}
      className={`block rounded-3xl border p-6 shadow-sm transition focus:outline-none focus:ring-4 focus:ring-orange-200 ${styles}`}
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
