import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";

// Berita contoh (fiktif) untuk kebutuhan demo.
const [featured, ...others] = [
  {
    title: "New 5-axis machining line begins operation",
    category: "Facility",
    date: "2026-11-18",
    image: "/images/news-machining-line.png",
  },
  {
    title: "Batch delivery of pump components completed",
    category: "Project",
    date: "2026-10-07",
    image: "/images/news-delivery.png",
  },
  {
    title: "Operator training program for dimensional inspection",
    category: "People",
    date: "2026-09-22",
    image: "/images/news-training.png",
  },
];

const formatDate = (date: string) =>
  new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "UTC" }).format(new Date(date));

export function NewsSection() {
  return (
    <section id="news" className="py-14 md:py-20">
      <div className="site-container">
        <SectionHeading eyebrow="News" title="From the Production Floor" />

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.3fr_1fr]">
          <article>
            <div className="relative aspect-[16/9] bg-surface-muted">
              <Image
                src={featured.image}
                alt=""
                fill
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="object-cover"
              />
            </div>
            <p className="mt-4 text-body-sm text-muted">
              <span className="font-semibold text-orange">{featured.category}</span> ·{" "}
              <time dateTime={featured.date}>{formatDate(featured.date)}</time>
            </p>
            <h3 className="mt-2 text-step font-semibold text-heading">{featured.title}</h3>
          </article>

          <div className="divide-y divide-navy/10 border-y border-navy/10">
            {others.map((item) => (
              <article key={item.title} className="flex gap-4 py-5">
                <div className="relative h-24 w-32 shrink-0 bg-surface-muted">
                  <Image src={item.image} alt="" fill sizes="128px" className="object-cover" />
                </div>
                <div>
                  <p className="text-body-sm text-muted">
                    <span className="font-semibold text-orange">{item.category}</span> ·{" "}
                    <time dateTime={item.date}>{formatDate(item.date)}</time>
                  </p>
                  <h3 className="mt-1 text-card-title font-semibold leading-snug text-heading">
                    {item.title}
                  </h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
