import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";

const checks = [
  {
    title: "Incoming Material",
    text: "Material certificates and dimensions are checked before stock enters the floor.",
  },
  {
    title: "In-Process Inspection",
    text: "Operators measure critical dimensions at set intervals during machining.",
  },
  {
    title: "Final Measurement",
    text: "Finished parts are verified against the drawing, including CMM checks when required.",
  },
  {
    title: "Traceability Report",
    text: "Each batch ships with an inspection record linked to its material lot.",
  },
];

export function QualitySection() {
  return (
    <section id="quality" className="bg-surface-muted py-14 md:py-20">
      <div className="site-container grid items-center gap-12 lg:grid-cols-2">
        <div className="relative mr-3 mb-3">
          <div aria-hidden="true" className="absolute -right-3 -bottom-3 h-2/3 w-2/3 bg-orange" />
          <div className="relative aspect-[4/5] bg-navy/10">
            <Image
              src="/images/quality-cmm.png"
              alt="Engineer measuring a machined part on a coordinate measuring machine"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <div>
          <SectionHeading eyebrow="Quality Control" title="Every Part Is Measured Before It Ships" />
          <ol className="mt-8 border-t border-navy/15">
            {checks.map((check, index) => (
              <li key={check.title} className="flex gap-5 border-b border-navy/15 py-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-icon-box bg-navy text-body-sm font-semibold text-inverse">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-card-title font-semibold text-heading">{check.title}</h3>
                  <p className="mt-1 text-body-sm leading-relaxed">{check.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
