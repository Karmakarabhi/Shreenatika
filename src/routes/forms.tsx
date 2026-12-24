import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { EnquireButton } from "@/components/WhatsAppLink";
import { academyData } from "@/data/academy";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

export const Route = createFileRoute("/forms")({
  component: DanceFormsPage,
});

function DanceFormsPage() {
  const { forms } = academyData;
  useScrollReveal();

  return (
    <main>
      <PageHeader title="Dance forms">
        Three traditions, each with its own way of moving. Start with one, in our Silchar studio or
        online.
      </PageHeader>

      {forms.map((form, i) => {
        // The middle form sits on burgundy, with its photo on the other side
        const onBurgundy = i % 2 === 1;
        const heading = onBurgundy ? "text-ivory" : "text-primary";
        return (
          <section
            key={form.id}
            id={form.id}
            className={`py-section md:py-section-lg ${
              onBurgundy ? "bg-primary text-ivory" : i === 0 ? "bg-secondary/40" : ""
            }`}
          >
            <div className="mx-auto grid max-w-6xl items-center gap-10 px-gutter md:grid-cols-2 md:gap-16">
              <div
                data-reveal="photo"
                className={`overflow-hidden ${onBurgundy ? "md:order-last" : ""}`}
              >
                <img
                  src={form.img}
                  alt={form.alt}
                  loading="lazy"
                  className="aspect-[6/7] w-full object-cover"
                />
              </div>

              <div data-reveal="text">
                <h2 className={`display-serif text-[44px] sm:text-[64px] ${heading}`}>
                  {form.name}
                </h2>
                <p className="mt-5 text-lg leading-relaxed">{form.description}</p>
                <p className="mt-4 leading-relaxed opacity-80">{form.details.history}</p>

                <h3 className={`mt-10 text-2xl ${heading}`}>What to look for</h3>
                <ul className="mt-3">
                  {form.details.characteristics.map((item) => (
                    <li
                      key={item}
                      className={`border-t py-3 leading-relaxed ${onBurgundy ? "border-ivory/25" : "border-primary/25"}`}
                    >
                      {item}
                    </li>
                  ))}
                </ul>

                <EnquireButton
                  tone={onBurgundy ? "gold" : "burgundy"}
                  message={`Hello Shreenatika, I would like to learn ${form.name}.`}
                  className="mt-8"
                >
                  Ask about {form.name}
                </EnquireButton>
              </div>
            </div>
          </section>
        );
      })}
    </main>
  );
}
