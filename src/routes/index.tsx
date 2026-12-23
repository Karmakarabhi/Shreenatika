import type { CSSProperties } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import heroDancer from "@/assets/hero-dancer.jpg";
import { ClassRow } from "@/components/ClassRow";
import { academyData } from "@/data/academy";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { EnquireButton } from "@/components/WhatsAppLink";

export const Route = createFileRoute("/")({
  head: () => ({
    links: [{ rel: "preload", as: "image", href: heroDancer, fetchPriority: "high" }],
  }),
  component: Index,
});

const sectionHeading = "display-serif text-[38px] sm:text-[54px]";

/** Items that sit side by side arrive one after another. */
const stagger = (i: number) => ({ "--reveal-delay": `${i * 120}ms` }) as CSSProperties;

/** One quality for each dance form the academy teaches, before the headline settles. */
const passingWords = ["grace.", "rhythm.", "poetry."];

function Index() {
  const { founder, forms, curriculum, timeline, gallery } = academyData;
  useScrollReveal();

  return (
    <main>
      {/* Hero */}
      <section className="relative flex min-h-svh items-end overflow-hidden bg-stage text-ivory lg:min-h-[min(100svh,62.5vw)] lg:items-center">
        <div className="absolute inset-x-0 top-0 h-[66svh] lg:inset-x-auto lg:right-[max(0px,calc(50vw-40rem))] lg:h-full lg:aspect-[896/1200]">
          <img
            src={heroDancer}
            alt="Mohiniyattam dancer in a white and gold costume, one hand raised above her head in a mudra"
            width={896}
            height={1200}
            fetchPriority="high"
            className="stage-light stage-photo h-full w-full object-cover object-[55%_30%]"
          />
        </div>

        <div className="relative mx-auto w-full max-w-6xl px-gutter pb-7 pt-[48svh] sm:pb-12 lg:py-32">
          <h1 className="display-serif text-[clamp(2.6rem,13.4vw,3.25rem)] sm:text-[clamp(3.25rem,8.6vw,8rem)] leading-[0.95] text-ivory">
            <span className="sr-only">The language of movement.</span>
            <span aria-hidden="true">
              <span className="headline-line">
                <span className="line-rise block">The language</span>
              </span>
              <span className="headline-line">
                <span className="line-rise flex gap-[0.22em] [animation-delay:0.6s]">
                  of
                  <span className="headline-words">
                    {passingWords.map((word, i) => (
                      <span
                        key={word}
                        className="word-pass"
                        style={{ animationDelay: `${0.6 + i * 1.3}s` }}
                      >
                        {word}
                      </span>
                    ))}
                    <span className="word-settle">movement.</span>
                  </span>
                </span>
              </span>
            </span>
          </h1>
          <div className="soft-fade">
            <p className="mt-5 max-w-[34ch] leading-relaxed text-ivory/90 sm:mt-6 sm:text-lg lg:mt-8">
              Learn Manipuri, Bharatanatyam and Rabindra Nritya with {founder.name}, in Silchar or
              online.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row lg:mt-10">
              <EnquireButton />
              <a href="#forms" className="button-outline">
                Explore dance forms
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* The costume's zari border, carrying the black stage into the ivory page */}
      <div aria-hidden="true" className="border-b-2 border-zari bg-background pb-1.5">
        <div className="h-3 bg-zari" />
      </div>

      {/* Founder */}
      <section id="artist" className="mx-auto max-w-6xl px-gutter py-section md:py-section-lg">
        <div className="grid items-center gap-10 md:grid-cols-12 md:gap-16">
          <div data-reveal="photo" className="overflow-hidden md:col-span-7">
            <img
              src={founder.img}
              alt={founder.alt}
              width={1024}
              height={1024}
              loading="lazy"
              className="aspect-square w-full object-cover"
            />
          </div>
          <div data-reveal="text" className="md:col-span-5">
            <h2 className={`${sectionHeading} text-primary`}>{founder.name}</h2>
            <p className="mt-2 text-muted-foreground">{founder.role}</p>
            <p className="mt-8 leading-relaxed">{founder.bio[0]}</p>
            <p className="mt-4 leading-relaxed">{founder.bio[2]}</p>
            <Link to="/about" className="text-link mt-8 inline-block text-primary">
              Read her story
            </Link>
          </div>
        </div>
      </section>

      {/* Dance forms */}
      <section id="forms" className="bg-secondary/40 py-section md:py-section-lg">
        <div className="mx-auto max-w-6xl px-gutter">
          <h2 data-reveal="text" className={`${sectionHeading} max-w-[16ch] text-primary`}>
            Three forms, one language of expression
          </h2>
          <div className="-mx-gutter mt-10 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-gutter pb-4 md:mx-0 md:mt-16 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:p-0">
            {forms.map((form, i) => (
              <Link
                key={form.id}
                to="/forms"
                hash={form.id}
                className="group block w-[80%] shrink-0 snap-start md:w-auto"
                style={stagger(i)}
              >
                <div data-reveal="photo" className="overflow-hidden">
                  <img
                    src={form.img}
                    alt={form.alt}
                    loading="lazy"
                    className="aspect-[3/4] w-full object-cover"
                  />
                </div>
                <h3 className="display-serif mt-6 text-[32px] text-primary underline-offset-8 group-hover:underline group-hover:decoration-1">
                  {form.name}
                </h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{form.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Classes */}
      <section
        id="curriculum"
        className="bg-primary py-section text-primary-foreground md:py-section-lg"
      >
        <div className="mx-auto max-w-6xl px-gutter">
          <div data-reveal="text">
            <h2 className={sectionHeading}>Classes for every stage</h2>
            <p className="mt-5 max-w-[44ch] text-lg leading-relaxed text-ivory/85">
              In our Silchar studio or online. Choose a class to ask about it on WhatsApp.
            </p>
          </div>
          <ul className="mt-8 md:mt-12">
            {curriculum.map((course) => (
              <li
                key={course.id}
                data-reveal="text"
                className="border-t border-ivory/20 last:border-b"
              >
                <ClassRow course={course} />
              </li>
            ))}
          </ul>
          <Link to="/classes" className="button-outline mt-10 w-full sm:w-auto">
            See what each class covers
          </Link>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="mx-auto max-w-6xl px-gutter py-section md:py-section-lg">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2 className={`${sectionHeading} text-primary`}>On stage</h2>
          <Link to="/gallery" className="text-link text-primary">
            View the gallery
          </Link>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-3 md:mt-10 md:grid-cols-[16fr_9fr] md:gap-6">
          {gallery.slice(0, 2).map((photo, i) => (
            <div key={photo.id} data-reveal="photo" style={stagger(i)} className="overflow-hidden">
              <img
                src={photo.img}
                alt={photo.alt}
                loading="lazy"
                className="aspect-square h-full w-full object-cover md:aspect-auto"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Journey */}
      <section id="journey" className="mx-auto max-w-6xl px-gutter pb-section md:pb-section-lg">
        <h2 data-reveal="text" className={`${sectionHeading} text-primary`}>
          The journey so far
        </h2>
        <ol className="mt-8 grid gap-5 md:mt-14 md:grid-cols-5 md:gap-8">
          {timeline.map((entry, i) => (
            <li
              key={entry.year}
              data-reveal="text"
              style={stagger(i)}
              className="grid grid-cols-[5rem_1fr] items-baseline border-t border-primary pt-4 md:block"
            >
              <h3 className="text-[32px] leading-none text-primary">{entry.year}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground md:mt-3">{entry.text}</p>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
