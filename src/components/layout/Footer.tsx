import { Link } from "@tanstack/react-router";
import { academyData } from "@/data/academy";
import { Logo } from "./Logo";
import { SocialLinks } from "./SocialLinks";

export function Footer() {
  return (
    <footer className="bg-burgundy-deep pb-24 pt-16 text-ivory md:pb-16">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-gutter">
        {/* Top Footer Section */}
        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          {/* Brand Info & Logo */}
          <div className="flex flex-col gap-4 md:col-span-5">
            <Link to="/" className="w-fit text-ivory">
              <Logo onDark className="h-12" />
            </Link>
            <p className="mt-2 max-w-sm text-sm text-ivory/70 leading-relaxed">
              {academyData.brand.positioning}
            </p>
          </div>

          {/* Quick Links */}
          <div className="grid grid-cols-2 gap-8 md:col-span-4">
            <div className="flex flex-col gap-3">
              <span className="font-serif text-lg text-ivory">Navigation</span>
              <Link
                to="/"
                className="text-sm text-ivory/80 hover:text-ivory hover:underline transition-colors"
              >
                Home
              </Link>
              <Link
                to="/about"
                className="text-sm text-ivory/80 hover:text-ivory hover:underline transition-colors"
              >
                The Artist
              </Link>
              <Link
                to="/forms"
                className="text-sm text-ivory/80 hover:text-ivory hover:underline transition-colors"
              >
                Dance Forms
              </Link>
              <Link
                to="/classes"
                className="text-sm text-ivory/80 hover:text-ivory hover:underline transition-colors"
              >
                The Academy
              </Link>
              <Link
                to="/gallery"
                className="text-sm text-ivory/80 hover:text-ivory hover:underline transition-colors"
              >
                In Motion Gallery
              </Link>
              <Link
                to="/contact"
                className="text-sm text-ivory/80 hover:text-ivory hover:underline transition-colors"
              >
                Contact & Enquiry
              </Link>
            </div>

            <div className="flex flex-col gap-3">
              <span className="font-serif text-lg text-ivory">Disciplines</span>
              <Link
                to="/forms"
                hash="manipuri"
                className="text-sm text-ivory/80 hover:text-ivory hover:underline transition-colors"
              >
                Manipuri
              </Link>
              <Link
                to="/forms"
                hash="bharatanatyam"
                className="text-sm text-ivory/80 hover:text-ivory hover:underline transition-colors"
              >
                Bharatanatyam
              </Link>
              <Link
                to="/forms"
                hash="rabindra-nritya"
                className="text-sm text-ivory/80 hover:text-ivory hover:underline transition-colors"
              >
                Rabindra Nritya
              </Link>
              <span className="mt-3 font-serif text-lg text-ivory">Classes</span>
              <Link
                to="/classes"
                className="text-sm text-ivory/80 hover:text-ivory hover:underline transition-colors"
              >
                Beginner to Advanced
              </Link>
            </div>
          </div>

          {/* Contact Details */}
          <div className="flex flex-col gap-3 md:col-span-3">
            <span className="font-serif text-lg text-ivory">Academy Contact</span>
            <p className="text-sm text-ivory/80">{academyData.contact.location}, and online</p>
            <a
              href={`mailto:${academyData.contact.email}`}
              className="text-sm text-ivory/80 hover:text-ivory hover:underline transition-colors"
            >
              {academyData.contact.email}
            </a>

            <SocialLinks className="-ml-3 mt-2" />
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-ivory/15 pt-8 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-ivory/60">
            © {new Date().getFullYear()} Shreenatika Dance Academy. All rights reserved.
          </p>
          <p className="text-xs text-ivory/60">Made with lots of ❤️ By Neel</p>
        </div>
      </div>
    </footer>
  );
}
