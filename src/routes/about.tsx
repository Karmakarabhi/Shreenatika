import { createFileRoute, Link } from "@tanstack/react-router";
import { EnquireButton } from "@/components/WhatsAppLink";
import { academyData } from "@/data/academy";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

export const Route = createFileRoute("/about")({
  component: AboutPage,
});

function AboutPage() {
  const { founder, timeline } = academyData;
  useScrollReveal();

  return (
    <main>
      <section className="mx-auto grid max-w-6xl gap-x-16 gap-y-10 px-gutter pb-section pt-32 md:grid-cols-12 md:grid-rows-[auto_1fr] md:pb-section-lg md:pt-44">
        <div className="md:col-span-5">
          <h1 className="display-serif text-[48px] text-primary sm:text-[72px]">{founder.name}</h1>
          <p className="mt-4 text-lg text-muted-foreground">{founder.role}</p>
        </div>
        <img
          src={founder.img}
          alt={founder.alt}
          width={1024}
          height={1024}
          className="aspect-square w-full object-cover md:col-span-7 md:col-start-6 md:row-span-2 md:row-start-1"
        />
        <div className="grid content-start gap-5 leading-relaxed md:col-span-5">
          {founder.bio.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section className="bg-primary py-section text-ivory md:py-section-lg">
        <blockquote
          data-reveal="text"
          className="display-serif mx-auto max-w-6xl px-gutter text-[34px] sm:text-[54px]"
        >
          <p className="max-w-[26ch]">“{founder.quote}”</p>
        </blockquote>
      </section>

      <section className="mx-auto max-w-6xl px-gutter py-section md:py-section-lg">
        <h2 data-reveal="text" className="display-serif text-[38px] text-primary sm:text-[54px]">
          The journey so far
        </h2>
        <ol className="mt-8 md:mt-14">
          {timeline.map((entry) => (
            <li
              key={entry.year}
              data-reveal="text"
              className="grid gap-2 border-t border-primary/30 py-6 md:grid-cols-12 md:items-baseline md:gap-16 md:py-8"
            >
              <h3 className="text-[40px] leading-none text-primary md:col-span-5 md:text-[64px]">
                {entry.year}
              </h3>
              <p className="max-w-[48ch] leading-relaxed md:col-span-7 md:text-lg">{entry.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-secondary/40 py-section">
        <div
          data-reveal="text"
          className="mx-auto flex max-w-6xl flex-col items-start gap-8 px-gutter md:flex-row md:items-center md:justify-between"
        >
          <h2 className="display-serif text-[38px] text-primary sm:text-[54px]">
            Learn with Muktashree
          </h2>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-6">
            <EnquireButton
              tone="burgundy"
              message="Hello Shreenatika, I would like to learn dance with Muktashree."
            />
            <Link to="/classes" className="text-link text-primary">
              See the classes
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
