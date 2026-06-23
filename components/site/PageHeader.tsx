import { Ornament } from "./ornament";

/**
 * Full-bleed dark hero banner used at the top of inner pages.
 * Cinematic image with charcoal overlay, eyebrow, title, intro.
 */
export function PageHeader({
  eyebrow,
  title,
  intro,
  image,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  image: string;
}) {
  return (
    <section
      className="relative flex min-h-[52vh] items-center justify-center overflow-hidden bg-charcoal py-24 text-center"
    >
      <div
        className="absolute inset-0 z-0 bg-cover bg-center animate-ken-burns"
        style={{ backgroundImage: `url('${image}')` }}
      />
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-charcoal/90 via-charcoal/75 to-charcoal/95" />

      <div className="relative z-10 mx-auto max-w-3xl px-5 sm:px-8 flex flex-col items-center gap-4">
        <span className="eyebrow">{eyebrow}</span>
        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white">
          {title}
        </h1>
        <Ornament className="my-2" />
        {intro ? (
          <p className="font-sans text-sm sm:text-base text-cream/80 max-w-xl leading-relaxed">
            {intro}
          </p>
        ) : null}
      </div>
    </section>
  );
}
