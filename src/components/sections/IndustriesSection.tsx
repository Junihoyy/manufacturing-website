import { INDUSTRIES, type IndustryItem } from "@/data/landing";
import {
  ConstructionToolsIcon,
  EnergyFolderIcon,
  EyebrowBadgeIcon,
  IndustrialBatteryIcon,
  IndustrialEquipmentIcon,
  ManufacturingOemIcon,
  OilBarrelIcon,
} from "@/components/ui/Icons";

function IndustryIcon({ type }: { type: IndustryItem["icon"] }) {
  const cls = "h-12 w-12 text-gold";
  switch (type) {
    case "automotive":
      return <OilBarrelIcon className={cls} />;
    case "heavy":
      return <IndustrialBatteryIcon className={cls} />;
    case "energy":
      return <EnergyFolderIcon className={cls} />;
    case "oem":
      return <ManufacturingOemIcon className={cls} />;
    case "construction":
      return <ConstructionToolsIcon className={cls} />;
    case "equipment":
      return <IndustrialEquipmentIcon className={cls} />;
  }
}

export function IndustriesSection() {
  return (
    <section
      id="contact"
      className="w-full bg-surface-muted py-[var(--section-py-mobile)] lg:py-[var(--section-py)]"
    >
      <div className="site-container">
        <div className="max-w-[44.5rem] mx-auto text-center">
          <div className="inline-flex items-center gap-2.5 section-eyebrow">
            <EyebrowBadgeIcon className="text-orange shrink-0" />
            <span>Capabilities</span>
          </div>
          <h2 className="mt-3 section-heading">
            Skilled Professionals Behind Every Process
          </h2>
        </div>

        <div className="mt-12 lg:mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
          {INDUSTRIES.map((item) => (
            <article
              key={item.title}
              className="group bg-navy border-r-[6px] border-gold px-5 sm:px-6 py-8 transition-transform duration-200 hover:-translate-y-1 hover:shadow-card-hover"
            >
              <div className="transition-transform duration-200 group-hover:scale-105 w-fit">
                <IndustryIcon type={item.icon} />
              </div>

              <h3 className="mt-5 text-card-title font-semibold text-inverse">
                {item.title}
              </h3>

              <p className="mt-3 text-body-sm text-inverse-subtle leading-[var(--leading-relaxed)]">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
