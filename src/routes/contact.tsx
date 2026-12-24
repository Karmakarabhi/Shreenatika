import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { academyData } from "@/data/academy";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { EnquireButton, WhatsAppIcon } from "@/components/WhatsAppLink";
import { whatsappLink } from "@/lib/whatsapp";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
});

const undecided = "Not sure yet";

const fieldClass =
  "w-full rounded-sm border border-foreground/30 bg-background px-4 py-3 text-base focus:border-primary focus:outline-2 focus:outline-primary";

function ContactPage() {
  const { contact, forms } = academyData;
  const [sentLink, setSentLink] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const note = String(data.get("message")).trim();
    const link = whatsappLink(
      [
        "Hello Muktashree, I would like to enquire about classes.",
        "",
        `Name: ${String(data.get("name")).trim()}`,
        `Dance form: ${data.get("discipline")}`,
        `Classes: ${data.get("mode")}`,
        `Experience: ${data.get("experience")}`,
        ...(note ? ["", note] : []),
      ].join("\n"),
    );
    // Opened directly from the submit event so browsers don't treat it as a popup
    window.open(link, "_blank", "noopener");
    setSentLink(link);
  };

  return (
    <main className="mx-auto max-w-6xl px-gutter pb-section pt-36 md:pb-section-lg md:pt-44">
      <div className="grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h1 className="display-serif text-[48px] text-primary sm:text-[72px]">
            Begin your journey
          </h1>
          <p className="mt-6 max-w-[40ch] text-lg leading-relaxed">
            Tell Muktashree what you would like to learn. Your enquiry goes straight to her
            WhatsApp.
          </p>
          <EnquireButton tone="burgundy" className="mt-8">
            Chat on WhatsApp
          </EnquireButton>
          <dl className="mt-12 grid gap-6">
            <div>
              <dt className="text-sm text-muted-foreground">Email</dt>
              <dd className="mt-1">
                <a href={`mailto:${contact.email}`} className="text-link">
                  {contact.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">In person, by appointment</dt>
              <dd className="mt-1">{contact.address}</dd>
            </div>
          </dl>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-7 lg:col-span-6 lg:col-start-7">
          <label className="grid gap-2">
            Your name
            <input name="name" required autoComplete="name" className={fieldClass} />
          </label>

          <div className="grid gap-2">
            <label htmlFor="discipline">Dance form</label>
            <Select name="discipline" defaultValue={undecided}>
              <SelectTrigger
                id="discipline"
                className="h-auto rounded-sm border-foreground/30 bg-background px-4 py-3 text-base shadow-none focus:border-primary focus:ring-2 focus:ring-primary [&>svg]:size-5 [&>svg]:text-primary [&>svg]:opacity-100"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="w-(--radix-select-trigger-width) rounded-sm border-primary bg-background shadow-none">
                {[undecided, ...forms.map((form) => form.name)].map((option) => (
                  <SelectItem
                    key={option}
                    value={option}
                    className="cursor-pointer py-3 pl-3 text-base focus:bg-primary focus:text-primary-foreground"
                  >
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <ChoiceField
            legend="Where would you like to learn?"
            name="mode"
            options={["In person", "Online"]}
          />
          <ChoiceField
            legend="Experience"
            name="experience"
            options={["Beginner", "Intermediate", "Advanced"]}
          />

          <label className="grid gap-2">
            Message (optional)
            <textarea
              name="message"
              rows={4}
              placeholder="Age of the student, preferred timings, or anything you want to ask"
              className={fieldClass}
            />
          </label>

          <button
            type="submit"
            data-tone="burgundy"
            data-size="md"
            className="enquire-button cursor-pointer"
          >
            <span className="enquire-pill">
              <WhatsAppIcon className="size-[55%]" />
            </span>
            <span className="enquire-label">Continue on WhatsApp</span>
          </button>

          <div aria-live="polite">
            {sentLink && (
              <p className="bg-blush p-5 leading-relaxed text-burgundy">
                Your message is ready in WhatsApp. Press send there to reach Muktashree. If WhatsApp
                did not open,{" "}
                <a href={sentLink} target="_blank" rel="noreferrer" className="text-link">
                  open it here
                </a>
                .
              </p>
            )}
          </div>
        </form>
      </div>
    </main>
  );
}

function ChoiceField({
  legend,
  name,
  options,
}: {
  legend: string;
  name: string;
  options: string[];
}) {
  return (
    <fieldset>
      <legend>{legend}</legend>
      <div className="mt-2 grid gap-2 sm:auto-cols-fr sm:grid-flow-col">
        {options.map((option, i) => (
          <label
            key={option}
            className="cursor-pointer rounded-sm border border-foreground/30 py-3 text-center transition-colors has-checked:border-primary has-checked:bg-primary has-checked:text-primary-foreground has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-primary"
          >
            <input
              type="radio"
              name={name}
              value={option}
              defaultChecked={i === 0}
              className="sr-only"
            />
            {option}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
