import Link from "next/link";

export function CtaBand({ title }: { title: string }) {
  return (
    <section className="bg-orange py-12 text-inverse">
      <div className="site-container flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <h2 className="text-step font-semibold">{title}</h2>
        <Link
          href="/#contact"
          className="self-start rounded-btn bg-navy px-6 py-3 font-semibold transition-colors hover:bg-navy-deep"
        >
          Request a Quote
        </Link>
      </div>
    </section>
  );
}
