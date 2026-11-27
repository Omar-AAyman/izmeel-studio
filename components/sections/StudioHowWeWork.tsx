import Link from "next/link";

type Props = {
  locale: string;
  title: string;
  steps: string[];
  linkLabel: string;
};

export function StudioHowWeWork({ locale, title, steps, linkLabel }: Props) {
  return (
    <div className="container mt-16 md:mt-24">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <h2 className="h3 m-0">{title}</h2>
        <Link
          href={`/${locale}/process`}
          className="text-sm text-edge-teal no-underline hover:underline"
        >
          {linkLabel}
        </Link>
      </div>
      <ol className="m-0 grid list-none gap-6 p-0 md:grid-cols-3">
        {steps.map((step, i) => (
          <li key={step} className="relative">
            <p className="label mb-3 text-edge-teal">
              {String(i + 1).padStart(2, "0")}
            </p>
            <p className="m-0 font-[family-name:var(--font-display)] text-lg font-semibold text-marble">
              {step}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
