import Image from "next/image";
import Link from "next/link";

type Props = {
  title: string;
  current: string;
  image: string;
};

export function PageBanner({ title, current, image }: Props) {
  return (
    <section className="relative isolate bg-navy text-inverse">
      <Image src={image} alt="" fill priority sizes="100vw" className="-z-20 object-cover" />
      <div aria-hidden="true" className="process-overlay absolute inset-0 -z-10" />
      <div className="site-container py-16 md:py-24">
        <nav aria-label="Breadcrumb" className="text-body-sm text-inverse-muted">
          <Link href="/" className="hover:text-orange">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span aria-current="page" className="text-orange">
            {current}
          </span>
        </nav>
        <h1 className="mt-4 max-w-2xl text-section font-semibold leading-tight">{title}</h1>
      </div>
    </section>
  );
}
