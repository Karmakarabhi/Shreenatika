import { createFileRoute } from "@tanstack/react-router";
import galleryGroup from "@/assets/gallery-group.jpg";
import gallerySilk from "@/assets/gallery-silk.jpg";
import { PageHeader } from "@/components/PageHeader";
import { EnquireButton, WhatsAppLink } from "@/components/WhatsAppLink";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { academyData } from "@/data/academy";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

export const Route = createFileRoute("/classes")({
  component: ClassesPage,
});

function ClassesPage() {
  const { curriculum } = academyData;
  useScrollReveal();

  return (
    <main>
      <PageHeader title="Classes">
        For children, adults starting out, and dancers preparing for the stage. Learn with
        Muktashree in person in Silchar, or online.
      </PageHeader>

      <section className="mx-auto grid max-w-6xl gap-10 px-gutter pb-section md:pb-section-lg lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <img
            src={galleryGroup}
            alt=""
            width={1280}
            height={720}
            className="aspect-video w-full object-cover lg:hidden"
          />
          <img
            src={gallerySilk}
            alt=""
            width={900}
            height={1200}
            loading="lazy"
            className="sticky top-10 hidden aspect-[3/4] w-full object-cover lg:block"
          />
        </div>

        <Accordion type="single" collapsible defaultValue="foundation" className="lg:col-span-7">
          {curriculum.map((course) => (
            <AccordionItem
              key={course.id}
              value={course.id}
              className="border-primary/25 first:border-t"
            >
              <AccordionTrigger className="gap-6 py-6 font-normal hover:no-underline focus-visible:outline-2 focus-visible:outline-primary [&>svg]:size-6 [&>svg]:text-primary">
                <span>
                  <span className="block font-serif text-[28px] leading-tight text-primary sm:text-[34px]">
                    {course.title}
                  </span>
                  <span className="mt-1.5 block font-sans text-base text-muted-foreground">
                    {course.ageGroup}
                  </span>
                </span>
              </AccordionTrigger>
              <AccordionContent className="pb-8 text-base">
                <p className="max-w-[56ch] leading-relaxed">{course.description}</p>
                <ul className="mt-5 grid list-disc gap-2 pl-5 leading-relaxed marker:text-zari">
                  {course.topics.map((topic) => (
                    <li key={topic}>{topic}</li>
                  ))}
                </ul>
                <WhatsAppLink
                  message={`Hello Muktashree, I would like to enquire about ${course.title}.`}
                  className="mt-6 py-2 font-medium text-primary underline-offset-8 hover:underline"
                >
                  Ask about this class
                </WhatsAppLink>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      <section className="bg-primary py-section text-ivory md:py-28">
        <div
          data-reveal="text"
          className="mx-auto flex max-w-6xl flex-col items-start gap-8 px-gutter md:flex-row md:items-center md:justify-between"
        >
          <div>
            <h2 className="display-serif text-[38px] sm:text-[54px]">Not sure where to start?</h2>
            <p className="mt-4 max-w-[46ch] text-lg leading-relaxed text-ivory/85">
              Tell Muktashree the student's age and experience. She will suggest a class and share
              the current timings.
            </p>
          </div>
          <EnquireButton message="Hello Muktashree, please help me choose a class and share the timings.">
            Ask about timings
          </EnquireButton>
        </div>
      </section>
    </main>
  );
}
