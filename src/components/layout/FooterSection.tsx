import { CONTACT_INFO } from "@/data/landing";

const columns = [
  {
    title: "Company",
    links: [
      ["About", "/about"],
      ["Quality", "/#quality"],
      ["News", "/#news"],
      ["Contact Us", "/contact"],
    ],
  },
  {
    title: "Offering",
    links: [
      ["Services", "/services"],
      ["Products", "/products"],
      ["Request a Quote", "/#contact"],
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t-4 border-orange bg-navy-deep text-inverse-muted">
      <div className="site-container grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.3fr]">
        <div>
          <p className="text-step font-bold tracking-wide text-inverse">INDUSTRAK</p>
          <p className="mt-3 max-w-xs text-body-sm leading-relaxed">
            Precision machining, custom manufacturing, assembly, and inspection.
          </p>
        </div>

        {columns.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <p className="font-semibold text-inverse">{column.title}</p>
            <ul className="mt-4 space-y-2 text-body-sm">
              {column.links.map(([label, href]) => (
                <li key={label}>
                  <a href={href} className="transition-colors hover:text-orange">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <address className="text-body-sm not-italic leading-relaxed">
          <p className="mb-4 text-base font-semibold text-inverse">Contact</p>
          <p>{CONTACT_INFO.location}</p>
          <p>{CONTACT_INFO.phone}</p>
          <p>{CONTACT_INFO.email}</p>
        </address>
      </div>

      <div className="border-t border-white/10">
        <p className="site-container py-5 text-body-sm">
          © 2026 INDUSTRAK. Demo project with fictional company data.
        </p>
      </div>
    </footer>
  );
}
