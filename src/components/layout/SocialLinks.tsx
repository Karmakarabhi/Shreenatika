import { Facebook, Instagram, Youtube } from "lucide-react";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { academyData } from "@/data/academy";
import { cn } from "@/lib/utils";

const { instagram, facebook, youtube } = academyData.contact.socials;

const socials = [
  { name: "Instagram", href: instagram, icon: Instagram },
  { name: "Facebook", href: facebook, icon: Facebook },
  { name: "YouTube", href: youtube, icon: Youtube },
];

const linkClass =
  "flex size-12 items-center justify-center rounded-full text-ivory transition-colors hover:bg-ivory hover:text-burgundy";

/** Icon links for dark surfaces. */
export function SocialLinks({ className }: { className?: string }) {
  return (
    <ul className={cn("flex", className)}>
      <li>
        <WhatsAppLink className={linkClass} iconClassName="size-6" />
      </li>
      {socials.map(({ name, href, icon: Icon }) => (
        <li key={name}>
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            aria-label={`Shreenatika on ${name}`}
            className={linkClass}
          >
            <Icon className="size-6" strokeWidth={1.5} />
          </a>
        </li>
      ))}
    </ul>
  );
}
