import Button from "@/components/ui/Button";
import WeaveDivider from "@/components/ui/WeaveDivider";
import { Locale, t, localeHref } from "@/lib/i18n";

export default function CTA({ locale = "es" }: { locale?: Locale }) {
  const c = t(locale).cta;

  return (
    <section className="py-24 md:py-32">
      <WeaveDivider className="mb-24" />
      <div className="container-content text-center">
        <h2 className="mx-auto max-w-2xl font-display text-4xl leading-tight text-tinta md:text-6xl">
          {c.title}
        </h2>
        <p className="mx-auto mt-6 max-w-md text-base text-tinta/70 md:text-lg">
          {c.subtitle}
        </p>
        <div className="mt-10 flex justify-center">
          <Button href={localeHref(locale, "/productos")} variant="primary">
            {c.button}
          </Button>
        </div>
      </div>
    </section>
  );
}
