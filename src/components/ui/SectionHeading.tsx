type Props = {
  eyebrow: string;
  title: string;
  description?: string;
};

export function SectionHeading({ eyebrow, title, description }: Props) {
  return (
    <div className="max-w-2xl">
      <p className="section-eyebrow flex items-center gap-3">
        <span aria-hidden="true" className="h-px w-6 bg-orange" />
        {eyebrow}
      </p>
      <h2 className="section-heading mt-2">{title}</h2>
      {description && <p className="mt-4 text-body-base leading-relaxed">{description}</p>}
    </div>
  );
}
