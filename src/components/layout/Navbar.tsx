import { Link, useLocation } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { EnquireButton } from "@/components/WhatsAppLink";
import heroDancer from "@/assets/hero-dancer.jpg";
import { Logo } from "./Logo";
import { SocialLinks } from "./SocialLinks";
import { MenuToggle } from "@/components/ui/menu-toggle";

const navItems = [
  { label: "Home", href: "/" },
  { label: "The Artist", href: "/about" },
  { label: "The Forms", href: "/forms" },
  { label: "Classes", href: "/classes" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  // The home hero and the gallery are black, and the bar sits directly on them
  const onStage = location.pathname === "/" || location.pathname === "/gallery";
  const onDark = onStage || menuOpen;

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  // While the menu is open the page behind stays put, and Escape closes it
  useEffect(() => {
    if (!menuOpen) return;
    const root = document.documentElement;
    const desktop = window.matchMedia("(min-width: 48rem)");
    const close = () => setMenuOpen(false);
    const onKeyDown = (e: KeyboardEvent) => e.key === "Escape" && close();
    root.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", close);
    return () => {
      root.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", close);
    };
  }, [menuOpen]);

  return (
    <header
      className={`top-0 z-50 w-full border-b ${
        menuOpen
          ? "fixed border-transparent bg-stage text-ivory"
          : onStage
            ? "absolute border-transparent text-ivory"
            : "absolute border-border bg-background text-foreground"
      }`}
    >
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-gutter">
        <Link to="/" className={onDark ? "text-ivory" : "text-primary"}>
          <Logo onDark={onDark} />
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navItems
            .filter((item) => item.href !== "/" && item.href !== "/contact")
            .map((item) => {
              const isActive = location.pathname === item.href;
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  className={`text-sm underline-offset-8 hover:underline ${
                    isActive ? `underline ${onStage ? "text-zari-light" : "text-primary"}` : ""
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          <EnquireButton size="sm" tone={onStage ? "outline" : "burgundy"}>
            Enquire
          </EnquireButton>
        </nav>

        <div className="-mr-2.5 flex items-center md:hidden">
          <div className="p-2.5">
            <MenuToggle open={menuOpen} onOpenChange={setMenuOpen} className="size-7" />
          </div>
        </div>
      </div>

      {menuOpen && (
        <div className="menu-panel absolute inset-x-0 top-full h-[calc(100dvh-4.5rem)] overflow-y-auto bg-stage md:hidden">
          <div className="relative flex min-h-full flex-col overflow-hidden px-gutter pb-6 pt-4">
            <img
              src={heroDancer}
              alt=""
              className="menu-photo absolute right-[-34%] top-0 h-[78%] max-w-none object-cover"
            />
            <nav className="relative flex flex-col">
              {navItems.map((item, i) => {
                const isActive = location.pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    to={item.href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={isActive ? "page" : undefined}
                    style={{ animationDelay: `${80 + i * 55}ms` }}
                    className={`menu-item w-fit py-2.5 font-serif text-[36px] leading-tight ${
                      isActive ? "text-zari-light" : "text-ivory"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
            <div className="menu-item relative mt-auto pt-10" style={{ animationDelay: "420ms" }}>
              <p className="text-ivory/80">Classes in Silchar and online</p>
              <EnquireButton className="mt-4 w-full" />
              <SocialLinks className="-ml-3 mt-4 gap-2" />
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
