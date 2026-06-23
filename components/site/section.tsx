import { cn } from "@/lib/utils";

/**
 * Standard page section wrapper: consistent vertical rhythm + max width.
 */
export function Section({
  className,
  children,
  id,
}: {
  className?: string;
  children: React.ReactNode;
  id?: string;
}) {
  return (
    <section
      id={id}
      className={cn("mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24", className)}
    >
      {children}
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "center",
  className,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  align?: "center" | "left";
  className?: string;
}) {
  const centered = align === "center";
  return (
    <div
      className={cn(
        "flex flex-col gap-2",
        centered ? "items-center text-center" : "items-start text-left",
        className,
      )}
    >
      {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
      <h2 className="font-display text-3xl font-bold sm:text-4xl text-inherit">
        {title}
      </h2>
      <span className={cn("hairline mt-1", centered ? "w-24" : "w-16")} aria-hidden />
      {intro ? (
        <p
          className={cn(
            "max-w-2xl text-sm leading-relaxed opacity-85 sm:text-base mt-2",
            centered ? "mx-auto" : "",
          )}
        >
          {intro}
        </p>
      ) : null}
    </div>
  );
}
